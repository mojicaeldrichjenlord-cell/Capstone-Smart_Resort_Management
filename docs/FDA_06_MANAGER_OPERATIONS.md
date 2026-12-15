# FDA-06 Manager operations audit
- All manager routes are behind signed Manager authentication, current account role/status/verification and password credential check. Financial report amounts, staff account administration, Front Desk check-in/out and payment mutations are not exposed by manager routes.
- Manager accommodation updates whitelist listing status and rates, compare expected values, and use a guarded update.
- Manager reservation review previously allowed pending online PayPal bookings to be approved or rejected outside verified payment confirmation. Now mirrors existing Admin online PayPal restriction, also checks historical check-in, and enforces both predicates in the guarded UPDATE. Manager UI uses server eligibility instead of just pending status. Existing eligible manual review remains available.
- Manager operational reports count bookings by creation date, not stay dates or revenue. Existing first-item reservation display and search and listing limit are retained; not a complete multi-item itinerary. Manager report grouping uses the database session clock; timezone alignment should be confirmed against actual stored timestamps in integration QA.
- Manager housekeeping endpoints remain under Manager guard; deeper task/proof state-machine review in FDA-07.
- Corrected older FDA-05 test expectations for Manila day conversion (no rollback of code).
- No migration or production change. Mocked CI and actual database/browser testing remain separate.
