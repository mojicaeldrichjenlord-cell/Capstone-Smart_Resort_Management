# Production OCR runtime preparation (QA branch only)

This prepares the reviewed backend for Render's Docker runtime without changing
Render settings, deploying the service, running migrations or contacting Aiven,
PayPal, Brevo or AI providers. The existing production service continues to use
its current native Node runtime and main commit until explicit release approval.

## Container

- Build context: `backend/`; Dockerfile: `backend/Dockerfile` in repository terms.
- Node 22 on Debian Bookworm, npm lockfile installation (production dependencies),
  native Tesseract CLI with English language data, non-root node user.
- The runtime defaults to `ID_OCR_BINARY=/usr/bin/tesseract` and
  `OMP_THREAD_LIMIT=1` to limit OCR CPU threads. Render's `PORT` overrides
  the Docker default of 10000. The production command remains `node server.js`;
  the local Windows QA command remains `npm start` outside Docker.
- Allowlisted build context and explicit COPY instructions exclude local .env,
  uploads, database dumps, tests, repository metadata, and migration files.
  Existing legacy uploads were not tracked; durable MySQL-backed media is unchanged.
- Runtime secrets are never embedded in the image. The Render environment will
  need a separate generated stable DISCOUNT_ID_HMAC_SECRET (minimum 32 characters).
  Verify PAYPAL_WEBHOOK_ID, provider modes and DB settings during the approved release.
- No automatic migration, backend/provider calls during build or new production services.

## QA evidence

The QA-only workflow `.github/workflows/final-defense-docker-ocr.yml` builds the
production Dockerfile on linux/amd64, then checks that the user is non-root,
English tessdata is available, and runs the actual OCR service using generated
plain-text stimuli marked SYNTHETIC QA ONLY. It exercises six distinct recognized
IDs (3 Senior and 3 PWD), exact hashed identity matches and signed claims,
duplicate rejection, readable non-ID front/back diagnostics, blurry front,
mismatched front/back, and missing executable classification.

The OCR run uses `--network none`, read-only container filesystem, read-only
synthetic fixtures and a 512 MB / 0.5 CPU limit. No real IDs or cloud credentials
are permitted. A distinct network-isolated process verifies that the existing
production CMD starts and responds on the expected port; the dummy DB on closed
loopback port 1 is deliberately unavailable, so this is import/startup verification,
not a live database or provider test. Hold and email workers are disabled.
Ordinary regression and isolated concurrency workflows still run separately.

## Before actual deployment

1. Verify all three CI jobs passed at the exact accepted QA commit; target Render
   service and branch are unchanged by this preparation.
2. Review the Render runtime settings and Dockerfile/context relative to its root
   directory before changing them; plan a tested rollback to the existing native
   service/commit. Never expose cloud credentials in a build.
3. Verify production DB_NAME and Aiven schema metadata; take a fresh verified
   backup; review migration ordering and apply only with explicit approval.
   Do not execute the existing local-only migration runner against Aiven.
4. Configure the required runtime-only secrets/provider modes without overwriting
   unrelated values, then coordinate backend and frontend release.
5. Smoke-test the actual domain with synthetic test IDs and controlled payment/email
   test accounts, not real ID data or uncontrolled financial transactions.

The test verifies text recognition and category, not official ID authenticity.
No change to the existing OCR parser, application source, pricing, payment,
or reservation rules is necessary for this container preparation.
