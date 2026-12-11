import 'dotenv/config';
import Event from '../models/Event.js';
import { connectDatabase, disconnectDatabase } from '../config/db.js';

const now = Date.now();
const samples = [
  {
    eventCode: 'GATHER-CONCERT-001',
    name: 'Neon Skyline Live',
    venue: 'Aurora Arena',
    category: 'concert',
    date: new Date(now + 7 * 86400000),
    price: 79,
    availableSeats: 120
  },
  {
    eventCode: 'GATHER-CONFERENCE-001',
    name: 'Future of Design Summit',
    venue: 'The Foundry',
    category: 'conference',
    date: new Date(now + 14 * 86400000),
    price: 45,
    availableSeats: 80
  },
  {
    eventCode: 'GATHER-SPORTS-001',
    name: 'City Derby Night',
    venue: 'Riverside Stadium',
    category: 'sports',
    date: new Date(now + 21 * 86400000),
    price: 35,
    availableSeats: 240
  },
  {
    eventCode: 'GATHER-THEATRE-001',
    name: 'Midnight at the Opera',
    venue: 'Grand Theatre',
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

