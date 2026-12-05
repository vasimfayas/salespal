# Graph Report - salespal  (2026-12-05)

## Corpus Check
- 480 files · ~288,398 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .css 2, (none) 1, .ico 1)

## Summary
- 2646 nodes · 9995 edges · 119 communities (112 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 122 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c68687ab`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- control-panel/page.tsx
- leave-actions.ts
- ManagerClientsList.tsx
- PageSkeleton
- cn
- SalesmenTargetsClient.tsx
- [kind]/page.tsx
- tasks-list.ts
- ClientOverview.tsx
- clients/route.ts
- OrderActions.tsx
- Skeleton
- TaskCalendar.tsx
- freight.ts
- list-params.ts
- buttonVariants
- 1.10.0 - 2026-11-01
- seed.ts
- 1.8.0 - 2026-10-29
- enquiry-flow.ts
- AdminDashboardSections.tsx
- client.ts
- EnquiriesClient.tsx
- ShippingRateTable.tsx
- ManagerDashboardSections.tsx
- hasRole
- formatAmount
- Changelog
- utils.ts
- company-report.ts
- 1.9.0 - 2026-10-31
- dependencies
- QuickEnquiryDialog.tsx
- package.json
- approvals.ts
- compilerOptions
- index.mjs
- 1.0.0 - 2026-10-28
- Sidebar.tsx
- 1.2.0 - 2026-10-28
- next
- 1.7.0 - 2026-10-29
- EnquiryFollowUpModals.tsx
- proxy.ts
- kpi.ts
- CompaniesClient.tsx
- email-queue.ts
- ClientHistory.tsx
- getSalesPalSession
- PageHeader
- getTokenUserId
- accountant/page.tsx
- admin/clients/[id]/page.tsx
- enquiry.ts
- devDependencies
- 1.4.0 - 2026-10-28
- parseEnquiryDetails
- ApprovalsView.tsx
- scripts
- app/layout.tsx
- ShippingRateTable
- Frontend Design
- buildEnquiryFormPdf
- team/page.tsx
- README.md
- SalesPal UI Rules
- 1.6.0 - 2026-10-29
- enquiries.ts
- AGENTS.md
- bench.sh
- admin-dashboard.ts
- BulkImportClientsModal.tsx
- isOwnerRole
- postcss.config.mjs
- check-errors.sh
- Outlook mailbox integration — spec for Claude Code
- Enquiries and quotes
- enquiry-follow-ups.ts
- company-documents.ts
- clients-list.ts
- Bug log
- clients/[id]/documents/[docId]/route.ts
- AgentsClient
- TaskOverview.tsx
- 1.11.0 - 2026-11-02
- SalesPal Architecture
- Quote options, multi-mode enquiries and client quotations — Implementation Plan
- SendToAgentDialog.tsx
- LoginForm
- salesman/page.tsx
- types/auth.ts
- allowAttempt
- cached-queries.ts
- Quote options, multi-mode enquiries and client quotations — design
- nav-meta.ts
- 1.15.0 - 2026-12-05
- OrderList.tsx
- OrderDetail.tsx
- Topbar.tsx
- TaskCard.tsx
- overrides
- next.config.ts
- 1.12.0 - 2026-11-04
- UserMenu.tsx
- revalidateEnquiryPages
- leave-badges.ts
- 1.13.0 - 2026-11-05
- order.ts
- RateCard.tsx
- EnquiryStageActions.tsx
- SendToAgentDialog
- StatusBadge.tsx
- ShellContext.tsx
- admin/clients/page.tsx
- eslint.config.mjs
- Button
- 1.14.0 - 2026-11-06
- 1.5.0 - 2026-10-29

## God Nodes (most connected - your core abstractions)
1. `cn()` - 256 edges
2. `next` - 172 edges
3. `getSalesPalSession()` - 140 edges
4. `prisma` - 131 edges
5. `react` - 122 edges
6. `Skeleton()` - 114 edges
7. `lucide-react` - 114 edges
8. `Button` - 99 edges
9. `PageHeader()` - 93 edges
10. `isOwnerRole()` - 82 edges

## Surprising Connections (you probably didn't know these)
- `Task 7: Send to agent for a chosen mode` --references--> `agentMatchesRoute()`  [INFERRED]
  docs/superpowers/plans/2026-12-05-quote-options-multimode-client-quote.md → lib/agents.ts
- `2. System overview` --references--> `getSalesPalSession()`  [INFERRED]
  docs/ARCHITECTURE.md → lib/auth.ts
- `7. API routes (`app/api`)` --references--> `getSalesPalSession()`  [INFERRED]
  docs/ARCHITECTURE.md → lib/auth.ts
- `5.3 Schema management` --references--> `parentIdsWithCr()`  [INFERRED]
  docs/ARCHITECTURE.md → lib/clients-list.ts
- `2026-11-03: A client can't be linked to more than one company (postponed)` --references--> `resolveEnquiryClient()`  [INFERRED]
  docs/bugs/BUGS.md → lib/enquiries.ts

## Import Cycles
- None detected.

## Communities (119 total, 7 thin omitted)

### Community 0 - "control-panel/page.tsx"
Cohesion: 0.19
Nodes (24): BATCH_STATUS, ControlPanelPage(), DeploymentsTab(), ErrorsTab(), ImportsTab(), DeploymentNote(), ErrorActions(), ErrorStatusFilter() (+16 more)

### Community 1 - "leave-actions.ts"
Cohesion: 0.16
Nodes (26): LeaveButton(), end(), load(), save(), saveExtend(), show(), today(), authorize() (+18 more)

### Community 2 - "ManagerClientsList.tsx"
Cohesion: 0.06
Nodes (63): Client, dropdownItemColors, ManagerClientsList(), handleAddSubmit(), ManagerClientsListProps, SalesmanItem, Client, dropdownItemColors (+55 more)

### Community 3 - "PageSkeleton"
Cohesion: 0.20
Nodes (8): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), PageSkeleton()

