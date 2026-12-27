# Approval Flows and Master Queue (Release 2) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** The super admin edits the approval steps in the app and can move any stuck approval; every role has an Approvals page.

**Architecture:** A step is a label plus a holder, written as one short text (`builtin:4`, `role:12`, `user:34`). Steps are copied
onto a request when it is submitted, and the current step's holder is also kept in an indexed column so queues stay fast. Requests
and companies without their own steps use defaults in code that equal today's flow.

**Tech Stack:** Next.js 16.5, React 19, Prisma 6, PostgreSQL, node:test through tsx. No new dependency.

**Spec:** `docs/superpowers/specs/2026-12-27-roles-permissions-approval-flows-design.md` (sections "Approval flows" and "Master queue")

## Global Constraints

- After deploy, with nothing edited, every request takes the same route and the same people can act as before. Requests already pending carry on.
- Flows and the master queue are Super Admin only, on the server too. An owner is refused.
- Editing a flow affects new requests only. A move affects that request only, never approves, and needs a reason.
- Super Admin can approve or reject at any step.
- Schema changes only add. `prisma db push` must run on the live database **before** the new version starts.
- Out of scope: new approval types, return for correction, approval emails, bulk moves, and *when* a quote needs approval (`enquiryNeedsApproval`).
- Local database only for all testing.

## Decisions to confirm

1. **Who holds a built-in role's step.** "Manager" on a step means everyone whose main role works like Manager, including custom
   roles based on it, plus anyone given Manager as an extra role. A step given to a custom role is for holders of that role only.
   Reason: otherwise giving a manager a custom main role would silently stop them approving.
2. **What salesmen and operations see.** Requests waiting on them, and those they decided themselves. Not every decided request of
   the company, because those show other people's costs and profit.
3. **Approving your own request** stays possible, as today.

## Review Focus

1. Double click, or an old page left open: a second Approve must not approve the *next* step. It gets "already moved on".
2. A request is approved and moved at the same moment: only the first applies.
3. A request submitted before this release has no steps of its own: it still shows, can be approved, and can be moved.
4. A role or person used in a flow or by a pending request is deleted: refused, saying where it is used.
5. A step is skipped or sent back: the timeline must not show it as approved.

---

### Task 1: Step rules and data

**Files:**
- Modify: `prisma/schema.prisma`, `types/approval.ts`
- Test: `tests/approval-steps.test.ts`

**Interfaces, produced in `types/approval.ts` (client-safe):**
- `type FlowStep = { label: string; who: string }`
- `DEFAULT_STEPS: Record<ApprovalType, FlowStep[]>`: credit = Accounts `builtin:4`, Manager `builtin:2`, Owner `builtin:1`; enquiry = Manager `builtin:2`. Replaces `APPROVAL_FLOWS[].steps`, `STEP_LABELS` and `StepKey`; type labels stay.
- `stepsOf(type: string, saved: unknown): FlowStep[]`: the saved steps when valid, otherwise the default
- `parseSteps(input: unknown): FlowStep[] | { error: string }`: 1 to 10 steps, label trimmed to 1–40 characters, `who` in a known form
- `stepStates(steps, status, currentStep, log): ("approved" | "skipped" | "current" | "rejected" | "waiting")[]`
- `stepLabel(steps: FlowStep[], step: number): string`

