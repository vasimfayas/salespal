# Graph Report - salespal  (2026-12-05)

## Corpus Check
- 485 files · ~292,059 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .css 2, (none) 1, .ico 1)

## Summary
- 2680 nodes · 10181 edges · 112 communities (105 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 140 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `af4890f3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- control-panel/page.tsx
- getLeaveInfo
- ManagerClientsList.tsx
- PageSkeleton
- cn
- Modal
- [kind]/page.tsx
- tasks-list.ts
- accounts/page.tsx
- clients/route.ts
- EnquiryStageActions.tsx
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
- company.ts
- EnquiryDetailSheet.tsx
- ShippingRateTable.tsx
- ManagerDashboardSections.tsx
- next
- AgentQuotes.tsx
- Changelog
- utils.ts
- CompanyReportPdf.tsx
- 1.9.0 - 2026-10-31
- dependencies
- EnquiryForm.tsx
- package.json
- approvals.ts
- compilerOptions
- index.mjs
- 1.0.0 - 2026-10-28
- Sidebar.tsx
- 1.2.0 - 2026-10-28
- task.ts
- 1.7.0 - 2026-10-29
- EnquiriesClient.tsx
- proxy.ts
- clientStatusLabel
- company-actions.ts
- email-queue.ts
- ClientHistory.tsx
- admin/layout.tsx
- getSalesPalSession
- scoping.ts
- accountant/page.tsx
- admin/clients/[id]/page.tsx
- enquiry.ts
- devDependencies
- 1.4.0 - 2026-10-28
- parseEnquiryDetails
- ApprovalsView.tsx
- scripts
- app/layout.tsx
- dashboard-org/page.tsx
- Frontend Design
- buildEnquiryFormPdf
- client.ts
- README.md
- SalesPal UI Rules
- 1.6.0 - 2026-10-29
- agent-quote/[token]/page.tsx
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
- isOwnerRole
- [salesmanId]/page.tsx
- Bug log
- enquiry-client-form.ts
- CompanyReportForm.tsx
- TaskOverview.tsx
- 1.11.0 - 2026-11-02
- SalesPal Architecture
- quote-options.test.ts
- EmailTemplatesClient.tsx
- ApprovalTimeline.tsx
- salesman/page.tsx
- types/auth.ts
- control-panel-actions.ts
- companies/page.tsx
- Quote options, multi-mode enquiries and client quotations — design
- 5.4 Tables and columns
- 1.15.0 - 2026-12-05
- formatAmount
- orders/[id]/page.tsx
- submitCreate
- TaskCard.tsx
- overrides
- next.config.ts
- 1.12.0 - 2026-11-04
- salesman-target.ts
- 1.13.0 - 2026-11-05
- order.ts
- SendToAgentDialog.tsx
- StatusBadge.tsx
- admin/clients/page.tsx
- 1.14.0 - 2026-11-06
- 1.5.0 - 2026-10-29

## God Nodes (most connected - your core abstractions)
1. `cn()` - 257 edges
2. `next` - 172 edges
3. `getSalesPalSession()` - 140 edges
4. `prisma` - 131 edges
5. `react` - 122 edges
6. `lucide-react` - 116 edges
7. `Skeleton()` - 114 edges
8. `Button` - 102 edges
9. `PageHeader()` - 93 edges
10. `isOwnerRole()` - 82 edges

## Surprising Connections (you probably didn't know these)
- `2. System overview` --references--> `getSalesPalSession()`  [INFERRED]
  docs/ARCHITECTURE.md → lib/auth.ts
- `7. API routes (`app/api`)` --references--> `getSalesPalSession()`  [INFERRED]
  docs/ARCHITECTURE.md → lib/auth.ts
- `5.3 Schema management` --references--> `parentIdsWithCr()`  [INFERRED]
  docs/ARCHITECTURE.md → lib/clients-list.ts
- `2026-11-03: A client can't be linked to more than one company (postponed)` --references--> `resolveEnquiryClient()`  [INFERRED]
  docs/bugs/BUGS.md → lib/enquiries.ts
- `Using an option of another mode (the swap)` --references--> `applyEnquiryAction()`  [INFERRED]
  docs/superpowers/specs/2026-12-05-quote-options-multimode-client-quote-design.md → lib/enquiry-flow.ts

## Import Cycles
- None detected.

## Communities (112 total, 7 thin omitted)

### Community 0 - "control-panel/page.tsx"
Cohesion: 0.19
Nodes (19): BATCH_STATUS, DeploymentsTab(), ErrorsTab(), ImportsTab(), DeploymentNote(), ErrorActions(), ErrorStatusFilter(), PanelPager() (+11 more)

### Community 1 - "getLeaveInfo"
Cohesion: 0.38
Nodes (7): getLeaveInfo(), iso(), day(), LeaveDates, leaveDaysTaken(), leaveLastDay(), leaveState

### Community 2 - "ManagerClientsList.tsx"
Cohesion: 0.04
Nodes (69): Client, dropdownItemColors, ManagerClientsList(), handleAddSubmit(), handleReset(), ManagerClientsListProps, SalesmanItem, Client (+61 more)

### Community 3 - "PageSkeleton"
Cohesion: 0.19
Nodes (13): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+5 more)

