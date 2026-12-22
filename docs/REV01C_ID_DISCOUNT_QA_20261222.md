# REV-01C — Online entrance ID discount, revision branch only

## Approved flow
- 50% online accommodation downpayment: no upload; manual entrance adjustments at Front Desk continue.
- Full payment: accommodation plus first-day estimated entrance, minus 20% of the entrance rate per recognized chargeable Senior/PWD guest. Complimentary entrance is deducted from guest count first. Children remain eligible for onsite manual adjustment only.
- Optional front/back JPG/PNG, max 3 MB and 12 megapixels per image; consent required. Both must be readable distinct images. Printed Senior Citizen/PWD keywords, name, ID number and date of birth are extracted using local Tesseract, not a cloud LLM. Missing, unclear or conflicting details trigger a retry prompt. If the scanner is unavailable, proceed without an online discount and request onsite adjustment.
- Signed claims are scoped to the authenticated customer and expire after 15 minutes before reservation creation. Claims are verified and consumed with the reservation in a single transaction. The server computes all money; PayPal uses the stored net amount. Reopening an existing pending checkout does not require rescanning.
- One claim per normalized name + birthdate and per ID type + number on a reservation. Identical claims cannot be replayed across reservations. A separate reservation may receive a new legitimate discount claim.
- Front Desk retains its manual module. For bookings with online claims, the previously recognized quantities are locked, subject to the current chargeable capacity. Additional manual guests require name/date of birth and ID number if applicable to compare with the online claim fingerprints. These details are not retained. Enter ALL additional eligible identities again when editing the total. The general verification note must not contain personal ID details. Existing reservations with no online claims retain their count-based workflow.

## Data protection and limitations
The OCR photos are processed in memory and are not intentionally persisted or sent to external AI APIs. Only categories and keyed identity fingerprints are persisted; fingerprints are pseudonymous personal data and still need access controls. The server must retain the same protected HMAC secret because changing it breaks future matching against previously saved fingerprints. Do not share customer IDs in testing or application logs.
OCR and keyword recognition do not establish the legal validity of an ID, detect all forged or altered documents, verify eligibility with government records, or reliably detect every spelling/date variation or OCR error. The scanner checks mismatched extracted fields when present; it cannot establish that every back image truly belongs to the same card. Required printed fields must be legible. Ambiguous numeric dates use month/day/year by default. Identity matching can produce false negatives or positives with OCR errors, differing name variants, or shared names and dates of birth. No official registry or manual upload-review queue is integrated.

## Local testing
- Apply the following migrations in order to an isolated database copy (never directly to the live database for this phase):
  1. 2026-12-22_version_entrance_discount_policy.sql
  2. 2026-12-22_online_full_payment_intent.sql
  3. 2026-12-22_online_entrance_id_claims.sql
- Install Tesseract with English language data on the backend host. Verify with tesseract --version and tesseract --list-langs. Optional ID_OCR_BINARY server configuration can point to the installed executable.
- Configure DISCOUNT_ID_HMAC_SECRET as a persistent, random secret of at least 32 characters. Never commit it. The optional scanner gracefully reports unavailable if the secret or OCR engine is missing.
- 107/107 isolated Node regression tests passed, plus actual Tesseract 5.5 OCR on synthetic Senior and PWD text images. No actual ID photos, live PayPal payment, or production database writes used in this phase.
- Real MySQL migration, integrated localhost booking-to-capture flow, browser UI across devices, same-person cross-type photo test, expiry and Front Desk onsite settlement need final end-to-end QA. Test a canceled/expired full reservation and review report inclusion.
- Verify production backend can provide Tesseract and persistent config before deployment. Review ID processing notice and retention policy, server upload limits, access control, rate limits, and receipt/report alignment as part of release QA.

## Pending
Public policy/AI pricing alignment, full/discounted receipt in REV-03 (actual PayPal demo capture versus original calculated price clearly distinguished), report updates in REV-04, integrated QA, paper and diagrams. No merge to main or deployment until explicitly approved after testing.
