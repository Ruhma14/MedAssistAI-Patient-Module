import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true, select: false },
  phone: { type: String, trim: true, default: '' },
  cnic: { type: String, trim: true, default: '', select: false },
  age: { type: Number, min: 0, max: 120, default: null },
  dateOfBirth: { type: Date, default: null },
  gender: {
    type: String,
    enum: ['male', 'female', 'other', 'prefer_not_to_say', ''],
    default: ''
  },
  bloodGroup: { type: String, trim: true, default: '' },
  allergies: { type: [String], default: [] },
  conditions: { type: [String], default: [] },
  emergencyContacts: [{
    name: { type: String, trim: true, default: '' },
    relationship: { type: String, trim: true, default: '' },
    phone: { type: String, trim: true, default: '' }
  }]
}, { timestamps: true });

schema.set('toJSON', {
  transform(_doc, ret) {
    delete ret.passwordHash;
    delete ret.cnic;
    delete ret.__v;
    return ret;
  }
});

export default mongoose.model('Patient', schema);
