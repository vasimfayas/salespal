# Outlook mailbox integration — spec for Claude Code

## Goal
Clients send freight enquiries by email (body text and/or attachments: PDF, Excel, images).
Each SalesPal user connects their own Microsoft 365 / Outlook mailbox. Mail arrives in a SalesPal
Mail inbox, where the user can convert an email into an Enquiry (or link it to an existing one),
keep the attachments on the enquiry, and reply to the client from the enquiry — all through the
user's own mailbox, so everything also stays in Outlook.

## Scope override for CLAUDE.md
CLAUDE.md says not to modify schema/Prisma/API/business logic. **For this feature only**, you may:
add new Prisma models and new columns, add new API routes under `app/api/mail/**` and
`app/api/enquiries/[id]/(documents|emails)/**`, add new lib modules under `lib/mail/**`, add worker
jobs, and extend the enquiry create flow to accept the new source fields.
You must NOT change existing enquiry statuses, calculations, approval flow, permissions of existing
routes, or existing payloads beyond adding optional fields. If something else seems to need changing, STOP and ask.

## Context (read the code first)
Read CLAUDE.md, AGENTS.md, prisma/schema.prisma, lib/auth.ts, lib/roles.ts, lib/enquiries.ts,
lib/enquiry-flow.ts, lib/mailer.ts, lib/email-queue.ts, worker/, lib/nav-config.ts, and the existing
enquiry pages under app/dashboard/**/enquiries. Follow existing patterns, components, naming
(snake_case DB columns, @@map table names), and UI style. No new UI libraries.

## Microsoft Graph
- Microsoft Graph v1.0, OAuth 2.0 authorization code flow, delegated permissions.
- Scopes: `offline_access User.Read Mail.ReadWrite Mail.Send`.
- Verify endpoints against current Microsoft docs; do not guess.
- Env vars (add to the env example + README):
  `MS_CLIENT_ID, MS_CLIENT_SECRET, MS_TENANT_ID, MS_REDIRECT_URI, MAIL_TOKEN_ENCRYPTION_KEY`
  plus `MAIL_SYNC_INTERVAL_SECONDS` (default 60), `MAIL_INITIAL_SYNC_DAYS` (default 30),
  `MAIL_MAX_ATTACHMENT_MB` (default 25).
- `MS_TENANT_ID` may be a tenant GUID (production) or `common` (dev testing with any work or
  personal Microsoft account). Build the authorize/token URLs from it.
- Use plain fetch for Graph and the token endpoint (or @azure/msal-node if clearly simpler).

## Phase 0 — prerequisites
1. Check `npx prisma migrate status`. If migrations are not baselined for PostgreSQL
   (old migration_lock says mysql), STOP and tell me — I will baseline manually first.
2. All schema changes in this feature go through `npx prisma migrate dev --name <name>`. Never `db push`.
3. Create a small storage helper `lib/storage.ts` (save/read/delete/stream by key) using the local
   `uploads/` folder now, designed so S3/R2 can be swapped in later. New file handling in this feature uses it.

## Phase 1 — connect Outlook + inbox (build, then STOP for me to test)
### Schema
- `MailAccount` (`mail_accounts`): id, user_id (unique), provider ("microsoft"), email, ms_user_id,
  refresh_token_enc, access_token_enc, access_token_expires_at, inbox_delta_link, sent_delta_link,
  status (connected | error | revoked), last_synced_at, last_error, created_at, updated_at.
- `MailMessage` (`mail_messages`): id, mail_account_id, provider_message_id, internet_message_id,
  conversation_id, folder (inbox | sent), from_email, from_name, to_emails (Json), cc_emails (Json),
  subject, body_preview, received_at, is_read, has_attachments, web_link,
  status (new | converted | linked | ignored, default new), client_id?, enquiry_id?,
  handled_by_id?, handled_at?, created_at.
  Indexes: unique (mail_account_id, provider_message_id); (mail_account_id, folder, received_at desc);
  (mail_account_id, status, received_at desc); (client_id, received_at); (enquiry_id); (conversation_id).
  Postgres GIN full-text index on subject + from_email + from_name + body_preview (raw SQL in the migration).
### Lib
- `lib/mail/types.ts`: provider interface (getAuthUrl, exchangeCode, refresh, syncFolder,
  getMessageBody, listAttachments, getAttachmentStream, reply, send). Microsoft adapter in
  `lib/mail/microsoft.ts`. Design so Gmail/Zoho adapters can be added later.
- `lib/mail/crypto.ts`: AES-256-GCM encrypt/decrypt for tokens.
- Auto-refresh access tokens; always persist the rotated refresh token.
### Routes
- `GET /api/mail/connect` → redirect to Microsoft authorize URL with CSRF state bound to the session.
- `GET /api/mail/callback` → exchange code, call /me, upsert MailAccount, redirect to Mail page with toast.
- `POST /api/mail/disconnect`.
- `GET /api/mail/messages` (cursor pagination, 50/page, filters: folder, status, has_attachments, q).
- `GET /api/mail/messages/[id]` → full body (fetched from Graph on demand, sanitized) + attachment list
  (hide isInline attachments).
