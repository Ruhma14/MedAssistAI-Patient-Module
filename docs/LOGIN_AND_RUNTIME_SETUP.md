# MedAssist AI — Patient Module (Frontend + Backend)

This source package removes bundled fabricated patient/doctor/diagnosis/prescription/appointment/health readings and replaces local demo symptom-history storage with authenticated MongoDB persistence. The existing UI/navigation is retained as far as possible. Empty data screens indicate missing real clinical/doctor integration rather than displaying invented data.

## Prerequisites
- Node.js LTS
- MongoDB Community Server running locally
- Expo Go on Android
- Phone and computer on the same Wi-Fi for LAN mode

## A. Backend setup (PowerShell terminal 1)
```powershell
cd "YOUR_EXTRACTED_FOLDER\MedAssistAI-Patient-Module\backend"
Copy-Item .env.example .env
notepad .env
npm install
npm run dev
```
In `backend/.env`, use:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/medassist_patient_db
JWT_SECRET=replace_this_with_a_private_random_secret_at_least_32_characters
JWT_EXPIRES_IN=7d
CORS_ORIGIN=*
```
Replace the JWT secret with a private random value. Do not share or commit `.env`.
Expected backend log:
`MongoDB connected: medassist_patient_db`
`MedAssist API running on port 5000`
Test on laptop: `http://localhost:5000/api/health`

## B. Frontend setup (PowerShell terminal 2)
Get the computer's current Wi-Fi IPv4 from `ipconfig` (not the Expo Metro port/IP unless confirmed as Wi-Fi IPv4). Then:
```powershell
cd "YOUR_EXTRACTED_FOLDER\MedAssistAI-Patient-Module\frontend"
Copy-Item .env.example .env
notepad .env
npm install
npx expo start --lan --clear
```
Set `frontend/.env` to:
```env
EXPO_PUBLIC_API_URL=http://YOUR_CURRENT_WIFI_IPV4:5000/api
```
Replace the example IP. For a physical phone, do not use localhost. Scan the current Expo QR with Expo Go and keep both terminals running.
If you need Expo Tunnel for loading the app, `npx expo start --tunnel` may work only when Expo's tunnel service is reachable. Tunnel does not tunnel the backend API; phone still needs network access to the computer's API.

## C. Test phone-to-backend connection
On the phone Chrome browser open:
`http://YOUR_CURRENT_WIFI_IPV4:5000/api/health`
If this fails, ensure same Wi-Fi, current IP, backend running and Windows Defender Firewall allows private-network TCP port 5000. Only after this health URL opens, test registration/login in the app.

## D. First registration and login
- This MongoDB database starts without a patient account. Tap **Create Account** and register a new account.
- Registration creates a patient record in MongoDB and signs you in.
- Later use the same email and password in Login.
- A prior demo/local account is not copied into MongoDB.
- Password must be at least 8 characters.
- Forgot Password is not implemented.

## Implemented with backend persistence
- Patient registration/login with bcrypt password hashing and JWT
- Patient profile read/update
- Patient-owned appointment create/list/cancel
- Patient-owned manual health measurement records
- Patient-owned symptom-guidance records/history (limited rule-based educational guidance)

## Not implemented / not claimed as working
- Verified doctor directory, real doctor availability or clinic-confirmed appointments
- Clinician diagnoses/prescriptions/consultation records
- Trained AI/ML diagnosis model or clinically validated symptom triage
- Wearable Bluetooth integration
- Automated emergency SMS/push/contact notification
- Password reset

No software can be promised “without any errors” on every PC/phone/network. This package is source-reviewed and syntax/import checked; you must run it on your local Node/MongoDB/Expo environment and share any exact terminal or app error for a targeted fix. Do not use real patient data in this development project.
