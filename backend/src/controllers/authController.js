import bcrypt from 'bcryptjs';
import Patient from '../models/Patient.js';
import { generateToken } from '../utils/generateToken.js';

function patientResponse(patient) {
  const safePatient = patient.toJSON();
  // CNIC is returned only by the authenticated patient's own registration/login response.
  // It is never included in general patient listings.
  if (patient.cnic) safePatient.cnic = patient.cnic;
  return safePatient;
}

function cleanList(value) {
  if (Array.isArray(value)) return value.map(v => String(v).trim()).filter(Boolean);
  if (typeof value === 'string') return value.split(',').map(v => v.trim()).filter(Boolean);
  return [];
}

function cleanContacts(value) {
  if (!Array.isArray(value)) return [];
  return value.slice(0, 3).map(contact => ({
    name: String(contact.name || '').trim(),
    relationship: String(contact.relationship || contact.relation || '').trim(),
    phone: String(contact.phone || '').trim()
  })).filter(contact => contact.name || contact.phone);
}

export async function register(req, res, next) {
  try {
    const {
      fullName, name, email, password, phone, dateOfBirth, age, cnic,
      gender, bloodGroup, allergies, conditions, emergencyContacts
    } = req.body;

    const patientName = String(fullName || name || '').trim();
    const normalizedEmail = String(email || '').trim().toLowerCase();

    if (!patientName || !normalizedEmail || !password) {
      return res.status(400).json({ message: 'Full name, email and password are required.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return res.status(400).json({ message: 'Please provide a valid email address.' });
    }
    if (String(password).length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters.' });
    }
    if (await Patient.findOne({ email: normalizedEmail })) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const normalizedGender = gender ? String(gender).trim().toLowerCase() : '';
    const patient = await Patient.create({
      fullName: patientName,
      email: normalizedEmail,
      passwordHash,
      phone: String(phone || '').trim(),
      cnic: String(cnic || '').trim(),
      age: age === '' || age === undefined || age === null ? null : Number(age),
      dateOfBirth: dateOfBirth || undefined,
      gender: normalizedGender,
      bloodGroup: String(bloodGroup || '').trim(),
      allergies: cleanList(allergies),
      conditions: cleanList(conditions),
      emergencyContacts: cleanContacts(emergencyContacts)
    });

    return res.status(201).json({
      message: 'Patient account created successfully.',
      token: generateToken(patient.id),
      patient: patientResponse(patient)
    });
  } catch (err) { next(err); }
}

export async function login(req, res, next) {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const patient = await Patient.findOne({ email }).select('+passwordHash +cnic');
    if (!patient || !(await bcrypt.compare(password, patient.passwordHash))) {
      return res.status(401).json({ message: 'Email or password is incorrect.' });
    }

    return res.json({
      message: 'Login successful.',
      token: generateToken(patient.id),
      patient: patientResponse(patient)
    });
  } catch (err) { next(err); }
}
