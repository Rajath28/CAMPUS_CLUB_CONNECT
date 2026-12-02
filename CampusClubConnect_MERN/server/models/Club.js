import mongoose from 'mongoose';
const clubSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  college: { type: String, required: true, trim: true },
  category: { type: String, default: 'Other' },
  description: { type: String, default: '' },
  email: { type: String, default: '' }
}, { timestamps: true });
export default mongoose.model('Club', clubSchema);
