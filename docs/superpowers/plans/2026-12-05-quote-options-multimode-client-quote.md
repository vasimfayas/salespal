# Quote options, multi-mode enquiries and client quotations — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Let sales quote freely in agent-grouped "Options" (agent optional), price extra transport modes on one enquiry, and send chosen options to the client by email link + PDF.

**Architecture:** Additive Prisma changes only. Pure, unit-tested helpers in `lib/` carry the logic (option grouping, mode parsing, mode swap, client snapshot, link checks); routes and components call them. Existing flows (`applyEnquiryAction`, send-to-agent, email queue, token links) are extended, not replaced.

**Tech Stack:** Next.js 16 (app router), Prisma 6 / PostgreSQL, React 19, Tailwind, `pdf-lib`, BullMQ email queue, `node:test` via `npm test` (`tsx --test tests/*.test.ts`, no DB in tests).

**Spec:** `docs/superpowers/specs/2026-12-05-quote-options-multimode-client-quote-design.md`

## Global Constraints

- Schema changes additive only: new tables, new nullable columns, `EnquiryQuoteOption.agent_name` → nullable. No backfill; `mode = null` means "the enquiry's main mode".
- After every schema edit: `npx prisma db push` (local DB only) and restart the dev server (stale Prisma client otherwise).
- The client must never see cost, profit or agent names (page, PDF, email, snapshot JSON).
- Confirm, orders, targets and approval maths must not change.
- UI words: "Option" (numbered per agent: "Option 1"), "No agent yet", "Also quote", "Use this option".
- Client quote defaults: currency `QAR` (from `currencyTypes` in `types/shipping-rate.ts`), valid until today + 14 days.
- Max 2 extra modes per enquiry; an extra mode may not equal the main mode.
- Public endpoints rate limited like `app/api/agent-quote/[token]/route.ts` (`allowAttempt`, 20 per 10 min per IP).
- Each part ends with: `npx tsc --noEmit`, `npx eslint <changed files>`, `npm test`, `graphify update .`, `docs/ARCHITECTURE.md` updated, patch/minor release per the version policy (ask before committing).

## Review Focus

1. Cost leaking to the client through the snapshot JSON or PDF — expect only label + selling per line. Test in Task 9.
2. Options/agent requests saved before Part 2 (`mode = null`) after a mode swap — expect them to stay attached to the old main mode, not jump to the new one. Test in Task 8.
3. Client accepting twice, after expiry, or on a link replaced by a newer send — expect a clear refusal and no second record. Test in Task 12.
4. Removing an extra mode that options are tagged with — expect a 400 "Delete its options first" and nothing saved. Test in Task 4.
5. An option with no agent used as the quote — expect the history note "Quote from Option 2 (no agent)" instead of "Quote from null". Test in Task 2.

---

## Part 1 — Options

### Task 1: Agent optional on quote options

**Files:**
- Modify: `prisma/schema.prisma` (`EnquiryQuoteOption.agent_name` → `String?`, doc line "Null = no agent yet")
- Modify: `lib/quote-options.ts` (`parseQuoteOption`)
- Create: `lib/quote-option-agent.ts`
- Test: `tests/quote-options.test.ts`

**Interfaces:**
- Produces: `readOptionAgentId(value: unknown): number | null | "invalid"` — `undefined | null | ""` → `null`; a positive integer (number or numeric string) → that number; anything else → `"invalid"`.
- Produces: `parseQuoteOption(body, orgId, currentAgentId?)` now returns `data.agent_id: number | null`, `data.agent_name: string | null`; error only for `"invalid"` or an agent not linked to the company.

