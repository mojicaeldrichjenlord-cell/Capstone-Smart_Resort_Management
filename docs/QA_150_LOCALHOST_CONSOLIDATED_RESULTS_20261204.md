# QA-150 — Consolidated localhost browser QA result

Reported by project owner/tester on 2026-12-04 (Asia/Manila).
Environment: localhost, as reported. Expected restore-test schema arvic_restore_test_20261020; exact schema identity, browser/device, transaction evidence and tested git HEAD were not independently recorded with the submission. Latest regression source at recording: abf2a84bd84f08ef9a6ebd658dde8a9e4828f3bb (UI-149G), 1593/1593 isolated automated tests passed, 160 files.

| Module | Reported PASS | Planned observations |
|---|---:|---:|
| Customer Booking Page | 22 | 22 |
| Customer My Bookings and Profile | 12 | 12 |
| Front Desk Dashboard and Manual Reservation | 22 | 22 |
| Front Desk Guests Inside and Operations | 20 | 20 |
| Admin | 23 | 23 |
| Manager | 13 | 13 |
| Housekeeping | 13 | 13 |
| AI Chatbot Local Features | 10 | 10 |
| All Roles Responsive UI/UX | 12 | 12 |
| Cross-role Integration and Final Local Checks | 13 | 13 |
| Total | 160 | 160 |

No failures or unchecked observations reported. These are owner-reported browser observations, not independently reproduced tests. Some overlap earlier 95 PASS observations, and neither set maps one-to-one to the 86 master cases. Do not add counts to claim unique tests. Conditional local payment/collection checks were marked PASS by the owner; exact execution method and receipt evidence remain unspecified, and no actual provider payment or delivery is certified.

Remaining gates: server-side role and ownership authorization with controlled fixtures; gated real local MariaDB concurrency for Front Desk add-ons; separate initial-booking concurrency and online/manual race verification; isolated PayPal idempotency and failure/reconciliation tests as appropriate; hosted OTP, Sandbox payment and live AI verification with isolated/approved test records; final regression at release revision, production environment verification and owner approval. Never run disposable-schema integration on Aiven; see QA_150_MASTER_CHECKLIST.md. No deployment authorized by this report.