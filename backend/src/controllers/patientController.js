function patientResponse(patient) {
  const safePatient = patient.toJSON();
  // This route is protected and returns only the signed-in patient's own CNIC.
  if (patient.cnic) safePatient.cnic = patient.cnic;
  return safePatient;
}

function cleanList(value) {
  if (Array.isArray(value)) return value.map(v => String(v).trim()).filter(Boolean);
  if (typeof value === 'string') return value.split(',').map(v => v.trim()).filter(Boolean);
  return [];
}

export async function getMyProfile(req, res) {
  res.json({ patient: patientResponse(req.patient) });
}

export async function updateMyProfile(req, res, next) {
  try {
    const allowed = [
      'fullName', 'phone', 'cnic', 'age', 'dateOfBirth', 'gender',
      'bloodGroup', 'allergies', 'conditions', 'emergencyContacts'
    ];

    for (const key of allowed) {
      if (!Object.hasOwn(req.body, key)) continue;
      if (key === 'gender') {
        req.patient.gender = String(req.body.gender || '').trim().toLowerCase();
      } else if (key === 'allergies' || key === 'conditions') {
        req.patient[key] = cleanList(req.body[key]);
      } else if (key === 'emergencyContacts') {
        req.patient.emergencyContacts = Array.isArray(req.body[key])
          ? req.body[key].slice(0, 3).map(contact => ({
            name: String(contact.name || '').trim(),
            relationship: String(contact.relationship || contact.relation || '').trim(),
            phone: String(contact.phone || '').trim()
          }))
          : [];
      } else if (key === 'age') {
        req.patient.age = req.body.age === '' || req.body.age === null
          ? null : Number(req.body.age);
      } else {
        req.patient[key] = req.body[key];
      }
    }

    await req.patient.save();
    res.json({
      message: 'Profile updated successfully.',
      patient: patientResponse(req.patient)
    });
  } catch (err) { next(err); }
}
