import HealthRecord from '../models/HealthRecord.js';
export async function createHealthRecord(req, res, next) {
  try {
    const { recordType, value, unit, notes, recordedAt } = req.body;
    if (!recordType || value === undefined || value === null) return res.status(400).json({ message: 'Record type and value are required.' });
    const record = await HealthRecord.create({ patient: req.patient.id, recordType, value, unit, notes, recordedAt });
    res.status(201).json({ message: 'Health record saved.', record });
  } catch (err) { next(err); }
}
export async function getMyHealthRecords(req, res, next) {
  try { res.json({ records: await HealthRecord.find({ patient: req.patient.id }).sort({ recordedAt: -1 }) }); }
  catch (err) { next(err); }
}