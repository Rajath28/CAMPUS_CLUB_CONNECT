import mongoose from 'mongoose';
const collaborationSchema = new mongoose.Schema({
  clubName: { type: String, required: true },
  college: { type: String, required: true },
  partnerClub: { type: String, default: '' },
  message: { type: String, required: true },
  contactEmail: { type: String, required: true },
  status: { type: String, default: 'Pending' }
}, { timestamps: true });
export default mongoose.model('Collaboration', collaborationSchema);