- [ ] **Step 1: Write the failing test** `readOptionAgentId`: `assert.equal(readOptionAgentId(undefined), null)`, `("")→null`, `(null)→null`, `(7)→7`, `("7")→7`, `(0)→"invalid"`, `("x")→"invalid"`, `(1.5)→"invalid"`.
- [ ] **Step 2:** `npm test` → FAIL (module not found).
- [ ] **Step 3:** Implement `readOptionAgentId`; use it in `parseQuoteOption` (skip the agent lookup when null).
- [ ] **Step 4:** Schema edit, `npx prisma db push`; `types/enquiry.ts` `quote_options[].agent` becomes `string | null`; the quote note in `lib/enquiry-flow.ts` uses `option.agent_name ?? "no agent"` for now (Task 2 replaces it). `npm test` → PASS, `npx tsc --noEmit` clean.

### Task 2: Grouped, numbered options in the quote dialog

**Files:**
- Create: `lib/quote-option-groups.ts`
- Modify: `lib/enquiries.ts:135-143`, `lib/enquiry-flow.ts` (quote note), `components/enquiries/AgentQuotes.tsx`
- Test: `tests/quote-options.test.ts`

**Interfaces:**
- Consumes: Task 1.
- Produces:
  - `type OptionGroup<T> = { agentId: number | null; agent: string | null; options: (T & { number: number })[] }`
  - `groupOptions<T extends { id: number; agent_id: number | null; agent: string | null }>(options: T[], agentOrder: number[]): OptionGroup<T>[]` — input is already in creation order; groups ordered by `agentOrder` (index of agent id; unknown agents after, by name), "No agent yet" (`agentId: null`) last; `number` is 1-based within the group.
  - `optionTitle(o: { agent: string | null; number?: number }): string` — `"Agent A · Option 2"`, `"Option 2 (no agent)"`, `"Option (no agent)"` without a number.

- [ ] **Step 1: Write the failing tests**
  - `groupOptions` with options `[{id:1,agent_id:5,agent:"B"},{id:2,agent_id:null,agent:null},{id:3,agent_id:4,agent:"A"},{id:4,agent_id:5,agent:"B"}]`, order `[4,5]` → groups `A[3#1]`, `B[1#1,4#2]`, `null[2#1]`.
  - `optionTitle({agent:null, number:2}) === "Option 2 (no agent)"`; `optionTitle({agent:"Gulf", number:1}) === "Gulf · Option 1"`.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement helpers. In `enquiry-flow.ts` the quote note becomes `` `Quote from ${optionTitle({ agent: option.agent_name })}` `` (agent name when present).
- [ ] **Step 4:** Rework `AgentQuotes.tsx`: render `groupOptions(options, agents order)`; per group header (agent name or "No agent yet"); per option card title "Option N"; buttons "+ Add option" in each agent group, "+ Add agent" (opens editor with agent select), "+ Add option without agent"; agent `<select>` not `required`, first entry "No agent yet"; save button "Save option"; "Use this option". Success toast uses `optionTitle`.
- [ ] **Step 5:** `npm test`, `npx tsc --noEmit`, eslint → clean. Manual: create option without agent, use it as quote, assign agent later, add 2 options under one agent.
- [ ] **Step 6:** Docs (`ARCHITECTURE.md` quote options row), `graphify update .`, ask to release Part 1.

---

## Part 2 — Extra modes

### Task 3: Mode-specific parsing shared by main and extra modes

**Files:**
- Modify: `lib/enquiry-fields.ts`
- Test: `tests/enquiry-modes.test.ts`

**Interfaces:**
- Produces:
  - `type ModeDetails = { mode: string; from: string; to: string; job_ref: string; service_type: string | null; containers: ContainerCount[] | null; reefer_temp: number | null; gauge: string | null; truck_type: string | null }`
  - `parseModeDetails(body: Record<string, unknown>): { data: ModeDetails } | { error: string }` — exactly today's rules for mode, from/to, job_ref, sea containers/service type/reefer/gauge, land truck type (moved out of `parseEnquiryDetails`, which now calls it).
  - `parseExtraModes(value: unknown, mainMode: string): { data: ModeDetails[] } | { error: string }` — `undefined/null` → `[]`; array of ≤ 2; each via `parseModeDetails`; error `"Air is already the main mode"` / `"Air is listed twice"` (mode titled).

