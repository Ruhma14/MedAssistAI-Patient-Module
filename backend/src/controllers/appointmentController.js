import Appointment from '../models/Appointment.js';
export async function createAppointment(req, res, next) {
  try {
    const { doctorId, doctorName, specialty, appointmentAt, reason } = req.body;
    if (!doctorId || !doctorName || !appointmentAt) return res.status(400).json({ message: 'Doctor ID, doctor name and appointment date are required.' });
    const date = new Date(appointmentAt);
    if (Number.isNaN(date.getTime()) || date <= new Date()) return res.status(400).json({ message: 'Appointment date must be a valid future date.' });
    const appointment = await Appointment.create({ patient: req.patient.id, doctorId, doctorName, specialty, appointmentAt: date, reason });
    res.status(201).json({ message: 'Appointment created successfully.', appointment });
  } catch (err) { next(err); }
}
export async function getMyAppointments(req, res, next) {
  try { res.json({ appointments: await Appointment.find({ patient: req.patient.id }).sort({ appointmentAt: 1 }) }); }
  catch (err) { next(err); }
}
export async function cancelAppointment(req, res, next) {
  try {
    const appointment = await Appointment.findOne({ _id: req.params.id, patient: req.patient.id });
    if (!appointment) return res.status(404).json({ message: 'Appointment not found.' });
    if (appointment.status === 'completed') return res.status(400).json({ message: 'A completed appointment cannot be cancelled.' });
    appointment.status = 'cancelled'; await appointment.save();
    res.json({ message: 'Appointment cancelled.', appointment });
  } catch (err) { next(err); }
}