### Community 4 - "cn"
Cohesion: 0.16
Nodes (17): AuthLayout(), LoginForm(), LoginPage(), CheckPill(), subscribe(), ThemeToggle(), useMounted(), DropdownMenuCheckboxItem (+9 more)

### Community 5 - "Modal"
Cohesion: 0.11
Nodes (27): ClientCountRow, CompaniesClient(), ManagerSalesmanRow, Org, User, ManagerTeamClient(), handleAddSubmit(), ManagerTeamClientProps (+19 more)

### Community 6 - "[kind]/page.tsx"
Cohesion: 0.16
Nodes (24): CompanyOverviewPage(), SOURCE_LABELS, ClientLink(), copy, Kind, KINDS, OverviewDrilldownPage(), Ctx (+16 more)

### Community 7 - "tasks-list.ts"
Cohesion: 0.14
Nodes (22): ManagerTasksPage(), ManagerTasksSection(), ManagerTasksSkeleton(), SalesmanTasksPage(), TasksListSection(), TasksListSkeleton(), sizeParam(), getCoveredUserIds() (+14 more)

### Community 8 - "accounts/page.tsx"
Cohesion: 0.12
Nodes (19): dynamic, OwnerAccountsPage(), PERIOD_LABEL, PeriodKey, COLORS, compactMoney, fullMoney, TrendPoint (+11 more)

### Community 9 - "clients/route.ts"
Cohesion: 0.15
Nodes (31): PATCH(), PATCH(), POST(), handleStatusChange(), handleStatusChange(), cleanText(), CONTACT_FIELD_LABELS, ContactFields (+23 more)

### Community 10 - "EnquiryStageActions.tsx"
Cohesion: 0.13
Nodes (32): TaskForm(), DocumentDialog(), ContactDetailsDialog(), ContactForm(), DeleteClientButton(), availableActions(), ConfirmDialog(), EnquiryStageActions() (+24 more)

### Community 11 - "Skeleton"
Cohesion: 0.08
Nodes (23): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+15 more)

### Community 12 - "TaskCalendar.tsx"
Cohesion: 0.15
Nodes (28): addDays(), addMonths(), AddTaskDialog(), CalendarPerson, Chip(), DayPanel(), fmt(), iso() (+20 more)

### Community 13 - "freight.ts"
Cohesion: 0.13
Nodes (30): CargoDimensionsField(), CargoTotalsInput, DIMENSIONS, isBlank(), Summary(), typed(), validLines(), CargoSection() (+22 more)

### Community 14 - "list-params.ts"
Cohesion: 0.11
Nodes (29): ControlPanelPage(), AdminOrdersPage(), ManagerOrdersPage(), ManagerOrdersSection(), OrdersListSkeleton(), OrdersListSection(), OrdersListSkeleton(), SalesmanOrdersPage() (+21 more)

### Community 15 - "SalesmanTasksList.tsx"
Cohesion: 0.11
Nodes (32): FollowUpsSection(), ClientPicker(), ManagerTasksList(), ManagerTasksListProps, SalesmanItem, UnifiedTask, assignedByLabel(), EMPTY_MESSAGES (+24 more)

### Community 16 - "1.10.0 - 2026-11-01"
Cohesion: 0.40
Nodes (5): 1.10.0 - 2026-11-01, Added, Changed, Deploy note, Fixed

