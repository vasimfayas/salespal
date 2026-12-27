# SalesPal Architecture

Logistics sales management: clients and leads, enquiries and quotes, orders and payments, approvals, targets and reports, across several companies (organizations).

> Keep this file in step with the code. When you change `prisma/schema.prisma`, roles/scoping, a route, an env var or the deployment, update the matching section here. Function-level detail lives in [FUNCTION-CATALOG.md](FUNCTION-CATALOG.md).

## 1. Stack

| Layer | Choice | Where |
|---|---|---|
| Framework | Next.js 16 (App Router), React 19 | `app/` |
| Language | TypeScript | everywhere |
| Database | PostgreSQL via Prisma 6 | `prisma/schema.prisma`, `lib/prisma.ts` |
| Auth | NextAuth v4, credentials (email + password), JWT sessions | `lib/auth.ts`, `app/api/auth/[...nextauth]` |
| Queue | BullMQ on Redis (report building only) | `lib/report-queue.ts`, `worker/index.mts` |
| PDF | `@react-pdf/renderer`, `pdf-lib` | `lib/report-pdf.tsx`, `lib/enquiry-form-pdf.ts` |
| Email | Nodemailer (SMTP) | `lib/mailer.ts` |
| UI | Tailwind 4, Radix UI, Mantine charts, Recharts, lucide icons | `components/`, `styles/` |
| Hosting | Coolify on a VPS, `next start` + a separate worker process | see section 9 |

Next.js 16 has breaking changes against older versions. `AGENTS.md` tells you to read `node_modules/next/dist/docs/` before changing framework-level code. `proxy.ts` is the Next 16 name for middleware.

## 2. System overview

```mermaid
flowchart LR
  Browser["Browser (owner / manager / salesman / accountant / operations)"]
  Public["Client or agent (no login)"]
  subgraph App["Next.js app (next start)"]
    Pages["Server components in app/dashboard/**"]
    API["Route handlers in app/api/**"]
    Actions["Server actions in lib/actions/*"]
    Lib["Business logic in lib/*.ts"]
    Cache["unstable_cache (Next data cache)"]
  end
  DB[("PostgreSQL")]
  Redis[("Redis")]
  Worker["Worker process (npm run worker)"]
  Disk[("uploads/ on local disk")]
  SMTP["SMTP server"]

  Browser --> Pages
  Browser --> API
  Public -->|"/enquiry-form/token, /agent-quote/token, /quote/token"| App
  Pages --> Lib
  API --> Lib
  Actions --> Lib
  Lib --> Cache --> DB
  Lib --> DB
  Lib --> Disk
  Lib --> SMTP
  API -->|"enqueue report"| Redis
  Redis --> Worker
  Worker --> DB
  Worker --> Disk
```

Request path in short: a page (server component) or route handler authenticates with `getSalesPalSession()`, builds a role-based `where` from `lib/scoping.ts`, reads or writes through Prisma, then calls `revalidateTag`/`revalidatePath` so cached views refresh.

## 3. Folder map

| Path | What is in it |
|---|---|
| `app/(auth)/login` | Login page |
| `app/dashboard/{admin,manager,salesman,accountant,operations}` | One page tree per role (section 6) |
| `app/enquiry-form/[token]`, `app/agent-quote/[token]`, `app/quote/[token]` | Public pages reached by emailed links; no login |
| `app/api/**` | Route handlers (section 7) |
| `lib/` | Business logic, queries, calculations, scoping, file storage |
| `lib/actions/` | Server actions: `approval-actions`, `company-actions`, `manager-actions`, `user-actions` |
| `lib/cached-queries.ts` | All `unstable_cache` wrappers and their cache tags |
| `components/` | UI: `layout`, `ui`, `dashboard`, `clients`, `companies`, `reports`, `salesmen` and more |
| `hooks/` | Client hooks: `useKpi`, `useShippingRates`, `useTasks`, `useUrlFilters` |
| `types/` | Status lists, labels and shared TypeScript types per domain |
| `worker/index.mts` | BullMQ worker that builds report PDFs |
| `prisma/` | `schema.prisma`, seed scripts, one-off SQL scripts (section 5.3) |
| `scripts/perf` | Performance scripts |
| `tests/` | `order-payments.test.ts`, `rate-limit.test.ts` (run with `npm test`) |
| `uploads/` | Files saved to local disk (section 8) |
| `proxy.ts` | Redirects `/home` to `/` |

## 4. Roles, authentication and data scoping

### 4.1 Roles

Defined in `lib/roles.ts` (seed list in `prisma/add-roles.sql`).

