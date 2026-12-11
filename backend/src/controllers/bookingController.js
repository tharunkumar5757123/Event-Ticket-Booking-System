import * as bookingService from '../services/bookingService.js';

export async function book(req, res, next) {
  try {
    const booking = await bookingService.bookTickets(req.user.id, req.params.id, req.body.tickets);
    res.status(201).json(booking);
  } catch (error) {
    next(error);
  }
}

export async function mine(req, res, next) {
  try {
    res.json(await bookingService.getMyBookings(req.user.id));
  } catch (error) {
    next(error);
  }
}

export async function cancel(req, res, next) {
  try {
    res.json(await bookingService.cancelBooking(req.user.id, req.params.id));
  } catch (error) {
    next(error);
  }
}