### Community 4 - "cn"
Cohesion: 0.10
Nodes (27): AuthLayout(), DeltaBadge(), CompanyComparisonCard(), CompanyComparisonCardProps, ComparisonStatus, getInitials(), KpiTile(), PIPELINE_STAGE_COLORS (+19 more)

### Community 5 - "SalesmenTargetsClient.tsx"
Cohesion: 0.17
Nodes (19): ManagerTeamClientProps, CompanyCheckboxes(), currentMonth(), period(), PERIOD_OPTIONS, periodDates(), periodLabel(), periodMonths() (+11 more)

### Community 6 - "[kind]/page.tsx"
Cohesion: 0.13
Nodes (28): CompanyOverviewPage(), SOURCE_LABELS, ClientLink(), copy, Kind, KINDS, OverviewDrilldownPage(), Ctx (+20 more)

### Community 7 - "tasks-list.ts"
Cohesion: 0.14
Nodes (21): AdminTasksPage(), ManagerTasksPage(), ManagerTasksSection(), ManagerTasksSkeleton(), SalesmanTasksPage(), TasksListSection(), TasksListSkeleton(), getCoveredUserIds() (+13 more)

### Community 8 - "ClientOverview.tsx"
Cohesion: 0.14
Nodes (13): Client, ClientOverview(), ClientOverviewProps, ClientTask, STATUS_SELECT_COLORS, TaskSelect(), taskStatuses, PremiumBadge() (+5 more)

### Community 9 - "clients/route.ts"
Cohesion: 0.12
Nodes (36): PATCH(), PATCH(), allowedOrgIdsFor(), GET(), POST(), handleStatusChange(), handleStatusChange(), cleanText() (+28 more)

### Community 10 - "OrderActions.tsx"
Cohesion: 0.18
Nodes (23): DocumentDialog(), ContactDetailsDialog(), ContactForm(), DeleteClientButton(), DetailsForm(), OPEN, OrderActions(), act() (+15 more)

### Community 11 - "Skeleton"
Cohesion: 0.07
Nodes (30): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+22 more)

### Community 12 - "TaskCalendar.tsx"
Cohesion: 0.11
Nodes (36): GET(), addDays(), addMonths(), AddTaskDialog(), CalendarPerson, Chip(), DayPanel(), fmt() (+28 more)

### Community 13 - "freight.ts"
Cohesion: 0.12
Nodes (32): CargoDimensionsField(), CargoTotalsInput, DIMENSIONS, isBlank(), packageLinesPayload(), Summary(), typed(), validLines() (+24 more)

### Community 14 - "list-params.ts"
Cohesion: 0.16
Nodes (20): AdminOrdersPage(), ManagerOrdersPage(), ManagerOrdersSection(), OrdersListSkeleton(), OrdersListSection(), OrdersListSkeleton(), SalesmanOrdersPage(), PAGE_SIZE (+12 more)

### Community 15 - "buttonVariants"
Cohesion: 0.11
Nodes (32): PATCH(), FollowUpsSection(), NotFound(), ClientPicker(), Option, ManagerTasksList(), ManagerTasksListProps, SalesmanItem (+24 more)