### Community 17 - "seed.ts"
Cohesion: 0.08
Nodes (38): AIR_ORIGINS, between(), CANCEL_REASONS, chance(), CLIENT_PREFIX, CLIENT_SECTOR, dateOnly(), daysAgo() (+30 more)

### Community 18 - "1.8.0 - 2026-10-29"
Cohesion: 0.40
Nodes (5): 1.8.0 - 2026-10-29, Added, Changed, Deploy note, Fixed

### Community 19 - "enquiries.ts"
Cohesion: 0.08
Nodes (61): POST(), POST(), PATCH(), ACTIONS, POST(), POST(), POST(), POST() (+53 more)

### Community 20 - "AdminDashboardSections.tsx"
Cohesion: 0.10
Nodes (44): AdminDashboardPage(), BottomSkeleton(), CardSkeleton(), CardSmallSkeleton(), CompanyHeroSection(), DeltaBadge(), getTimeAgo(), HeroSkeleton() (+36 more)

### Community 21 - "company.ts"
Cohesion: 0.18
Nodes (15): CompanyInfoCard(), docUrl(), DocumentExpiryBadge(), styles, CompanyProfile, COMPANY_DOCUMENT_ACCEPT, COMPANY_DOCUMENT_MAX_BYTES, COMPANY_LOGO_ACCEPT (+7 more)

### Community 22 - "EnquiryDetailSheet.tsx"
Cohesion: 0.10
Nodes (29): ApprovalChip(), CHIP, DetailsPendingChip(), EnquiryDetailSheet(), EVENT_TEXT, Field(), figures(), History() (+21 more)

### Community 23 - "ShippingRateTable.tsx"
Cohesion: 0.09
Nodes (39): Badge(), BadgeProps, BadgeVariant, VARIANT_CLASS, BADGE_MAP, MODE_ICON, RateCard(), RateCardBadge (+31 more)

### Community 24 - "ManagerDashboardSections.tsx"
Cohesion: 0.09
Nodes (47): GET(), ManagerDashboardPage(), PeriodKey, PeriodSelector(), MonthHeroSection(), ACTION_ICON_MAP, AVATAR_COLORS, FunnelAndTasksSection() (+39 more)

### Community 25 - "next"
Cohesion: 0.06
Nodes (52): DELETE(), Params, PATCH(), GET(), POST(), labelMap, PATCH(), DELETE() (+44 more)

### Community 26 - "AgentQuotes.tsx"
Cohesion: 0.21
Nodes (20): AgentOption, AgentQuotes(), remove(), saveDraft(), use(), Draft, Option, sameLines() (+12 more)

### Community 27 - "Changelog"
Cohesion: 0.12
Nodes (15): 1.10.1 - 2026-11-02, 1.14.1 - 2026-12-05, 1.1.0 - 2026-10-28, 1.1.1 - 2026-10-28, 1.1.2 - 2026-10-28, 1.3.0 - 2026-10-28, 1.4.1 - 2026-10-28, Added (+7 more)

### Community 28 - "utils.ts"
Cohesion: 0.07
Nodes (59): EMPTY, ROLE_TONE, roleName(), UserRow, UsersClient(), Error(), AgentQuoteForm(), EMPTY (+51 more)

### Community 29 - "CompanyReportPdf.tsx"
Cohesion: 0.21
Nodes (28): submit(), CompanyReportPdf(), Cut(), Footer(), TARGET_STATE, Bar(), C, Col (+20 more)

### Community 30 - "1.9.0 - 2026-10-31"
Cohesion: 0.40
Nodes (5): 1.9.0 - 2026-10-31, Added, Changed, Deploy note, Fixed

### Community 31 - "dependencies"
Cohesion: 0.06
Nodes (31): dependencies, bcryptjs, bullmq, class-variance-authority, clsx, fflate, @fontsource/inter, ioredis (+23 more)

### Community 32 - "EnquiryForm.tsx"
Cohesion: 0.10
Nodes (38): emptyPackageLine(), PackageLineInput, packageLinesPayload(), ClientEnquiryForm(), submit(), emptyEnquiryForm(), EnquiryForm(), EnquiryFormState (+30 more)

