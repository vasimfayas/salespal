# Quote options, multi-mode enquiries and client quotations — design

Date: 2026-12-05 · Status: awaiting approval

## Why

Sales teams price one enquiry several ways: through different agents, different carriers through the same agent
(Qatar Airways vs Etihad), and sometimes different transport modes (Sea and Air) because the client asked for both.
Today every price must belong to an agent, an enquiry has exactly one mode, and there is no way to send prices to the
client. The goal is to quote freely, keep the alternatives side by side on one enquiry, and let the client pick.

## Goals

1. **Options.** A price is an *Option*: a set of charge lines (label, cost, selling) with its own totals and profit.
   Options are listed under their agent, several per agent, numbered "Option 1, 2…" per agent. The agent is optional
   ("No agent yet") and can be assigned later. Any one option can be used as the enquiry's quote.
2. **Multi-mode.** An enquiry keeps one *main* mode (exactly as today) plus *extra modes*, each with its own route
   (from / to), job ref and equipment. Each option is tagged with a mode. Using an option of another mode switches the
   enquiry to that mode (main ↔ extra swap) — option (a): the enquiry's figures are always the one option in use.
3. **Client quotation.** The salesperson ticks options and sends them to the client: an email with a link to a page
   where the client accepts one option, plus a PDF attached and downloadable (for WhatsApp). The client sees mode,
   route, equipment and **each line with its selling price** and the total — never cost, profit or agent.

## Non-goals

