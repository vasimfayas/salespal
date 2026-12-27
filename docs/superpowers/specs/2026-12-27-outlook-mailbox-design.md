# In-app Outlook mailbox: design

Date: 2026-12-27 · Status: direction approved 2026-12-27 (Outlook only) · Built after Release 1 of roles and permissions

Builds on `docs/outlook-mail-integration.md` (the base spec: models, routes, phases). That spec applies except where this
document differs.

## Why

Clients send enquiries by email. Users should read those emails in SalesPal and turn them into enquiries without copying
between two apps.

## What the user gets

1. **Phase 1:** Connect Outlook on Microsoft's sign-in page; Inbox and Sent; search; read; open attachments.
2. **Phase 2:** Convert an email to an enquiry, link it to an existing one, or ignore it.
3. **Phase 3:** Reply from SalesPal through the user's own mailbox, with an email timeline on the enquiry.

Each phase is a release the owner tests before the next one starts.

## Changes to the base spec

- **Access:** a new permission, `mail.use`, decides who gets the Mail page. Default: Manager and Salesman.
- **Database:** production runs `prisma db push`, so changes are additive in `schema.prisma`. No `migrate dev`. Search uses
  the `pg_trgm` extension the schema already enables, so no raw SQL index is needed.
- **Files:** reuse the existing uploads helpers. No new storage layer until S3/R2 is wanted.
- **Sign-in to SalesPal does not change.** Connecting Outlook is separate from the login.

## Rules

- A mailbox belongs to one user. Nobody else can open it: not managers, the super admin or leave cover.
- An email linked to an enquiry shows its subject, sender and date on that enquiry to people who can see the enquiry. The body
  and attachments stay private to the mailbox owner, except files they choose to save on the enquiry.
- Tokens are encrypted at rest (AES-256-GCM). Tokens and message bodies are never logged.
- Email HTML is sanitised and shown in a sandboxed frame; remote images are blocked until the user asks for them.
- Disconnect deletes the tokens and synced messages. Enquiries, saved files and the timeline entries stay.
- If Microsoft ends the connection, the page shows "Reconnect" and keeps what is already synced.

## Approaches considered

- **A. Sync headers and preview, fetch bodies on demand (chosen; the base spec's approach).** Gives an unread badge, client
  matching and linking to enquiries. Needs the worker.
- B. Read live from Microsoft, store nothing. Smaller, but no client matching or badge without calling Microsoft each time.
- C. IMAP. Works with more providers, but Microsoft requires OAuth for it anyway and threading is weaker.

## Non-goals

Gmail and other providers, shared mailboxes, AI filling in the enquiry, calendar and contacts.

## Needed from the owner before Phase 1 can be tested

- An app registration in Microsoft Entra: client id, client secret, tenant id and the redirect URL.
- Delegated permissions `offline_access User.Read Mail.ReadWrite Mail.Send`, with admin consent if the tenant requires it.
- `MAIL_TOKEN_ENCRYPTION_KEY` set on both the web app and the worker.
