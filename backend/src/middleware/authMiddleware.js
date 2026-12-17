import jwt from 'jsonwebtoken';
import Patient from '../models/Patient.js';

export async function requireAuth(req, res, next) {
  try {
    const [scheme, token] = (req.headers.authorization || '').split(' ');
    if (scheme !== 'Bearer' || !token) {
      return res.status(401).json({ message: 'Authentication token is required.' });
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const patient = await Patient.findById(payload.sub).select('+cnic');
    if (!patient) {
      return res.status(401).json({ message: 'Patient account was not found.' });
    }

    req.patient = patient;
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired authentication token.' });
  }
}