**Schema:**
- `ApprovalFlow` (`approval_flows`): `key` String id (`credit_agreement:default`, `credit_agreement:12`), `type`, `org_id?` (cascade), `steps` Json, `updated_at`. One text key, because a unique index on a null company would allow two defaults.
- `ApprovalRequest`: `steps Json?`, `waiting_on String?` (the current step's `who`), index `[status, waiting_on]`
- `ApprovalAction.action` also takes `reassigned`, `skipped`, `sent_back` (text column, no change)

- [ ] Write the tests:
  - `stepsOf("credit_agreement", null)` has `who` equal to `["builtin:4", "builtin:2", "builtin:1"]`; the enquiry default is `["builtin:2"]`
  - `parseSteps` refuses 0 steps, 11 steps, an empty label, `builtin:6`, `role:x` and a non-array
  - `stepStates`: current step 2 with only step 0 approved gives `approved, skipped, current`
  - `stepStates`: step 0 approved, then sent back to 0, gives `current, waiting, waiting`; an approval from before the send back doesn't count
- [ ] Run `npx tsx --test tests/approval-steps.test.ts`: fails. Implement. Run again: passes
- [ ] `npx prisma db push` on the local database: adds only, no data loss warning

### Task 2: Who can act, and deciding

**Files:**
- Modify: `lib/approvals.ts`, `lib/actions/approval-actions.ts`, `components/approvals/{ApprovalsView,ApprovalTimeline,ApprovalDecision,CreditRequestPanel}.tsx`
- Create: `scripts/check-approvals.mts`

**Interfaces, produced in `lib/approvals.ts`:**
- `holderTokens(user: Approver): Promise<string[]>`: `builtin:<base>`, `role:<main>` when custom, each extra role (a built-in one as `builtin:<its base>`), and `user:<id>`
- `flowSteps(tx, type, orgId): Promise<FlowStep[]>`: the company's flow, else the default flow, else `DEFAULT_STEPS`
- `approvalQueueWhere(user)`, `approvalScopeWhere(user)`: same signatures
- `decideApproval(requestId, decision, comment, user, expectedStep: number)`
- `ApprovalView` gains `steps`, and `holder` (the role's or person's name)

**Rules:**
- The queue is an OR over the user and each person they cover. For each: role holders are limited to that person's scope; `user:<id>` has no company limit. Rows without `waiting_on` match on type and current step, as today.
- Scope: managers, accountants and owners as today. Salesmen: `getSalesmanOrgIds`. Operations: `getOperationsOrgIds`. The Decided tab for those last two lists only requests they acted on.
- `decideApproval` locks the row (`SELECT … FOR UPDATE`), then checks the queue and `expectedStep`. A mismatch returns "This request has already moved on".
- `submitApproval` copies the steps and sets `waiting_on`. Advancing updates `waiting_on`; finishing clears it.

- [ ] Write `scripts/check-approvals.mts`. It refuses to run unless the database host is localhost, and deletes its own records at the end, also after a failure. It covers:
  - both default flows from start to finish, with today's people and outcomes (client credit days, enquiry `approval_status`)
  - a request with null `steps` and `waiting_on`: right queue, can be approved
  - the same `expectedStep` sent twice at once: exactly one succeeds, `current_step` goes up by 1
  - a manager with a custom main role still sees the Manager step; a `role:` step is seen only by its holders
  - a `user:` step is seen by that person in another company, and by their leave cover only during the leave
  - a salesman's Decided list leaves out requests decided by others
- [ ] Run it: fails. Implement. Run again: all pass
- [ ] Timeline and "waiting on" text use the request's own steps; skipped steps read "Skipped"

### Task 3: Approval Flows screen

**Files:**
- Create: `lib/actions/flow-actions.ts`, `app/dashboard/admin/approval-flows/page.tsx`, `app/dashboard/admin/approval-flows/FlowsClient.tsx`
- Modify: `lib/approvals.ts`, `lib/actions/role-actions.ts`, `lib/actions/user-actions.ts`, `lib/nav-config.ts`, `components/layout/nav-meta.ts`

**Interfaces, produced:**
- `saveFlow(type, orgId: number | null, steps): Promise<Result>`, `resetFlow(type, orgId: number | null): Promise<Result>` (a company goes back to the default flow; the default goes back to `DEFAULT_STEPS`)
- `companiesWithoutHolder(who: string, orgIds: number[]): Promise<number[]>` in `lib/approvals.ts`. Super admins don't count as holders.
- `holderUse(who: string): Promise<string | null>` in `lib/approvals.ts`: where a holder is used, as readable text

**Screen:** a tab per type; a company picker with "All companies (default)" first, marking companies that have their own flow; ordered
steps with label, holder (roles, then people), up, down and remove; Add step; Save. A note says changes affect new requests only.

- [ ] Add to the check script: an owner calling `saveFlow` is refused; a step nobody in Company X can act on is refused with the step and company named; a company's own flow is used for its new requests; a pending request keeps its old steps after an edit
- [ ] Saving the default flow checks every company that has no flow of its own
- [ ] `deleteRole` and `deleteUser` refuse when `holderUse` finds a flow or a pending request
- [ ] Implement, then run the script: passes

### Task 4: Master queue

**Files:**
- Create: `app/dashboard/admin/approval-queue/page.tsx`, `components/approvals/MoveApproval.tsx`
- Modify: `lib/approvals.ts`, `lib/actions/approval-actions.ts`, `lib/nav-config.ts`, `components/layout/nav-meta.ts`

**Interfaces, produced:**
- `type Move = { kind: "give"; who: string } | { kind: "skip" | "back"; step: number }`
- `moveApproval(requestId, move: Move, reason: string, user, expected: { step: number; who: string }): Promise<void>`
- `moveApprovalAction(...)`: Super Admin only

**Rules:**
- Uses the same row lock as `decideApproval`. It refuses when the request is no longer pending or doesn't match `expected`, and when the reason is empty.
- `give` changes `who` on the current step and keeps its label. `skip` needs a later step, `back` an earlier one.
- The target needs someone who can act on *this* request: check candidates with `approvalScopeWhere`, so managers are matched on their team's clients too.
- Logged as `reassigned`, `skipped` or `sent_back`. The comment starts with where it went, then the reason.
- A request with null `steps` gets its default steps written on its first move.

**Screen:** a table with type, client, company, current step and holder, days waiting, and Move. Oldest first, 50 per page
(`Pagination`), search by client or enquiry number, filters for company and holder (`useUrlFilters`). Cards on a phone.
Skip ahead is not offered at the last step.

- [ ] Add to the check script: each move with its log entry; empty reason refused; nobody at the target refused; skip from the last step refused; an owner refused; move and approve at once gives exactly one success; an old request (null steps) can be moved
- [ ] Implement, then run the script: passes

### Task 5: Approvals pages and wording

**Files:**
- Create: `app/dashboard/salesman/approvals/page.tsx`, `app/dashboard/operations/approvals/page.tsx`
- Modify: `lib/nav-config.ts`, `app/dashboard/{manager,accountant}/approvals/page.tsx`, `components/enquiries/{ApprovalChip,EnquiryForm,EnquiryStageActions}.tsx`, `components/approvals/{CreditAgreementCard,CreditRequestPanel}.tsx`, `lib/enquiry-flow.ts`, `lib/actions/approval-actions.ts`, `app/api/enquiries/[id]/route.ts`

- [ ] Add the two pages with `ApprovalsView`, and an Approvals link for Salesman and Operations
- [ ] Replace text that names a fixed approver ("needs manager approval", "sent to accounts") with "approval", or with the request's first step where it is known. No logic changes in these files
- [ ] The credit request dialog lists the chosen company's real steps

### Task 6: Verify and document

- [ ] Run side by side: `npm test`, `npx tsc --noEmit`, lint on the changed files; then `npm run build` and `scripts/check-approvals.mts`
- [ ] Compare 1.17.0 with this version on the same local data: every built-in role's queue, decided list and Approvals page match. The only expected differences are the new links and pages
- [ ] In a browser: edit a flow, submit, approve, move all three ways, on desktop and phone width; no console errors
- [ ] `docs/ARCHITECTURE.md`: sections 4.1, 4.3, 5 (tables), 6 (pages), then `graphify update .`
- [ ] Changelog with the `prisma db push` first note. Ask the owner for the version number and before committing

## Rollback

Going back to 1.17.0 is safe while the flows are unedited. That version ignores `steps`, so a request on an edited flow would
follow the old fixed steps. Finish or reject those requests before rolling back.
