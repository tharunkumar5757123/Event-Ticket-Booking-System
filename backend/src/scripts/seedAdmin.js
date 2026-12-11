import 'dotenv/config';
import User from '../models/User.js';
import { connectDatabase, disconnectDatabase } from '../config/db.js';

async function seedAdmin() {
  const [name, email, password] = process.argv.slice(2);
  if (!name || !email || !password) {
    throw new Error('Usage: npm run seed:admin -- "Admin Name" admin@example.com password');
  }

  await connectDatabase();
  const existing = await User.findOne({ email });
  if (existing) {
    if (existing.role !== 'admin') {
      existing.role = 'admin';
      await existing.save();
    }
    console.log(`Admin ready: ${existing.email}`);
  } else {
    await User.create({ name, email, password, role: 'admin' });
    console.log(`Admin created: ${email}`);
  }
}

seedAdmin()
  .then(disconnectDatabase)
  .catch(async (error) => {
    console.error(error.message);
    await disconnectDatabase();
    process.exit(1);
  });

