# REV-02 — Customer conversation history and Staff assistance

## Behavior
- A signed-in customer can send messages through the existing AI Assistant, see saved conversations, request Front Desk assistance, return to AI, and start a new conversation (the previous one becomes read-only). Public landing-page chat remains anonymous and page-local; old browser-only transcripts are not imported.
- Front Desk: Conversations inbox, status filtering, customer/thread search on loaded rows, history, queue takeover, assigned Staff replies, release, explicit transfer, return to AI. Only the assigned Front Desk account can reply. Manager and Admin can monitor the transcripts without replying. Housekeeping has no access.
- Staff takeover/waiting state pauses Gemini; the AI generation lease and reply finalizer prevent a late response from appearing after a handoff or a new chat. Staff content remains in the transcript but is not sent as AI context after resumption. Reply sender identity is derived server-side from signed credentials, not the client.
- Existing chatbot voice input uses the same send pipeline. Existing catalog, booking actions, signed speech/read-aloud remain in place. Polling approximately every four seconds while visible; not a push notification.
- Chat text is stored in the new history tables. Rich accommodation cards and booking previews remain same-tab UI artifacts, not historical cross-device booking records. Previous signed-in browser-only history is not migrated. Customer account deletion cascades to chat history; manual refund processes unchanged.
- No external chat delivery, automatic escalation, guaranteed staff response time, or automatic transcript retention/purge for existing accounts. Access is limited to signed-in customers' own chats and authorized roles, with clear privacy notice; do not send ID details, passwords or payment-card information via conversation.

## Isolated migration and QA
Apply `database/migrations/2026-12-22_ai_conversations.sql` to a backed-up, isolated MySQL development database after preceding revision migrations. Confirm the users table ID type matches `INT` and that the existing user display-name field is `fullname`. No production migration/deployment performed. Do not use production PayPal, production database, or actual customer ID images for this QA.

1. Run backend with isolated test database and local frontend, create synthetic Customer A / B, Front Desk A / B, Manager, Admin and Housekeeping accounts.
2. Send text and voice as Customer A; verify the AI history, source labels, pricing guide and booking actions, reload and check other device/tab.
3. Request Staff; verify Front Desk queue and reply. Test another Front Desk cannot reply before explicit transfer. Customer B cannot read A. Manager/Admin monitor, Housekeeping denied. Return to AI and verify no staff-mode AI reply.
4. Test AI pending response during a concurrent takeover and then AI resume; test duplicate send/network retry and New Chat archive. Confirm paging, old history, phone layout, keyboard and dark/light appearance.
5. Re-test REV01 booking/payment/ID claims, manual discounts, previous role modules, and verify receipt and reports revisions later against the final linked DB.

Automated development verification: 180/180 local isolated Node tests, including 13 REV02 service/controller/source tests and 167 earlier regression tests. The service tests use a SQL-shaped in-memory adapter; no real MySQL migration, actual signed browser multi-role session, or production write/payment occurred. Actual MySQL transaction locking and complete end-to-end QA remain outstanding.