- `GET /api/mail/messages/[id]/attachments/[attId]` → stream the file from Graph (auth-checked,
  correct Content-Type, inline for PDF/images, download otherwise).
- Every route: the session user may only access their own MailAccount and messages.
### Worker
- Repeatable BullMQ job every MAIL_SYNC_INTERVAL_SECONDS for each connected account.
- Graph delta queries on Inbox and SentItems with `$select` of header fields + bodyPreview + webLink +
  hasAttachments; store deltaLink. First sync: only last MAIL_INITIAL_SYNC_DAYS days.
- Batch upserts. Match from/to emails against ClientContact.email and client email fields → set client_id.
- On invalid_grant / 401: status=error, last_error set, UI shows "Reconnect".
- Honour 429 Retry-After with exponential backoff. Never log tokens or bodies.
- Leave a TODO for Graph change notifications (webhooks) for production.
### UI
- New "Mail" page in the dashboard for salesman and manager roles; add to nav with an unread/new badge.
- Not connected: "Connect Outlook" card. Error: "Reconnect" banner.
- Connected: three panes — folders (Inbox, Sent) + filters (New enquiries, Converted, Has attachment,
  Unlinked); message list (sender, subject, preview, time, client badge, status badge, paperclip);
  reading pane (sanitized HTML in sandboxed iframe, attachments with preview for PDF/images,
  download for others, "Open in Outlook" using web_link). Search box. Status chip "Outlook connected · email" + Disconnect.
- Loading, empty and error states; responsive.

## Phase 2 — convert email → enquiry
### Schema
- On `Enquiry` add: `source String @default("manual")` (manual | email | whatsapp | phone | website |
  client_form), `source_ref String?` (Outlook web_link for email), `source_message_id Int?` → MailMessage.
  Index on source. Existing rows get "manual".
- `EnquiryDocument` (`enquiry_documents`), modelled on ClientDocument: id, enquiry_id, description?,
  file_name, file_path (storage key), mime_type, size_bytes, source (email | upload),
  source_message_id?, uploaded_by_id, created_at. Index enquiry_id.
### Flow
- Reading pane buttons: "Convert to enquiry", "Link to existing enquiry", "Ignore".
- Convert opens the existing enquiry create form (reuse it, do not duplicate validation) pre-filled:
  client (matched by sender email; if no match let the user pick a client or create client + contact
  inline using existing flows), enquiry_date = received date, notes = plain-text body
  (or "Details in attached file(s)" if empty), source = "email", source_ref = web_link,
  source_message_id. Show the email + attachment preview side by side with the form.
- Attachments: checkbox list (all non-inline ticked). On save, download ticked files from Graph via
  lib/storage into `uploads/enquiries/<id>/docs/`, create EnquiryDocument rows.
  Allowed: pdf, images, xls/xlsx, csv, doc/docx, zip; block executables; max MAIL_MAX_ATTACHMENT_MB; sanitize names.
- After save: MailMessage.status = converted, enquiry_id set, handled_by/at set. Prevent double conversion
  (show "Converted · <enquiry ref>" link instead).
- Link to existing: search the user's enquiries, set status=linked + enquiry_id, optionally copy attachments.
- Enquiry page: show a "Source: Email" chip with "Open original email"; add a Documents tab listing
  EnquiryDocument with preview/download and manual upload.
- Enquiry lists: add source as a column/filter.

## Phase 3 — reply + email timeline
- "Reply to client" on the enquiry page: compose dialog (To pre-filled, subject keeps the thread and
  appends the enquiry reference e.g. "[<enquiry ref>]" using the existing enquiry ID/ref helper),
  attach files from the enquiry Documents or local upload. Send via Graph reply on the source message
  (so it stays in the same Outlook thread) or sendMail when there is no source message.
  Small attachments inline, large ones via upload session.
- Record EnquiryEvent rows with action `email_in` / `email_out` (note = subject) and show an Emails
  timeline on the enquiry page.
- Sync auto-links new messages to an enquiry when conversation_id matches a linked message or the
  subject contains the enquiry reference.
- Trigger an immediate sync for the account after sending.

## Phase 4 — later (do not build now)
- "Fill from email": AI extraction of mode, from/to, weight, dimensions, DG/UN number from body + attachments.
- Shared mailbox (e.g. sales@) with assign-to-salesman.
- Graph webhooks; WhatsApp as a source.

## Performance and long-term rules
- Store headers + preview only; bodies and attachments fetched on demand (except attachments saved on conversion).
- Cursor pagination everywhere, no unbounded queries; Prisma `select` only needed fields; no N+1.
- Delta sync only, no full rescans. Worker stays a separate process from the web app.
- Nightly cleanup job: delete EmailJob / ErrorLog / sync log rows older than a configurable number of days (default 90).

## Tests (tests/*.test.ts, existing tsx runner)
Token encrypt/decrypt round trip; client matching by email; enquiry reference detection in subjects;
attachment type/size validation.

## At the end of each phase
List new env vars, migrations created, how to test manually, and any Entra app registration changes.
