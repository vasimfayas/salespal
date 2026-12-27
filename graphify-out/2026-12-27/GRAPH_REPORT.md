# Graph Report - salespal  (2026-12-27)

## Corpus Check
- 516 files · ~312,113 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .css 2, (none) 1, .ico 1)

## Summary
- 2861 nodes · 11114 edges · 115 communities (109 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 161 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dd625f82`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- control-panel/page.tsx
- LeaveButton.tsx
- ClientOverview.tsx
- admin/layout.tsx
- index.mjs
- CompaniesClient.tsx
- [kind]/page.tsx
- utils.ts
- OrderList.tsx
- client.ts
- Button
- Skeleton
- TaskCalendar.tsx
- freight.ts
- RolesClient.tsx
- buttonVariants
- 1.10.0 - 2026-11-01
- seed.ts
- 1.8.0 - 2026-10-29
- enquiry-flow.ts
- AdminDashboardSections.tsx
- react
- cn
- PageSkeleton
- ManagerDashboardSections.tsx
- ref_node_assert
- BulkImportClientsModal.tsx
- Changelog
- enquiries.ts
- enquiryRef
- 1.9.0 - 2026-10-31
- dependencies
- EnquiryForm.tsx
- package.json
- locations-db.ts
- compilerOptions
- salesman/page.tsx
- 1.0.0 - 2026-10-28
- ApprovalsView.tsx
- 1.2.0 - 2026-10-28
- tasks-list.ts
- 1.7.0 - 2026-10-29
- proxy.ts
- SendQuoteDialog.tsx
- Sidebar.tsx
- getSalesPalSession
- company-documents.ts
- enquiry-modes.ts
- email-queue.ts
- ShippingRateModal.tsx
- next
- accountant-dashboard.ts
- admin/clients/[id]/page.tsx
- enquiry.ts
- devDependencies
- 1.4.0 - 2026-10-28
- manager-actions.ts
- formatDate
- scripts
- UsersClient.tsx
- accountant/shipping-rates/page.tsx
- Frontend Design
- client-quote/[token]/route.ts
- AgentsClient.tsx
- README.md
- SalesPal UI Rules
- Roles, permissions, approval flows and master queue: design
- cached-queries.ts
- AGENTS.md
- bench.sh
- team/page.tsx
- main
- scoping.ts
- postcss.config.mjs
- check-errors.sh
- Outlook mailbox integration — spec for Claude Code
- order.ts
- enquiry-agent.ts
- orders/[id]/page.tsx
- ThemeToggle.tsx
- Bug log
- accounts/page.tsx
- error-log.ts
- ManagerClientsList.tsx
- 1.11.0 - 2026-11-02
- EmptyState
- 5.4 Tables and columns
- In-app Outlook mailbox: design
- @prisma/client
- UserMenu.tsx
- getTokenUserId
- cr-extract.ts
- CompanyReportForm.tsx
- types/auth.ts
- client-quote.ts
- 1.16.0 - 2026-12-06
- SalesmenTargetsClient.tsx
- company-report.ts
- Quote options, multi-mode enquiries and client quotations — design
- quote/[token]/page.tsx
- SalesPal Architecture
- salesman-report.ts
- 1.12.0 - 2026-11-04
- ShippingRateTable.tsx
- EnquiryFollowUpModals.tsx
- app/layout.tsx
- 1.13.0 - 2026-11-05
- 1.15.0 - 2026-12-05
- TaskOverview.tsx
- buildEnquiryFormPdf
- 1.14.0 - 2026-11-06
- 1.5.0 - 2026-10-29
- next.config.ts
- overrides

## God Nodes (most connected - your core abstractions)
1. `cn()` - 267 edges
2. `next` - 181 edges
3. `getSalesPalSession()` - 148 edges
4. `prisma` - 139 edges
5. `react` - 129 edges
6. `can()` - 125 edges
7. `lucide-react` - 122 edges
8. `Skeleton()` - 116 edges
9. `Button` - 109 edges
10. `PageHeader()` - 97 edges

## Surprising Connections (you probably didn't know these)
- `3. Folder map` --references--> `useTasks()`  [INFERRED]
  docs/ARCHITECTURE.md → hooks/useTasks.ts
- `Non-goals` --references--> `enquiryNeedsApproval()`  [INFERRED]
  docs/superpowers/specs/2026-12-27-roles-permissions-approval-flows-design.md → lib/approvals.ts
- `2. System overview` --references--> `getSalesPalSession()`  [INFERRED]
  docs/ARCHITECTURE.md → lib/auth.ts
- `5.3 Schema management` --references--> `parentIdsWithCr()`  [INFERRED]
  docs/ARCHITECTURE.md → lib/clients-list.ts
- `2026-11-03: A client can't be linked to more than one company (postponed)` --references--> `resolveEnquiryClient()`  [INFERRED]
  docs/bugs/BUGS.md → lib/enquiries.ts

## Import Cycles
- None detected.

## Communities (115 total, 6 thin omitted)

### Community 0 - "control-panel/page.tsx"
Cohesion: 0.20
Nodes (23): BATCH_STATUS, ControlPanelPage(), DeploymentsTab(), ErrorsTab(), ImportsTab(), DeploymentNote(), ErrorActions(), ErrorStatusFilter() (+15 more)

### Community 1 - "LeaveButton.tsx"
Cohesion: 0.16
Nodes (26): LeaveButton(), end(), load(), save(), saveExtend(), show(), today(), authorize() (+18 more)

### Community 2 - "ClientOverview.tsx"
Cohesion: 0.07
Nodes (29): Client, ClientOverview(), ClientOverviewProps, ClientTask, CrProfile, CrProfileFields(), STATUS_SELECT_COLORS, TaskSelect() (+21 more)

### Community 3 - "admin/layout.tsx"
Cohesion: 0.40
Nodes (7): AdminLayout(), ManagerLayout(), SalesmanLayout(), MantineChartsProvider(), EnquiryFollowUpSync(), @mantine/charts, @mantine/core

### Community 4 - "index.mjs"
Cohesion: 0.12
Nodes (26): Bar(), buildCompanyReportPdf(), CompanyReportPdf(), deliverEmailJob(), emailLogo(), enquiryRef(), Footer(), getCompanyReport() (+18 more)

### Community 5 - "CompaniesClient.tsx"
Cohesion: 0.06
Nodes (64): AgentQuotePage(), metadata, Notice(), ClientCountRow, CompaniesClient(), ManagerSalesmanRow, Org, User (+56 more)

### Community 6 - "[kind]/page.tsx"
Cohesion: 0.10
Nodes (43): CompanyOverviewPage(), SOURCE_LABELS, ClientLink(), copy, Kind, KINDS, OverviewDrilldownPage(), AdminDashboardPage() (+35 more)

### Community 7 - "utils.ts"
Cohesion: 0.14
Nodes (27): OrderDetail(), AgentOption, AgentQuotes(), remove(), saveDraft(), use(), Draft, InBase() (+19 more)

### Community 8 - "OrderList.tsx"
Cohesion: 0.17
Nodes (21): orderNo(), overdueClass(), PastDueTable(), flash(), remindSalesman(), ReminderActions(), reminderText(), OrderRole (+13 more)

### Community 9 - "client.ts"
Cohesion: 0.06
Nodes (60): DELETE(), PATCH(), PATCH(), POST(), handleStatusChange(), handleStatusChange(), cleanText(), CONTACT_FIELD_LABELS (+52 more)

### Community 10 - "Button"
Cohesion: 0.12
Nodes (40): AddTaskDialog(), TaskForm(), CrReadNote(), DialogState, DocumentDialog(), ContactDetailsDialog(), ContactForm(), DeleteClientButton() (+32 more)

### Community 11 - "Skeleton"
Cohesion: 0.08
Nodes (25): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+17 more)