| id | Name | Home page | Sees |
|---|---|---|---|
| 1 | Owner | `/dashboard/admin` | Everything, all companies. Can also work like a salesman: add clients under any company (My Clients = assigned to self), raise and work enquiries, own tasks. Orders: all companies, accounts actions (add details, deliver, complete, cancel; no payments or revisions) |
| 6 | Super Admin | `/dashboard/admin` | Owner's menu plus Shipping Rates and every order action; may act on any approval step |
| 2 | Manager | `/dashboard/manager` | Companies assigned in `manager_org`; the team in `manager_salesman` |
| 3 | Salesman | `/dashboard/salesman/dashboard-org` | Own clients, enquiries, orders, tasks |
| 4 | Accountant | `/dashboard/accountant` | Orders and enquiries of companies in `accountant_org` |
| 5 | Operations | `/dashboard/operations/enquiries` | Enquiries, clients (view only) and shipping rates of companies in `operations_org`; raise enquiries for any of those clients (owned by the client's salesman: `enquiryOwnerId`, `lib/enquiry-owner.ts`; the history notes "Raised by … (operations)") and quote / requote |

`isOwnerRole()` is true for roles 1 and 6. The menu per role is `lib/nav-config.ts`; icons, grouping and the permission each link needs are in `components/layout/nav-meta.ts`.

**Access roles and permissions.** The id above (the *base*) decides which records a user sees and which page tree they get. What they may do comes from permissions (`lib/permissions.ts`: key, label, which bases have it by default, which bases have a screen for it).
- `users.access_role_id` is the main role (same base as the user; null = the built-in role). `user_access_roles` holds extra roles: permissions only, any base.
- Effective permissions = everything the roles grant, limited to what the user's base has a screen for. Super admin always has all.
- A built-in role follows the defaults in code until its first tick is changed (`access_roles.customised`).
- Server: `can(user, key)` in route handlers and actions, `requirePermission(key)` at the top of pages (redirects to `/dashboard/no-access`), both in `lib/access.ts`. Read from the database once per request, so changes apply on the next click. Browser: `useCan(key)` (`components/access/PermissionsProvider.tsx`) only hides buttons and links.
- Only the super admin manages roles: `/dashboard/admin/roles` and the role pickers on Users (`lib/actions/role-actions.ts`).

### 4.2 Sign-in

`lib/auth.ts`:
- Email is trimmed and lower-cased; password checked with bcrypt.
- Rate limit: 5 attempts per email and 30 per IP per 15 minutes, **in process memory** (`lib/rate-limit.ts`). With more than one app instance each keeps its own count.
- JWT session lasts 8 hours. Every 5 minutes the role is re-read from `users`; a deleted user gets role `0` and is locked out.
- Token carries `id`, `role_id`, `org_ids` (manager's companies) and `manager_ids` (salesman's managers) from login time. Treat these two as possibly stale; scoping code re-reads from the database instead.
- Secret: `NEXTAUTH_SECRET`.
- Passwords: at least 8 characters (`MIN_PASSWORD_LENGTH`, `lib/roles.ts`). New logins get a random 12-character password (`newTempPassword`, `lib/passwords.ts`), shown once to whoever created them (`showNewPassword` toast with Copy); there is no shared default. Changing your own password (`POST /api/users/reset-password`, account menu) needs the current password and is limited to 5 tries per 15 minutes.
- Security headers on every response (`next.config.ts`): HSTS, `X-Frame-Options: SAMEORIGIN` + CSP `frame-ancestors 'self'`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`; `X-Powered-By` is off.

### 4.3 Scoping (who sees which rows)

`lib/scoping.ts` is the single place that turns a role into a Prisma `where`. It re-reads assignments on every request so owner changes apply without a re-login.

**Leave cover.** While a manager or salesman is on leave (`UserLeave`, active = `start_date <= today <= end_date` and `returned_at` null, UTC dates), their cover acts for them. Nothing is reassigned: `getActingUserIds(user)` = the user plus everyone they cover today, and the helpers below use it, so access ends by itself when the leave does. A salesman cover sees the absent salesman's clients, enquiries, orders and tasks; a manager cover gets the absent manager's companies and team (`getManagerOrgIds` / `getManagerSalesmanIds`), their own clients, enquiries, tasks and approvals. Credit stays with whoever does the work (`created_by_id`); client ownership and dashboards / KPIs / Team page stay with the absent person. Private to-dos are never shared.

| Helper | Returns |
|---|---|
| `clientScopeWhere` | Owner: all. Manager: clients in their companies. Salesman: `assigned_salesman_id` in acting ids. Others: nothing. Used by every client edit route |
| `clientReadScopeWhere` | `clientScopeWhere`, plus operations: every client of their companies. Only for looking (client picker `GET clients`, raising an enquiry in `resolveEnquiryClient`); never for edits |
| `orderScopeWhere` | Owner: all. Accountant and manager: orders in their companies (`org_id`). Salesman: `created_by_id` in acting ids |
| `activeLeaveWhere`, `getCoveredUserIds`, `getActingUserIds` | Leave cover (above) |
| `taskScopeWhere` | Task visibility per role, plus the to-do rule from `lib/task-privacy.ts`: a `todo` task is only visible to its owner. Team counts and dashboards exclude to-dos (`notTodo`); the task list SQL and calendar use `todoPrivacySql` |
| `getManagerOrgIds`, `getAccountantOrgIds`, `getOperationsOrgIds` | Company ids for those roles |
| `getSalesmanOrgIds` | Companies a salesman works for (from `manager_salesman`) |
| `getManagerSalesmanIds`, `getManagerSalesmanIdsForOrg` | A manager's team, overall or per company |

Approvals have their own scope in `lib/approvals.ts` (`approvalScopeWhere`, `approvalQueueWhere`).

**Key rule:** a salesman belongs to a manager *per company* (`manager_salesman` has `org_id`). The same salesman can sit under two managers, or in two companies, as separate rows. Anything that counts people per company must filter on `org_id` and de-duplicate.

## 5. Database

### 5.1 Connection

- `datasource db` is PostgreSQL, URL from `DATABASE_URL`.
- `lib/prisma.ts` exports one shared `PrismaClient`. In development it is stored on `globalThis` so hot reload does not open new connections. Logs `error` (plus `warn` in development).
- `npm run build` runs `prisma generate` before `next build`.
- The worker and seed scripts use the same client.

### 5.2 Entity relationship diagram

```mermaid
erDiagram
  Role ||--o{ User : has
  Organization ||--o{ ManagerOrg : "managed by"
  Organization ||--o{ AccountantOrg : "served by"
  Organization ||--o{ OperationsOrg : "served by"
  Organization ||--o{ CompanyDocument : has
  Organization ||--o{ Client : owns
  Organization ||--o{ Enquiry : "raised under"
  Organization ||--o{ Order : "booked under"
  User ||--o{ ManagerOrg : is
  User ||--o{ ManagerSalesman : "manager / salesman"
  ManagerOrg ||--o{ ManagerSalesman : "team per company"
  User ||--o{ Client : "assigned salesman"
  Client ||--o{ Client : "departments"
  Client ||--o{ ClientLog : history
  Client ||--o{ ClientStatusEvent : "status changes"
  Client ||--o{ ClientContact : contacts
  Client ||--o{ ClientDocument : documents
  Client ||--o{ Task : "lead tasks"
  Client ||--o{ Enquiry : has
  Client ||--o{ Order : has
  Enquiry ||--o| Order : "becomes"
  Enquiry ||--o{ EnquiryEvent : stages
  Enquiry ||--o{ EnquiryFollowUp : comments
  Enquiry ||--o{ EnquiryAgentRequest : "rate requests"
  Agent ||--o{ EnquiryAgentRequest : receives
  Enquiry ||--o{ EnquiryQuoteOption : options
  Enquiry ||--o{ EnquiryModeOption : "extra modes"
  Enquiry ||--o{ ClientQuote : "quotes to client"
  Agent ||--o{ AgentOrg : "works for"
  Organization ||--o{ AgentOrg : "uses"
  Enquiry ||--o{ Task : "follow-up tasks"
  Task ||--o{ TaskUpdate : activity
  Order ||--o{ OrderPayment : payments
  Client ||--o{ ApprovalRequest : about
  Enquiry ||--o{ ApprovalRequest : about
  ApprovalRequest ||--o{ ApprovalAction : log
  User ||--o{ SalesmanTarget : "targets"
  User ||--o{ ReportJob : requests
```

### 5.3 Schema management

- Only two Prisma migrations exist (`prisma/migrations`, June 2026 init). Later schema changes were applied with `npm run prisma:push` (`prisma db push`) and the one-off scripts in `prisma/*.sql` (backfills such as `backfill-paid-total.sql`, `backfill-client-status-events.sql`, and status migrations). So migrations do not reproduce the live schema; **`schema.prisma` is the source of truth** and a fresh database is created with `db push`.
- Seeds: `prisma/seed.ts` (`npm run prisma:seed`, honours `SEED_SIZE`, `SEED_FORCE`), `prisma/seed-super-admin.ts` (`SUPER_ADMIN_EMAIL/NAME/PASSWORD`).
- Extension `pg_trgm` (declared in the datasource, `postgresqlExtensions` preview feature; `db push` creates it). Trigram GIN indexes on `clients` `name`, `contact_person_name`, `contact_no`, `mail_id`, `cr_no`, `department` let the "contains" searches use an index. Keep every column in an OR search indexed and avoid relation filters inside that OR (a single unindexed branch makes Postgres scan the table): the client search looks up parent companies by CR first (`parentIdsWithCr`, `lib/clients-list.ts`).
- Money is `Decimal(12,2)`; weights and volumes `Decimal(12,3)`. Dates that mean a calendar day are `@db.Date`.
- Cascade rules: deleting a client cascades to its logs, contacts, documents, tasks, enquiries, orders and approvals. Deleting an organization is **not** cascaded to clients, enquiries or orders (no `onDelete`), so those block the delete.

### 5.4 Tables and columns

Table name in the database is in brackets. Types are the Prisma types. `?` means nullable.

#### Roles, companies, people

**Role** [`roles`]: `id` (fixed ids 1 to 6), `name` unique.

**AccessRole** [`access_roles`]: `name` unique, `base_role_id` (1 to 5), `permissions` (keys from `lib/permissions.ts`), `builtin`, `customised` (false on a built-in role = follow the defaults in code). Built-in rows are added when the super admin first opens Roles or Users.

**UserAccessRole** [`user_access_roles`]: PK (`user_id`, `role_id`). A user's extra roles.

**Organization** [`organizations`] (a company)
| Column | Type | Notes |
|---|---|---|
| id | Int PK | |
| name | String unique | |
| address, phone, email, note | String? | |
| prefix | String? unique | 2 to 6 chars A-Z/0-9; enquiry ids like `SPA-ENQ-00012` |
| export_office_no, customs_code, import_office_no | String? | Registration numbers shown on enquiry PDFs |
| logo_path | String? | PNG/JPG under `uploads/companies/<id>/logo/` |
| origin_country | String? | Home country; the default-place pickers only offer places in it |
| default_sea_port, default_airport, default_land | String? | Home place per mode (location label). A new enquiry puts it in To on import, From on export (`companyHomeFor`, `types/company.ts`; autofill: `hooks/useHomeRoute.ts`, used by `EnquiryForm` and `QuickEnquiryDialog`) |
| created_at | DateTime | |

**User** [`users`]: `id`, `name`, `role_id` to Role (the base), `access_role_id?` to AccessRole (main role, null = built-in), `email` unique, `password` (bcrypt hash), `phone?`. Many relations (assigned clients, tasks, orders created and so on).

**ManagerOrg** [`manager_org`]: PK (`manager_id`, `org_id`). Manager runs the company. Deleting cascades to that company's team rows.

**AccountantOrg** [`accountant_org`]: PK (`accountant_id`, `org_id`).

**OperationsOrg** [`operations_org`]: PK (`user_id`, `org_id`).

**ManagerSalesman** [`manager_salesman`]: PK (`manager_id`, `salesman_id`, `org_id`). A salesman under a manager for one company. FK (`manager_id`, `org_id`) to ManagerOrg, so removing the manager from a company removes the team there. Indexes on (`salesman_id`, `org_id`) and `org_id`.

**CompanyDocument** [`company_documents`]: `org_id`, `label`, `doc_number?`, `expiry_date?`, `file_name`, `file_path` (relative to `uploads/`), `mime_type`, `size_bytes`, `uploaded_by_id`, timestamps.

#### Clients

**Client** [`clients`]
| Column | Type | Notes |
|---|---|---|
| id | Int PK | |
| name, contact_person_name, contact_no | String | Main contact lives here; extra people in `client_contacts`. New clients (form and import) get `name` in capitals, single-spaced (`POST /api/clients`). Adding a client refuses a duplicate CR, phone or email, and a duplicate main-company `name` (any case, `NAME_EXISTS`) only when no CR is given (a new CR = a different company); a department of a company with a CR keeps the parent's name |
| contact_person_designation, mail_id, location_coordinates, notes | String? | |
| cr_no | String? unique | Commercial registration number |
| cr_expiry_date | Date? | |
| cr_established_date | Date? | Est. date from the CR (company age) |
| cr_capital | Float? | Capital in QAR, from the CR |
| cr_sme_class | String? | Micro / Small / Medium / Large, from the CR |
| cr_qatari_percent | Float? | Qatari partners' total share %, from the CR |
| assigned_salesman_id | Int to User | Owner of the client; scoping key for salesmen |
| org_id | Int to Organization | |
| status | String | `lead, contacted, follow_up, enquiry, onboarded, dormant, lost, blacklisted` (`types/client.ts`) |
| status_changed_at | DateTime | Entered current status; used for aging |
| category | String, default `standard` | `standard` or `premium` |
| department | String? | A company handled per department is one row per department |
| parent_client_id | Int? self FK | Main row for a department row; department rows show the parent's `cr_no` |
| checklist_* (8 booleans) | Boolean | `kyc_verified, agreement_signed, rate_card_approved, integration_setup, dispatch_confirmed, billing_verified, portal_created, first_shipment` |
| credit_approved | Boolean | Set when a credit agreement is fully approved |
| credit_days_approved | Int? | |
| credit_approved_at | DateTime? | |
| created_at | DateTime | |

Indexes: salesman, org, (org, status), (salesman, status), status, category, created_at, parent.

**ClientLog** [`client_logs`]: `client_id`, `action` (text line shown as history), `done_by`, `created_at`.

**ClientStatusEvent** [`client_status_events`]: one row per status change; source of pipeline metrics. `from_status?`, `to_status`, `owner_id` (salesman credited), `actor_id?` (null for automatic), `org_id`, `source` (`manual, lead_outcome, enquiry, order, dormant_sweep, create`). Written only by `applyClientStatus`, client creation and the dormant sweep.

**ClientContact** [`client_contacts`]: `client_id`, `name`, `designation?`, `phone?`, `email?`, `created_by_id`.

**ClientDocument** [`client_documents`]: `client_id`, `description`, `doc_type?` (`cr`, `computer_card`, `signatory_id` are KYC and need an expiry; `credit_agreement` is a tagged document outside KYC, expiry optional), `expiry_date?`, file columns as for company documents, `uploaded_by_id`. Uploading a CR PDF reads its text in the browser (unpdf, `lib/cr-extract.ts`) to fill in the expiry and show the CR no., trade name, established date (company age), capital, SME class and Qatari share for checking (built on the MOCI summary PDF); on upload (or a replaced CR file) the four `cr_*` profile fields above are saved on the company row (departments show their company's), only for values found; scans give nothing and the expiry is typed by hand.

**ImportBatch** [`import_batches`]: one bulk client CSV import (`file_name`, `org_id/org_name`, `total_rows`, `failed_rows`, `status` `importing|completed|reversed|partially_reversed`, `created_by_*`, reversal fields). `clients.import_batch_id` points at it; reversing deletes the batch's clients that have no enquiries, orders, approvals or departments (`reverseImportBatch`).

**Deployment** [`deployments`]: `version`, `commit?`, `deployed_at`, `note?`. A row is added on server start when version/commit differ from the latest row (`instrumentation.ts` → `lib/deployments.ts`).

**ErrorLog** [`error_logs`]: errors grouped by `fingerprint` (source + message + route with ids stripped): `source` (`server|client`), `message`, `stack?`, `path`, `count`, `first_seen/last_seen`, `status` (`open|resolved`; a repeat reopens it). Written by `onRequestError` in `instrumentation.ts` and by `app/dashboard/error.tsx` via `POST /api/error-log`.

**SalesmanKpiLog** [`salesman_kpi_logs`]: `salesman_id`, `action`. Minimal log table.

#### Tasks

**Task** [`tasks`]
| Column | Type | Notes |
|---|---|---|
| assigned_to_id, created_by_id | Int to User | |
| description, due_date | String, DateTime | |
| notification | Boolean | |
| status | String | `pending, in_process, achieved, unsuccessful` |
| category | String? | `client_follow_up` (a task about one client; this is what used to be the separate `client_tasks` table, now merged into tasks), `order_follow_up`, `payment_follow_up`, plus `order_revision` and `lead_follow_up` constants in `types/task.ts` |
| enquiry_id | Int? | Automatic 30-day enquiry follow-ups |
| client_id | Int? | Lead follow-up; its outcome updates the client |
| outcome | String? | `contacted, follow_up, rejected` |
| closed_at | DateTime? | Closed tasks are deleted after 6 months by the cron |

**TaskUpdate** [`task_updates`]: activity per task: `action` (`contacted, follow_up, rejected, enquiry_follow_up, enquiry_stage, enquiry_closed, status, reassigned`), `note?`, `prev_due_date?`, `new_due_date?`, `created_by_id`.

#### Enquiries and quotes

**Enquiry** [`enquiries`]
| Group | Columns |
|---|---|
| Identity | `id`, `client_id`, `org_id` (defaults to client's), `enquiry_date` (Date), `created_by_id`, `created_at`, `updated_at` |
| Route | `mode`, `direction?` (import \| export; null on older enquiries), `from`, `to`, `collection_address?`, `job_ref?` (e.g. SEFL), `incoterm?` (Incoterms 2020) |
| Terms | `payment_mode`, `credit_days?` (only credit), `clearance` (bool), `notes?`. "Clearance only" needs just our end of the route: From is optional on an import, To on an export (`optionalRouteEnd`, `types/enquiry.ts`; a blank place is stored as "" and shown as "—"; main and extra modes alike). "Clearance only" in the form is not stored: it sets `job_ref` to ACLE / SCLE / RCLE for the mode (`clearanceJobRefs`) and turns `clearance` on |
| Cargo totals | `cbm`, `pieces`, `package_type?` (box, carton, pallet…, `packageTypes` in `lib/freight.ts`), `volumetric_weight?`. With dimension lines, CBM and pieces come from them; without, they are typed in and volumetric weight is worked out from CBM for the mode unless typed (`volumetric_weight` holds only a typed value). `cargoTotals(…, manual)` does both. Shown as "3 Pallets" (`packageCount`) |
| Dangerous goods | `is_dg` (bool), `un_number?` (normalised `UN1203, UN1950`) |
| Cargo | `packages?` (Json list of `{length,width,height,qty}`), `dimension_unit?` (`cm,m,ft,in`), `actual_weight?` (always kg), `weight_unit?` (`kg,lb`), `stackable?`, `chargeable_weight?` (kg), `cbm?` |
| Service | `service_type?` (sea: `20dc,40dc,40hc,20ot,40ot,20fr,40fr,20rf,40rf,lcl,ro_ro,break_bulk`), `reefer_temp?` (deg C), `gauge?` (`ig,og`), `truck_type?` (land) |
| Containers | `containers?` (sea FCL counts `[{ type, qty, temps? }]`; reefers carry one °C per container in `temps`, so two reefers can run at different temperatures, and `reefer_temp` keeps the first; e.g. 2 × 20'DC + 1 × 40'HC, entered with +/− chips); `service_type` then holds `primaryContainer()` (a reefer, else an open top, else the first) so the reefer temperature / gauge rules and older screens keep working. Labels via `equipmentLabel` / `containersLabel` in `types/enquiry.ts` |
| Money | `provisional_cost?`, `provisional_profit?` (set when quoted), `quote_lines?` (itemised quote `[{ label, cost, selling }]`; `selected_quote_option_id?` = the agent quote it came from; when set, cost = Σ cost and profit = Σ selling − Σ cost, `lib/quote-lines.ts`; older quotes have none), `actual_cost?`, `actual_profit?` (filled by accounts on the order) |
| Status | `status` default `inquiry_received`: `sent_to_client, inquiry_received, with_agent, quoted, revision_requested, confirmed, lost` |
| Lost | `cancel_reason?`, `lost_reason?` (`high_rate, late_quote, dispute, credit_terms, other`), `cancelled_at?`, `cancelled_by_id?` |
| Client form | `client_form_token?` unique, `client_form_email?`, `client_form_sent_at?`, `client_signed_name?`, `client_signed_at?`, `client_signature_path?` |
| Follow-up | `next_follow_up_at?` (Date; null means enquiry_date + 30 days) |
| Priority | `priority` smallint default 0: `0` normal, `1` medium, `2` very important (`enquiryPriorities`, `types/enquiry.ts`). Set by the raiser, their manager or the owner (`POST enquiries/[id]/priority`). Lists sort priority first, then newest; the manager's list groups by raiser (managers first, then each salesman by name) between the two (`enquiryListOrder`, `lib/enquiries.ts`). Added by `prisma/add-enquiry-priority.sql` |
| Quick enquiry | `details_pending` bool default false. `POST enquiries` with `quick: true` saves only client, company, mode, direction, an optional route (a skipped From / To is stored as "" and shown as "—" via `routePlace`; the full form requires it) optional `clearance_only` (sets `job_ref` ACLE / SCLE / RCLE and `clearance`) optional `containers` (sea) or `truck_type` (land; a reefer's temperature is asked for in the full form) and optional `extra_modes` [{ mode, from, to }] ("Also quote", up to 2, route optional, home place filled in; `parseQuickExtraModes`) (payment cash, today's date, status `inquiry_received`) and returns the ref. While true: it can be quoted / requoted, have options and be sent to the client, but not confirmed (no order) or sent to agents (`blockedByPendingDetails`, `types/enquiry.ts`); the list shows a "Details pending" chip, a banner count (`detailsPending`) and a Complete details button. Saving the full form (`PATCH enquiries/[id]`) sets it false. Counts as an enquiry like any other. Added by `prisma/add-enquiry-details-pending.sql` |
| Approval | `needs_approval` (bool), `approval_status?` (`pending, approved, rejected`) |

**EnquiryEvent** [`enquiry_events`]: stage history: `action`, `from_status?`, `to_status?`, `prev_cost?`, `prev_profit?`, `cost?`, `profit?`, `note?`, `order_id?`, `created_by_id`.

**EnquiryFollowUp** [`enquiry_follow_ups`]: `enquiry_id`, `comment`, `created_by_id`.

**Agent** [`agents`]: freight partner: `name`, `contact_person?`, `email`, `phone?`, `extra_emails[]`, `extra_phones[]`, `country?`, `network?`, `extra_networks[]` (the networks the agent is a member of; read through `agentNetworks` in `lib/agents.ts`), `code?` (legacy, no longer shown or edited), `modes[]` (`air, sea, land`), `locked`, `is_top` (top agent: listed first, starred, preselect-friendly).

**AgentOrg** [`agent_org`]: the companies an agent works for (`agent_id`, `org_id`). An agent with no rows works for all companies. `agentForOrgWhere` (`lib/agents.ts`) applies this: `GET agents?org_id=` for the pickers, send-to-agent (others are skipped) and new quote options (refused; editing an option can keep its agent after it is unlinked). Rate requests already sent are unaffected.

**EnquiryAgentRequest** [`enquiry_agent_requests`]: one "send to agent" rate request: `enquiry_id`, `agent_id`, `mode?` (the mode asked for; null = the main mode when sent), `token` unique (link `/agent-quote/<token>`), `sent_by_id`, `sent_at`, reply fields `cost?`, `notes?`, `replied_at?`. "Send to agent" takes `agent_ids[]` (up to 25): one request/token/email each; the dialog has a mode picker when the enquiry has extra modes (email, preview, suggestions and the agent's page show that mode's route / job ref / equipment over the shared cargo: `withMode`, `lib/mode-view.ts`) and preselects agents whose `modes` include that mode and whose `country` is the country of the enquiry's From (`agentMatchesRoute` in `lib/agents.ts`; the From place is resolved through the `locations` table).

**Location** [`locations`]: master list of seaports, airports and road points the From / To pickers suggest: `name`, `code?` (UN/LOCODE or IATA), `kind` (`port, airport, land`), `country`, `country_code`, `aliases[]`; unique on `(kind, name, country)`. Seeded once from `SEED_LOCATIONS` in `lib/locations.ts` when the table is empty (`getLocations` in `lib/locations-db.ts`); afterwards the table is the source. Owner and super admin edit it on `/dashboard/admin/locations`. Enquiries and rates store the place as plain text, so edits never change them.

**EnquiryQuoteOption** [`enquiry_quote_options`]: an *Option*: priced charges for an enquiry: `agent_id?` (null = no agent yet, or the agent was deleted), `agent_name?` (snapshot; null = no agent yet, `readOptionAgentId` in `lib/quote-option-agent.ts`), `mode?` (the mode it prices: the main mode or an extra mode, `readOptionMode`; null on options saved before modes = the main mode at the time), `lines` (`[{ label, cost, selling }]`), `cost`, `selling` (totals), all in `currency` (default QAR) with `fx_rate` (QAR per 1 unit, 1 for QAR; `parseFx`, `lib/quote-lines.ts`; filled from today's live rate via `GET fx-rates` and still editable, saved per option), `created_by_id`. Several per enquiry and per agent; the dialog groups them under their agent and numbers them "Option 1, 2…" per agent (`groupOptions` / `optionTitle`, `lib/quote-option-groups.ts`), "No agent yet" last; the agent can be assigned later by editing. Saved / edited / deleted through `enquiries/[id]/quote-options` (+ `/[optionId]`; sales roles and operations, enquiry still open); the Quote / Requote dialog (`components/enquiries/AgentQuotes.tsx`) lists them and "Use this option" runs the quote / requote stage action with `option_id`, copying the lines converted to QAR at the option's rate (`linesInBase`) into `quote_lines` and the totals into `provisional_cost` / `provisional_profit`, so the enquiry, orders and reports stay in QAR. The client quotation offers each option in its own currency, as typed, never converted (`buildClientQuoteSnapshot`; each snapshot option carries `currency`; `client_quotes.currency` holds the first option's, and `readClientQuoteOptions` gives it to quotations sent before per-option currency). The option in use can't be deleted; editing it changes the enquiry only once it's used again.

**EnquiryModeOption** [`enquiry_mode_options`]: an *extra mode* ("Also quote") of an enquiry: `enquiry_id` (cascade), `mode`, `from`, `to`, `job_ref`, `service_type?`, `containers?`, `reefer_temp?`, `gauge?`, `truck_type?`; `@@unique([enquiry_id, mode])`, at most 2 (the enquiry's own columns are the *main* mode). Cargo is shared. Parsed with the main mode's rules (`parseModeDetails` / `parseExtraModes`, `lib/enquiry-fields.ts`) as `extra_modes` on POST / PATCH `enquiries`; PATCH upserts by mode and deletes removed ones, refusing to remove a mode options are tagged with (`removedModeInUse`, `lib/enquiry-modes.ts`). List items carry `extra_modes` (sea, air, land order). Quoting / requoting with an option of an extra mode swaps it in (`switchMode` in `lib/enquiry-flow.ts`, `swapModes`): untagged options / agent requests get the old main mode first, the extra mode's fields move onto the enquiry, the old main becomes an extra, chargeable weight is recomputed for the new mode's divisor, and a `mode_switched` event is logged.

**UserLeave** [`user_leaves`]: a manager or salesman away: `user_id`, `cover_user_id` (same role, shares a company), `start_date`, `end_date` (last day away, `@db.Date`), `returned_at?` (back early), `created_by_id`. Set from the Users page (owner / super admin: managers and salesmen) and the manager's Team page (their salesmen) via `lib/actions/leave-actions.ts`. Blocked: overlapping leave for the same person, a cover who is on leave then, and a person who is covering someone else then. Days taken: `lib/leave.ts` (`leaveDaysTaken`, inclusive, up to today). Cancelling an upcoming leave deletes it; "Back today" sets `returned_at`; "Extend" moves `end_date` (`extendLeave`, same clash rules). The Users table tags people on leave and shows from – to, planned days and replacement; the Team page shows it in the row badge. A cover sees a banner (`components/layout/CoverBanner.tsx`).

**ClientQuote** [`client_quotes`]: options sent to the client ("Send to client" once the enquiry has saved options, until it's confirmed or lost: `CLIENT_QUOTE_STATUSES`, `components/enquiries/SendQuoteDialog.tsx`): `enquiry_id` (cascade, indexed), `token` unique (link `/quote/<token>`), `email`, `currency` (the first option's; each option in `options` has its own), `valid_until` (date; open through that day, UTC), `options` (snapshot `[{ option_id, number, mode, from, to, equipment, lines: [{ label, selling }], total }]`, `buildClientQuoteSnapshot` in `lib/client-quote.ts`: never cost, profit or agent), `pdf_path?`, `sent_by_id`, `sent_at`, `accepted_option_id?`, `accepted_at?`, `superseded_at?` (set on earlier open quotes when a new one is sent). Sending writes the PDF (`lib/client-quote-pdf.ts`), creates the row, logs `quote_sent_to_client` and emails the link with the PDF attached (template `client_quote`). The client accepts once (`clientQuoteProblem`: replaced, expired, already accepted, or the enquiry confirmed / lost are refused), which logs `client_accepted` ("Client chose Option 2 (Air)") and notes the follow-up task; the list and detail show "Client chose Option N · Mode" (`client_choice`, from the latest accepted quote) until the enquiry is confirmed or lost. Nothing is confirmed automatically.

**EmailTemplate** [`email_templates`]: a company's own wording for an outgoing email: `org_id`, `key` (`agent_rate_request`, `client_enquiry_form`, `client_quote` with `{{options}}`), `subject`, `body` (plain text with `{{placeholders}}`, blank line = paragraph); unique on `(org_id, key)`; no row = the built-in default in `lib/email-templates.ts` (which also holds the placeholders and `renderEmail`). Must keep `{{link}}`. `{{logo}}` puts the company logo in the signature (attached inline as `cid:logo` so it shows without allowing remote images; nothing shows if the company has no logo; the default templates include it). Owner / super admin edit on `/dashboard/admin/email-templates`. "Send to agent" has a Review step that previews the company template with the real shipment and lets the sender edit it for that send only (`subject` + `body` in the POST body); "Send to client" uses the company template as saved.

#### Orders and money

**Order** [`orders`]
| Column | Type | Notes |
|---|---|---|
| client_id, org_id | Int | Company is the enquiry's, else the client's |
| mode, description, payment_mode, from, to | String | |
| amount | Decimal(12,2) | Order value |
| advance_amount | Decimal(12,2) | Paid up front |
| paid_total | Decimal(12,2) | `advance_amount` + all payments. Denormalised; kept by `syncOrderPayments()` |
| status | String, default `transit` | `transit, delivered, completed, revision_requested, cancelled` |
| closed_reason | String? | For cancelled or revision |
| accounts_approval, manager_approval | String | **Retired**, kept for history (default `pending`) |
| created_by_id | Int | Salesman scoping key |
| enquiry_id | Int? unique | Enquiry it currently fulfils; cleared on revision |
| origin_enquiry_id | Int? | Enquiry it came from; kept for history |
| job_no | String? unique | |
| invoice_date, due_date | Date? | Due = invoice date + credit days for credit orders |
| created_at, updated_at | DateTime | |

**OrderPayment** [`order_payments`]: payments after the advance: `order_id`, `amount`, `paid_on` (Date), `method`, `reference?`, `notes?`, `recorded_by_id`.

**ShippingRate** [`shipping_rates`]: `location`, `port`, `carrier?`, `mode`, `container`, `price`, `currency?` default `QAR`, `valid_until?` (last valid day; after it the rate shows as expired with no price and is skipped for best price; null on old rates until edited; required on save), `updated_by_id`. Unique on (`location`, `port`, `mode`, `container`).

#### Targets, approvals, reports

**SalesmanTarget** [`salesman_targets`]: `salesman_id`, `set_by_id`, `amount`, `period_start`, `period_end` (Dates), `closed_at?` (set when a manager replaces it early).

**ApprovalRequest** [`approval_requests`]: `type` (`credit_agreement`, `enquiry`), `org_id`, `client_id`, `enquiry_id?`, `requested_by_id`, `status` (`pending, approved, rejected, cancelled`), `current_step` (index into the type's steps), `data` (Json: the form or a quote snapshot), `decided_at?`. Decided requests are deleted after 6 months.

**ApprovalAction** [`approval_actions`]: the log: `request_id`, `step` (-1 = submitted), `action` (`submitted, approved, rejected, cancelled`), `comment?`, `actor_id`.

**ReportJob** [`report_jobs`]: `type`, `params` (Json: `org, from, to` plus optional filters `staff[], mode, from_country, to_country, parts[]`, see `parseFilters` in `lib/company-report.ts`), `requested_by`, `status` (`queued, running, done, failed`), `file_path?`, `file_name?`, `error?`, `finished_at?`. PDFs kept 30 days (`lib/report-retention.ts`) or until the requester deletes them.

### 5.5 Status flows (summary)

Client status (`lib/client-status-flow.ts`):
- Moving a client to `follow_up` by hand (same endpoint) requires `follow_up_date` (YYYY-MM-DD) and creates a `client_follow_up` task for the client's assigned salesman, due that date, in the same transaction. The clients list asks for the date (and any missing contact details) in one dialog.
- Marking a client `lost` by hand (`PATCH /api/clients/[id]/status`) requires `lost_reason` (same list as enquiries) and an optional `lost_remark`; both go into the history line.
- Raise an enquiry: `lead / contacted / follow_up / lost` becomes `enquiry`; `dormant` returns to `onboarded`.
- First order: anything short of `onboarded` becomes `onboarded`.
- 60 quiet days: `onboarded` becomes `dormant` (`sweepDormantClients`).
- Only managers and owners may set or clear `blacklisted`; blacklisted clients get no new enquiries or orders.
- `enquiry`, `onboarded` and `dormant` are system statuses (`SYSTEM_STATUSES`): set by raising an enquiry, the first order and the 60-day sweep. Salesmen can't pick them by hand (status change, add client, client edit); managers, owner and super admin can, to correct. Moving a client out of them (e.g. dormant → lead) is open to everyone (`statusChangeError`, `lib/client-status-flow.ts`).

Enquiry: `sent_to_client` or `inquiry_received` then `with_agent` then `quoted` then `confirmed` (creates the order) or `lost`; `revision_requested` when accounts send an order back. Active statuses get 30-day follow-up tasks. Logging a follow-up moves the task to the next follow-up date (must be after today); the task stays open until the order or loss. An enquiry is flagged "follow-up due" only while its follow-up task's date has arrived, or while a revision task is open.

Order: `transit`, `delivered`, `completed`, with `revision_requested` and `cancelled` as exits.

Approvals (`lib/approvals.ts`, `types/approval.ts`): `credit_agreement` goes accounts, manager, owner; `enquiry` goes to manager. Super admin may act on any step. An enquiry quote needs manager approval (`enquiryNeedsApproval`) when `needs_approval` is ticked, or payment is credit and the client has no approved credit agreement, or its `credit_days` exceed the client's `credit_days_approved` (an agreement with no days sets no limit). Checked when the quote is confirmed, so enquiries already quoted follow the new rule too.

## 6. Pages (App Router)

All under `app/dashboard/<role>/`. Each role has its own tree.

| Role | Pages |
|---|---|
| admin | roles (super admin only), (overview; `?period=` this_month, quarter, or a calendar month `YYYY-MM`, see `lib/dashboard-period.ts`), overview/[kind] (drill-through lists), overview/company/[id] (one company: clients by status now and its client status history), accounts, locations (owner / super admin), email-templates (owner / super admin), control-panel (super admin only: imports + reverse, deployments, errors), agents, approvals, clients, clients/[id], companies, enquiries, my-clients (owner / super admin's own clients), orders (owner / super admin), reports, salesmen, shipping-rates, tasks (owner / super admin), users |
| manager | (team overview), my-overview, team, team/[salesmanId], tasks, my-clients, clients, clients/[id], salesmen, enquiries, orders, shipping-rates, agents, approvals, reports |
| salesman | dashboard-org, (overview), tasks, clients, clients/[id], enquiries, orders, orders/[id] |
| accountant | (dashboard), enquiries, orders, shipping-rates, agents, approvals |
| operations | enquiries, shipping-rates |
| all roles | `/dashboard/no-access`, `/dashboard/calendar` (task calendar: month / week / year, opened from the top bar icon; data from `lib/calendar.ts` via `GET /api/calendar`) |
| public | `/login`, `/enquiry-form/[token]`, `/agent-quote/[token]`, `/quote/[token]` (client quote: accept one option) |

Data for dashboards is assembled in `lib/admin-dashboard.ts`, `manager-dashboard.ts`, `accountant-dashboard.ts`, `owner-accounts.ts`, `performance.ts`, `pipeline-metrics.ts`, and streamed section by section with `Suspense` (`components/dashboard/*Sections.tsx`). Owner company cards: onboarded / lost count clients that entered that status in the period (`getAdminCompanyEntries`, same rule as the top cards), active leads are right now, order value is the period; "Top performer" is the company with the highest order value in the period, and with exactly two companies the other is "Needs attention".

## 7. API routes (`app/api`)

| Area | Routes (methods) |
|---|---|
| Auth | `auth/[...nextauth]` |
| Users | `users` (POST), `users/reset-password` (POST) |
| Clients | `clients` (GET, POST; GET `?cr=` exact CR lookup and `?name_like=` similar-name lookup for the add-client form, names only), `clients/[id]` (GET, PATCH, DELETE: super admin only; refused while the client has orders or departments, otherwise removes its enquiries, tasks, history, contacts and uploaded files), `/status`, `/checklist`, `/contacts`, `/contacts/[contactId]`, `/documents`, `/documents/[docId]`, `/tasks`, `/tasks/[taskId]`, `clients/bulk-assign` (manager: to themselves or a salesman on their team in the client's company; owner / super admin: to themselves, or a manager / salesman who works for the client's company, from the Clients page) |
| Enquiries | `enquiries` (GET, POST by salesman, manager, operations, owner, super admin), `enquiries/[id]` (PATCH), `/stage`, `/cancel`, `/follow-ups`, `/priority`, `/send-to-agent`, `/signature`, `/quote-options` (POST), `/quote-options/[optionId]` (PATCH, DELETE), `/client-quote` (POST send quote to client, roles 1–3), `/client-quote/pdf` (POST, PDF download only, no record), `enquiries/send-to-client`, `enquiries/follow-ups/sync`, `fx-rates` (GET, roles 1, 2, 3, 5: live QAR rates from open.er-api.com, cached 6 h, 503 when down; `lib/fx-rates.ts`) |
| Public forms | `enquiry-form/[token]` (POST), `agent-quote/[token]` (POST), `client-quote/[token]` (POST accept one option; rate limited, once per link) |
| Orders | `orders` (GET, POST), `orders/[id]` (GET, PATCH), `/status`, `/payments`, `/reminder`, `orders/stats` |
| Tasks | `tasks` (GET; POST by every role. `category: "todo"` is a private personal task: always assigned to the creator and hidden from everyone else, including managers and owners; accountants and operations can only create to-dos. Owners and managers may pass `assigned_to_id` for other task types), `tasks/[id]` (PATCH, DELETE), `/follow-up`, `/outcome`, `/updates` |
| Agents | `agents` (GET incl. operations, `?org_id=` limits to that company's agents; POST), `agents/[id]` (PATCH, DELETE) |
| Email jobs | `email-jobs` (GET status by ids; roles 2, 3) |
| Email templates | `email-templates` (GET any user; PUT, DELETE owner / super admin) |
| Locations | `locations` (GET any user; POST owner / super admin), `locations/[id]` (PATCH, DELETE owner / super admin) |
| Shipping rates | `shipping-rates` (GET, POST), `shipping-rates/[id]` (PATCH, DELETE) |
| Companies | `companies/[id]/documents` (POST), `/documents/[docId]`, `/documents/export`, `/logo` |
| Team | `manager-org`, `manager-salesman` (POST, DELETE), `salesman-targets` (POST) |
| Reports | `reports/company`, `reports/salesman/[id]`, `reports/jobs` (GET, POST), `reports/jobs/[id]` (DELETE), `reports/jobs/[id]/file` |
| Control panel | `import-batches` (POST start), `import-batches/[id]/finish`, `error-log` (POST from the browser); reverse / resolve are server actions in `lib/actions/control-panel-actions.ts` |
| Calendar | `calendar` (GET `?from&to&mode=rows|summary&user`) |
| Misc | `activity`, `kpi/[userId]`, `cron/cleanup-tasks` |

Server actions (`lib/actions/`) cover company, user, manager-team and approval changes made from forms.

Convention: handlers call `getSalesPalSession()`, return `401` when there is no session, check the permission with `can()` (section 4.1; the roles named above are the defaults), then use a scope helper from section 4.3.

## 8. Files and uploads

- Stored on the **server's local disk** under `uploads/` (`lib/company-documents.ts`: `UPLOAD_ROOT = <cwd>/uploads`). Paths in the database are relative to it; a path-traversal check rejects anything outside the root.
- Layout: `companies/<id>/logo/`, `clients/<id>/`, `enquiries/<id>/` (signatures), `enquiries/<id>/quotes/<token12>/Quotation-<ref>.pdf` (client quotes), `reports/<jobId>.pdf`.
- On Coolify, `uploads/` must be a **persistent volume** shared by the app and the worker, or files are lost on redeploy and the worker's reports are not visible to the app.

## 9. Background work, caching and scheduled jobs

**Reports (queue):** `POST /api/reports/jobs` inserts a `report_jobs` row and adds a job to the BullMQ queue `reports` (`lib/report-queue.ts`: 2 attempts, 3 s fixed backoff). `worker/index.mts` (concurrency 1, 120 s lock) builds the PDF with `buildCompanyReportPdf`, writes `reports/<id>.pdf`, and updates the row. It marks the row `failed` only after retries run out. Redis URL: `REDIS_URL` (default `redis://127.0.0.1:6379`). Redis is used for the queue only.

**Emails (queue):** nothing sends mail inside a request. `queueEmail` (`lib/email-queue.ts`) stores the rendered message in `email_jobs` (`kind`, `to`, `subject`, `text`, `html`, `logo_path`, `attachment_path` (a file under uploads attached as is: the client quote PDF), `status` queued|sent|failed|not_configured, `error`, `attempts`) and adds a job to the BullMQ queue `emails` (3 attempts, exponential backoff from 15 s). The worker's second `Worker` (concurrency 1, so SMTP never sees a burst) calls `deliverEmailJob`, which sends and attaches the company logo inline as `cid:logo`. Same Redis as reports. If Redis is unreachable when queueing, the email is sent directly in the request. The send dialogs get `email_job_id`s back and poll `GET /api/email-jobs?ids=` (`hooks/useEmailJobs.ts`). `not_configured` = no `SMTP_HOST`.

**Caching:** `lib/cached-queries.ts` wraps heavy reads in `unstable_cache` with a `revalidate` time (15 s to 300 s) and tags such as `admin-dashboard`, `admin-companies`, `salesman-clients`, `order-stats`, `shipping-rates`. Writes call `revalidateTag` / `revalidatePath` (for example `revalidateTeamViews()`, `revalidateTaskViews()`). When you change the shape a cached query returns, change its cache key too, or the old shape is served for up to the revalidate time.

**Cron:** `POST /api/cron/cleanup-tasks` with `Authorization: Bearer $CRON_SECRET`, daily (for example 03:00). It deletes closed tasks older than 6 months, decided approvals older than 6 months, and report jobs plus PDFs older than 30 days. It returns `503` if `CRON_SECRET` is unset.

**Email:** `lib/mailer.ts` via SMTP; used for client forms and agent rate requests.

## 10. Environment variables

| Variable | Used for |
|---|---|
| `DATABASE_URL` | PostgreSQL connection (Prisma) |
| `NEXTAUTH_SECRET` | Signs sessions and checks tokens in API routes |
| `REDIS_URL` | BullMQ connection (default `redis://127.0.0.1:6379`) |
| `APP_URL` | Absolute links in emails (`lib/public-url.ts`) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` | Outgoing mail |
| `CRON_SECRET` | Enables and protects the cleanup endpoint |
| `SOURCE_COMMIT` | Set by Coolify; shown as the commit in the sidebar (build time) |
| `SUPER_ADMIN_EMAIL`, `SUPER_ADMIN_NAME`, `SUPER_ADMIN_PASSWORD` | `seed:super-admin` |
| `SEED_SIZE`, `SEED_FORCE` | `prisma/seed.ts` |

`NEXT_PUBLIC_APP_VERSION` and `NEXT_PUBLIC_COMMIT` are set in `next.config.ts` from `package.json` and `SOURCE_COMMIT`.

## 11. Deployment and operations

- Two processes from the same repo: the web app (`npm run build`, `npm start`) and the worker (`npm run worker`, bundled with esbuild to `.worker/index.mjs`). The worker (reports and emails) needs the same `DATABASE_URL`, `REDIS_URL`, the `SMTP_*` / `MAIL_FROM` variables and the shared `uploads/` volume (report PDFs, company logos).
- First deploy of a fresh database: `prisma db push`, then `npm run prisma:seed` and/or `npm run seed:super-admin`.
- New logins get a random password shown once to their creator (section 4.2). Logins created before 2026-11-01 may still have the old shared default; ask those users to change it.
- `nodemailer` is v10; `package.json` `overrides` points next-auth's optional nodemailer peer at the same version (next-auth only uses it for email sign-in, which is not used).
- Versioning: `package.json` version, `CHANGELOG.md`, git tags `vX.Y.Z`. Version and commit show at the bottom of the sidebar.
- Control Panel tables (`import_batches`, `deployments`, `error_logs`, `clients.import_batch_id`) come from `prisma/add-control-panel.sql`; run it once on a database that predates them. `shipping_rates.valid_until` comes from `prisma/add-rate-validity.sql`.
- Tests: `npm test` runs `tests/*.test.ts` (payments, rate limit). Little else is covered.

## 12. Known limits worth remembering

- Login rate limiting is in process memory (resets on restart, not shared across instances).
- `uploads/` on local disk: needs a volume and backups; not suitable for several app servers.
- Migrations folder is behind the live schema (section 5.3).
- `Order.accounts_approval` and `manager_approval` are retired but still in the table.
- Session token role and org lists can be up to 5 minutes stale; scoping helpers re-read from the database.
