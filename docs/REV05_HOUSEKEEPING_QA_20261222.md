# REV05 — Housekeeping availability and cleaning priority

## Rules
- Manager sees Available, Assigned or Cleaning for each active, verified housekeeper, based on outstanding tasks across all dates. This is workload, not attendance or shift availability.
- Both Needs Cleaning and In Progress make the employee unavailable for a new assignment. The employee becomes available once cleaning is completed with the required photo proof, even if Manager proof review is pending.
- Assigning or reassigning to a busy employee returns conflict on the server. A transaction locks the employee row and reads their outstanding tasks, including when the queue starts empty. The existing accommodation-level active-task guard remains in effect.
- Normal/Urgent is chosen at creation or updated by Manager on an active task. Actionable urgent tasks appear first, with labels in Manager and Housekeeping views. Urgent does not override staff availability, cancel other work, or create a separate unassigned queue.
- Any pre-existing overlapping tasks are preserved; additional starts are blocked while another task is in progress. The existing proof submission, review, readiness and history workflow remains intact.
- Role authorization and task-version conflict checks remain in place. UI refreshes periodically when idle; server validation is authoritative.

## Migration and rollout
Apply `database/migrations/2026-12-22_housekeeping_task_priority.sql` to the isolated localhost database first, after the existing housekeeping schema migrations (including the active-accommodation constraint and proof schema). The additive migration defaults existing priorities to Normal and adds the workload index. No existing task is deleted or rewritten by the application changes. The reservation/payment tables are unaffected. No migration has been applied to production and no production deployment is authorized in this revision.

## Validation
- 214/214 Node automated tests passed (199 previous regressions + 15 REV05 cases).
- REV05 covers simultaneous assignments through a simulated row lock, duplicate accommodation, busy/legacy workloads, reassignment, simultaneous starts, photo gating, role authorization, priority updates and UI/source wiring.
- These tests use fake database connections rather than a running MySQL server. Chromium could not start in the development executor (browser executable missing), so actual rendered UI and full localhost/MySQL concurrency testing remain required before release.
- Final integration QA: apply the migration to an isolated copy, test simultaneous assignments from two authenticated Manager sessions, same-room conflict, urgent sorting and updates on desktop/mobile, cleanup/proof/verification and eligibility to assign the next task, pre-existing overlapping tasks, and unrelated booking/payment/report workflows.
