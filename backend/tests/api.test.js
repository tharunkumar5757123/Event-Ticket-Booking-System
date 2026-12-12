import request from 'supertest';
import app from '../src/app.js';
import User from '../src/models/User.js';

async function registerUser(overrides = {}) {
  const response = await request(app).post('/api/auth/register').send({
    name: 'Test User',
    email: 'test@example.com',
    password: 'Password123',
    ...overrides
  });
  return response;
}

async function createAdmin() {
  const user = await User.create({
    name: 'Admin',
    email: 'admin@example.com',
    password: 'Password123',
    role: 'admin'
  });
  const login = await request(app).post('/api/auth/login').send({
    email: 'admin@example.com',
    password: 'Password123'
  });
  return { user, token: login.body.token };
}

function eventData(overrides = {}) {
  return {
    eventCode: 'EVT-001',
    name: 'Future Concert',
    venue: 'Grand Hall',
    imageUrl: 'https://example.com/event.jpg',
    category: 'concert',
    date: new Date(Date.now() + 86400000).toISOString(),
    price: 50,
    availableSeats: 10,
    ...overrides
  };
}

describe('Authentication', () => {
  test('registers a new user and returns a JWT', async () => {
    const response = await registerUser();
    expect(response.status).toBe(201);
    expect(response.body.token).toBeTruthy();
    expect(response.body.user).toMatchObject({
      name: 'Test User',
      email: 'test@example.com',
      role: 'user'
    });
    expect(response.body.user.id).toBeTruthy();
    expect(response.body.user.password).toBeUndefined();
  });

  test('rejects registration when required fields are missing', async () => {
    const response = await request(app).post('/api/auth/register').send({
      name: 'Test User',
      email: 'test@example.com'
    });

    expect(response.status).toBe(400);
    expect(response.body.error).toMatch(/password/i);
  });

  test('stores a hashed password instead of the submitted password', async () => {
    await registerUser();
    const user = await User.findOne({ email: 'test@example.com' }).select('+password');

    expect(user.password).not.toBe('Password123');
    expect(user.password).toMatch(/^\$2[aby]\$/);
  });

  test('rejects duplicate email registrations', async () => {
    await registerUser();
    const response = await registerUser({ email: 'TEST@EXAMPLE.COM' });

    expect(response.status).toBe(409);
    expect(response.body.error).toBe('An account with this email already exists');
  });
});

describe('Event management', () => {
  test('allows public event browsing', async () => {
    const response = await request(app).get('/api/events/search');

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });

  test('allows an admin to create an event and rejects duplicate event codes', async () => {
    const { token } = await createAdmin();
    const first = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${token}`)
      .send(eventData());
    const duplicate = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${token}`)
      .send(eventData({ name: 'Another Event' }));

    expect(first.status).toBe(201);
    expect(first.body.imageUrl).toBe('https://example.com/event.jpg');
    expect(duplicate.status).toBe(409);
  });

  test('rejects event creation by a normal user', async () => {
    const user = await registerUser();
    const response = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${user.body.token}`)
      .send(eventData());
    expect(response.status).toBe(403);
  });

  test('returns event details by id', async () => {
    const { token } = await createAdmin();
    const created = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${token}`)
      .send(eventData());
    const response = await request(app)
      .get(`/api/events/${created.body._id}`)
      .set('Authorization', `Bearer ${token}`);
    expect(response.status).toBe(200);
    expect(response.body.name).toBe('Future Concert');
  });
});

describe('Booking and cancellation', () => {
  test('books tickets atomically and restores seats on cancellation', async () => {
    const { token: adminToken } = await createAdmin();
    const eventResponse = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${adminToken}`)
      .send(eventData());
    const user = await registerUser();

    const booking = await request(app)
      .post(`/api/events/${eventResponse.body._id}/book`)
      .set('Authorization', `Bearer ${user.body.token}`)
      .send({ tickets: 3 });
    expect(booking.status).toBe(201);
    expect(booking.body.totalPrice).toBe(150);

    const cancel = await request(app)
      .post(`/api/bookings/${booking.body._id}/cancel`)
      .set('Authorization', `Bearer ${user.body.token}`);
    expect(cancel.status).toBe(200);
    expect(cancel.body.status).toBe('cancelled');

    const events = await request(app)
      .get('/api/events')
      .set('Authorization', `Bearer ${user.body.token}`);
    expect(events.body[0].availableSeats).toBe(10);
  });

  test('rejects invalid ticket counts and overbooking', async () => {
    const { token: adminToken } = await createAdmin();
    const eventResponse = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${adminToken}`)
      .send(eventData({ availableSeats: 2 }));
    const user = await registerUser();

    const invalid = await request(app)
      .post(`/api/events/${eventResponse.body._id}/book`)
      .set('Authorization', `Bearer ${user.body.token}`)
      .send({ tickets: 1.5 });
    const overbooked = await request(app)
      .post(`/api/events/${eventResponse.body._id}/book`)
      .set('Authorization', `Bearer ${user.body.token}`)
      .send({ tickets: 3 });

    expect(invalid.status).toBe(400);
    expect(overbooked.status).toBe(400);
  });
});