- [ ] **Step 1: Failing tests:** existing `tests/enquiry-containers.test.ts` still passes unchanged; `parseExtraModes([{mode:"air",from:"PEK",to:"HIA",job_ref:"AIGN"}], "sea")` → one air row with `service_type:null`; `parseExtraModes([{mode:"sea",...}], "sea")` → error contains "main mode"; three entries → error; a sea extra with `containers:[{type:"40rf",qty:1}]` and no temps → reefer error.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Extract and implement. `EnquiryDetails` gains `extra_modes: ModeDetails[]` (not written by `enquiryDetailsData`; saved separately in Task 4).
- [ ] **Step 4:** `npm test` → PASS.

### Task 4: Store extra modes

**Files:**
- Modify: `prisma/schema.prisma` (new `EnquiryModeOption` per spec, relation `modeOptions` on `Enquiry`; `EnquiryQuoteOption.mode String?`; `EnquiryAgentRequest.mode String?`)
- Create: `lib/enquiry-modes.ts`
- Modify: `app/api/enquiries/route.ts` (create), `app/api/enquiries/[id]/route.ts` (edit), `lib/enquiries.ts` (include + list item), `types/enquiry.ts`
- Test: `tests/enquiry-modes.test.ts`

**Interfaces:**
- Consumes: `ModeDetails`, `parseExtraModes` (Task 3).
- Produces:
  - `EnquiryListItem.extra_modes: ModeDetails[]` (from `modeOptions`, ordered sea, air, land); `quote_options[].mode: string | null`; `agent_requests[].mode: string | null`.
  - `removedModeInUse(current: string[], next: string[], optionModes: (string | null)[]): string | null` — first mode in `current` not in `next` that appears in `optionModes`, else null.
  - `modeOptionData(d: ModeDetails)` — Prisma write data (`containers ?? Prisma.DbNull`).

- [ ] **Step 1: Failing test:** `removedModeInUse(["air"], [], ["air", null]) === "air"`; `removedModeInUse(["air"], [], [null]) === null`; `removedModeInUse(["air","land"], ["air"], ["air"]) === null`.
- [ ] **Step 2:** Implement; schema; `npx prisma db push`.
- [ ] **Step 3:** POST: create rows in the same transaction as the enquiry. PATCH: in the transaction, load option modes, `removedModeInUse` → 400 `` `${Mode} has options. Delete its options first.` ``; delete removed, upsert by `(enquiry_id, mode)`; add `"extra modes"` to the changed list when the set differs (compare JSON of `ModeDetails[]`).
- [ ] **Step 4:** `npm test`, `npx tsc --noEmit` → clean.

### Task 5: "Also quote" in the form, detail and list

**Files:**
- Create: `components/enquiries/ModeEquipmentFields.tsx` (equipment block moved out of `EnquiryForm.tsx`: sea chips/LCL/RO-RO/break bulk, reefer temps, gauge; land truck type)
- Create: `components/enquiries/ExtraModesField.tsx`
- Modify: `components/enquiries/EnquiryForm.tsx`, `EnquiryDetailSheet.tsx`, `EnquiriesClient.tsx`

**Interfaces:**
- Produces: form state `extra_modes: ExtraModeInput[]` with `ExtraModeInput = { mode, from, to, job_ref, service_type, containers, container_temps, reefer_temp, gauge, truck_type }` (strings like the main form); `extraModesPayload(list): unknown[]` sent as `extra_modes`. `enquiryFormFrom` fills it from `e.extra_modes`.
- `ModeEquipmentFields({ mode, value, onChange })` — `value`/`onChange` over the equipment subset of the form state; used by the main form and each extra card (ids suffixed per card for unique labels).

