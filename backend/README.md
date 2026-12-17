# MedAssist Patient API

Express + Mongoose API for patient authentication, patient profile, appointments, health measurements, and authenticated symptom-guidance history.

## Setup
1. Install Node.js LTS and MongoDB Community Server.
2. In this folder run `Copy-Item .env.example .env` in PowerShell.
3. Edit `.env`: local Mongo URI, `PORT=5000`, and a unique JWT secret of at least 32 characters.
4. Run `npm install`, then `npm run dev`.
5. Health check: `http://localhost:5000/api/health`.

## Authenticated routes
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET/PATCH `/api/patients/me`
- GET/POST `/api/appointments`
- PATCH `/api/appointments/:id/cancel`
- GET/POST `/api/health-records`
- GET/POST `/api/symptom-guidance`

Every protected route requires `Authorization: Bearer <token>`. Each patient only sees records linked to their own authenticated account.

## Current limitations
- No verified Doctor model/directory or real doctor availability API is included. The app intentionally displays no fabricated doctors.
- Symptom guidance is a limited rule-based emergency-keyword flag and general educational text, not a trained ML/AI diagnostic model; it is not medically validated and can miss emergencies.
- Diagnosis and prescription records require a doctor/clinical-records integration and are not fabricated.
- Wearable Bluetooth connection, automated SMS/push emergency alerts, password reset, and clinic-confirmed appointment scheduling are not implemented.
- Do not use real patient data until security, privacy, access control, backup, and clinical validation are reviewed.
