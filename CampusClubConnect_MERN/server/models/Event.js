import mongoose from 'mongoose';
const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  club: { type: String, required: true, trim: true },
  college: { type: String, default: '' },
  date: { type: String, required: true },
  location: { type: String, default: '' },
  description: { type: String, default: '' }
}, { timestamps: true });
export default mongoose.model('Event', eventSchema);
