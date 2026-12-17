import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true, index: true },
  recordType: { type: String, required: true, trim: true },
  value: { type: mongoose.Schema.Types.Mixed, required: true },
  unit: { type: String, default: '' },
  notes: { type: String, maxlength: 1000, default: '' },
  recordedAt: { type: Date, default: Date.now }
}, { timestamps: true });
export default mongoose.model('HealthRecord', schema);