# AI Roadmap 01–12 — release candidate QA

Branch: testing. Date: 2026-12-09 (Philippine time).

## Automated evidence before asset cache refresh
- Source commit: faac6f22218743ba8df5a56615e0c94ee851df66
- GitHub Actions run: 48102436537
- 184 ordinary test files; 1,806 passed, zero failures, skips or cancellations.
- Network-isolated mocked suite. Real DB integrations, microphone recordings and live provider calls are not covered by this result.
- Final asset version: 20261209-ai-roadmap12. All eight chatbot pages use the same updated version. Matching baseline assertions updated; no application functionality is removed from the test baseline.
- Final post-refresh regression must pass before production merge.

## Manual acceptance (pending — do not mark passed without observing)
Use fresh chat between scenarios unless a follow-up is specified. Use current listed rates and actual availability; sample values are not production fixtures. Do not submit payments or create real reservations solely to test chatbot links.

| ID | Scenario | Expected | Result |
|---|---|---|---|
| AI12-01 | Landing chatbot, normal and maximized | Opens, sends, closes; no console/network error; login required for booking | Pending |
| AI12-02 | Misspelled accommodation query; pricing FAQ | Unique compact types; no test listing; collapsible guide on general rates | Pending |
| AI12-03 | Ask for 7 guests overnight, budget 5k; unrelated resort FAQ; ask budget again | Retains relevant guests, slot and budget | Pending |
| AI12-04 | Ask parking, outside food and beach hours in one message | All recognized FAQs answered; one relevant follow-up | Pending |
| AI12-05 | Ask pool depth; accept offer | Correct 3 ft kiddie pool and 5–8 ft main pool; correct follow-up topic | Pending |
| AI12-06 | Change 7 to 10 guests, then change budget or accommodation type | New search reflects correction; no stale room/date result | Pending |
| AI12-07 | Ask about unknown service and unverified rates/booking confirmation | No invented facts or confirmation; appropriate qualification | Pending |
| AI12-08 | Accommodation budget with guest count and stay schedule | Listed matching rates and capacities; entrance separate | Pending |
| AI12-09 | Request unavailable named unit on a known blocked date | Only checked alternatives, exact per-card date and slot; no booking button for unavailable/unknown cards | Pending |
| AI12-10 | Compare two existing units | Correct side-by-side rates/capacity; expand amenities; gallery; individual Ask/Book links | Pending |
| AI12-11 | Open summary on dated and budget previews | Correct per-card rate × duration; 50% PayPal and 50% cash; entrance separate; no reservation created | Pending |
| AI12-12 | Book This on second preview and on alternative date | Exact ID, date, schedule, duration, guests where supplied; secure form validates again | Pending |
| AI12-13 | Guest clicks Book on landing and logs in as customer | Correct selected accommodation reaches booking page; no unauthenticated reservation | Pending |
| AI12-14 | Click contextual quick replies; type draft first; send | One normal chat turn, old chips gone, draft retained; no direct payment | Pending |
| AI12-15 | Reload chat; new chat | Restored cards usable; new chat clears history/context | Pending |
| AI12-16 | Desktop and mobile in light/dark, normal/maximized | Compact cards, usable comparison and summary, no unintended overflow; catalog pagination/swipe works | Pending |
| AI12-17 | Dictate English, Filipino and Taglish including accommodation name, number, negation and date | Editable transcript; no unexpected autosend in dictation | Pending |
| AI12-18 | Blessica live conversation, interrupt and stop | One turn per utterance, accurate spoken reply, no old callbacks; honest fallback if cloud unavailable | Pending |
| AI12-19 | Verify booking and payment policy FAQ | Online 50% PayPal, remaining 50% cash at Front Desk; entrance separate; mandatory accommodation | Pending |
| AI12-20 | Post-approval domain smoke test | Same release on frontend and backend, no new errors, real voice smoke, no actual payment without approval | Pending |

## Release gate
1. Final automated suite passes on cache-refresh commit or its unchanged report-only descendant.
2. Local browser/microphone checks pass; record observed results and any defects.
3. Explicit production approval before merging testing into main.
4. Confirm Vercel and Render use the merged commit and then repeat live smoke checks.

No real transaction or production deployment is authorized by this checklist.