### Community 12 - "TaskCalendar.tsx"
Cohesion: 0.19
Nodes (24): addDays(), addMonths(), CalendarPerson, Chip(), DayPanel(), fmt(), iso(), KIND_ORDER (+16 more)

### Community 13 - "freight.ts"
Cohesion: 0.10
Nodes (39): CargoDimensionsField(), CargoTotalsInput, DIMENSIONS, isBlank(), PackageLineInput, Summary(), typed(), openEdit() (+31 more)

### Community 14 - "RolesClient.tsx"
Cohesion: 0.09
Nodes (40): RolesPage(), baseName(), MODULES, RolesClient(), change(), remove(), save(), Global Constraints (+32 more)

### Community 15 - "buttonVariants"
Cohesion: 0.08
Nodes (39): FollowUpsSection(), NotFound(), ClientPicker(), Option, ManagerTasksList(), ManagerTasksListProps, SalesmanItem, UnifiedTask (+31 more)

### Community 16 - "1.10.0 - 2026-11-01"
Cohesion: 0.40
Nodes (5): 1.10.0 - 2026-11-01, Added, Changed, Deploy note, Fixed

### Community 17 - "seed.ts"
Cohesion: 0.09
Nodes (22): AIR_ORIGINS, CANCEL_REASONS, CLIENT_PREFIX, CLIENT_SECTOR, DESIGNATIONS, FIRST, FOLLOW_UP_COMMENTS, JOB_REFS_BY_MODE (+14 more)

