import 'dotenv/config';
import Event from '../models/Event.js';
import { connectDatabase, disconnectDatabase } from '../config/db.js';

const now = Date.now();
const samples = [
  {
    eventCode: 'GATHER-CONCERT-001',
    name: 'Neon Skyline Live',
    venue: 'Aurora Arena',
    imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85',
    category: 'concert',
    date: new Date(now + 7 * 86400000),
    price: 79,
    availableSeats: 120
  },
  {
    eventCode: 'GATHER-CONFERENCE-001',
    name: 'Future of Design Summit',
    venue: 'The Foundry',
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85',
    category: 'conference',
    date: new Date(now + 14 * 86400000),
    price: 45,
    availableSeats: 80
  },
  {
    eventCode: 'GATHER-SPORTS-001',
    name: 'City Derby Night',
    venue: 'Riverside Stadium',
    imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=85',
    category: 'sports',
    date: new Date(now + 21 * 86400000),
    price: 35,
    availableSeats: 240
  },
  {
    eventCode: 'GATHER-THEATRE-001',
    name: 'Midnight at the Opera',
    venue: 'Grand Theatre',
    imageUrl: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=1200&q=85',
    category: 'theatre',
    date: new Date(now + 28 * 86400000),
    price: 55,
    availableSeats: 95
  }
];

async function seedEvents() {
  await connectDatabase();
  for (const event of samples) {
    await Event.updateOne(
      { eventCode: event.eventCode },
      { $set: event },
      { upsert: true }
    );
  }
  console.log(`Seeded ${samples.length} upcoming events`);
}

seedEvents()
  .then(disconnectDatabase)
  .catch(async (error) => {
    console.error(error.message);
    await disconnectDatabase();
    process.exit(1);
  });

