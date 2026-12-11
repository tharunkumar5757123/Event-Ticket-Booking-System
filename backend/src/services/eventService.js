import Event from '../models/Event.js';
import AppError from '../utils/AppError.js';

export async function createEvent(data) {
  const eventCode = data.eventCode?.toUpperCase();
  if (await Event.exists({ eventCode })) {
    throw new AppError('An event with this event code already exists', 409);
  }
  return Event.create({ ...data, eventCode });
}

export async function listEvents() {
  return Event.find({ date: { $gte: new Date() } }).sort({ date: 1 });
}

export async function getEvent(id) {
  const event = await Event.findById(id);
  if (!event) throw new AppError('Event not found', 404);
  return event;
}

export async function searchEvents(query) {
  const filter = { date: { $gte: new Date() } };
  if (query.name) filter.name = { $regex: query.name, $options: 'i' };
  if (query.venue) filter.venue = { $regex: query.venue, $options: 'i' };
  if (query.category) filter.category = query.category;
  if (query.from || query.to) {
    filter.date = {};
    if (query.from) filter.date.$gte = new Date(query.from);
    if (query.to) filter.date.$lte = new Date(query.to);
  }
  if (query.minPrice || query.maxPrice) {
    filter.price = {};
    if (query.minPrice) filter.price.$gte = Number(query.minPrice);
    if (query.maxPrice) filter.price.$lte = Number(query.maxPrice);
  }
  return Event.find(filter).sort({ date: 1 });
}

export async function updateEvent(id, data) {
  const update = { ...data };
  if (update.eventCode) update.eventCode = update.eventCode.toUpperCase();
  if (update.eventCode) {
    const duplicate = await Event.findOne({ eventCode: update.eventCode, _id: { $ne: id } });
    if (duplicate) throw new AppError('An event with this event code already exists', 409);
  }
  const event = await Event.findByIdAndUpdate(id, update, { new: true, runValidators: true });
  if (!event) throw new AppError('Event not found', 404);
  return event;
}

export async function deleteEvent(id) {
  const event = await Event.findByIdAndDelete(id);
  if (!event) throw new AppError('Event not found', 404);
}

export async function addSeats(id, seats) {
  const event = await Event.findByIdAndUpdate(
    id,
    { $inc: { availableSeats: seats } },
    { new: true, runValidators: true }
  );
  if (!event) throw new AppError('Event not found', 404);
  return event;
}

