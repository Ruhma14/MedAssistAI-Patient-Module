import SymptomChat from '../models/SymptomChat.js';
const urgentTerms = ['chest pain','difficulty breathing','shortness of breath','unconscious','fainting','stroke','severe bleeding','seizure','سانس نہیں','سینے میں درد','بے ہوش'];
export async function submitSymptoms(req, res, next) {
  try {
    const symptoms = String(req.body.symptoms || '').trim();
    const language = String(req.body.language || 'en').slice(0, 10);
    if (!symptoms) return res.status(400).json({ message: 'Please describe your symptoms.' });
    if (symptoms.length > 4000) return res.status(400).json({ message: 'Symptom description is too long (maximum 4000 characters).' });
    const urgent = urgentTerms.some(term => symptoms.toLowerCase().includes(term));
    const result = {
      risk: urgent ? 'urgent' : 'general',
      concern: urgent ? 'Possible emergency warning sign' : 'General symptom information',
      recommendation: urgent
        ? 'Your description may include an emergency warning sign. Contact local emergency services or go to the nearest emergency department now. Do not wait for this app.'
        : 'I cannot diagnose or determine the cause. If symptoms are severe, worsening, persistent, or concerning, contact a qualified healthcare professional. If you are comfortable doing so, share when symptoms started, their severity, your age, and any other symptoms with a clinician.',
      disclaimer: 'This is limited rule-based educational guidance, not a trained AI model, diagnosis, or treatment plan. It may miss emergencies. Do not use it instead of professional medical care.'
    };
    const chat = await SymptomChat.create({ patient: req.patient.id, symptoms, language, ...result });
    res.status(201).json({ message: 'Guidance record saved.', result, chat });
  } catch (err) { next(err); }
}
export async function getSymptomHistory(req, res, next) {
  try {
    const chats = await SymptomChat.find({ patient: req.patient.id }).sort({ createdAt: -1 }).limit(100);
    res.json({ chats });
  } catch (err) { next(err); }
}
