import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true, index: true },
  doctorId: { type: String, required: true, trim: true },
  doctorName: { type: String, required: true, trim: true },
  specialty: { type: String, default: 'General Physician' },
  appointmentAt: { type: Date, required: true },
  reason: { type: String, maxlength: 1000, default: '' },
  status: { type: String, enum: ['booked','cancelled','completed'], default: 'booked' }
}, { timestamps: true });
export default mongoose.model('Appointment', schema);