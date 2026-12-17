import { apiRequest } from './api';
// The server provides limited rule-based educational guidance, not a trained diagnostic AI.
export async function analyzeSymptoms({ symptoms, language = 'en' }) {
  const response = await apiRequest('/symptom-guidance', {
    method: 'POST',
    body: { symptoms: String(symptoms || '').trim(), language },
  });
  return response.result;
}
export async function getSymptomHistory() {
  const response = await apiRequest('/symptom-guidance');
  return Array.isArray(response.chats) ? response.chats : [];
}
