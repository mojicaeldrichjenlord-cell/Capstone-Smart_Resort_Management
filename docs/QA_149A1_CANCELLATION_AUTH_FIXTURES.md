# QA-149A.1 — cancellation and registration fixture reconciliation
Baseline expanded regression: 1493 passed, 56 failed (run 46822282036).
This batch addresses 14 baseline failures across five test files without changing runtime application code.
- Admin operation boundary tests: model the current reservation schedule SELECT and the historical check-in predicate; preserve the original financial-field and concurrent-write assertions. Add past/missing schedule denial for both endpoints.
- Registration session test: execute the actual account-session helper with a server-issued signed test token, synthetic browser storage and crypto. Keep no-token and replay denial assertions; verify script loading order rather than an obsolete cache version.
- OTP form test: supply sessionStorage for pending verification and assert the stored email. Password UI test: assert current session helper delegation and session-only bearer storage.
- Seed safety test: model the current inventory busy guard; add denial test for an already busy inventory.
No application rules, security checks, live services, or database records changed. Full expanded regression must run again. Other failures remain open and must be reviewed independently.
