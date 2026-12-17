import {
  apiRequest,
  saveAuthToken,
  getAuthToken,
  clearAuthToken,
} from './api';

const normalizePatient = (patient) => ({
  ...patient,
  id: patient?._id || patient?.id,
  name: patient?.fullName || patient?.name || '',
  allergies: Array.isArray(patient?.allergies) ? patient.allergies.join(', ') : (patient?.allergies || ''),
  conditions: Array.isArray(patient?.conditions) ? patient.conditions.join(', ') : (patient?.conditions || ''),
  emergencyContacts: Array.isArray(patient?.emergencyContacts)
    ? patient.emergencyContacts.map(contact => ({
      ...contact,
      relation: contact.relationship || contact.relation || '',
    }))
    : [],
});

export async function registerPatient(payload) {
  const result = await apiRequest('/auth/register', {
    method: 'POST',
    auth: false,
    body: {
      fullName: String(payload.name || payload.fullName || '').trim(),
      email: String(payload.email || '').trim().toLowerCase(),
      password: payload.password,
      phone: payload.phone || '',
      cnic: payload.cnic || '',
      age: payload.age === '' || payload.age === undefined ? undefined : Number(payload.age),
      dateOfBirth: payload.dateOfBirth || undefined,
      gender: String(payload.gender || '').trim().toLowerCase(),
      bloodGroup: payload.bloodGroup || '',
      allergies: payload.allergies || [],
      conditions: payload.conditions || [],
      emergencyContacts: payload.emergencyContacts || [],
    },
  });
  await saveAuthToken(result.token);
  return { ...result, patient: normalizePatient(result.patient) };
}

export async function loginPatient({ email, password }) {
  const result = await apiRequest('/auth/login', {
    method: 'POST',
    auth: false,
    body: { email: String(email || '').trim().toLowerCase(), password },
  });
  await saveAuthToken(result.token);
  return { ...result, patient: normalizePatient(result.patient) };
}

export async function getMyProfile() {
  const result = await apiRequest('/patients/me');
  return { ...result, patient: normalizePatient(result.patient) };
}

export async function updateMyProfile(updates) {
  const body = {};
  if (updates.name !== undefined) body.fullName = updates.name;
  if (updates.phone !== undefined) body.phone = updates.phone;
  if (updates.cnic !== undefined) body.cnic = updates.cnic;
  if (updates.age !== undefined) body.age = updates.age === '' ? null : Number(updates.age);
  if (updates.dateOfBirth !== undefined) body.dateOfBirth = updates.dateOfBirth;
  if (updates.gender !== undefined) body.gender = String(updates.gender).trim().toLowerCase();
  if (updates.bloodGroup !== undefined) body.bloodGroup = updates.bloodGroup;
  if (updates.allergies !== undefined) body.allergies = Array.isArray(updates.allergies)
    ? updates.allergies : String(updates.allergies).split(',').map(v => v.trim()).filter(Boolean);
  if (updates.conditions !== undefined) body.conditions = Array.isArray(updates.conditions)
    ? updates.conditions : String(updates.conditions).split(',').map(v => v.trim()).filter(Boolean);
  if (updates.emergencyContacts !== undefined) {
    body.emergencyContacts = updates.emergencyContacts.map(c => ({
      name: c.name,
      relationship: c.relation || c.relationship || '',
      phone: c.phone,
    }));
  }
  const result = await apiRequest('/patients/me', { method: 'PATCH', body });
  return { ...result, patient: normalizePatient(result.patient) };
}

export async function restoreSession() {
  if (!(await getAuthToken())) return null;
  try { return (await getMyProfile()).patient; }
  catch { await clearSession(); return null; }
}

export async function clearSession() {
  await clearAuthToken();
}
