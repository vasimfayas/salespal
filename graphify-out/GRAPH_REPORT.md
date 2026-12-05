# Graph Report - salespal  (2026-12-05)

## Corpus Check
- 496 files · ~297,952 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .css 2, (none) 1, .ico 1)

## Summary
- 2729 nodes · 10463 edges · 108 communities (102 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 145 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `47ebc3e8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ApprovalsView.tsx
- leave-actions.ts
- ManagerClientsList.tsx
- PageSkeleton
- cn
- CompaniesClient.tsx
- [kind]/page.tsx
- tasks-list.ts
- MonthlyTrendChart.tsx
- clients/route.ts
- titleCase
- Skeleton
- TaskCalendar.tsx
- freight.ts
- list-params.ts
- SalesmanTasksList.tsx
- 1.10.0 - 2026-11-01
- seed.ts
- 1.8.0 - 2026-10-29
- enquiries.ts
- AdminDashboardSections.tsx
- client-quote.ts
- EnquiriesClient.tsx
- ShippingRateTable.tsx
- ManagerDashboardSections.tsx
- hasRole
- AgentQuotes.tsx
- Changelog
- Button
- CompanyReportPdf.tsx
- 1.9.0 - 2026-10-31
- dependencies
- EnquiryForm.tsx
- package.json
- scoping.ts
- compilerOptions
- index.mjs
- 1.0.0 - 2026-10-28
- Sidebar.tsx
- 1.2.0 - 2026-10-28
- task.ts
- 1.7.0 - 2026-10-29
- buttonVariants
- proxy.ts
- CompanyComparisonCard.tsx
- roles.ts
- email-queue.ts
- company-actions.ts
- admin/layout.tsx
- getSalesPalSession
- next
- accountant/page.tsx
- formatAmount
- enquiry.ts
- devDependencies
- 1.4.0 - 2026-10-28
- ref_node_assert
- utils.ts
- scripts
- EnquiryStageActions.tsx
- dashboard-org/page.tsx
- Frontend Design
- buildEnquiryFormPdf
- user-actions.ts
- README.md
- SalesPal UI Rules
- 1.6.0 - 2026-10-29
- enquiry-form/[token]/page.tsx
- AGENTS.md
- bench.sh
- my-overview/page.tsx
- BulkImportClientsModal.tsx
- company-report.ts
- postcss.config.mjs
- check-errors.sh
- Outlook mailbox integration — spec for Claude Code
- salesman-report.ts
- enquiry-follow-ups.ts
- company-documents.ts
- [salesmanId]/page.tsx
- Bug log
- enquiry-agent.ts
- CompanyReportForm.tsx
- locations-db.ts
- 1.11.0 - 2026-11-02
- calendar.ts
- Quote options, multi-mode enquiries and client quotations — Implementation Plan
- SendQuoteDialog.tsx
- kpi.ts
- salesman/page.tsx
- getEnquiriesPage
- revalidateEnquiryPages
- cached-queries.ts
- Quote options, multi-mode enquiries and client quotations — design
- agents.test.ts
- 1.15.0 - 2026-12-05
- formatDate
- OrderDetail
- Card
- overrides
- next.config.ts
- 1.12.0 - 2026-11-04
- 1.13.0 - 2026-11-05
- Part 2 — Extra modes
- PageHeader
- 1.14.0 - 2026-11-06
- 1.5.0 - 2026-10-29

## God Nodes (most connected - your core abstractions)
1. `cn()` - 263 edges
2. `next` - 176 edges
3. `getSalesPalSession()` - 140 edges
4. `prisma` - 135 edges
5. `react` - 124 edges
6. `lucide-react` - 120 edges
7. `Skeleton()` - 114 edges
8. `Button` - 106 edges
9. `PageHeader()` - 93 edges
10. `formatDate()` - 85 edges

## Surprising Connections (you probably didn't know these)
- `3. Folder map` --references--> `useTasks()`  [INFERRED]
  docs/ARCHITECTURE.md → hooks/useTasks.ts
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

## Communities (108 total, 6 thin omitted)

### Community 0 - "ApprovalsView.tsx"
Cohesion: 0.10
Nodes (40): BATCH_STATUS, ControlPanelPage(), DeploymentsTab(), ErrorsTab(), ImportsTab(), ApprovalCard(), CreditDetails(), EnquiryDetails() (+32 more)

### Community 1 - "leave-actions.ts"
Cohesion: 0.20
Nodes (19): authorize(), coverCandidates(), endLeave(), extendLeave(), getLeaveInfo(), iso(), leaveClash(), LeaveInfo (+11 more)

### Community 2 - "ManagerClientsList.tsx"
Cohesion: 0.05
Nodes (77): Client, dropdownItemColors, ManagerClientsList(), handleAddSubmit(), handleStatusChange(), ManagerClientsListProps, SalesmanItem, Client (+69 more)

### Community 3 - "PageSkeleton"
Cohesion: 0.20
Nodes (8): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), PageSkeleton()

### Community 4 - "cn"
Cohesion: 0.15
Nodes (18): AuthLayout(), getDueDateColor(), STATUS_PRIORITY, TaskItem, TaskOverview(), ApprovalBadge(), subscribe(), ThemeToggle() (+10 more)

### Community 5 - "CompaniesClient.tsx"
Cohesion: 0.06
Nodes (51): AgentQuotePage(), metadata, Notice(), ClientCountRow, CompaniesClient(), ManagerSalesmanRow, Org, User (+43 more)

### Community 6 - "[kind]/page.tsx"
Cohesion: 0.15
Nodes (25): CompanyOverviewPage(), SOURCE_LABELS, ClientLink(), copy, Kind, KINDS, OverviewDrilldownPage(), Ctx (+17 more)

### Community 7 - "tasks-list.ts"
Cohesion: 0.14
Nodes (21): AdminTasksPage(), ManagerTasksPage(), ManagerTasksSection(), ManagerTasksSkeleton(), SalesmanTasksPage(), TasksListSection(), TasksListSkeleton(), getCoveredUserIds() (+13 more)

### Community 8 - "MonthlyTrendChart.tsx"
Cohesion: 0.29
Nodes (7): COLORS, compactMoney, fullMoney, TrendPoint, TrendSeries, MonthlyTrendChartLazy, MonthlyTrendChartWrapper()

### Community 9 - "clients/route.ts"
Cohesion: 0.16
Nodes (27): GET(), PATCH(), PATCH(), allowedOrgIdsFor(), GET(), POST(), cleanText(), ContactFields (+19 more)

### Community 10 - "titleCase"
Cohesion: 0.17
Nodes (25): AddTaskDialog(), TaskForm(), DocumentDialog(), ContactDetailsDialog(), ContactForm(), DeleteClientButton(), DetailsForm(), OPEN (+17 more)

### Community 11 - "Skeleton"
Cohesion: 0.07
Nodes (30): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+22 more)

### Community 12 - "TaskCalendar.tsx"
Cohesion: 0.19
Nodes (24): addDays(), addMonths(), CalendarPerson, Chip(), DayPanel(), fmt(), iso(), KIND_ORDER (+16 more)

### Community 13 - "freight.ts"
Cohesion: 0.09
Nodes (39): CargoDimensionsField(), CargoTotalsInput, DIMENSIONS, isBlank(), PackageLineInput, Summary(), typed(), validLines() (+31 more)

### Community 14 - "list-params.ts"
Cohesion: 0.11
Nodes (33): EmailTemplatesPage(), AdminOrdersPage(), ManagerOrdersPage(), ManagerOrdersSection(), OrdersListSkeleton(), OrdersListSection(), OrdersListSkeleton(), SalesmanOrdersPage() (+25 more)

### Community 15 - "SalesmanTasksList.tsx"
Cohesion: 0.12
Nodes (26): FollowUpsSection(), ManagerTasksList(), ManagerTasksListProps, SalesmanItem, UnifiedTask, assignedByLabel(), EMPTY_MESSAGES, SalesmanTasksList() (+18 more)

### Community 16 - "1.10.0 - 2026-11-01"
Cohesion: 0.40
Nodes (5): 1.10.0 - 2026-11-01, Added, Changed, Deploy note, Fixed

### Community 17 - "seed.ts"
Cohesion: 0.06
Nodes (48): AIR_ORIGINS, between(), CANCEL_REASONS, chance(), CLIENT_PREFIX, CLIENT_SECTOR, dateOnly(), daysAgo() (+40 more)

### Community 18 - "1.8.0 - 2026-10-29"
Cohesion: 0.40
Nodes (5): 1.8.0 - 2026-10-29, Added, Changed, Deploy note, Fixed

### Community 19 - "enquiries.ts"
Cohesion: 0.07
Nodes (59): POST(), POST(), PATCH(), ACTIONS, POST(), POST(), quickDetails(), POST() (+51 more)

### Community 20 - "AdminDashboardSections.tsx"
Cohesion: 0.12
Nodes (37): AdminDashboardPage(), BottomSkeleton(), CardSkeleton(), CardSmallSkeleton(), CompanyHeroSection(), DeltaBadge(), getTimeAgo(), HeroSkeleton() (+29 more)

### Community 21 - "client-quote.ts"
Cohesion: 0.14
Nodes (17): isoDate(), SendQuoteBody(), buildClientQuoteSnapshot(), CLIENT_QUOTE_DEFAULT_DAYS, clientChoiceOf(), ClientQuoteOption, clientQuoteSummary(), MODE_NAME (+9 more)

### Community 22 - "EnquiriesClient.tsx"
Cohesion: 0.08
Nodes (45): ApprovalChip(), CHIP, DetailsPendingChip(), ClientChoiceChip(), MODE_NAME, CopyRefButton(), AwaitingClient(), canEditEnquiry() (+37 more)

### Community 23 - "ShippingRateTable.tsx"
Cohesion: 0.09
Nodes (38): Badge(), BadgeProps, BadgeVariant, VARIANT_CLASS, BADGE_MAP, MODE_ICON, RateCard(), RateCardBadge (+30 more)

### Community 24 - "ManagerDashboardSections.tsx"
Cohesion: 0.11
Nodes (41): GET(), ManagerDashboardPage(), PeriodKey, PeriodSelector(), ACTION_ICON_MAP, AVATAR_COLORS, FunnelAndTasksSection(), getActionIcon() (+33 more)

### Community 25 - "hasRole"
Cohesion: 0.09
Nodes (41): DELETE(), Params, PATCH(), GET(), POST(), GET(), DELETE(), GET() (+33 more)

### Community 26 - "AgentQuotes.tsx"
Cohesion: 0.21
Nodes (20): AgentOption, AgentQuotes(), remove(), saveDraft(), use(), Draft, Option, sameLines() (+12 more)

### Community 27 - "Changelog"
Cohesion: 0.12
Nodes (15): 1.10.1 - 2026-11-02, 1.14.1 - 2026-12-05, 1.1.0 - 2026-10-28, 1.1.1 - 2026-10-28, 1.1.2 - 2026-10-28, 1.3.0 - 2026-10-28, 1.4.1 - 2026-10-28, Added (+7 more)

### Community 28 - "Button"
Cohesion: 0.06
Nodes (65): EMPTY, ROLE_TONE, roleName(), UserRow, UsersClient(), save(), AgentsClient(), exportAgents() (+57 more)

### Community 29 - "CompanyReportPdf.tsx"
Cohesion: 0.23
Nodes (25): submit(), CompanyReportPdf(), Cut(), Footer(), TARGET_STATE, Bar(), C, Col (+17 more)

### Community 30 - "1.9.0 - 2026-10-31"
Cohesion: 0.40
Nodes (5): 1.9.0 - 2026-10-31, Added, Changed, Deploy note, Fixed

### Community 31 - "dependencies"
Cohesion: 0.06
Nodes (31): dependencies, bcryptjs, bullmq, class-variance-authority, clsx, fflate, @fontsource/inter, ioredis (+23 more)

### Community 32 - "EnquiryForm.tsx"
Cohesion: 0.15
Nodes (28): ClientPicker(), EnquiryForm(), EnquiryFormState, MODE_LABEL, MODES, PAYMENT_LABEL, emptyExtraMode(), ExtraModeCard() (+20 more)

### Community 33 - "package.json"
Cohesion: 0.06
Nodes (31): eslintConfig, name, prisma, seed, private, version, class-variance-authority, clsx (+23 more)

### Community 34 - "scoping.ts"
Cohesion: 0.11
Nodes (39): GET(), POST(), PATCH(), GET(), POST(), DELETE(), PATCH(), CalendarPage() (+31 more)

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
Cohesion: 0.05
Nodes (62): DashboardLayout(), DashboardIndex(), appFont, metadata, RootLayout(), viewport, Providers(), AppShell() (+54 more)

### Community 39 - "1.2.0 - 2026-10-28"
Cohesion: 0.50
Nodes (4): 1.2.0 - 2026-10-28, Added, Changed, Fixed

### Community 40 - "task.ts"
Cohesion: 0.06
Nodes (42): POST(), DELETE(), PATCH(), GET(), GET(), POST(), useTasks(), revalidateClientViews() (+34 more)

### Community 41 - "1.7.0 - 2026-10-29"
Cohesion: 0.50
Nodes (4): 1.7.0 - 2026-10-29, Added, Changed, Deploy note

### Community 42 - "buttonVariants"
Cohesion: 0.21
Nodes (11): LoginForm(), LoginPage(), NotFound(), SmartAlertBanner(), FollowUpForm(), submit(), FollowUpModal(), formatDateTime() (+3 more)

### Community 44 - "CompanyComparisonCard.tsx"
Cohesion: 0.28
Nodes (8): CompanyComparisonCard(), CompanyComparisonCardProps, ComparisonStatus, getInitials(), KpiTile(), PIPELINE_STAGE_COLORS, STATUS_THEME, statusDotClass

### Community 45 - "roles.ts"
Cohesion: 0.15
Nodes (20): DELETE(), POST(), DELETE(), POST(), POST(), createSalesmanAction(), setSalesmanCompaniesAction(), verifyManager() (+12 more)

### Community 46 - "email-queue.ts"
Cohesion: 0.20
Nodes (13): emailLogo(), TYPES, deliverEmailJob(), EMAIL_ATTEMPTS, EMAIL_QUEUE, emailQueue(), mailConfigured(), sendMail() (+5 more)

### Community 47 - "company-actions.ts"
Cohesion: 0.21
Nodes (20): initials(), KINDS, Person, assignAccountantToOrg(), assignManagerToOrg(), assignOperationsToOrg(), assignSalesmanToManager(), cleanCompanyInput() (+12 more)

### Community 48 - "admin/layout.tsx"
Cohesion: 0.40
Nodes (7): AdminLayout(), ManagerLayout(), SalesmanLayout(), MantineChartsProvider(), EnquiryFollowUpSync(), @mantine/charts, @mantine/core

### Community 49 - "getSalesPalSession"
Cohesion: 0.14
Nodes (19): handler, ApprovalsPage(), AccountantLayout(), ApprovalsPage(), AdminSalesmenPage(), AdminShippingRatesPage(), UsersPage(), ApprovalsPage() (+11 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (40): labelMap, DELETE(), findDocument(), Params, PATCH(), revalidateCompanies(), POST(), POST() (+32 more)

### Community 51 - "accountant/page.tsx"
Cohesion: 0.17
Nodes (23): AccountantEnquiriesPage(), AccountantOrdersPage(), AccountantOrdersSection(), OrdersListSkeleton(), AccountantDashboardPage(), dynamic, orderNo(), OperationsEnquiriesPage() (+15 more)

### Community 52 - "formatAmount"
Cohesion: 0.05
Nodes (71): dynamic, OwnerAccountsPage(), PERIOD_LABEL, PeriodKey, AdminClientDetailPage(), ClientDetailContent(), HistorySection(), SearchParams (+63 more)

### Community 53 - "enquiry.ts"
Cohesion: 0.08
Nodes (55): download(), ChoiceChips(), ContainerChips(), EquipmentInput, GroupLabel(), JOB_REF_GROUPS, ModeEquipmentFields(), ReeferTemps() (+47 more)

### Community 54 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, eslint-config-next, prisma, tailwindcss, @tailwindcss/postcss, tsx, @types/node (+4 more)

### Community 55 - "1.4.0 - 2026-10-28"
Cohesion: 0.67
Nodes (3): 1.4.0 - 2026-10-28, Added, Deploy note

### Community 56 - "ref_node_assert"
Cohesion: 0.17
Nodes (7): readOptionAgentId(), readOptionMode(), base, base, air, airExtra, seaMain

### Community 57 - "utils.ts"
Cohesion: 0.09
Nodes (32): Error(), ApprovalDecision(), decide(), EMPTY, Latest, MODE_NAME, Lookup, NameMatch (+24 more)

### Community 58 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, dev, lint, prisma:generate, prisma:push, prisma:seed, seed:super-admin (+3 more)

### Community 59 - "EnquiryStageActions.tsx"
Cohesion: 0.26
Nodes (12): Action, availableActions(), ConfirmDialog(), EnquiryStageActions(), FiguresDialog(), META, orderToReopen(), primaryAction() (+4 more)

### Community 60 - "dashboard-org/page.tsx"
Cohesion: 0.20
Nodes (17): AccountantShippingRatesPage(), ShippingRatesSection(), ShippingRatesSkeleton(), ManagerShippingRatesPage(), ShippingRatesSection(), ShippingRatesSkeleton(), OperationsShippingRatesPage(), ShippingRatesSection() (+9 more)

### Community 61 - "Frontend Design"
Cohesion: 0.29
Nodes (6): Design principles, Frontend Design, Ground your designs in the subject matter, More on writing in design, Process: plan, review against the brief, build, critique, Restraint and self-critique

### Community 62 - "buildEnquiryFormPdf"
Cohesion: 0.39
Nodes (9): buildEnquiryFormPdf(), checkbox(), checks(), ensure(), fieldRow(), fit(), section(), textField() (+1 more)

### Community 63 - "user-actions.ts"
Cohesion: 0.44
Nodes (9): remove(), canManageRole(), createUser(), deleteUser(), parseUser(), Result, revalidateUsers(), updateUser() (+1 more)

### Community 64 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 65 - "SalesPal UI Rules"
Cohesion: 0.50
Nodes (3): Docs, graphify, SalesPal UI Rules

### Community 66 - "1.6.0 - 2026-10-29"
Cohesion: 0.67
Nodes (3): 1.6.0 - 2026-10-29, Added, Changed

### Community 67 - "enquiry-form/[token]/page.tsx"
Cohesion: 0.21
Nodes (13): ClientEnquiryFormPage(), metadata, Notice(), emptyPackageLine(), packageLinesPayload(), ClientEnquiryForm(), submit(), emptyEnquiryForm() (+5 more)

### Community 69 - "bench.sh"
Cohesion: 0.83
Nodes (3): login(), run(), bench.sh script

### Community 70 - "my-overview/page.tsx"
Cohesion: 0.13
Nodes (22): CardsSkeleton(), change(), ManagerMyOverviewPage(), PerformanceCards(), TaskCards(), PerformanceCardsSection(), chip, StatCard() (+14 more)

### Community 71 - "BulkImportClientsModal.tsx"
Cohesion: 0.15
Nodes (16): handleReset(), handleFile(), split(), BulkImportClientsModal(), close(), handleFile(), reset(), resolveSalesman() (+8 more)

### Community 73 - "company-report.ts"
Cohesion: 0.12
Nodes (29): GET(), runtime, GET(), POST(), runtime, select, PdfLogo, placeCountry() (+21 more)

### Community 76 - "Outlook mailbox integration — spec for Claude Code"
Cohesion: 0.10
Nodes (20): At the end of each phase, Context (read the code first), Flow, Goal, Lib, Microsoft Graph, Outlook mailbox integration — spec for Claude Code, Performance and long-term rules (+12 more)

### Community 77 - "salesman-report.ts"
Cohesion: 0.23
Nodes (13): GET(), runtime, currentMonthKey(), getSalesmanMonthlyReport(), MonthKey, n(), Num, parseMonth() (+5 more)

### Community 78 - "enquiry-follow-ups.ts"
Cohesion: 0.16
Nodes (16): POST(), POST(), 5.5 Status flows (summary), 9. Background work, caching and scheduled jobs, APPROVAL_KEEP_MONTHS, sweepDormantClients(), closeFollowUpTasks(), dueForFollowUp() (+8 more)

### Community 79 - "company-documents.ts"
Cohesion: 0.08
Nodes (46): DELETE(), load(), Params, PATCH(), POST(), DELETE(), GET(), load() (+38 more)

### Community 80 - "[salesmanId]/page.tsx"
Cohesion: 0.24
Nodes (11): ClientsTableSkeleton(), ManagerClientsPage(), ManagerClientsSection(), ManagerMyClientsPage(), MyClientsSection(), SalesmanDrilldownPage(), ClientsListSection(), ClientsTableSkeleton() (+3 more)

### Community 81 - "Bug log"
Cohesion: 0.29
Nodes (6): 2026-10-28: A user with history can't be deleted, and clients can't be left unassigned, 2026-10-28: Company Staff count overcounted (1.0.0, `3e4186a`), 2026-11-03: A client can't be linked to more than one company (postponed), Bug log, Fixed, Open

### Community 82 - "enquiry-agent.ts"
Cohesion: 0.16
Nodes (16): queueEmail(), renderEmail(), AGENT_LINK_VALID_DAYS, AgentEnquiry, agentShipmentRows(), MODE, qty(), sendAgentRequestEmail() (+8 more)

### Community 83 - "CompanyReportForm.tsx"
Cohesion: 0.18
Nodes (15): Chip(), ChipGroup(), CompanyReportForm(), DeleteButton(), ExpiryNote(), FilterNote(), iso(), Job (+7 more)

### Community 84 - "locations-db.ts"
Cohesion: 0.33
Nodes (7): GET(), LocationsPage(), getLocations(), KINDS, LOCATION_EDITOR_ROLES, placeSearch(), SEED_LOCATIONS

### Community 85 - "1.11.0 - 2026-11-02"
Cohesion: 0.67
Nodes (3): 1.11.0 - 2026-11-02, Added, Changed

### Community 86 - "calendar.ts"
Cohesion: 0.07
Nodes (30): GET(), 10. Environment variables, 11. Deployment and operations, 12. Known limits worth remembering, 1. Stack, 2. System overview, 3. Folder map, 5.1 Connection (+22 more)

### Community 87 - "Quote options, multi-mode enquiries and client quotations — Implementation Plan"
Cohesion: 0.17
Nodes (11): Global Constraints, Part 1 — Options, Part 3 — Client quotation, Quote options, multi-mode enquiries and client quotations — Implementation Plan, Review Focus, Task 10: Quotation PDF, Task 11: Send and download, Task 12: Client page and acceptance (+3 more)

### Community 88 - "SendQuoteDialog.tsx"
Cohesion: 0.12
Nodes (24): EmailTemplateEditor(), EmailTemplatesClient(), SAMPLE, Saved, TemplateCard(), Agent, MailContext, SendToAgentDialog() (+16 more)

### Community 89 - "kpi.ts"
Cohesion: 0.25
Nodes (8): calculateKpiScore(), calculateKpiScoreProgress(), getKpiScoreBreakdown(), groupStatusCounts(), KPI_MAX_POINTS_PER_CLIENT, KPI_WEIGHTS, KpiBreakdownItem, KpiStatus

### Community 90 - "salesman/page.tsx"
Cohesion: 0.10
Nodes (34): GET(), ChartSkeleton(), HeroSkeleton(), KpiCardsSection(), KpiCardsSkeleton(), MonthHeroSection(), MonthlyChartSection(), ORDER_MONTH_NAMES (+26 more)

### Community 91 - "getEnquiriesPage"
Cohesion: 0.36
Nodes (6): GET(), ManagerEnquiriesPage(), SalesmanEnquiriesPage(), enquirySearchWhere(), getEnquiriesPage(), enquiryCompanySelect

### Community 92 - "revalidateEnquiryPages"
Cohesion: 0.10
Nodes (27): POST(), MODE_NAME, POST(), Ctx, DELETE(), load(), PATCH(), POST() (+19 more)

### Community 93 - "cached-queries.ts"
Cohesion: 0.38
Nodes (10): CompaniesDashboardWrapper(), CompaniesPage(), CompaniesSkeleton(), getCachedAdminCompaniesPageAccountants, getCachedAdminCompaniesPageClientCounts, getCachedAdminCompaniesPageManagers, getCachedAdminCompaniesPageOrgs, getCachedAdminCompaniesPageRelations (+2 more)

### Community 94 - "Quote options, multi-mode enquiries and client quotations — design"
Cohesion: 0.12
Nodes (15): Anti-goals (failure even if it works), Approaches considered, Behaviour, Client quotation, Constraints, Data model (all additive), Delivery order, Goals (+7 more)

### Community 95 - "agents.test.ts"
Cohesion: 0.32
Nodes (6): NetworkPicker(), distinctNetworks(), networkSuggestions(), typedNetwork(), base, parsed()

### Community 96 - "1.15.0 - 2026-12-05"
Cohesion: 0.67
Nodes (3): 1.15.0 - 2026-12-05, Added, Changed

### Community 97 - "formatDate"
Cohesion: 0.08
Nodes (46): ManagerTeamClient(), handleRemove(), saveCompanies(), ManagerTeamClientProps, orderNo(), overdueClass(), PastDueTable(), flash() (+38 more)

### Community 98 - "OrderDetail"
Cohesion: 0.52
Nodes (5): OrderDetailLoading(), OrderDetail(), OrderDetailContent(), OrderDetailPage(), getOrderById

### Community 100 - "Card"
Cohesion: 0.24
Nodes (9): KpiCard(), KpiCardProps, getDueDateColor(), Task, TaskCard(), Task, TaskList(), Card() (+1 more)

### Community 101 - "overrides"
Cohesion: 0.67
Nodes (3): nodemailer, overrides, next-auth

### Community 103 - "1.12.0 - 2026-11-04"
Cohesion: 0.67
Nodes (3): 1.12.0 - 2026-11-04, Added, Changed

### Community 107 - "1.13.0 - 2026-11-05"
Cohesion: 0.50
Nodes (4): 1.13.0 - 2026-11-05, Added, Changed, Removed

### Community 111 - "Part 2 — Extra modes"
Cohesion: 0.33
Nodes (6): Part 2 — Extra modes, Task 3: Mode-specific parsing shared by main and extra modes, Task 4: Store extra modes, Task 6: Options carry a mode, Task 7: Send to agent for a chosen mode, ModeDetails

### Community 114 - "PageHeader"
Cohesion: 0.19
Nodes (18): AgentsPage(), AgentsPage(), AdminClientsPage(), ClientsTableSkeleton(), ClientTableContainer(), AdminEnquiriesPage(), AdminMyClientsPage(), MyClientsSection() (+10 more)

### Community 117 - "1.14.0 - 2026-11-06"
Cohesion: 0.67
Nodes (3): 1.14.0 - 2026-11-06, Added, Changed

### Community 118 - "1.5.0 - 2026-10-29"
Cohesion: 0.67
Nodes (3): 1.5.0 - 2026-10-29, Added, Deploy note

## Knowledge Gaps
- **15 isolated node(s):** `RFC-4180`, `@fontsource/inter`, `@mantine/hooks`, `@radix-ui/react-avatar`, `@radix-ui/react-tabs` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 666 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `ApprovalsView.tsx`, `ManagerClientsList.tsx`, `CompaniesClient.tsx`, `[kind]/page.tsx`, `titleCase`, `Skeleton`, `TaskCalendar.tsx`, `freight.ts`, `SalesmanTasksList.tsx`, `AdminDashboardSections.tsx`, `client-quote.ts`, `EnquiriesClient.tsx`, `ShippingRateTable.tsx`, `ManagerDashboardSections.tsx`, `AgentQuotes.tsx`, `Button`, `EnquiryForm.tsx`, `Sidebar.tsx`, `buttonVariants`, `CompanyComparisonCard.tsx`, `getSalesPalSession`, `accountant/page.tsx`, `formatAmount`, `enquiry.ts`, `utils.ts`, `EnquiryStageActions.tsx`, `my-overview/page.tsx`, `BulkImportClientsModal.tsx`, `CompanyReportForm.tsx`, `SendQuoteDialog.tsx`, `salesman/page.tsx`, `agents.test.ts`, `formatDate`, `Card`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `getSalesPalSession()` (e.g. with `2. System overview` and `7. API routes (`app/api`)`) actually correct?**
  _`getSalesPalSession()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `@fontsource/inter`, `@mantine/hooks` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ApprovalsView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09574468085106383 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `ApprovalsView.tsx`, `leave-actions.ts`, `ManagerClientsList.tsx`, `CompaniesClient.tsx`, `[kind]/page.tsx`, `tasks-list.ts`, `MonthlyTrendChart.tsx`, `clients/route.ts`, `titleCase`, `TaskCalendar.tsx`, `list-params.ts`, `SalesmanTasksList.tsx`, `enquiries.ts`, `AdminDashboardSections.tsx`, `EnquiriesClient.tsx`, `ShippingRateTable.tsx`, `ManagerDashboardSections.tsx`, `hasRole`, `Button`, `package.json`, `scoping.ts`, `Sidebar.tsx`, `task.ts`, `buttonVariants`, `proxy.ts`, `CompanyComparisonCard.tsx`, `roles.ts`, `company-actions.ts`, `admin/layout.tsx`, `getSalesPalSession`, `formatAmount`, `utils.ts`, `EnquiryStageActions.tsx`, `user-actions.ts`, `enquiry-form/[token]/page.tsx`, `my-overview/page.tsx`, `company-report.ts`, `salesman-report.ts`, `enquiry-follow-ups.ts`, `company-documents.ts`, `[salesmanId]/page.tsx`, `locations-db.ts`, `calendar.ts`, `SendQuoteDialog.tsx`, `salesman/page.tsx`, `revalidateEnquiryPages`, `cached-queries.ts`, `formatDate`, `OrderDetail`, `next.config.ts`, `PageHeader`?**
  _High betweenness centrality (0.117) - this node is a cross-community bridge._
- **Should `ManagerClientsList.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05104253544620517 - nodes in this community are weakly interconnected._
- **Why does `react` connect `utils.ts` to `ApprovalsView.tsx`, `ManagerClientsList.tsx`, `cn`, `CompaniesClient.tsx`, `[kind]/page.tsx`, `tasks-list.ts`, `titleCase`, `TaskCalendar.tsx`, `list-params.ts`, `SalesmanTasksList.tsx`, `AdminDashboardSections.tsx`, `EnquiriesClient.tsx`, `ShippingRateTable.tsx`, `ManagerDashboardSections.tsx`, `AgentQuotes.tsx`, `Button`, `EnquiryForm.tsx`, `package.json`, `index.mjs`, `Sidebar.tsx`, `task.ts`, `buttonVariants`, `company-actions.ts`, `admin/layout.tsx`, `getSalesPalSession`, `accountant/page.tsx`, `formatAmount`, `enquiry.ts`, `EnquiryStageActions.tsx`, `dashboard-org/page.tsx`, `enquiry-form/[token]/page.tsx`, `my-overview/page.tsx`, `BulkImportClientsModal.tsx`, `[salesmanId]/page.tsx`, `CompanyReportForm.tsx`, `calendar.ts`, `SendQuoteDialog.tsx`, `salesman/page.tsx`, `cached-queries.ts`, `formatDate`, `OrderDetail`, `Card`, `PageHeader`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._