### Community 33 - "package.json"
Cohesion: 0.06
Nodes (31): eslintConfig, name, prisma, seed, private, version, class-variance-authority, clsx (+23 more)

### Community 34 - "approvals.ts"
Cohesion: 0.11
Nodes (27): GET(), CalendarPage(), submit(), 4.3 Scoping (who sees which rows), createCreditRequest(), CreditRequestInput, Result, applyOutcome() (+19 more)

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
Cohesion: 0.06
Nodes (54): DashboardLayout(), DashboardIndex(), AppShell(), LogoutOverlay(), CommandPalette(), CoverBanner(), DashboardContentWrapper(), getBreadcrumbs() (+46 more)

### Community 39 - "1.2.0 - 2026-10-28"
Cohesion: 0.50
Nodes (4): 1.2.0 - 2026-10-28, Added, Changed, Fixed

### Community 40 - "task.ts"
Cohesion: 0.08
Nodes (35): GET(), GET(), GET(), POST(), DELETE(), PATCH(), FOLLOW_UP_CATEGORIES, POST() (+27 more)

### Community 41 - "1.7.0 - 2026-10-29"
Cohesion: 0.50
Nodes (4): 1.7.0 - 2026-10-29, Added, Changed, Deploy note

### Community 42 - "EnquiriesClient.tsx"
Cohesion: 0.11
Nodes (24): PremiumBadge(), CopyRefButton(), AwaitingClient(), canEditEnquiry(), CompanyTag(), daysOpen(), DgBadge(), EnquiriesClient() (+16 more)

### Community 44 - "clientStatusLabel"
Cohesion: 0.13
Nodes (18): clientStatusDot, CompanyComparisonCard(), CompanyComparisonCardProps, ComparisonStatus, getInitials(), KpiTile(), PIPELINE_STAGE_COLORS, STATUS_THEME (+10 more)

### Community 45 - "company-actions.ts"
Cohesion: 0.07
Nodes (53): DELETE(), POST(), DELETE(), POST(), remove(), save(), handleRemove(), saveCompanies() (+45 more)

### Community 46 - "email-queue.ts"
Cohesion: 0.18
Nodes (15): EmailState, emailLogo(), deliverEmailJob(), EMAIL_ATTEMPTS, EMAIL_QUEUE, EmailJobStatus, emailQueue(), queueEmail() (+7 more)

### Community 47 - "ClientHistory.tsx"
Cohesion: 0.26
Nodes (13): ClientHistory(), Empty(), RecordLink(), Route(), ClientHistory, AppRole, enquiryHref(), orderHref() (+5 more)

### Community 48 - "admin/layout.tsx"
Cohesion: 0.40
Nodes (7): AdminLayout(), ManagerLayout(), SalesmanLayout(), MantineChartsProvider(), EnquiryFollowUpSync(), @mantine/charts, @mantine/core

### Community 49 - "getSalesPalSession"
Cohesion: 0.13
Nodes (27): handler, ApprovalsPage(), AccountantLayout(), ApprovalsPage(), EmailTemplatesPage(), LocationsPage(), AdminMyClientsPage(), MyClientsSection() (+19 more)

### Community 50 - "scoping.ts"
Cohesion: 0.09
Nodes (47): POST(), allowedOrgIdsFor(), GET(), POST(), POST(), GET(), PATCH(), ACTIONS (+39 more)

### Community 51 - "accountant/page.tsx"
Cohesion: 0.13
Nodes (29): GET(), AccountantEnquiriesPage(), AccountantOrdersPage(), AccountantOrdersSection(), OrdersListSkeleton(), AccountantDashboardPage(), dynamic, orderNo() (+21 more)

### Community 52 - "admin/clients/[id]/page.tsx"
Cohesion: 0.13
Nodes (34): AdminClientDetailPage(), ClientDetailContent(), HistorySection(), SearchParams, ClientDetailContent(), HistorySection(), ManagerClientDetailPage(), SearchParams (+26 more)

### Community 53 - "enquiry.ts"
Cohesion: 0.08
Nodes (53): quickDetails(), ChoiceChips(), ContainerChips(), GroupLabel(), JOB_REF_GROUPS, ModeEquipmentFields(), ReeferTemps(), resizeTemps() (+45 more)