### Community 18 - "1.8.0 - 2026-10-29"
Cohesion: 0.40
Nodes (5): 1.8.0 - 2026-10-29, Added, Changed, Deploy note, Fixed

### Community 19 - "enquiry-flow.ts"
Cohesion: 0.09
Nodes (40): ACTIONS, POST(), Task 8: Using another mode's option switches the enquiry, enquiryNeedsApproval(), submitApproval(), statusAfterOrder(), toListItem(), ACTION_VERB (+32 more)

### Community 20 - "AdminDashboardSections.tsx"
Cohesion: 0.14
Nodes (21): CardSkeleton(), CardSmallSkeleton(), DeltaBadge(), getTimeAgo(), LiveActivitySection(), LostClientsSection(), SalesmanLeaderboardSection(), CompanyComparisonCard() (+13 more)

### Community 21 - "react"
Cohesion: 0.09
Nodes (25): LoginForm(), LoginPage(), Error(), MODE_NAME, SmartAlertBanner(), KIND, SignaturePad(), AddTaskModal() (+17 more)

### Community 22 - "cn"
Cohesion: 0.07
Nodes (56): KpiCardProps, ApprovalChip(), CHIP, DetailsPendingChip(), ClientChoiceChip(), MODE_NAME, CopyRefButton(), AwaitingClient() (+48 more)

### Community 23 - "PageSkeleton"
Cohesion: 0.19
Nodes (13): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+5 more)

### Community 24 - "ManagerDashboardSections.tsx"
Cohesion: 0.13
Nodes (32): ManagerDashboardPage(), PeriodKey, PeriodSelector(), ACTION_ICON_MAP, AVATAR_COLORS, FunnelAndTasksSection(), getActionIcon(), getAvatarColor() (+24 more)

### Community 25 - "ref_node_assert"
Cohesion: 0.19
Nodes (6): enquiryOwnerId(), readOptionAgentId(), readOptionMode(), base, base, blockedByPendingDetails()

### Community 26 - "BulkImportClientsModal.tsx"
Cohesion: 0.18
Nodes (13): handleReset(), BulkImportClientsModal(), close(), handleFile(), reset(), resolveSalesman(), runImport(), REQUIRED (+5 more)

### Community 27 - "Changelog"
Cohesion: 0.11
Nodes (18): 1.10.1 - 2026-11-02, 1.14.1 - 2026-12-05, 1.1.0 - 2026-10-28, 1.1.1 - 2026-10-28, 1.1.2 - 2026-10-28, 1.3.0 - 2026-10-28, 1.4.1 - 2026-10-28, 1.6.0 - 2026-10-29 (+10 more)

### Community 28 - "enquiries.ts"
Cohesion: 0.10
Nodes (37): POST(), GET(), pdfFileName(), prepareClientQuote(), statusAfterEnquiry(), clientFilterWhere(), ClientListItem, ClientListRow (+29 more)

### Community 29 - "enquiryRef"
Cohesion: 0.21
Nodes (28): submit(), CompanyReportPdf(), Cut(), Footer(), TARGET_STATE, Bar(), C, Col (+20 more)

### Community 30 - "1.9.0 - 2026-10-31"
Cohesion: 0.40
Nodes (5): 1.9.0 - 2026-10-31, Added, Changed, Deploy note, Fixed

### Community 31 - "dependencies"
Cohesion: 0.06
Nodes (32): dependencies, bcryptjs, bullmq, class-variance-authority, clsx, fflate, @fontsource/inter, ioredis (+24 more)

### Community 32 - "EnquiryForm.tsx"
Cohesion: 0.11
Nodes (40): emptyPackageLine(), packageLinesPayload(), validLines(), ClientEnquiryForm(), submit(), emptyEnquiryForm(), EnquiryForm(), EnquiryFormState (+32 more)

### Community 33 - "package.json"
Cohesion: 0.06
Nodes (31): eslintConfig, name, prisma, seed, private, version, class-variance-authority, clsx (+23 more)

