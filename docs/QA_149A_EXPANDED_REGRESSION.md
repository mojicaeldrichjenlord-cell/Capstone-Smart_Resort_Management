# QA-149A — expanded automated regression

The testing-branch workflow now discovers ordinary top-level backend/tests/*.test.js files automatically. At implementation there are 154 ordinary test files and one real MySQL integration suite. Previously 58 files were explicitly enumerated.

Safety boundaries:
- CI installs dependencies first. Test execution itself runs as an unprivileged user in a fresh Linux network namespace with loopback enabled and an empty inherited environment except HOME, PATH and CI. Local HTTP mocks work; no external network routes are configured. Failure to establish isolation fails the job instead of falling back.
- All *.integration.test.js files are excluded. Standalone tools (including ai-real-db-readonly-smoke.js and run-local-mysql-concurrency.js) are not discovered. Real MySQL concurrency must be run separately in the dedicated disposable localhost database described by the existing integration test.
- No production secrets, production migrations, payment captures or deployment actions are included.
- Frontend and migration changes now trigger the regression workflow on testing.
- The full TAP output is retained as a workflow artifact; the repository report includes counts and failure excerpts. A failed test run is not a successful regression.
- This is mocked/static coverage, not browser QA, live payment verification, database concurrency or live AI accuracy.

Keep stale assertions visible until evaluated against actual current requirements. Do not skip failing ordinary tests merely to get a green run.