### Community 16 - "1.10.0 - 2026-11-01"
Cohesion: 0.40
Nodes (5): 1.10.0 - 2026-11-01, Added, Changed, Deploy note, Fixed

### Community 17 - "seed.ts"
Cohesion: 0.08
Nodes (37): AIR_ORIGINS, between(), CANCEL_REASONS, chance(), CLIENT_PREFIX, CLIENT_SECTOR, dateOnly(), daysAgo() (+29 more)

### Community 18 - "1.8.0 - 2026-10-29"
Cohesion: 0.40
Nodes (5): 1.8.0 - 2026-10-29, Added, Changed, Deploy note, Fixed

### Community 19 - "enquiry-flow.ts"
Cohesion: 0.12
Nodes (28): ACTIONS, POST(), 5.5 Status flows (summary), Task 8: Using another mode's option switches the enquiry, enquiryNeedsApproval(), ACTION_VERB, Actor, applyEnquiryAction() (+20 more)

### Community 20 - "AdminDashboardSections.tsx"
Cohesion: 0.14
Nodes (32): AdminDashboardPage(), CardSkeleton(), CardSmallSkeleton(), CompanyHeroSection(), getTimeAgo(), HeroSkeleton(), KpiCardsRow(), KpiSkeleton() (+24 more)

### Community 21 - "client.ts"
Cohesion: 0.09
Nodes (36): Org, DialogState, CompanyDocumentsPanel(), DocumentForm(), DocumentFormModal(), fileUrl(), ModalState, CompanyInfoCard() (+28 more)

### Community 22 - "EnquiriesClient.tsx"
Cohesion: 0.08
Nodes (46): ApprovalChip(), CHIP, DetailsPendingChip(), CopyRefButton(), AwaitingClient(), canEditEnquiry(), CompanyTag(), daysOpen() (+38 more)

### Community 23 - "ShippingRateTable.tsx"
Cohesion: 0.15
Nodes (23): emptyForm, MODES, PLACE, ShippingRateModal(), ShippingRateModalProps, MODE_ICON, ShippingRateTableProps, convert() (+15 more)

### Community 24 - "ManagerDashboardSections.tsx"
Cohesion: 0.11
Nodes (36): ManagerDashboardPage(), PeriodKey, PeriodSelector(), ACTION_ICON_MAP, AVATAR_COLORS, FunnelAndTasksSection(), getActionIcon(), getAvatarColor() (+28 more)

### Community 25 - "hasRole"
Cohesion: 0.12
Nodes (26): DELETE(), Params, PATCH(), GET(), POST(), DELETE(), load(), Params (+18 more)

### Community 26 - "formatAmount"
Cohesion: 0.19
Nodes (22): AgentOption, AgentQuotes(), remove(), saveDraft(), use(), Draft, Option, sameLines() (+14 more)

### Community 27 - "Changelog"
Cohesion: 0.12
Nodes (15): 1.10.1 - 2026-11-02, 1.14.1 - 2026-12-05, 1.1.0 - 2026-10-28, 1.1.1 - 2026-10-28, 1.1.2 - 2026-10-28, 1.3.0 - 2026-10-28, 1.4.1 - 2026-10-28, Added (+7 more)

### Community 28 - "utils.ts"
Cohesion: 0.12
Nodes (28): EMPTY, ROLE_TONE, UserRow, EMPTY, MultiInput(), EMPTY, Latest, Lookup (+20 more)

### Community 29 - "company-report.ts"
Cohesion: 0.05
Nodes (76): GET(), GET(), runtime, ReportsPage(), submit(), Chip(), ChipGroup(), CompanyReportForm() (+68 more)

### Community 30 - "1.9.0 - 2026-10-31"
Cohesion: 0.40
Nodes (5): 1.9.0 - 2026-10-31, Added, Changed, Deploy note, Fixed

### Community 31 - "dependencies"
Cohesion: 0.06
Nodes (31): dependencies, bcryptjs, bullmq, class-variance-authority, clsx, fflate, @fontsource/inter, ioredis (+23 more)

### Community 32 - "QuickEnquiryDialog.tsx"
Cohesion: 0.24
Nodes (14): ClientStatusDropdown(), ContainerChips(), EnquiryForm(), MODES, QuickEnquiryDialog(), submit(), Select(), Switch() (+6 more)

### Community 33 - "package.json"
Cohesion: 0.08
Nodes (25): name, prisma, seed, private, version, class-variance-authority, clsx, @fontsource/inter (+17 more)

