# MedAssist AI Patient Module — Requirements & Integration Specification

## 1. Scope and product direction
Patient-facing Android application built with React Native and Expo. Keep the interface calm, professional, student-project appropriate, and readable: white/light-grey surfaces, restrained blue and teal accents, clear labels, modest cards, consistent spacing. Avoid purple/black-heavy palettes, glowing gradients, excessive AI branding, and decorative dashboard metrics that are not backed by real data.

## 2. Patient features and current review status
| Feature | Frontend location | Current review-build behavior | Later integration required |
|---|---|---|---|
| Registration/login | `screens/auth`, `services/authService.js`, `context/AuthContext.jsx` | Local demo account; AsyncStorage | Backend validation, password hashing, JWT, rate limiting, secure token storage |
| Patient profile | `screens/profile`, AuthContext | Local profile update | Patient API, field-level authorization, audit trail |
| Home dashboard | `screens/home/HomeScreen.jsx` | Navigation and honest empty-state guidance | Real patient-specific summaries |
| Doctor search/profile | `screens/doctors`, `data/doctors.js` | Static sample doctors | Doctor module API, verified doctor identity/availability |
| Appointments | `screens/appointments`, `services/appointmentService.js` | Local create/list/cancel | Server-side availability, booking conflict handling, doctor integration |
| Symptom guidance | `screens/ai`, `services/aiService.js` | Rule-based educational demo | Reviewed knowledge base, safe inference service, chat persistence and clinical review |
| Medical records/history | `screens/records`, `data/medicalRecords.js`, `data/medicalHistory.js` | Existing local/sample presentation | Authorized record API, uploads, provenance, doctor-signed documents |
| Health monitoring | `screens/health`, `services/healthService.js` | Manual readings stored locally | Validated measurements API, source/time metadata, device integrations |
| Emergency | `screens/emergency`, `services/emergencyService.js` | Optional location read + local demo event | Explicit consent, verified emergency workflow, delivery provider, failure/retry audit |
| Language | `context/LanguageContext.jsx` | Existing language toggle/context | Complete professional translations and RTL layout QA |
| Voice | AI chat screen | Placeholder button | Speech-to-text provider/on-device library, consent and privacy review |

## 3. Frontend architecture
- `App.jsx`: app providers and navigation container.
- `src/navigation/`: auth stack, bottom tabs, feature stack.
- `src/screens/`: screen-level UI, grouped by feature.
- `src/components/`: reusable inputs, headers, buttons and cards.
- `src/context/`: authentication and language state.
- `src/services/`: feature operations. In this build these use local storage, not HTTP.
- `src/data/`: sample/reference content. Each sample must be visibly identified and removed/replaced before real deployment.
- `src/theme.js`: central design tokens (colors, spacing, radius).
- `src/utils/`: validation and constants.

## 4. Libraries currently used
Exact versions/ranges are declared in `frontend/package.json`; use `npx expo install` for Expo-managed native packages and re-run `npx expo-doctor` after changes.
| Library | Usage in this project | Documentation |
|---|---|---|
| `expo` | React Native app runtime and Expo tooling | https://docs.expo.dev/ |
| `react`, `react-native` | Component model and native UI primitives | https://react.dev/ ; https://reactnative.dev/docs/getting-started |
| `@react-navigation/native` | Navigation container | https://reactnavigation.org/docs/getting-started/ |
| `@react-navigation/native-stack` | Stack navigation | https://reactnavigation.org/docs/native-stack-navigator/ |
| `@react-navigation/bottom-tabs` | Main patient tabs | https://reactnavigation.org/docs/bottom-tab-navigator/ |
| `@expo/vector-icons` | Consistent interface icons | https://icons.expo.fyi/ |
| `react-native-safe-area-context` | Safe-area layout | https://docs.expo.dev/versions/latest/sdk/safe-area-context/ |
| `react-native-screens` | Native navigation screen optimization | https://github.com/software-mansion/react-native-screens |
| `expo-location` | Permissioned foreground location read in emergency flow | https://docs.expo.dev/versions/latest/sdk/location/ |
| `@react-native-async-storage/async-storage` | Local non-secure persistence for this review build | https://react-native-async-storage.github.io/async-storage/ |

No third-party medical diagnosis API is called in this build. There is no backend HTTP API connection.

## 5. Future backend/API design (proposed, not implemented here)
A later backend can use Node.js + Express and MongoDB/Mongoose, with a separate Python inference service only if model deployment is approved. Suggested API contract:
| Method | Route | Purpose | Authorization |
|---|---|---|---|
| POST | `/api/auth/register` | Create patient account | Public; strict validation |
| POST | `/api/auth/login` | Verify credentials and issue access token | Public; rate-limited |
| POST | `/api/auth/refresh` | Rotate refresh token, if used | Refresh token |
| POST | `/api/auth/logout` | Revoke refresh session | Authenticated |
| GET | `/api/patients/me` | Fetch own patient profile | Patient JWT |
| PATCH | `/api/patients/me` | Update permitted profile fields | Patient JWT |
| GET | `/api/doctors` | Search approved doctors | Authenticated/public fields only |
| GET | `/api/doctors/:doctorId/availability` | Fetch available slots | Authenticated |
| POST | `/api/appointments` | Book appointment | Patient JWT |
| GET | `/api/appointments` | List own appointments | Patient JWT |
| PATCH | `/api/appointments/:id/cancel` | Cancel own appointment | Patient JWT + ownership |
| POST | `/api/health/readings` | Save manually entered reading | Patient JWT |
| GET | `/api/health/readings` | Read own readings/history | Patient JWT |
| POST | `/api/symptom-guidance/sessions` | Create guidance session | Patient JWT |
| POST | `/api/symptom-guidance/sessions/:id/messages` | Add symptom message and obtain safe guidance | Patient JWT |
| GET | `/api/records` | List authorized records | Patient JWT |
| POST | `/api/emergency-events` | Create emergency event | Patient JWT; consent/audit |