- [ ] **Step 1:** Move equipment JSX into `ModeEquipmentFields` with no behaviour change; main form renders it. Manual check: sea/air/land equipment unchanged.
- [ ] **Step 2:** `ExtraModesField`: "+ Add mode" offers modes ≠ main and not yet added (hidden when 2); card = mode label, From/To `LocationPicker` (with `useHomeRoute` per card), job ref select filtered by mode + clearance-only switch, `ModeEquipmentFields`, Remove. Not shown on the client form variant or quick enquiry.
- [ ] **Step 3:** Detail sheet "Also quoting" section (mode, route, job ref, `equipmentLabel`). List: chip `+ Air` per extra mode next to the mode.
- [ ] **Step 4:** tsc/eslint clean; manual: create sea + air enquiry, edit it, remove air, try main = air with air extra → error shown.

### Task 6: Options carry a mode

**Files:** `lib/quote-options.ts`, `app/api/enquiries/[id]/quote-options/*.ts`, `components/enquiries/AgentQuotes.tsx`, `lib/enquiries.ts`

**Interfaces:**
- Consumes: `extra_modes`, `quote_options[].mode`, `agent_requests[].mode` (Task 4).
- Produces: `parseQuoteOption(body, orgId, currentAgentId, modes: string[])` — `body.mode` optional; when given it must be in `modes` (main + extras) else error `"Pick one of this enquiry's modes"`; stored as given (null when absent).