### Community 34 - "approvals.ts"
Cohesion: 0.13
Nodes (28): CalendarPage(), decide(), CreditAgreementCard(), submit(), 4.3 Scoping (who sees which rows), createCreditRequest(), CreditRequestInput, decideApprovalAction() (+20 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 36 - "index.mjs"
Cohesion: 0.12
Nodes (26): Bar(), buildCompanyReportPdf(), CompanyReportPdf(), deliverEmailJob(), emailLogo(), enquiryRef(), Footer(), getCompanyReport() (+18 more)

### Community 37 - "1.0.0 - 2026-10-28"
Cohesion: 0.50
Nodes (4): 1.0.0 - 2026-10-28, Added, Changed, Fixed

### Community 38 - "Sidebar.tsx"
Cohesion: 0.28
Nodes (13): AppShell(), LogoutOverlay(), DashboardContentWrapper(), getNavGroups(), useNavigation(), RouteProgress(), useShell(), Brand() (+5 more)

### Community 39 - "1.2.0 - 2026-10-28"
Cohesion: 0.50
Nodes (4): 1.2.0 - 2026-10-28, Added, Changed, Fixed

### Community 40 - "next"
Cohesion: 0.08
Nodes (34): GET(), labelMap, PATCH(), GET(), GET(), POST(), DELETE(), runtime (+26 more)

### Community 41 - "1.7.0 - 2026-10-29"
Cohesion: 0.50
Nodes (4): 1.7.0 - 2026-10-29, Added, Changed, Deploy note

### Community 42 - "EnquiryFollowUpModals.tsx"
Cohesion: 0.53
Nodes (5): FollowUpForm(), submit(), formatDateTime(), ModalHeader(), postJson()

### Community 44 - "kpi.ts"
Cohesion: 0.29
Nodes (7): calculateKpiScore(), calculateKpiScoreProgress(), getKpiScoreBreakdown(), KPI_MAX_POINTS_PER_CLIENT, KPI_WEIGHTS, KpiBreakdownItem, KpiStatus

### Community 45 - "CompaniesClient.tsx"
Cohesion: 0.05
Nodes (74): DELETE(), POST(), POST(), ClientCountRow, CompaniesClient(), ManagerSalesmanRow, User, roleName() (+66 more)

### Community 46 - "email-queue.ts"
Cohesion: 0.18
Nodes (15): emailLogo(), deliverEmailJob(), EMAIL_ATTEMPTS, EMAIL_QUEUE, EmailJobStatus, emailQueue(), mailConfigured(), sendMail() (+7 more)

### Community 47 - "ClientHistory.tsx"
Cohesion: 0.23
Nodes (13): ClientHistory(), Empty(), RecordLink(), Route(), iconTones, KpiTile(), Tone, AppRole (+5 more)

### Community 48 - "getSalesPalSession"
Cohesion: 0.23
Nodes (12): DELETE(), POST(), AccountantLayout(), AdminLayout(), ManagerLayout(), OperationsLayout(), SalesmanLayout(), MantineChartsProvider() (+4 more)

### Community 49 - "PageHeader"
Cohesion: 0.15
Nodes (19): handler, ApprovalsPage(), ApprovalsPage(), EmailTemplatesPage(), AdminEnquiriesPage(), LocationsPage(), AdminMyClientsPage(), MyClientsSection() (+11 more)

### Community 50 - "getTokenUserId"
Cohesion: 0.13
Nodes (28): POST(), POST(), POST(), GET(), PATCH(), ACTIONS, POST(), GET() (+20 more)

### Community 51 - "accountant/page.tsx"
Cohesion: 0.15
Nodes (26): GET(), AccountantEnquiriesPage(), AccountantOrdersPage(), AccountantOrdersSection(), OrdersListSkeleton(), AccountantDashboardPage(), dynamic, orderNo() (+18 more)

### Community 52 - "admin/clients/[id]/page.tsx"
Cohesion: 0.11
Nodes (36): AdminClientDetailPage(), ClientDetailContent(), HistorySection(), SearchParams, ClientDetailContent(), HistorySection(), ManagerClientDetailPage(), SearchParams (+28 more)

### Community 53 - "enquiry.ts"
Cohesion: 0.07
Nodes (56): quickDetails(), emptyPackageLine(), PackageLineInput, emptyEnquiryForm(), EnquiryFormState, GroupLabel(), JOB_REF_GROUPS, jobRefGroupsFor() (+48 more)

### Community 54 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, eslint-config-next, prisma, tailwindcss, @tailwindcss/postcss, tsx, @types/node (+4 more)

### Community 55 - "1.4.0 - 2026-10-28"
Cohesion: 0.67
Nodes (3): 1.4.0 - 2026-10-28, Added, Deploy note

### Community 56 - "parseEnquiryDetails"
Cohesion: 0.11
Nodes (17): openEdit(), enquiryFormFrom(), Part 2 — Extra modes, Task 3: Mode-specific parsing shared by main and extra modes, Task 4: Store extra modes, Task 5: "Also quote" in the form, detail and list, Task 6: Options carry a mode, Task 7: Send to agent for a chosen mode (+9 more)

### Community 57 - "ApprovalsView.tsx"
Cohesion: 0.16
Nodes (19): ApprovalCard(), CreditDetails(), EnquiryDetails(), Fields(), ACTION_LABEL, ApprovalTimeline(), OrderPayments(), APPROVAL_KEEP_MONTHS (+11 more)

### Community 58 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, dev, lint, prisma:generate, prisma:push, prisma:seed, seed:super-admin (+3 more)

### Community 59 - "app/layout.tsx"
Cohesion: 0.26
Nodes (8): appFont, metadata, RootLayout(), viewport, Providers(), Toaster(), TooltipProvider, next-themes

### Community 60 - "ShippingRateTable"
Cohesion: 0.14
Nodes (24): AccountantShippingRatesPage(), ShippingRatesSection(), ShippingRatesSkeleton(), AdminShippingRatesPage(), ManagerShippingRatesPage(), ShippingRatesSection(), ShippingRatesSkeleton(), OperationsShippingRatesPage() (+16 more)

### Community 61 - "Frontend Design"
Cohesion: 0.29
Nodes (6): Design principles, Frontend Design, Ground your designs in the subject matter, More on writing in design, Process: plan, review against the brief, build, critique, Restraint and self-critique

### Community 62 - "buildEnquiryFormPdf"
Cohesion: 0.33
Nodes (10): buildEnquiryFormPdf(), checkbox(), checks(), ensure(), fieldRow(), fit(), section(), textField() (+2 more)

### Community 63 - "team/page.tsx"
Cohesion: 0.29
Nodes (8): AdminSalesmenPage(), UsersPage(), TeamPage(), TeamSection(), TeamSkeleton(), getLeaveBadges(), getCompletedEnquiryProfit(), getSalesmenWithTargets()

### Community 64 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 65 - "SalesPal UI Rules"
Cohesion: 0.50
Nodes (3): Docs, graphify, SalesPal UI Rules

### Community 66 - "1.6.0 - 2026-10-29"
Cohesion: 0.67
Nodes (3): 1.6.0 - 2026-10-29, Added, Changed

### Community 67 - "enquiries.ts"
Cohesion: 0.08
Nodes (56): AgentQuotePage(), metadata, Notice(), DELETE(), GET(), PUT(), POST(), POST() (+48 more)

### Community 69 - "bench.sh"
Cohesion: 0.83
Nodes (3): login(), run(), bench.sh script

### Community 70 - "admin-dashboard.ts"
Cohesion: 0.17
Nodes (17): CACHE, Counts, getAdminKpiCounts, getAdminLeaderboard, getAdminTaskHealth, statusCounts(), byPerformance(), COHORT_DAYS (+9 more)

### Community 71 - "BulkImportClientsModal.tsx"
Cohesion: 0.12
Nodes (22): handleReset(), exportAgents(), handleFile(), downloadAgentTemplate(), split(), BulkImportClientsModal(), close(), handleFile() (+14 more)

### Community 73 - "isOwnerRole"
Cohesion: 0.14
Nodes (23): DELETE(), GET(), LOGO_TYPES, Params, POST(), revalidateCompanyViews(), GET(), runtime (+15 more)

### Community 76 - "Outlook mailbox integration — spec for Claude Code"
Cohesion: 0.10
Nodes (20): At the end of each phase, Context (read the code first), Flow, Goal, Lib, Microsoft Graph, Outlook mailbox integration — spec for Claude Code, Performance and long-term rules (+12 more)

### Community 77 - "Enquiries and quotes"
Cohesion: 0.67
Nodes (4): Enquiries and quotes, enquiryListOrder(), containersLabel(), equipmentLabel()

### Community 78 - "enquiry-follow-ups.ts"
Cohesion: 0.16
Nodes (18): POST(), POST(), POST(), POST(), 9. Background work, caching and scheduled jobs, sweepDormantClients(), enquiryListInclude(), dueForFollowUp() (+10 more)

### Community 79 - "company-documents.ts"
Cohesion: 0.14
Nodes (25): DELETE(), DELETE(), findDocument(), GET(), Params, PATCH(), revalidateCompanies(), GET() (+17 more)

### Community 80 - "clients-list.ts"
Cohesion: 0.17
Nodes (18): ClientsTableSkeleton(), ManagerClientsPage(), ManagerClientsSection(), SalesmanDrilldownPage(), ClientsListSection(), ClientsTableSkeleton(), SalesmanClientsPage(), clientFilterWhere() (+10 more)

### Community 81 - "Bug log"
Cohesion: 0.29
Nodes (6): 2026-10-28: A user with history can't be deleted, and clients can't be left unassigned, 2026-10-28: Company Staff count overcounted (1.0.0, `3e4186a`), 2026-11-03: A client can't be linked to more than one company (postponed), Bug log, Fixed, Open

### Community 82 - "clients/[id]/documents/[docId]/route.ts"
Cohesion: 0.26
Nodes (17): DELETE(), GET(), load(), Params, PATCH(), GET(), Params, POST() (+9 more)

### Community 83 - "AgentsClient"
Cohesion: 0.07
Nodes (33): AgentsPage(), dynamic, OwnerAccountsPage(), PERIOD_LABEL, PeriodKey, AgentsPage(), AgentsPage(), AgentRow (+25 more)

### Community 84 - "TaskOverview.tsx"
Cohesion: 0.36
Nodes (6): getDueDateColor(), STATUS_PRIORITY, TaskItem, TaskOverview(), TasksSection(), TasksSkeleton()

### Community 85 - "1.11.0 - 2026-11-02"
Cohesion: 0.67
Nodes (3): 1.11.0 - 2026-11-02, Added, Changed

### Community 86 - "SalesPal Architecture"
Cohesion: 0.08
Nodes (22): 10. Environment variables, 11. Deployment and operations, 12. Known limits worth remembering, 1. Stack, 2. System overview, 3. Folder map, 5.1 Connection, 5.2 Entity relationship diagram (+14 more)

### Community 87 - "Quote options, multi-mode enquiries and client quotations — Implementation Plan"
Cohesion: 0.13
Nodes (15): Global Constraints, Part 1 — Options, Part 3 — Client quotation, Quote options, multi-mode enquiries and client quotations — Implementation Plan, Review Focus, Task 10: Quotation PDF, Task 12: Client page and acceptance, Task 13: Show the client's choice (+7 more)

### Community 88 - "SendToAgentDialog.tsx"
Cohesion: 0.17
Nodes (18): EmailTemplateEditor(), EmailTemplatesClient(), SAMPLE, Saved, TemplateCard(), Agent, MailContext, Sent (+10 more)

### Community 90 - "salesman/page.tsx"
Cohesion: 0.09
Nodes (40): GET(), CardsSkeleton(), change(), ManagerMyOverviewPage(), PerformanceCards(), TaskCards(), ChartSkeleton(), HeroSkeleton() (+32 more)

### Community 91 - "types/auth.ts"
Cohesion: 0.22
Nodes (7): JWT, next-auth, next-auth/jwt, SalesPalJwt, SalesPalSessionUser, Session, User

### Community 92 - "allowAttempt"
Cohesion: 0.14
Nodes (15): POST(), POST(), POST(), Clients, onRequestError(), register(), agentLinkExpired(), cut() (+7 more)

### Community 93 - "cached-queries.ts"
Cohesion: 0.26
Nodes (14): GET(), CompaniesDashboardWrapper(), CompaniesPage(), CompaniesSkeleton(), ManagerOrderStatsSection(), getCachedAdminCompaniesPageAccountants, getCachedAdminCompaniesPageClientCounts, getCachedAdminCompaniesPageManagers (+6 more)

### Community 94 - "Quote options, multi-mode enquiries and client quotations — design"
Cohesion: 0.12
Nodes (16): Anti-goals (failure even if it works), Approaches considered, Behaviour, Client quotation, Constraints, Data model (all additive), Delivery order, Extra modes (enquiry form, detail, lists) (+8 more)

### Community 95 - "nav-meta.ts"
Cohesion: 0.19
Nodes (11): DashboardIndex(), GROUPS, ICONS, isNavActive(), isShortcutActive(), NavGroup, NavItem, ROLE_LABELS (+3 more)

### Community 96 - "1.15.0 - 2026-12-05"
Cohesion: 0.67
Nodes (3): 1.15.0 - 2026-12-05, Added, Changed

### Community 97 - "OrderList.tsx"
Cohesion: 0.17
Nodes (17): OrderRole, OrderList(), flash(), openPayment(), submitPayment(), OrderListProps, orderNo(), PaidBar() (+9 more)

### Community 98 - "OrderDetail.tsx"
Cohesion: 0.38
Nodes (7): OrderDetailLoading(), OrderDetail(), OrderDetailContent(), OrderDetailPage(), OrderStatusBadge(), getOrderById, enquiryHref()

### Community 99 - "Topbar.tsx"
Cohesion: 0.25
Nodes (9): CommandPalette(), getBreadcrumbs(), getNavItems(), Topbar(), SimpleTooltip(), Tooltip, TooltipContent, TooltipTrigger (+1 more)

### Community 100 - "TaskCard.tsx"
Cohesion: 0.43
Nodes (5): getDueDateColor(), Task, TaskCard(), Task, TaskList()

### Community 101 - "overrides"
Cohesion: 0.67
Nodes (3): nodemailer, overrides, next-auth

### Community 103 - "1.12.0 - 2026-11-04"
Cohesion: 0.67
Nodes (3): 1.12.0 - 2026-11-04, Added, Changed

### Community 104 - "UserMenu.tsx"
Cohesion: 0.35
Nodes (9): UserMenu(), PerformanceReportButton(), recentMonths(), Avatar(), sizes, Popover, PopoverClose, PopoverContent (+1 more)

### Community 105 - "revalidateEnquiryPages"
Cohesion: 0.38
Nodes (9): Ctx, DELETE(), load(), PATCH(), POST(), revalidateEnquiryPages(), OPEN, parseQuoteOption() (+1 more)

### Community 106 - "leave-badges.ts"
Cohesion: 0.29
Nodes (8): DashboardLayout(), CoverBanner(), clean(), NavigationContext, NavigationContextType, NavigationProvider(), getCoveringFor(), activeLeaveWhere()

### Community 107 - "1.13.0 - 2026-11-05"
Cohesion: 0.50
Nodes (4): 1.13.0 - 2026-11-05, Added, Changed, Removed

### Community 108 - "order.ts"
Cohesion: 0.17
Nodes (11): MonthlyOrderStat, OPEN_ORDER_STATUSES, orderApprovalStatuses, OrderMode, OrderPaymentItem, orderPaymentMethods, OrderPaymentMode, OrderStatus (+3 more)

### Community 109 - "RateCard.tsx"
Cohesion: 0.24
Nodes (9): Badge(), BadgeProps, BadgeVariant, VARIANT_CLASS, BADGE_MAP, MODE_ICON, RateCard(), RateCardBadge (+1 more)

### Community 110 - "EnquiryStageActions.tsx"
Cohesion: 0.31
Nodes (9): availableActions(), ConfirmDialog(), EnquiryStageActions(), FiguresDialog(), META, orderToReopen(), primaryAction(), rowActions() (+1 more)

### Community 111 - "SendToAgentDialog"
Cohesion: 0.32
Nodes (6): SendToAgentDialog(), review(), submit(), Task 11: Send and download, EmailState, useEmailJobs()

### Community 112 - "StatusBadge.tsx"
Cohesion: 0.29
Nodes (6): TONES, STATUS_ICONS, STATUS_TONES, StatusTone, TONE_ICONS, toneClasses

### Community 113 - "ShellContext.tsx"
Cohesion: 0.38
Nodes (6): readSidebar(), ShellContext, ShellContextValue, ShellProvider(), sidebarListeners, subscribeSidebar()

### Community 114 - "admin/clients/page.tsx"
Cohesion: 0.60
Nodes (5): AdminClientsPage(), ClientsTableSkeleton(), ClientTableContainer(), getCachedAdminManagersList, getCachedAdminRelationsList

### Community 115 - "eslint.config.mjs"
Cohesion: 0.50
Nodes (3): eslintConfig, eslint, eslint-config-next

### Community 116 - "Button"
Cohesion: 0.09
Nodes (39): Error(), AgentQuoteForm(), AGENT_COLUMNS, BulkImportAgentsModal(), EXAMPLE, ApprovalDecision(), CreditRequestPanel(), blank() (+31 more)

### Community 117 - "1.14.0 - 2026-11-06"
Cohesion: 0.67
Nodes (3): 1.14.0 - 2026-11-06, Added, Changed

### Community 118 - "1.5.0 - 2026-10-29"
Cohesion: 0.67
Nodes (3): 1.5.0 - 2026-10-29, Added, Deploy note

## Knowledge Gaps
- **15 isolated node(s):** `RFC-4180`, `@fontsource/inter`, `@mantine/hooks`, `@radix-ui/react-avatar`, `@radix-ui/react-tabs` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 648 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `control-panel/page.tsx`, `leave-actions.ts`, `ManagerClientsList.tsx`, `cn`, `SalesmenTargetsClient.tsx`, `[kind]/page.tsx`, `tasks-list.ts`, `ClientOverview.tsx`, `clients/route.ts`, `OrderActions.tsx`, `TaskCalendar.tsx`, `list-params.ts`, `buttonVariants`, `enquiry-flow.ts`, `AdminDashboardSections.tsx`, `client.ts`, `EnquiriesClient.tsx`, `ShippingRateTable.tsx`, `ManagerDashboardSections.tsx`, `hasRole`, `utils.ts`, `company-report.ts`, `package.json`, `approvals.ts`, `Sidebar.tsx`, `proxy.ts`, `CompaniesClient.tsx`, `ClientHistory.tsx`, `getSalesPalSession`, `PageHeader`, `getTokenUserId`, `admin/clients/[id]/page.tsx`, `ApprovalsView.tsx`, `app/layout.tsx`, `ShippingRateTable`, `enquiries.ts`, `admin-dashboard.ts`, `isOwnerRole`, `enquiry-follow-ups.ts`, `company-documents.ts`, `clients-list.ts`, `clients/[id]/documents/[docId]/route.ts`, `AgentsClient`, `SendToAgentDialog.tsx`, `salesman/page.tsx`, `allowAttempt`, `cached-queries.ts`, `nav-meta.ts`, `OrderList.tsx`, `OrderDetail.tsx`, `Topbar.tsx`, `next.config.ts`, `revalidateEnquiryPages`, `leave-badges.ts`, `EnquiryStageActions.tsx`, `Button`?**
  _High betweenness centrality (0.158) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `getSalesPalSession()` (e.g. with `2. System overview` and `7. API routes (`app/api`)`) actually correct?**
  _`getSalesPalSession()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `@fontsource/inter`, `@mantine/hooks` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ManagerClientsList.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06267166042446941 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `control-panel/page.tsx`, `leave-actions.ts`, `ManagerClientsList.tsx`, `SalesmenTargetsClient.tsx`, `[kind]/page.tsx`, `ClientOverview.tsx`, `OrderActions.tsx`, `Skeleton`, `TaskCalendar.tsx`, `freight.ts`, `buttonVariants`, `AdminDashboardSections.tsx`, `client.ts`, `EnquiriesClient.tsx`, `ShippingRateTable.tsx`, `ManagerDashboardSections.tsx`, `formatAmount`, `utils.ts`, `company-report.ts`, `QuickEnquiryDialog.tsx`, `Sidebar.tsx`, `CompaniesClient.tsx`, `ClientHistory.tsx`, `PageHeader`, `accountant/page.tsx`, `admin/clients/[id]/page.tsx`, `enquiry.ts`, `ApprovalsView.tsx`, `ShippingRateTable`, `BulkImportClientsModal.tsx`, `AgentsClient`, `TaskOverview.tsx`, `SendToAgentDialog.tsx`, `LoginForm`, `salesman/page.tsx`, `OrderList.tsx`, `Topbar.tsx`, `UserMenu.tsx`, `RateCard.tsx`, `EnquiryStageActions.tsx`, `SendToAgentDialog`, `StatusBadge.tsx`, `Button`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.09982174688057041 - nodes in this community are weakly interconnected._
- **Why does `react` connect `utils.ts` to `control-panel/page.tsx`, `ManagerClientsList.tsx`, `cn`, `SalesmenTargetsClient.tsx`, `[kind]/page.tsx`, `tasks-list.ts`, `ClientOverview.tsx`, `OrderActions.tsx`, `TaskCalendar.tsx`, `list-params.ts`, `buttonVariants`, `AdminDashboardSections.tsx`, `client.ts`, `EnquiriesClient.tsx`, `ShippingRateTable.tsx`, `ManagerDashboardSections.tsx`, `formatAmount`, `company-report.ts`, `QuickEnquiryDialog.tsx`, `package.json`, `index.mjs`, `Sidebar.tsx`, `EnquiryFollowUpModals.tsx`, `CompaniesClient.tsx`, `getSalesPalSession`, `PageHeader`, `accountant/page.tsx`, `admin/clients/[id]/page.tsx`, `enquiry.ts`, `ShippingRateTable`, `team/page.tsx`, `BulkImportClientsModal.tsx`, `clients-list.ts`, `SalesPal Architecture`, `SendToAgentDialog.tsx`, `salesman/page.tsx`, `cached-queries.ts`, `OrderList.tsx`, `OrderDetail.tsx`, `Topbar.tsx`, `UserMenu.tsx`, `leave-badges.ts`, `EnquiryStageActions.tsx`, `SendToAgentDialog`, `ShellContext.tsx`, `admin/clients/page.tsx`, `Button`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._