All patient-owned resources must be scoped by authenticated patient ID on the server; never trust a patient ID supplied by the mobile client. Validate inputs, rate-limit authentication and AI endpoints, avoid logging PHI, use HTTPS in deployment, store secrets only on the server, and use secure token storage on the device.

## 6. Database design proposal (future only)
Suggested collections: `patients`, `doctors`, `appointments`, `health_readings`, `medical_records`, `symptom_sessions`, `symptom_messages`, `emergency_events`, `refresh_sessions`, `audit_events`.
- `patients`: name, normalized email, phone, CNIC only if required and approved, passwordHash, demographics, allergies, conditions, emergency contacts, createdAt/updatedAt.
- `appointments`: patientId, doctorId, slot start/end, status, reason, timestamps; enforce slot conflict rules server-side.
- `health_readings`: patientId, metric, numeric value, unit, measuredAt, source (`manual`/device), enteredBy.
- `medical_records`: patientId, record type, storage reference, issuer, issuedAt, visibility/consent metadata.
- `symptom_sessions/messages`: patientId, language, user text, response version, safety flags, timestamps; define retention policy.
- `emergency_events`: patientId, location only with permission/consent, event time, delivery state, provider reference, audit trail.

Never store raw passwords. Hash with a modern password-hashing function (Argon2id or bcrypt with reviewed parameters). Encrypt sensitive fields/storage where required by the deployment threat model and applicable law.

## 7. Dataset/model boundaries
The diabetes classifier and general symptom guidance must remain separate. The Early Stage Diabetes Risk Prediction dataset (UCI repository) is a limited diabetes-risk classification dataset, not a general disease dataset and not a clinical diagnostic authority. Verify current dataset files, columns, target meaning, missingness, provenance and license before training. Record source URL, creator, license, attribution and transformations. Do not use the classifier for unrelated symptoms. Do not claim Urdu capability without evaluation. Evaluate with patient-safe validation, leakage prevention, class-wise precision/recall/F1, confusion matrix and calibration where suitable. A clinician must review safety content before any real-world use.

## 8. External services/APIs to evaluate later (not currently connected)
| Need | Candidate service/library | Intended use | Caution / cost decision |
|---|---|---|---|
| Maps/place search | Google Maps Platform or OpenStreetMap-based provider | Find nearby clinics/hospitals and map route | Compare pricing, API key restrictions, attribution and Pakistan coverage; not connected |
| SMS/voice | Twilio or a locally approved telecom provider | Send emergency notifications only after explicit design/consent | Pricing, sender-ID availability, country support and delivery guarantees must be verified |
| Push notifications | Firebase Cloud Messaging via Expo Notifications | Appointment reminders and approved alerts | Requires backend device-token management; not configured |
| Speech-to-text | Expo-compatible speech library or cloud speech provider | Voice input for English/Urdu | Test Urdu dialect accuracy, consent, retention and per-minute cost; not connected |
| Wearables | `react-native-ble-plx` or supported Health Connect integration | Read compatible device measurements | Device-specific protocols/permissions; never invent readings; not connected |
| AI inference | Self-hosted reviewed Python service or approved provider | Symptom guidance/model inference | Must not replace clinical triage; review privacy, safety, latency, cost and licensing before selection |

Do not embed secret API keys in the mobile app. Restrict public map keys by app/package signature where supported; proxy secret-bearing requests through the backend. Provider prices and terms change and must be checked before procurement.

## 9. Security, privacy and clinical safety checklist before real users
- Replace local demo authentication with server-side auth; hash passwords; secure token storage; session expiry/revocation.
- HTTPS only; secrets in server environment; least-privilege database credentials; no unrestricted database network access.
- Authorization checks for every patient record and appointment; audit sensitive access.
- Consent, privacy notice, retention/deletion process, backup and incident response.
- Data minimization: collect CNIC and location only if justified and approved.
- Clinical review of symptom content, escalation pathways, translations and emergency wording.
- Accessibility, font scaling, contrast, keyboard behavior, RTL Urdu layout, low-network/offline behavior.
- Test with synthetic data only; never use real patient records for classroom demos.

## 10. Design principles
Use a neutral light background, white cards, restrained blue/teal accent, readable typography, clear section headings, consistent iconography and empty states. Show dates/units/source for health readings. Avoid fake live metrics, fabricated appointment activity, black/purple-heavy screens, excessive gradients, and language that claims the app diagnosed the user.