- Auto-confirming when the client accepts (a person always confirms).
- Currency conversion; amounts stay plain numbers, the currency is a label chosen when sending.
- Extra modes on the quick enquiry or on the form the client fills in.
- Reports / targets split by extra mode (they keep using the enquiry's main mode and quoted figures).

## Anti-goals (failure even if it works)

- A client ever seeing cost, profit or agent names.
- Targets, approvals or confirm/order behaviour changing for enquiries that don't use the new features.
- Any existing enquiry, quote option or order changing or breaking on deploy.

## Constraints

- Live production data. Schema changes are additive only (new tables, new nullable columns, one NOT NULL dropped).
  Coolify runs `prisma db push` after deploy; no backfill is required (null means "the main mode").
- Performance: no N+1. The list query gets the extra modes and the latest client quote via the existing include
  (small, indexed by `enquiry_id`).
- Follow existing patterns: token links (agent quote, client form), email queue + per-company templates, `pdf-lib`
  (as `lib/enquiry-form-pdf.ts`), `parseEnquiryDetails` validation, `applyEnquiryAction` for stage moves.

## Approaches considered

- **A. Main mode + extra modes (chosen).** Enquiry stays single-mode for every existing reader; extra modes live in a
  new table; options carry a mode; using another mode's option swaps. Zero behaviour change for existing screens.
- B. Every enquiry becomes a set of mode legs. Cleanest model but needs a data migration and a rewrite of every
  reader of `enquiry.mode / from / to` (lists, reports, orders, PDFs, emails, targets). Rejected: high risk, same UX.
- C. Extra modes as JSON on the enquiry. Smallest schema, but weak validation and options would point at array
  positions. Rejected.

For sending to the client: email link to accept, PDF, or both — **both chosen**.
For the quote while several modes are priced: (a) one option is the quote, the client's other choice is applied by a
requote — **chosen**; (b) both count — rejected (changes targets and approvals).

## Data model (all additive)

- `EnquiryQuoteOption`
  - `agent_name` becomes nullable (no agent yet). `agent_id` is already nullable.
  - `mode String?` — the mode this option prices. Null on existing rows = the enquiry's main mode.
- New `EnquiryModeOption` (`enquiry_mode_options`) — an extra mode of an enquiry:
  `id, enquiry_id (cascade), mode, from, to, job_ref, service_type?, containers Json?, reefer_temp Decimal(4,1)?,
  gauge?, truck_type?, created_at, updated_at`, `@@unique([enquiry_id, mode])`.
- `EnquiryAgentRequest.mode String?` — which mode the agent was asked to price (null = main).
- New `ClientQuote` (`client_quotes`): `id, enquiry_id (cascade, indexed), token @unique, email, currency, valid_until
  Date, options Json, pdf_path?, sent_by_id, sent_at, accepted_option_id Int?, accepted_at?, superseded_at?`.
  `options` is a snapshot `[{ option_id, number, mode, from, to, equipment, lines: [{label, selling}], total }]` so
  later edits never change what the client saw. No cost is ever stored in it.
- `EmailJob.attachment_path String?` — a file under uploads attached by the worker (the client quote PDF).
- Email template key `client_quote` (added to `EMAIL_TEMPLATE_KEYS`, default wording, `{{link}}`-style placeholders
  like the others).

## Behaviour

### Options (quote dialog, `AgentQuotes.tsx`)
- Grouped by agent (top agents first, then name), then a "No agent yet" group. Within an agent, options are numbered
  by creation order. "+ Add option" per agent, "+ Add agent", "+ Add option without agent".
- Option editor: agent (optional select), mode (main + extra modes; defaults to main), charge lines (existing
  `QuoteLinesField`). Totals: cost, selling, profit per option.
- "Use this option" → existing stage action (`quote` / `requote` with `option_id`). Delete stays blocked for the option
  in use. Operations keep their current access.
- API: `parseQuoteOption` accepts a missing / empty `agent_id` (stores null agent and null name) and an optional
  `mode` that must be the main mode or one of the extra modes.

### Extra modes (enquiry form, detail, lists)
- Form: an "Also quote" section after Route: "+ Add mode" (only modes not already used). Each card: mode, From / To
  (`LocationPicker` for that mode, home-port autofill via `useHomeRoute`), job ref (that mode's codes, clearance-only
  switch as in the main form), equipment (sea: container chips / LCL / RO-RO / break bulk, reefer temps, gauge;
  land: truck type; air: none). Remove button.
- Validation reuses the main rules: the mode-specific part of `parseEnquiryDetails` is factored into one function used
  for the main mode and each extra mode. The main mode may not equal an extra mode. Max 2 extra modes (sea/air/land).
- Saved with the enquiry (`extra_modes` in POST / PATCH `enquiries`); PATCH replaces the set (upsert by mode, delete
  removed ones) in the same transaction and logs "extra modes" in the edit event when changed.
- Detail sheet: "Also quoting" section per extra mode. Lists: a "+ Air" chip next to the mode.

### Send to agent
- The dialog gets a mode picker (main + extras). The email, agent suggestions and the agent's link page use that
  mode's route, job ref and equipment; the request stores `mode`. Cargo (dimensions, weight, pieces) is shared.

### Using an option of another mode (the swap)
In `applyEnquiryAction` quote / requote, when `option.mode` is set and differs from `enquiry.mode`, in the same
transaction:
1. Set `mode = old main mode` on this enquiry's options and agent requests that have `mode = null`.
2. Load the extra mode row for `option.mode` (missing → 409 "That mode was removed from the enquiry").
3. Write the old main mode's route / job ref / equipment into an extra mode row for the old mode; delete the row for
   the new mode; set the enquiry's `mode, from, to, job_ref, service_type, containers, reefer_temp, gauge, truck_type`
   from it; recompute `chargeable_weight` with `cargoTotals` for the new mode (typed volumetric weight is kept).
4. Log event `mode_switched` ("Switched to Air from Sea"), then quote as today (approval data uses the new mode).
Confirm, orders, targets and approvals need no change.

### Client quotation
- "Send quote to client" (sales roles 1, 2, 3; enquiry `quoted` or `revision_requested`). Dialog: tick options
  (default: the one in use), currency (default QAR, list `currencyTypes`), valid until (default +14 days), email
  (default the client's contact email), editable subject / body from the `client_quote` template.
  Buttons: "Send email + PDF" and "Download PDF only" (download does not create a record or link).
- Send: create `ClientQuote` with snapshot + token, mark earlier open quotes of the enquiry `superseded_at`,
  generate the PDF (company logo, client, ref, validity, per option: mode, route, equipment, lines with selling,
  total, currency) into `uploads/enquiries/<id>/quotes/`, queue the email with the link and the PDF attached, log event
  `quote_sent_to_client`.
- Public page `/quote/<token>` (no login): the snapshot, radio per option, "Accept selected option". Expired,
  superseded or already-accepted links show a clear message. POST `/api/client-quote/<token>` is rate limited like the
  other public endpoints, accepts once, records `accepted_option_id / accepted_at`, logs event `client_accepted`
  ("Client chose Option 2 (Sea)") and notes the enquiry's follow-up task.
- The enquiry list and detail show "Client chose Option 2 · Sea" from the latest accepted client quote. The
  salesperson requotes with it if it isn't the option in use, then confirms.

## Delivery order

Three parts, each releasable on its own:
1. Options (agent optional, several per agent, numbering, "Option" wording).
2. Extra modes + mode on options + send-to-agent mode + swap.
3. Client quotation (email + link + PDF).

## Left to the builder (calls made, marked so they can be checked)

- Wording "Option", "Also quote", "No agent yet". (my call)
- Default validity 14 days and currency QAR. (my call)
- Max 2 extra modes, because there are only 3 modes. (my call)
- Download-only PDF creates no record. (my call)
- An extra mode that options are tagged with can't be removed from the form ("Delete its options first"), so a
  swap never points at a missing mode. (my call)
- A new option for an agent who replied to a rate request defaults to that request's mode (as the reply cost already
  prefills the first line). (my call)
- Exact layout of the client page and PDF, following the existing enquiry PDF / client form styling.
- Update `docs/ARCHITECTURE.md` (schema, routes, flows) in each part.