### Community 54 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, eslint-config-next, prisma, tailwindcss, @tailwindcss/postcss, tsx, @types/node (+4 more)

### Community 55 - "1.4.0 - 2026-10-28"
Cohesion: 0.67
Nodes (3): 1.4.0 - 2026-10-28, Added, Deploy note

### Community 56 - "parseEnquiryDetails"
Cohesion: 0.10
Nodes (19): openEdit(), enquiryFormFrom(), Part 2 — Extra modes, Task 3: Mode-specific parsing shared by main and extra modes, Task 4: Store extra modes, Task 6: Options carry a mode, measurement(), ModeDetails (+11 more)

### Community 57 - "ApprovalsView.tsx"
Cohesion: 0.23
Nodes (11): ApprovalDecision(), decide(), ApprovalCard(), CreditDetails(), EnquiryDetails(), Fields(), decideApprovalAction(), ApprovalView (+3 more)

### Community 58 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, dev, lint, prisma:generate, prisma:push, prisma:seed, seed:super-admin (+3 more)

### Community 59 - "app/layout.tsx"
Cohesion: 0.26
Nodes (8): appFont, metadata, RootLayout(), viewport, Providers(), Toaster(), TooltipProvider, next-themes

### Community 60 - "dashboard-org/page.tsx"
Cohesion: 0.19
Nodes (18): AccountantShippingRatesPage(), ShippingRatesSection(), ShippingRatesSkeleton(), AdminShippingRatesPage(), ManagerShippingRatesPage(), ShippingRatesSection(), ShippingRatesSkeleton(), OperationsShippingRatesPage() (+10 more)

### Community 61 - "Frontend Design"
Cohesion: 0.29
Nodes (6): Design principles, Frontend Design, Ground your designs in the subject matter, More on writing in design, Process: plan, review against the brief, build, critique, Restraint and self-critique

### Community 62 - "buildEnquiryFormPdf"
Cohesion: 0.26
Nodes (12): download(), buildEnquiryFormPdf(), checkbox(), checks(), ensure(), fieldRow(), fit(), section() (+4 more)

### Community 63 - "client.ts"
Cohesion: 0.15
Nodes (15): remove(), DialogState, submit(), fileUrl(), CLIENT_DOC_TYPES, ClientCategory, ClientDocType, ClientDocumentItem (+7 more)

### Community 64 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 65 - "SalesPal UI Rules"
Cohesion: 0.50
Nodes (3): Docs, graphify, SalesPal UI Rules

### Community 66 - "1.6.0 - 2026-10-29"
Cohesion: 0.67
Nodes (3): 1.6.0 - 2026-10-29, Added, Changed

### Community 67 - "agent-quote/[token]/page.tsx"
Cohesion: 0.30
Nodes (10): AgentQuotePage(), metadata, Notice(), ClientEnquiryFormPage(), metadata, Notice(), CompanyLogo(), agentLinkExpired() (+2 more)

### Community 69 - "bench.sh"
Cohesion: 0.83
Nodes (3): login(), run(), bench.sh script

### Community 70 - "my-overview/page.tsx"
Cohesion: 0.26
Nodes (12): CardsSkeleton(), change(), ManagerMyOverviewPage(), PerformanceCards(), TaskCards(), PerformanceCardsSection(), chip, StatCard() (+4 more)

### Community 71 - "BulkImportClientsModal.tsx"
Cohesion: 0.15
Nodes (17): AGENT_COLUMNS, BulkImportAgentsModal(), handleFile(), downloadAgentTemplate(), EXAMPLE, split(), downloadTemplate(), REQUIRED (+9 more)

### Community 73 - "company-report.ts"
Cohesion: 0.11
Nodes (31): GET(), runtime, GET(), POST(), runtime, select, PdfLogo, 9. Background work, caching and scheduled jobs (+23 more)

### Community 76 - "Outlook mailbox integration — spec for Claude Code"
Cohesion: 0.10
Nodes (20): At the end of each phase, Context (read the code first), Flow, Goal, Lib, Microsoft Graph, Outlook mailbox integration — spec for Claude Code, Performance and long-term rules (+12 more)

### Community 77 - "salesman-report.ts"
Cohesion: 0.27
Nodes (11): GET(), runtime, currentMonthKey(), getSalesmanMonthlyReport(), MonthKey, n(), Num, parseMonth() (+3 more)