### Community 34 - "locations-db.ts"
Cohesion: 0.33
Nodes (6): GET(), getLocations(), KINDS, Place, placeSearch(), SEED_LOCATIONS

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 36 - "salesman/page.tsx"
Cohesion: 0.10
Nodes (34): GET(), CardsSkeleton(), change(), ManagerMyOverviewPage(), PerformanceCards(), TaskCards(), ChartSkeleton(), HeroSkeleton() (+26 more)

### Community 37 - "1.0.0 - 2026-10-28"
Cohesion: 0.50
Nodes (4): 1.0.0 - 2026-10-28, Added, Changed, Fixed

### Community 38 - "ApprovalsView.tsx"
Cohesion: 0.12
Nodes (28): ApprovalDecision(), decide(), ApprovalCard(), CreditDetails(), EnquiryDetails(), Fields(), ACTION_LABEL, ApprovalTimeline() (+20 more)

### Community 39 - "1.2.0 - 2026-10-28"
Cohesion: 0.50
Nodes (4): 1.2.0 - 2026-10-28, Added, Changed, Fixed

### Community 40 - "tasks-list.ts"
Cohesion: 0.12
Nodes (23): GET(), CALENDAR_ROW_LIMIT, CalendarSummaryRow, CalendarTask, dayRange(), getCalendarSummary(), getCalendarTasks(), scopeSql() (+15 more)

### Community 41 - "1.7.0 - 2026-10-29"
Cohesion: 0.50
Nodes (4): 1.7.0 - 2026-10-29, Added, Changed, Deploy note

### Community 43 - "SendQuoteDialog.tsx"
Cohesion: 0.09
Nodes (34): EmailTemplateEditor(), EmailTemplatesClient(), SAMPLE, Saved, TemplateCard(), isoDate(), SendQuoteBody(), Agent (+26 more)

### Community 44 - "Sidebar.tsx"
Cohesion: 0.08
Nodes (45): DashboardLayout(), PermissionsContext, PermissionsProvider(), usePermissions(), AppShell(), LogoutOverlay(), CommandPalette(), CoverBanner() (+37 more)

### Community 45 - "getSalesPalSession"
Cohesion: 0.07
Nodes (72): handler, runtime, ApprovalsPage(), AccountantEnquiriesPage(), AccountantLayout(), AccountantOrdersPage(), AccountantOrdersSection(), OrdersListSkeleton() (+64 more)

### Community 46 - "company-documents.ts"
Cohesion: 0.08
Nodes (51): DELETE(), load(), Params, PATCH(), POST(), DELETE(), GET(), load() (+43 more)

### Community 47 - "enquiry-modes.ts"
Cohesion: 0.13
Nodes (17): Global Constraints, Part 1 — Options, Part 2 — Extra modes, Quote options, multi-mode enquiries and client quotations — Implementation Plan, Review Focus, Task 1: Agent optional on quote options, Task 3: Mode-specific parsing shared by main and extra modes, Task 4: Store extra modes (+9 more)

### Community 48 - "email-queue.ts"
Cohesion: 0.17
Nodes (16): emailLogo(), TYPES, deliverEmailJob(), EMAIL_ATTEMPTS, EMAIL_QUEUE, EmailJobStatus, emailQueue(), queueEmail() (+8 more)

