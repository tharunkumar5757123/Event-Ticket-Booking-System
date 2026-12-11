import mongoose from 'mongoose';
import Event from '../models/Event.js';
import Booking from '../models/Booking.js';
import AppError from '../utils/AppError.js';

export async function bookTickets(userId, eventId, tickets) {
  if (!Number.isInteger(tickets) || tickets < 1) {
    throw new AppError('Tickets must be a whole number of at least 1');
  }
  const session = await mongoose.startSession();
  try {
    let booking;
    await session.withTransaction(async () => {
      const event = await Event.findOneAndUpdate(
        { _id: eventId, date: { $gt: new Date() }, availableSeats: { $gte: tickets } },
        { $inc: { availableSeats: -tickets } },
        { new: true, session }
      );
      if (!event) {
        const existing = await Event.findById(eventId).session(session);
        if (!existing) throw new AppError('Event not found', 404);
        if (existing.date <= new Date()) throw new AppError('Past events cannot be booked', 400);
        throw new AppError('Not enough seats available', 400);
      }
      [booking] = await Booking.create(
        [{ user: userId, event: eventId, tickets, totalPrice: event.price * tickets }],
        { session }
      );
    });
    return booking;
  } finally {
    await session.endSession();
  }
}

export async function getMyBookings(userId) {
  return Booking.find({ user: userId }).populate('event').sort({ bookedAt: -1 });
}

export async function cancelBooking(userId, bookingId) {
  const session = await mongoose.startSession();
  try {
    let cancelled;
    await session.withTransaction(async () => {
      const booking = await Booking.findOne({ _id: bookingId, user: userId }).session(session);
      if (!booking) throw new AppError('Booking not found', 404);
      if (booking.status === 'cancelled') throw new AppError('Booking has already been cancelled', 400);
      const event = await Event.findById(booking.event).session(session);
      if (!event) throw new AppError('Event not found', 404);
      if (event.date <= new Date()) throw new AppError('A booking cannot be cancelled after the event starts', 400);
      await Event.updateOne(
        { _id: event._id },
        { $inc: { availableSeats: booking.tickets } },
        { session }
      );
      booking.status = 'cancelled';
      cancelled = await booking.save({ session });
    });
    return cancelled;
  } finally {
    await session.endSession();
  }
}

