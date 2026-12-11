import * as eventService from '../services/eventService.js';

export async function create(req, res, next) {
  try {
    res.status(201).json(await eventService.createEvent(req.body));
  } catch (error) {
    next(error);
  }
}

export async function list(req, res, next) {
  try {
    res.json(await eventService.listEvents());
  } catch (error) {
    next(error);
  }

}

export async function get(req, res, next) {
  try {
    res.json(await eventService.getEvent(req.params.id));
  } catch (error) {
    next(error);
  }
}

export async function search(req, res, next) {
  try {
    res.json(await eventService.searchEvents(req.query));
  } catch (error) {
    next(error);
  }
}

export async function update(req, res, next) {
  try {
    res.json(await eventService.updateEvent(req.params.id, req.body));
  } catch (error) {
    next(error);
  }
}

export async function remove(req, res, next) {
  try {
    await eventService.deleteEvent(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
}

export async function addSeats(req, res, next) {
  try {
    const seats = Number(req.body.seats);
    if (!Number.isInteger(seats) || seats < 1) {
      return res.status(400).json({ error: 'Seats must be a whole number of at least 1' });
    }
    res.json(await eventService.addSeats(req.params.id, seats));
  } catch (error) {
    next(error);
  }
}