### Community 49 - "ShippingRateModal.tsx"
Cohesion: 0.11
Nodes (21): emptyForm, MODES, PLACE, ShippingRateModalProps, ShippingRateTableProps, SegmentedControl(), ExchangeRates, FX_FEED_URL (+13 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (50): DELETE(), Params, PATCH(), POST(), labelMap, PATCH(), GET(), POST() (+42 more)

### Community 51 - "accountant-dashboard.ts"
Cohesion: 0.24
Nodes (11): AWAITING_DETAILS(), AwaitingOrder, DEFAULT_CREDIT_DAYS, getAccountantDashboard(), getPastDuePage(), PAST_DUE_PAGE_SIZE, PastDuePage, ReceivableOrder (+3 more)

### Community 52 - "admin/clients/[id]/page.tsx"
Cohesion: 0.07
Nodes (58): AdminClientDetailPage(), ClientDetailContent(), HistorySection(), SearchParams, ClientDetailContent(), HistorySection(), ManagerClientDetailPage(), SearchParams (+50 more)

### Community 53 - "enquiry.ts"
Cohesion: 0.08
Nodes (57): quickDetails(), ChoiceChips(), EquipmentInput, GroupLabel(), JOB_REF_GROUPS, ModeEquipmentFields(), ReeferTemps(), resizeTemps() (+49 more)

### Community 54 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, eslint-config-next, prisma, tailwindcss, @tailwindcss/postcss, tsx, @types/node (+4 more)

### Community 55 - "1.4.0 - 2026-10-28"
Cohesion: 0.67
Nodes (3): 1.4.0 - 2026-10-28, Added, Deploy note

### Community 56 - "manager-actions.ts"
Cohesion: 0.18
Nodes (16): DELETE(), POST(), DELETE(), POST(), POST(), createSalesmanAction(), verifyManager(), newTempPassword() (+8 more)

### Community 57 - "formatDate"
Cohesion: 0.12
Nodes (29): CreditRequestPanel(), submit(), ClientDetailModal(), StatCardWithDetails(), Result, SendToClientDialog(), EMPTY, KINDS (+21 more)

### Community 58 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, dev, lint, prisma:generate, prisma:push, prisma:seed, seed:super-admin (+3 more)

### Community 59 - "UsersClient.tsx"
Cohesion: 0.19
Nodes (19): EMPTY, ROLE_TONE, roleName(), RoleOption, UserRow, UsersClient(), remove(), save() (+11 more)

### Community 60 - "accountant/shipping-rates/page.tsx"
Cohesion: 0.28
Nodes (12): AccountantShippingRatesPage(), ShippingRatesSection(), ShippingRatesSkeleton(), AdminShippingRatesPage(), ManagerShippingRatesPage(), ShippingRatesSection(), ShippingRatesSkeleton(), OperationsShippingRatesPage() (+4 more)

### Community 61 - "Frontend Design"
Cohesion: 0.29
Nodes (6): Design principles, Frontend Design, Ground your designs in the subject matter, More on writing in design, Process: plan, review against the brief, build, critique, Restraint and self-critique

### Community 62 - "client-quote/[token]/route.ts"
Cohesion: 0.25
Nodes (11): POST(), MODE_NAME, POST(), POST(), POST(), readClientQuoteOptions(), noteFollowUpTasks(), allowAttempt() (+3 more)

### Community 63 - "AgentsClient.tsx"
Cohesion: 0.09
Nodes (31): AgentsPage(), AgentsPage(), AgentsPage(), AgentRow, AgentsClient(), exportAgents(), save(), CheckPill() (+23 more)

### Community 64 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 65 - "SalesPal UI Rules"
Cohesion: 0.50
Nodes (3): Docs, graphify, SalesPal UI Rules

### Community 66 - "Roles, permissions, approval flows and master queue: design"
Cohesion: 0.14
Nodes (13): Anti-goals (failure even if it works), Approaches considered, Approval flows, Data (additive only), Goals, Left to the builder, Master queue, Non-goals (+5 more)

### Community 67 - "cached-queries.ts"
Cohesion: 0.28
Nodes (13): GET(), CompaniesDashboardWrapper(), CompaniesPage(), CompaniesSkeleton(), getCachedAdminCompaniesPageAccountants, getCachedAdminCompaniesPageClientCounts, getCachedAdminCompaniesPageManagers, getCachedAdminCompaniesPageOrgs (+5 more)

### Community 69 - "bench.sh"
Cohesion: 0.83
Nodes (3): login(), run(), bench.sh script

### Community 70 - "team/page.tsx"
Cohesion: 0.43
Nodes (6): TeamPage(), TeamSection(), TeamSkeleton(), getLeaveBadges(), getCompletedEnquiryProfit(), getSalesmenWithTargets()

### Community 71 - "main"
Cohesion: 0.22
Nodes (14): between(), chance(), dateOnly(), daysAgo(), inChunks(), int(), log(), lostReasonFields() (+6 more)

### Community 73 - "scoping.ts"
Cohesion: 0.12
Nodes (41): GET(), POST(), GET(), POST(), DELETE(), PATCH(), allowedOrgIdsFor(), GET() (+33 more)

### Community 76 - "Outlook mailbox integration — spec for Claude Code"
Cohesion: 0.10
Nodes (20): At the end of each phase, Context (read the code first), Flow, Goal, Lib, Microsoft Graph, Outlook mailbox integration — spec for Claude Code, Performance and long-term rules (+12 more)

### Community 77 - "order.ts"
Cohesion: 0.15
Nodes (12): ApprovalBadge(), MonthlyOrderStat, OPEN_ORDER_STATUSES, OrderApprovalStatus, orderApprovalStatuses, OrderMode, OrderPaymentItem, orderPaymentMethods (+4 more)

### Community 78 - "enquiry-agent.ts"
Cohesion: 0.18
Nodes (13): AGENT_LINK_VALID_DAYS, AgentEnquiry, agentShipmentRows(), MODE, qty(), sendAgentRequestEmail(), DimensionUnit, dimensionUnitLabels (+5 more)

### Community 79 - "orders/[id]/page.tsx"
Cohesion: 0.60
Nodes (4): OrderDetailLoading(), OrderDetailContent(), OrderDetailPage(), getOrderById

### Community 80 - "ThemeToggle.tsx"
Cohesion: 0.21
Nodes (12): AuthLayout(), subscribe(), ThemeToggle(), useMounted(), DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuRadioItem, DropdownMenuSeparator (+4 more)

### Community 81 - "Bug log"
Cohesion: 0.29
Nodes (6): 2026-10-28: A user with history can't be deleted, and clients can't be left unassigned, 2026-10-28: Company Staff count overcounted (1.0.0, `3e4186a`), 2026-11-03: A client can't be linked to more than one company (postponed), Bug log, Fixed, Open

### Community 82 - "accounts/page.tsx"
Cohesion: 0.13
Nodes (17): dynamic, OwnerAccountsPage(), PERIOD_LABEL, PeriodKey, MonthlyTrendSection(), COLORS, compactMoney, fullMoney (+9 more)

### Community 83 - "error-log.ts"
Cohesion: 0.21
Nodes (7): Clients, onRequestError(), register(), cut(), ERROR_KEEP_DAYS, Input, logError()

### Community 84 - "ManagerClientsList.tsx"
Cohesion: 0.08
Nodes (48): Client, dropdownItemColors, ManagerClientsList(), handleAddSubmit(), ManagerClientsListProps, SalesmanItem, Client, dropdownItemColors (+40 more)

### Community 85 - "1.11.0 - 2026-11-02"
Cohesion: 0.67
Nodes (3): 1.11.0 - 2026-11-02, Added, Changed

### Community 86 - "EmptyState"
Cohesion: 0.35
Nodes (8): NoAccessPage(), CompanySection(), CompanySkeleton(), SalesmanDashboardOrgPage(), ShippingRatesSection(), ShippingRatesSkeleton(), EmptyState(), getCompanyProfiles()

### Community 87 - "5.4 Tables and columns"
Cohesion: 0.22
Nodes (10): 5.1 Connection, 5.2 Entity relationship diagram, 5.3 Schema management, 5.4 Tables and columns, 5.5 Status flows (summary), 5. Database, Orders and money, Targets, approvals, reports (+2 more)

### Community 88 - "In-app Outlook mailbox: design"
Cohesion: 0.22
Nodes (8): Approaches considered, Changes to the base spec, In-app Outlook mailbox: design, Needed from the owner before Phase 1 can be tested, Non-goals, Rules, What the user gets, Why

### Community 89 - "@prisma/client"
Cohesion: 0.09
Nodes (34): KpiCardsSection(), CACHE, Counts, getAdminCompanyEntries, getAdminCompanyScorecards, getAdminKpiCounts, getAdminLostEnquiryCounts, getAdminTaskHealth (+26 more)

### Community 90 - "UserMenu.tsx"
Cohesion: 0.18
Nodes (16): readSidebar(), ShellContext, ShellContextValue, ShellProvider(), sidebarListeners, subscribeSidebar(), UserMenu(), PerformanceReportButton() (+8 more)

### Community 91 - "getTokenUserId"
Cohesion: 0.07
Nodes (60): GET(), POST(), DELETE(), GET(), PUT(), POST(), POST(), POST() (+52 more)

### Community 92 - "cr-extract.ts"
Cohesion: 0.18
Nodes (13): addFiles(), readCr(), CrDetails, dmy(), firstDate(), isoDate(), MONTHS, parseCrText() (+5 more)

### Community 93 - "CompanyReportForm.tsx"
Cohesion: 0.23
Nodes (12): Chip(), ChipGroup(), CompanyReportForm(), DeleteButton(), ExpiryNote(), FilterNote(), iso(), Job (+4 more)

### Community 94 - "types/auth.ts"
Cohesion: 0.22
Nodes (7): JWT, next-auth, next-auth/jwt, SalesPalJwt, SalesPalSessionUser, Session, User

### Community 95 - "client-quote.ts"
Cohesion: 0.21
Nodes (12): CLIENT_QUOTE_DEFAULT_DAYS, CLIENT_QUOTE_STATUSES, clientChoiceOf(), ClientQuoteOption, clientQuoteSummary(), MODE_NAME, money(), parseClientQuoteRequest() (+4 more)

### Community 96 - "1.16.0 - 2026-12-06"
Cohesion: 0.50
Nodes (4): 1.16.0 - 2026-12-06, Added, Changed, Fixed

### Community 97 - "SalesmenTargetsClient.tsx"
Cohesion: 0.14
Nodes (25): ManagerTeamClient(), handleRemove(), saveCompanies(), ManagerTeamClientProps, useCan(), currentMonth(), period(), PERIOD_OPTIONS (+17 more)

### Community 98 - "company-report.ts"
Cohesion: 0.11
Nodes (28): GET(), runtime, POST(), PdfLogo, 9. Background work, caching and scheduled jobs, placeCountry(), CompanyReport, DEFAULT_PARTS (+20 more)

### Community 99 - "Quote options, multi-mode enquiries and client quotations — design"
Cohesion: 0.12
Nodes (15): Anti-goals (failure even if it works), Approaches considered, Behaviour, Client quotation, Constraints, Data model (all additive), Delivery order, Goals (+7 more)

### Community 100 - "quote/[token]/page.tsx"
Cohesion: 0.23
Nodes (10): ClientQuotePage(), metadata, Notice(), Shell(), ClientQuoteAccept(), Part 3 — Client quotation, Task 10: Quotation PDF, Task 12: Client page and acceptance (+2 more)

### Community 101 - "SalesPal Architecture"
Cohesion: 0.12
Nodes (14): 10. Environment variables, 11. Deployment and operations, 12. Known limits worth remembering, 1. Stack, 2. System overview, 3. Folder map, 4.1 Roles, 4.2 Sign-in (+6 more)

### Community 102 - "salesman-report.ts"
Cohesion: 0.26
Nodes (11): GET(), currentMonthKey(), getSalesmanMonthlyReport(), MonthKey, n(), Num, parseMonth(), prevMonth() (+3 more)

### Community 103 - "1.12.0 - 2026-11-04"
Cohesion: 0.67
Nodes (3): 1.12.0 - 2026-11-04, Added, Changed

### Community 104 - "ShippingRateTable.tsx"
Cohesion: 0.13
Nodes (22): Badge(), BadgeProps, BadgeVariant, VARIANT_CLASS, BADGE_MAP, MODE_ICON, RateCard(), RateCardBadge (+14 more)

### Community 105 - "EnquiryFollowUpModals.tsx"
Cohesion: 0.48
Nodes (6): FollowUpForm(), submit(), FollowUpModal(), formatDateTime(), ModalHeader(), postJson()

### Community 106 - "app/layout.tsx"
Cohesion: 0.26
Nodes (8): appFont, metadata, RootLayout(), viewport, Providers(), Toaster(), TooltipProvider, next-themes

### Community 107 - "1.13.0 - 2026-11-05"
Cohesion: 0.50
Nodes (4): 1.13.0 - 2026-11-05, Added, Changed, Removed

### Community 108 - "1.15.0 - 2026-12-05"
Cohesion: 0.67
Nodes (3): 1.15.0 - 2026-12-05, Added, Changed

### Community 109 - "TaskOverview.tsx"
Cohesion: 0.36
Nodes (6): getDueDateColor(), STATUS_PRIORITY, TaskItem, TaskOverview(), TasksSection(), TasksSkeleton()

### Community 110 - "buildEnquiryFormPdf"
Cohesion: 0.39
Nodes (9): buildEnquiryFormPdf(), checkbox(), checks(), ensure(), fieldRow(), fit(), section(), textField() (+1 more)

### Community 117 - "1.14.0 - 2026-11-06"
Cohesion: 0.67
Nodes (3): 1.14.0 - 2026-11-06, Added, Changed

### Community 118 - "1.5.0 - 2026-10-29"
Cohesion: 0.67
Nodes (3): 1.5.0 - 2026-10-29, Added, Deploy note

### Community 120 - "overrides"
Cohesion: 0.67
Nodes (3): nodemailer, overrides, next-auth

## Knowledge Gaps
- **15 isolated node(s):** `RFC-4180`, `@fontsource/inter`, `@mantine/hooks`, `@radix-ui/react-avatar`, `@radix-ui/react-tabs` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 711 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `control-panel/page.tsx`, `LeaveButton.tsx`, `ClientOverview.tsx`, `admin/layout.tsx`, `CompaniesClient.tsx`, `[kind]/page.tsx`, `utils.ts`, `OrderList.tsx`, `client.ts`, `Button`, `TaskCalendar.tsx`, `RolesClient.tsx`, `buttonVariants`, `enquiry-flow.ts`, `AdminDashboardSections.tsx`, `react`, `cn`, `ManagerDashboardSections.tsx`, `enquiries.ts`, `package.json`, `salesman/page.tsx`, `ApprovalsView.tsx`, `tasks-list.ts`, `proxy.ts`, `SendQuoteDialog.tsx`, `Sidebar.tsx`, `getSalesPalSession`, `company-documents.ts`, `admin/clients/[id]/page.tsx`, `enquiry.ts`, `manager-actions.ts`, `formatDate`, `UsersClient.tsx`, `client-quote/[token]/route.ts`, `AgentsClient.tsx`, `cached-queries.ts`, `scoping.ts`, `orders/[id]/page.tsx`, `accounts/page.tsx`, `error-log.ts`, `ManagerClientsList.tsx`, `@prisma/client`, `getTokenUserId`, `SalesmenTargetsClient.tsx`, `company-report.ts`, `quote/[token]/page.tsx`, `ShippingRateTable.tsx`, `app/layout.tsx`, `next.config.ts`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `getSalesPalSession()` (e.g. with `2. System overview` and `7. API routes (`app/api`)`) actually correct?**
  _`getSalesPalSession()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `@fontsource/inter`, `@mantine/hooks` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ClientOverview.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0707070707070707 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `control-panel/page.tsx`, `LeaveButton.tsx`, `ClientOverview.tsx`, `CompaniesClient.tsx`, `[kind]/page.tsx`, `utils.ts`, `OrderList.tsx`, `Button`, `Skeleton`, `TaskCalendar.tsx`, `freight.ts`, `RolesClient.tsx`, `buttonVariants`, `AdminDashboardSections.tsx`, `react`, `PageSkeleton`, `ManagerDashboardSections.tsx`, `BulkImportClientsModal.tsx`, `EnquiryForm.tsx`, `salesman/page.tsx`, `ApprovalsView.tsx`, `SendQuoteDialog.tsx`, `Sidebar.tsx`, `getSalesPalSession`, `ShippingRateModal.tsx`, `admin/clients/[id]/page.tsx`, `enquiry.ts`, `formatDate`, `UsersClient.tsx`, `AgentsClient.tsx`, `order.ts`, `ThemeToggle.tsx`, `accounts/page.tsx`, `ManagerClientsList.tsx`, `EmptyState`, `UserMenu.tsx`, `CompanyReportForm.tsx`, `SalesmenTargetsClient.tsx`, `quote/[token]/page.tsx`, `ShippingRateTable.tsx`, `TaskOverview.tsx`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `index.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.12413793103448276 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `control-panel/page.tsx`, `LeaveButton.tsx`, `ClientOverview.tsx`, `admin/layout.tsx`, `index.mjs`, `CompaniesClient.tsx`, `[kind]/page.tsx`, `utils.ts`, `OrderList.tsx`, `Button`, `TaskCalendar.tsx`, `RolesClient.tsx`, `buttonVariants`, `cn`, `ManagerDashboardSections.tsx`, `BulkImportClientsModal.tsx`, `EnquiryForm.tsx`, `package.json`, `salesman/page.tsx`, `ApprovalsView.tsx`, `SendQuoteDialog.tsx`, `Sidebar.tsx`, `getSalesPalSession`, `ShippingRateModal.tsx`, `admin/clients/[id]/page.tsx`, `enquiry.ts`, `formatDate`, `UsersClient.tsx`, `accountant/shipping-rates/page.tsx`, `AgentsClient.tsx`, `cached-queries.ts`, `team/page.tsx`, `scoping.ts`, `orders/[id]/page.tsx`, `ThemeToggle.tsx`, `ManagerClientsList.tsx`, `EmptyState`, `UserMenu.tsx`, `CompanyReportForm.tsx`, `SalesmenTargetsClient.tsx`, `SalesPal Architecture`, `ShippingRateTable.tsx`, `EnquiryFollowUpModals.tsx`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._