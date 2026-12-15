# FDA-07 Housekeeping integration audit (testing only)

- Reviewed signed Manager/Housekeeping routes, task controller, proof controller, role middleware, task UI, flexible-housekeeping migration and mocked lifecycle tests.
- Preserved routine room/cottage cleaning independent of checkout or booking availability; existing same-day assignment, outstanding backlog, active/verified assignee checks, occupied-room coordination warnings, and legacy checkout-linked occupancy gate.
- Task transitions and reassignment retain assigned-user, status and optimistic version predicates. Creation now fails closed if the required single-column unique active-accommodation index is missing (partial migration); no new schema introduced.
- Proof upload retains private MySQL storage, 2 MB limit and MIME signature checks. Reject noncanonical multipart version values before proof writes; both proof readers now enforce the stored image size limit.
- Manager verification continues to require a cleaned task, explicit photo review by the verifying Manager, and version match. History and existing private proof viewer are preserved.
- Existing Request Photo applies only to legacy cleaned tasks without proof. A rejected existing photo cannot currently be returned for resubmission; an explicit rejection/return workflow and audit retention policy require approval. Disabled staff with in-progress tasks likewise need an approved recovery workflow; existing reassignment is limited to Needs Cleaning.
- Manager auth currently defaults NULL flags to active/verified; review schema nullability and legacy compatibility in final authorization audit. No change to account policy here.
- FDA-06 regression follow-up: updated UI fixtures to represent server-authorized manual review; added negative online approval test and refreshed the expected Manager script cache version.
- No production deployment, financial writes, new automatic checkout assignment or listing changes. No new migration required by these code changes. Verify pre-existing flexible housekeeping and proof migrations on target DB. Real DB concurrency, photo rendering and browser flows remain integration QA, not covered by mocked CI.