### Community 78 - "enquiry-follow-ups.ts"
Cohesion: 0.15
Nodes (19): POST(), POST(), POST(), POST(), 5.5 Status flows (summary), APPROVAL_KEEP_MONTHS, sweepDormantClients(), enquiryListInclude() (+11 more)

### Community 79 - "isOwnerRole"
Cohesion: 0.09
Nodes (52): DELETE(), GET(), load(), Params, PATCH(), GET(), Params, POST() (+44 more)

### Community 80 - "[salesmanId]/page.tsx"
Cohesion: 0.24
Nodes (11): ClientsTableSkeleton(), ManagerClientsPage(), ManagerClientsSection(), ManagerMyClientsPage(), MyClientsSection(), SalesmanDrilldownPage(), ClientsListSection(), ClientsTableSkeleton() (+3 more)

### Community 81 - "Bug log"
Cohesion: 0.29
Nodes (6): 2026-10-28: A user with history can't be deleted, and clients can't be left unassigned, 2026-10-28: Company Staff count overcounted (1.0.0, `3e4186a`), 2026-11-03: A client can't be linked to more than one company (postponed), Bug log, Fixed, Open

### Community 82 - "enquiry-client-form.ts"
Cohesion: 0.27
Nodes (7): esc(), renderEmail(), sendAgentRequestEmail(), CLIENT_FORM_VALID_DAYS, clientFormUrl(), sendClientFormEmail(), publicBaseUrl()

### Community 83 - "CompanyReportForm.tsx"
Cohesion: 0.05
Nodes (49): GET(), AgentsPage(), AgentsPage(), AgentsPage(), AgentRow, AgentsClient(), exportAgents(), save() (+41 more)

### Community 84 - "TaskOverview.tsx"
Cohesion: 0.36
Nodes (6): getDueDateColor(), STATUS_PRIORITY, TaskItem, TaskOverview(), TasksSection(), TasksSkeleton()

### Community 85 - "1.11.0 - 2026-11-02"
Cohesion: 0.67
Nodes (3): 1.11.0 - 2026-11-02, Added, Changed

### Community 86 - "SalesPal Architecture"
Cohesion: 0.08
Nodes (21): 10. Environment variables, 11. Deployment and operations, 12. Known limits worth remembering, 1. Stack, 2. System overview, 3. Folder map, 4.1 Roles, 4.2 Sign-in (+13 more)

### Community 87 - "quote-options.test.ts"
Cohesion: 0.16
Nodes (13): Part 1 — Options, Part 3 — Client quotation, Task 10: Quotation PDF, Task 12: Client page and acceptance, Task 13: Show the client's choice, Task 1: Agent optional on quote options, Task 2: Grouped, numbered options in the quote dialog, Task 9: Snapshot without cost (+5 more)

### Community 88 - "EmailTemplatesClient.tsx"
Cohesion: 0.18
Nodes (13): EmailTemplateEditor(), EmailTemplatesClient(), SAMPLE, Saved, TemplateCard(), COMMON, EMAIL_TEMPLATE_EDITOR_ROLES, EMAIL_DEFAULTS (+5 more)

### Community 89 - "ApprovalTimeline.tsx"
Cohesion: 0.36
Nodes (7): ACTION_LABEL, APPROVAL_FLOWS, ApprovalLogEntry, ApprovalType, STEP_LABELS, StepKey, stepLabel()

### Community 90 - "salesman/page.tsx"
Cohesion: 0.10
Nodes (32): ChartSkeleton(), HeroSkeleton(), KpiCardsSection(), KpiCardsSkeleton(), MonthlyChartSection(), ORDER_MONTH_NAMES, OrderStatsSection(), QUICK_ACTIONS (+24 more)

### Community 91 - "types/auth.ts"
Cohesion: 0.22
Nodes (7): JWT, next-auth, next-auth/jwt, SalesPalJwt, SalesPalSessionUser, Session, User

### Community 92 - "control-panel-actions.ts"
Cohesion: 0.09
Nodes (25): POST(), POST(), POST(), run(), Clients, Global Constraints, Quote options, multi-mode enquiries and client quotations — Implementation Plan, Review Focus (+17 more)