- [ ] **Step 1:** Implement; `quoteOptionAccess` also selects `mode` and `modeOptions: { select: { mode: true } }` to build `modes`.
- [ ] **Step 2:** Option editor: mode select (shown only when the enquiry has extra modes; default main, or the replied agent request's mode when that agent is picked). Option card shows a mode chip; null shows the main mode.
- [ ] **Step 3:** tsc/eslint/test clean.

### Task 7: Send to agent for a chosen mode

**Files:** `lib/enquiry-agent.ts`, `app/api/enquiries/[id]/send-to-agent/route.ts`, `components/enquiries/SendToAgentDialog.tsx`, `app/agent-quote/[token]/page.tsx`
**Test:** `tests/enquiry-modes.test.ts`

**Interfaces:**
- Produces: `withMode<T extends ModeDetails>(enquiry: T, extra: ModeDetails | undefined): T` — returns the enquiry with that mode's fields overlaid (identity when `extra` is undefined). Used for the email rows, agent suggestions (`agentMatchesRoute`) and the agent page.

- [ ] **Step 1: Failing test:** sea enquiry + air extra → `withMode(e, air)` has `mode:"air"`, air route, `service_type:null`, `containers:null`, and keeps `actual_weight`/`packages` untouched.
- [ ] **Step 2:** Implement; route accepts `mode` (main or an extra, else 400), stores it on each request, builds email from `withMode`. Dialog: mode picker when extras exist. Agent page renders `withMode(enquiry, request.mode extra)`.
- [ ] **Step 3:** test/tsc/eslint clean.

### Task 8: Using another mode's option switches the enquiry

**Files:** `lib/enquiry-modes.ts`, `lib/enquiry-flow.ts` (quote/requote branch), `types/enquiry.ts` (event label `mode_switched`)
**Test:** `tests/enquiry-modes.test.ts`

**Interfaces:**
- Produces: `swapModes(main: ModeDetails, extras: ModeDetails[], to: string): { main: ModeDetails; extras: ModeDetails[] } | null` — null when `to` is not in `extras`; otherwise `to` becomes main and the old main joins `extras` (sorted sea, air, land).

- [ ] **Step 1: Failing tests:** swap sea→air returns main air and extras `[sea]` with the old sea route/containers; swap to "land" when absent → null; swap to the main mode → null.
- [ ] **Step 2:** In `applyEnquiryAction` quote/requote with `option.mode && option.mode !== enquiry.mode`: (1) `updateMany` options and agent requests of this enquiry with `mode: null` → old main mode; (2) `swapModes` (null → `FlowError("That mode was removed from the enquiry", 409)`); (3) update enquiry mode fields + `chargeable_weight` from `cargoTotals(readPackages(e.packages), unit, newMode, actual, { pieces, cbm, volumetricWeight })`, replace `modeOptions` rows; (4) `logEvent` `mode_switched` note `"Switched to Air from Sea"`; then the existing quote code (approval data reads the updated enquiry).
- [ ] **Step 3: Review Focus #2:** backfill (step 1) must run before the swap writes the new main mode. Test `optionModeAfterSwap(optionMode: string | null, oldMain: string): string` (null → oldMain, else unchanged) in `lib/enquiry-modes.ts`: `optionModeAfterSwap(null, "sea") === "sea"`, `optionModeAfterSwap("air", "sea") === "air"`; the route uses it to decide the `updateMany`. Manual: option saved before Part 2, swap to air, option still shows Sea.
- [ ] **Step 4:** test/tsc/eslint clean; manual end-to-end: sea quoted → requote with air option → enquiry shows air route, chargeable weight recomputed, confirm creates an air order. Docs + graphify; ask to release Part 2.

---

## Part 3 — Client quotation

### Task 9: Snapshot without cost

**Files:**
- Modify: `prisma/schema.prisma` (`ClientQuote` per spec, relation `clientQuotes` on `Enquiry`; `EmailJob.attachment_path String?`)
- Create: `lib/client-quote.ts`
- Test: `tests/client-quote.test.ts`

**Interfaces:**
- Produces:
  - `type ClientQuoteOption = { option_id: number; number: number; mode: string; from: string; to: string; equipment: string | null; lines: { label: string; selling: number }[]; total: number }`
  - `buildClientQuoteSnapshot(enquiry: EnquiryListItem, optionIds: number[]): ClientQuoteOption[] | { error: string }` — options in the enquiry's display order (`groupOptions`), mode/route/equipment via `withMode`, `total = Σ selling`; error `"Pick at least one option"` / `"An option no longer exists"`.
  - `CLIENT_QUOTE_DEFAULT_DAYS = 14`, `newClientQuoteToken()`, `clientQuotePath(token) = "/quote/" + token`.

- [ ] **Step 1: Failing tests:** snapshot of an option with lines `[{label:"Freight",cost:500,selling:550},{label:"Handling",cost:100,selling:150}]` → `total === 700`, lines equal `[{label:"Freight",selling:550},{label:"Handling",selling:150}]`; `JSON.stringify(snapshot)` contains neither `"cost"` nor the agent name; unknown id → error.
- [ ] **Step 2:** Implement; schema; `npx prisma db push`. `npm test` → PASS.

### Task 10: Quotation PDF

**Files:** Create `lib/client-quote-pdf.ts`; Test `tests/client-quote.test.ts`

**Interfaces:**
- Produces: `buildClientQuotePdf(q: { companyName: string; logo: Uint8Array | null; clientName: string; ref: string; currency: string; validUntil: string; options: ClientQuoteOption[] }): Promise<Uint8Array>` — `pdf-lib`, A4, same fonts/colours as `lib/enquiry-form-pdf.ts`; per option: "Option N · Mode", route, equipment, line table (charge, selling), total in currency; footer "Valid until …".

- [ ] **Step 1: Failing test:** result starts with `%PDF` and has ≥ 1 page (`PDFDocument.load`).
- [ ] **Step 2:** Implement → PASS.

### Task 11: Send and download

**Files:**
- Modify: `lib/email-templates.ts` (key `client_quote`, label "Quotation to client", linkLabel "View and accept the quote", placeholders `COMMON` + `{ token: "options", hint: "Short list of the options offered" }`, default subject `"Quotation {{ref}} — {{company}}"`), `lib/email-queue.ts` (`queueEmail` accepts `attachmentPath?`, `deliverEmailJob` attaches it)
- Create: `app/api/enquiries/[id]/client-quote/route.ts` (POST send), `app/api/enquiries/[id]/client-quote/pdf/route.ts` (POST → PDF bytes, download only, no record)
- Create: `components/enquiries/SendQuoteDialog.tsx`; Modify `EnquiryStageActions.tsx` / `EnquiryDetailSheet.tsx` (button "Send quote to client" for status `quoted | revision_requested`, roles 1–3)

**Interfaces:**
- Consumes: Tasks 9, 10.
- Body: `{ option_ids: number[], currency: string, valid_until: "YYYY-MM-DD", email: string, subject?: string, body?: string }`. Validation: currency in `currencyTypes`, `valid_until` ≥ today, email format, scope via `enquiryScopeWhere`, status check → 409.
- Send: transaction → `updateMany` open quotes of the enquiry `superseded_at = now`; create `ClientQuote`; event `quote_sent_to_client` ("Sent Option 1, Option 2 to a@b.com"); then store PDF under `uploads/enquiries/<id>/quotes/` and `queueEmail({... attachmentPath })`. Response `{ url, email_job_id }`.

- [ ] **Step 1:** Implement routes + template; test `renderEmail("client_quote", EMAIL_DEFAULTS.client_quote, vars)` contains the link (add to `tests/client-quote.test.ts`).
- [ ] **Step 2:** Dialog: option checkboxes (default the one in use), currency select (QAR), date (today + 14), email (client contact email), template editor like `SendToAgentDialog`; "Send email + PDF" and "Download PDF only"; email status via `useEmailJobs`.
- [ ] **Step 3:** tsc/eslint/test clean; manual: send with SMTP off → `not_configured` status, link shown; PDF downloads.

### Task 12: Client page and acceptance

**Files:** Create `app/quote/[token]/page.tsx`, `app/api/client-quote/[token]/route.ts`; Modify `lib/client-quote.ts`
**Test:** `tests/client-quote.test.ts`

**Interfaces:**
- Produces: `clientQuoteProblem(q: { valid_until: Date; superseded_at: Date | null; accepted_at: Date | null }, enquiryStatus: string, now: Date): string | null` — messages: `"This quote has been replaced by a newer one."`, `"This quote has expired. Ask your contact for a new one."` (now after end of `valid_until` day), `"You've already accepted an option."`, `"This quote is no longer open."` (status not `quoted | revision_requested`).

- [ ] **Step 1: Failing tests** for each message and for a valid quote → null (expiry boundary: valid on the `valid_until` day itself).
- [ ] **Step 2:** Implement. POST `{ option_id }`: rate limit; load by token; `clientQuoteProblem` → 409; option must be in snapshot → 400; `updateMany({ where: { id, accepted_at: null, superseded_at: null }, data: { accepted_option_id, accepted_at } })` count 0 → 409 already accepted; event `client_accepted` ("Client chose Option 2 (Sea)"); `noteFollowUpTasks`.
- [ ] **Step 3:** Page: company logo/name, ref, validity, radio list of options (mode, route, equipment, lines with selling, total with currency), "Accept selected option"; problem message instead of the form when `clientQuoteProblem` is set; confirmation after accept.

### Task 13: Show the client's choice

**Files:** `lib/enquiries.ts` (include `clientQuotes: { where: { accepted_at: { not: null } }, orderBy: { accepted_at: "desc" }, take: 1 }`), `types/enquiry.ts` (`client_choice: { option_id: number; number: number; mode: string; at: string } | null`), `EnquiriesClient.tsx`, `EnquiryDetailSheet.tsx`, `AgentQuotes.tsx`

- [ ] **Step 1:** Map `client_choice` from the snapshot entry of `accepted_option_id`.
- [ ] **Step 2:** List + detail chip "Client chose Option 2 · Sea"; in the quote dialog mark that option "Client's choice".
- [ ] **Step 3:** tsc/eslint/test clean; manual end-to-end: send 2 options → accept on the page → chip shows → requote with it → confirm. Docs (schema, routes `/quote/[token]`, `client-quote` APIs, template key), graphify, ask to release Part 3.
