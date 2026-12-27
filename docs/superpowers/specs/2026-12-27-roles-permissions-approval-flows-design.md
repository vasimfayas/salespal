# Roles, permissions, approval flows and master queue: design

Date: 2026-12-27 · Status: approved 2026-12-27

## Why

Access and approval steps are fixed in code, so every change needs a developer. The super admin should be able to set
them in the app, as in IMS: create roles, tick their permissions, give them to users, edit approval flows, and move a
stuck approval. (The why is our reading of the request, not the owner's words.)

## Goals

1. **Roles & Permissions** screen: create, rename, copy and delete roles; tick permissions per role.
2. **Give roles to users**: one main role, plus optional extra roles.
3. **Approval Flows** screen: steps per approval type, with an optional flow of its own per company.
4. **Master queue**: every pending approval; the super admin can move any of them.

All four are for the super admin only.

## Non-goals

- We add no new job roles. The owner creates them in the app.
- New approval types (orders, payments), "return for correction" to the requester, approval emails, bulk moves.
- Changing *when* a quote needs approval (`enquiryNeedsApproval`).
- Moving a user to a role with a different base. Today a user's role can't change either, because it ties them to
  companies, teams and records.

## Anti-goals (failure even if it works)

- Anyone gaining or losing access, or an approval changing route, just because we deployed.
- A permission that only hides a button while the server still allows the action.
- A pending request that nobody can act on.

## Approaches considered

- **A. Roles with a base (chosen).** `users.role_id` stays 1 to 6 and keeps deciding data and screens. Access roles sit on
  top and decide permissions. The existing scoping code is not rewritten.
- B. Permissions only, as in IMS, with data scope as permissions too. Most flexible, but rewrites every scoping query
  and all five page trees on a live app. Rejected: high risk.
- C. Edit the permissions of the 6 existing roles only. Smallest, but the owner wants to create roles. Rejected.

## Roles and permissions

- A role has a name, a **base** (Owner, Manager, Salesman, Accountant or Operations) and a set of permissions. The base can't
  change after creation. The 6 built-in roles can't be renamed or deleted.
- **Main role** gives data, screens and permissions. It must have the user's own base.
- **Extra roles** only add permissions, never data. They can have any base. Super Admin is not available as an extra.
- A user's permissions are the union of their main and extra roles.
- **Limit:** a permission works only where the user's base has a screen for it. For example, there is no Reports screen for
  salesmen, so that box is disabled ("No screen for this base") on Salesman-based roles.
- Super Admin always has everything. Its permissions can't be edited. Deleting clients and the Control Panel stay
  Super Admin only and are not in the list.
- Enforcement is on the server, in every page, API route and server action, as well as in the menu and buttons.
- Permissions are read from the database once per request, so a change applies on the next click.
- A role in use by a user, a flow or a pending request can't be deleted; the message says where it is used.

Starting permission list. The plan sets each default from the existing check in the code:

| Module | Permissions |
|---|---|
| Clients | view, create / edit, change category, import, reassign, documents, request credit |
| Enquiries | view, create, edit / move stage, quote, send to agent, send to client |
| Orders | view, order actions, record payment, send payment reminder |
| Shipping rates | view, edit, delete |
| Agents | view, edit, lock |
| Tasks | assign to others, set targets |
| Reports | view |
| Setup | companies, users, locations, email templates |

## Approval flows

- Types: Credit agreement and Enquiry quote. Each has a default flow for all companies; a company may have its own.
- A flow has 1 or more ordered steps. A step has a label and is given to a **role** or a **person**.
- **Role step:** the user holds the role (main or extra) and the request is in their approval scope. Managers keep today's
  rule (their companies and team clients); others use their companies; owners see all.
- **Person step:** that person, whatever their company.
- **Leave cover:** someone covering an absent person can act wherever that person could.
- Super Admin can still approve or reject at any step.
- The steps are copied onto the request when it is submitted. Editing a flow affects new requests only.
- Saving is refused when a step has nobody who can act; the message names the step and company.
- Salesman and Operations users get an Approvals page too, since a step can now be theirs.

## Master queue

Lists every pending request with type, client, company, current step, who holds it and how long it has waited. Search, and
filter by company and holder. Each row has **Move**, which works as in IMS:

| Move | Result |
|---|---|
| Give to someone else | The current step goes to another role or person |
| Skip ahead | Jumps to a later step of the request |
| Send back | Returns to an earlier step, then goes forward again |

- A reason is required. The move, reason and person are written to the request's log and shown in its timeline.
- A move changes that request only, never the flow.
- A move is refused when nobody could act at the target.
- A move never approves. A request at its last step has no Skip ahead; it must be approved or rejected.
- If someone decides a request while it is being moved, only the first action applies; the other gets a message.

## Data (additive only)

- `access_roles`: name (unique), `base_role_id`, `permissions` (text array), `builtin`.
- `users.access_role_id` (nullable): the main role. Null means the built-in role for `role_id`.
- `user_access_roles`: extra roles per user.
- `approval_flows`: `type`, `org_id` (nullable = default), `steps` (JSON).
- `approval_requests.steps` (nullable JSON): the request's own copy. Null means today's fixed steps.

Missing rows fall back to defaults in code that equal today's behaviour. `prisma db push` is enough on deploy: no manual SQL
and no backfill, and requests already pending carry on.

## Rollout

1. **Release 1:** Roles & Permissions, and roles on the Users page.
2. **Release 2:** Approval Flows, Master queue and the two new Approvals pages.

Each is tested against a copy of today's rules: for every built-in role and permission, the answer before and after must
match. The version bump for each release is the owner's decision.

## Project rule

`CLAUDE.md` forbids changing authorization, schema and workflow logic. This feature needs all three. Approving this design is
the exception for this feature only; the rule stays. `docs/ARCHITECTURE.md` and `docs/FUNCTION-CATALOG.md` are updated in the
same change.

## Left to the builder

File layout, permission key names, screen styling (existing components), and how concurrent actions are guarded.
