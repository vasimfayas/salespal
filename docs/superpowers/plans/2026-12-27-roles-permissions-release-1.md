# Roles & Permissions (Release 1) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox syntax.

**Goal:** The super admin creates roles, ticks permissions and gives roles to users; the server enforces them.

**Architecture:** `users.role_id` (1 to 6) keeps deciding data and screens. `lib/permissions.ts` is the client-safe catalogue with
today's rules as defaults. `lib/access.ts` reads a user's effective permissions from the database. Every existing role check that
guards an action becomes `can(token, key)`; scoping code is untouched.

**Tech Stack:** Next.js 16, Prisma 6, PostgreSQL, node:test. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-27-roles-permissions-approval-flows-design.md`

## Global Constraints

- Additive schema only; `prisma db push`; no manual SQL or backfill. Missing rows mean the defaults in code.
- Default permissions equal today's checks for every built-in role.
- Super Admin always has everything and is the only one who can use the new screens.
- A permission counts only where the user's base has a screen for it, on the server too.
- Flows, master queue and mailbox are not in this release.

## Permission table (defaults / available bases)

Bases: 1 Owner, 2 Manager, 3 Salesman, 4 Accountant, 5 Operations.

| Key | Default | Available |
|---|---|---|
| clients.view | 1 2 3 5 | 1 2 3 5 |
| clients.edit, clients.documents, clients.credit | 1 2 3 | 1 2 3 |
| clients.category, clients.reassign, clients.import | 1 2 | 1 2 |
| enquiries.view | 1 2 3 4 5 | all |
| enquiries.create, enquiries.quote | 1 2 3 5 | 1 2 3 5 |
| enquiries.edit, enquiries.send_agent, enquiries.send_client | 1 2 3 | 1 2 3 |
| orders.view | 1 2 3 4 | 1 2 3 4 |
| orders.details, orders.deliver | 1 4 | 1 2 3 4 |
| orders.revision | 2 3 | 1 2 3 4 |
| orders.cancel | 1 2 4 | 1 2 3 4 |
| orders.payments | 3 4 | 1 2 3 4 |
| orders.reminder | 4 | 4 |
| rates.view | 2 4 5 | 2 4 5 |
| rates.edit | 2 4 | 2 4 5 |
| rates.delete | 4 | 2 4 5 |
| agents.view, agents.lock | 1 2 4 | 1 2 4 |
| agents.edit | 1 2 | 1 2 4 |
| tasks.assign, reports.view, team.manage | 1 2 | 1 2 |
| targets.set | 2 | 2 |
| companies.manage, users.manage, locations.manage, templates.manage | 1 | 1 |

## Review Focus

1. A user's home page is no longer permitted: they see a "no access" page with the menu, never a redirect loop.
2. A permission is removed while the page is open: the next action is refused by the server.
3. An extra role grants something the base has no screen for: it has no effect, on the server too.
4. A role in use is deleted: refused, naming the users.
5. An owner with `users.manage` calls the role actions directly: refused.

### Task 1: Catalogue and effective permissions
**Files:** Create `lib/permissions.ts`, `lib/access.ts`; modify `prisma/schema.prisma`; test `tests/permissions.test.ts`
**Produces:** `PermissionKey`; `defaultPermissions(base)`; `effectivePermissions(base, granted)`; `isAvailable(key, base)`;
`getPermissions(userId): Promise<PermissionKey[]>`; `can(token, key): Promise<boolean>`; `requirePermission(key)`
- [ ] Test every key and base against the table; test super admin, unavailable extras, unknown keys and base 0
- [ ] Run: fails. Implement. Run: passes. `prisma db push` on the local database

### Task 2: Enforce on the server
**Files:** every API route, server action, `lib/enquiry-flow.ts`, `lib/quote-options.ts` and page with a role gate
- [ ] Replace each action gate with `can`; leave scope and "whose record" role checks alone
- [ ] Guard pages with `requirePermission`; add `app/dashboard/no-access/page.tsx`

### Task 3: Hide what isn't allowed
**Files:** `components/layout/*`, `components/access/PermissionsProvider.tsx`, components with role flags
- [ ] The dashboard layout provides permissions; nav links and buttons use them

### Task 4: Roles screen and roles on users
**Files:** `lib/actions/role-actions.ts`, `app/dashboard/admin/roles/*`, `app/dashboard/admin/users/*`
- [ ] Create (from a base or a copy), rename, delete, tick permissions; main and extra roles on a user

### Task 5: Verify and document
- [ ] Unit tests, types, lint, build; a live check of each base against the local database
- [ ] `docs/ARCHITECTURE.md`, `docs/FUNCTION-CATALOG.md`, `graphify update .`
