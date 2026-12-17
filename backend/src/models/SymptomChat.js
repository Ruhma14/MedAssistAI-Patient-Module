import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true, index: true },
  symptoms: { type: String, required: true, maxlength: 4000 },
  language: { type: String, default: 'en' },
  risk: { type: String, enum: ['urgent', 'general'], required: true },
  concern: { type: String, required: true },
  recommendation: { type: String, required: true },
  disclaimer: { type: String, required: true }
}, { timestamps: true });
export default mongoose.model('SymptomChat', schema);
