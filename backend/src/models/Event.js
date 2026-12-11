import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema(
  {
    eventCode: { type: String, required: true, unique: true, uppercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    venue: { type: String, required: true, trim: true },
    imageUrl: { type: String, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['concert', 'conference', 'sports', 'theatre']
    },
    date: { type: Date, required: true },
    price: { type: Number, required: true, min: 0 },
    availableSeats: { type: Number, required: true, min: 0 }
  },
  { timestamps: true }
);

export default mongoose.model('Event', eventSchema);

