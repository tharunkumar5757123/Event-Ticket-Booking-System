import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import AppError from '../utils/AppError.js';

function createToken(user) {
  return jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
}

function validateRegistrationInput(input) {
  const { name, email, password } = input ?? {};

  if (typeof name !== 'string' || !name.trim()) {
    throw new AppError('Name is required');
  }
  if (typeof email !== 'string' || !email.trim()) {
    throw new AppError('Email is required');
  }
  if (typeof password !== 'string' || !password) {
    throw new AppError('Password is required');
  }

  return {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password
  };
}

function createAuthResult(user) {
  return {
    token: createToken(user),
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  };
}

export async function register(input) {
  const registration = validateRegistrationInput(input);
  const existing = await User.findOne({ email: registration.email });
  if (existing) throw new AppError('An account with this email already exists', 409);

  try {
    const user = await User.create(registration);
    return createAuthResult(user);
  } catch (error) {
    if (error?.code === 11000) {
      throw new AppError('An account with this email already exists', 409);
    }
    throw error;
  }
}

export async function login({ email, password }) {
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    throw new AppError('Invalid email or password', 401);
  }
  return createAuthResult(user);
}

