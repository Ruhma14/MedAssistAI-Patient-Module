# Patient Module integration/review notes

The Patient Module now uses the Node/Express backend and MongoDB for registration/login, patient profile, appointments, manual health measurements, and symptom-guidance history. The UI intentionally does not contain fabricated doctors, clinical diagnoses, prescriptions, or patient measurements.

See the project root `README.md` for setup and run instructions.

## Known integration gaps
- Doctor directory and verified availability require the Doctor Module API/database.
- Diagnosis/prescription/consultation history requires authorized clinician record APIs.
- Symptom responses are simple server-side keyword rule guidance, not a trained/validated AI model.
- Bluetooth wearable data, password reset, automated emergency notifications and clinic-confirmed booking are not implemented.

Review with synthetic test accounts only. Do not load actual patient records into this FYP development environment.