### Community 93 - "companies/page.tsx"
Cohesion: 0.38
Nodes (9): CompaniesDashboardWrapper(), CompaniesPage(), CompaniesSkeleton(), getCachedAdminCompaniesPageAccountants, getCachedAdminCompaniesPageClientCounts, getCachedAdminCompaniesPageManagers, getCachedAdminCompaniesPageOrgs, getCachedAdminCompaniesPageRelations (+1 more)

### Community 94 - "Quote options, multi-mode enquiries and client quotations — design"
Cohesion: 0.12
Nodes (15): Anti-goals (failure even if it works), Approaches considered, Behaviour, Client quotation, Constraints, Data model (all additive), Delivery order, Goals (+7 more)

### Community 95 - "5.4 Tables and columns"
Cohesion: 0.50
Nodes (4): 5.4 Tables and columns, Orders and money, Targets, approvals, reports, Tasks

### Community 96 - "1.15.0 - 2026-12-05"
Cohesion: 0.67
Nodes (3): 1.15.0 - 2026-12-05, Added, Changed

### Community 97 - "formatAmount"
Cohesion: 0.09
Nodes (40): OrderDetail(), orderNo(), overdueClass(), PastDueTable(), flash(), remindSalesman(), ReminderActions(), reminderText() (+32 more)

### Community 98 - "orders/[id]/page.tsx"
Cohesion: 0.60
Nodes (4): OrderDetailLoading(), OrderDetailContent(), OrderDetailPage(), getOrderById

### Community 99 - "submitCreate"
Cohesion: 0.67
Nodes (3): flash(), post(), submitCreate()

### Community 100 - "TaskCard.tsx"
Cohesion: 0.43
Nodes (5): getDueDateColor(), Task, TaskCard(), Task, TaskList()

### Community 101 - "overrides"
Cohesion: 0.67
Nodes (3): nodemailer, overrides, next-auth

### Community 103 - "1.12.0 - 2026-11-04"
Cohesion: 0.67
Nodes (3): 1.12.0 - 2026-11-04, Added, Changed

### Community 107 - "1.13.0 - 2026-11-05"
Cohesion: 0.50
Nodes (4): 1.13.0 - 2026-11-05, Added, Changed, Removed

### Community 108 - "order.ts"
Cohesion: 0.17
Nodes (11): MonthlyOrderStat, OPEN_ORDER_STATUSES, OrderApprovalStatus, orderApprovalStatuses, OrderMode, OrderPaymentItem, orderPaymentMethods, OrderPaymentMode (+3 more)

### Community 111 - "SendToAgentDialog.tsx"
Cohesion: 0.19
Nodes (12): Agent, MailContext, SendToAgentDialog(), review(), submit(), Sent, CopyLinkButton(), Task 11: Send and download (+4 more)

### Community 112 - "StatusBadge.tsx"
Cohesion: 0.25
Nodes (9): OrderStatusBadge(), TONES, STATUS_ICONS, STATUS_TONES, StatusBadge(), StatusTone, TONE_ICONS, toneClasses (+1 more)

### Community 114 - "admin/clients/page.tsx"
Cohesion: 0.48
Nodes (6): AdminClientsPage(), ClientsTableSkeleton(), ClientTableContainer(), ClientAssignee, getCachedAdminManagersList, getCachedAdminRelationsList

### Community 117 - "1.14.0 - 2026-11-06"
Cohesion: 0.67
Nodes (3): 1.14.0 - 2026-11-06, Added, Changed

### Community 118 - "1.5.0 - 2026-10-29"
Cohesion: 0.67
Nodes (3): 1.5.0 - 2026-10-29, Added, Deploy note

## Knowledge Gaps
- **15 isolated node(s):** `RFC-4180`, `@fontsource/inter`, `@mantine/hooks`, `@radix-ui/react-avatar`, `@radix-ui/react-tabs` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 654 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `control-panel/page.tsx`, `ManagerClientsList.tsx`, `cn`, `Modal`, `[kind]/page.tsx`, `accounts/page.tsx`, `clients/route.ts`, `EnquiryStageActions.tsx`, `TaskCalendar.tsx`, `list-params.ts`, `SalesmanTasksList.tsx`, `enquiries.ts`, `AdminDashboardSections.tsx`, `EnquiryDetailSheet.tsx`, `ShippingRateTable.tsx`, `ManagerDashboardSections.tsx`, `utils.ts`, `package.json`, `approvals.ts`, `Sidebar.tsx`, `task.ts`, `EnquiriesClient.tsx`, `proxy.ts`, `clientStatusLabel`, `company-actions.ts`, `ClientHistory.tsx`, `admin/layout.tsx`, `getSalesPalSession`, `scoping.ts`, `admin/clients/[id]/page.tsx`, `ApprovalsView.tsx`, `app/layout.tsx`, `dashboard-org/page.tsx`, `client.ts`, `agent-quote/[token]/page.tsx`, `my-overview/page.tsx`, `company-report.ts`, `salesman-report.ts`, `enquiry-follow-ups.ts`, `isOwnerRole`, `[salesmanId]/page.tsx`, `EmailTemplatesClient.tsx`, `salesman/page.tsx`, `control-panel-actions.ts`, `companies/page.tsx`, `formatAmount`, `orders/[id]/page.tsx`, `next.config.ts`?**
  _High betweenness centrality (0.164) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `getSalesPalSession()` (e.g. with `2. System overview` and `7. API routes (`app/api`)`) actually correct?**
  _`getSalesPalSession()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `@fontsource/inter`, `@mantine/hooks` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ManagerClientsList.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.04445738691516211 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `control-panel/page.tsx`, `ManagerClientsList.tsx`, `PageSkeleton`, `Modal`, `[kind]/page.tsx`, `accounts/page.tsx`, `EnquiryStageActions.tsx`, `Skeleton`, `TaskCalendar.tsx`, `freight.ts`, `SalesmanTasksList.tsx`, `AdminDashboardSections.tsx`, `company.ts`, `EnquiryDetailSheet.tsx`, `ShippingRateTable.tsx`, `ManagerDashboardSections.tsx`, `AgentQuotes.tsx`, `utils.ts`, `EnquiryForm.tsx`, `Sidebar.tsx`, `EnquiriesClient.tsx`, `clientStatusLabel`, `ClientHistory.tsx`, `getSalesPalSession`, `accountant/page.tsx`, `admin/clients/[id]/page.tsx`, `enquiry.ts`, `ApprovalsView.tsx`, `client.ts`, `agent-quote/[token]/page.tsx`, `my-overview/page.tsx`, `BulkImportClientsModal.tsx`, `CompanyReportForm.tsx`, `TaskOverview.tsx`, `EmailTemplatesClient.tsx`, `ApprovalTimeline.tsx`, `salesman/page.tsx`, `formatAmount`, `SendToAgentDialog.tsx`, `StatusBadge.tsx`?**
  _High betweenness centrality (0.117) - this node is a cross-community bridge._
- **Should `Modal` be split into smaller, more focused modules?**
  _Cohesion score 0.11411411411411411 - nodes in this community are weakly interconnected._
- **Why does `react` connect `utils.ts` to `control-panel/page.tsx`, `ManagerClientsList.tsx`, `cn`, `Modal`, `[kind]/page.tsx`, `tasks-list.ts`, `EnquiryStageActions.tsx`, `TaskCalendar.tsx`, `list-params.ts`, `SalesmanTasksList.tsx`, `AdminDashboardSections.tsx`, `ShippingRateTable.tsx`, `ManagerDashboardSections.tsx`, `AgentQuotes.tsx`, `EnquiryForm.tsx`, `package.json`, `index.mjs`, `Sidebar.tsx`, `EnquiriesClient.tsx`, `company-actions.ts`, `email-queue.ts`, `admin/layout.tsx`, `getSalesPalSession`, `accountant/page.tsx`, `admin/clients/[id]/page.tsx`, `enquiry.ts`, `dashboard-org/page.tsx`, `client.ts`, `my-overview/page.tsx`, `BulkImportClientsModal.tsx`, `[salesmanId]/page.tsx`, `CompanyReportForm.tsx`, `SalesPal Architecture`, `EmailTemplatesClient.tsx`, `salesman/page.tsx`, `companies/page.tsx`, `formatAmount`, `orders/[id]/page.tsx`, `SendToAgentDialog.tsx`, `admin/clients/page.tsx`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._