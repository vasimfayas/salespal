# Graph Report - salespal  (2026-12-05)

## Corpus Check
- 474 files · ~281,164 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .css 2, (none) 1, .ico 1)

## Summary
- 2583 nodes · 9818 edges · 107 communities (99 shown, 8 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 85 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c4909377`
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
- clients/[id]/route.ts
- Button
- Skeleton
- TaskCalendar.tsx
- freight.ts
- getSalesPalSession
- SalesmanTasksList.tsx
- 1.10.0 - 2026-11-01
- seed.ts
- 1.8.0 - 2026-10-29
- enquiry-flow.ts
- AdminDashboardSections.tsx
- company.ts
- EnquiriesClient.tsx
- ShippingRateTable.tsx
- ManagerDashboardSections.tsx
- prisma
- AgentQuotes.tsx
- Changelog
- utils.ts
- CompanyReportPdf.tsx
- 1.9.0 - 2026-10-31
- dependencies
- EnquiryForm.tsx
- package.json
- ApprovalsView.tsx
- compilerOptions
- index.mjs
- 1.0.0 - 2026-10-28
- Sidebar.tsx
- 1.2.0 - 2026-10-28
- prisma.ts
- 1.7.0 - 2026-10-29
- formatDate
- proxy.ts
- client.ts
- CompaniesClient.tsx
- email-queue.ts
- ClientHistory.tsx
- admin/layout.tsx
- manager-actions.ts
- task.ts
- accountant/page.tsx
- admin/clients/[id]/page.tsx
- enquiry.ts
- devDependencies
- 1.4.0 - 2026-10-28
- ref_node_assert
- UsersClient
- scripts
- app/layout.tsx
- accountant/shipping-rates/page.tsx
- Frontend Design
- buildEnquiryFormPdf
- salesman-targets.ts
- README.md
- SalesPal UI Rules
- 1.6.0 - 2026-10-29
- enquiryRef
- AGENTS.md
- bench.sh
- my-overview/page.tsx
- AgentsClient.tsx
- company-report.ts
- postcss.config.mjs
- check-errors.sh
- Outlook mailbox integration — spec for Claude Code
- enquiry-agent.ts
- Pagination
- isOwnerRole
- calendar.ts
- Bug log
- CompanyReportForm.tsx
- AgentsClient
- TaskOverview.tsx
- 1.11.0 - 2026-11-02
- SalesPal Architecture
- salesman-report.ts
- SendToAgentDialog.tsx
- LoginForm.tsx
- salesman/page.tsx
- types/auth.ts
- next
- cached-queries.ts
- dashboard-org/page.tsx
- bcryptjs
- 1.14.0 - 2026-11-06
- formatAmount
- orders/[id]/page.tsx
- accounts/page.tsx
- TaskCard.tsx
- overrides
- next.config.ts
- 1.12.0 - 2026-11-04
- 1.13.0 - 2026-11-05
- enquiry-form/[token]/page.tsx
- Modal

## God Nodes (most connected - your core abstractions)
1. `cn()` - 256 edges
2. `next` - 172 edges
3. `getSalesPalSession()` - 140 edges
4. `prisma` - 131 edges
5. `react` - 121 edges
6. `Skeleton()` - 114 edges
7. `lucide-react` - 114 edges
8. `Button` - 99 edges
9. `PageHeader()` - 93 edges
10. `isOwnerRole()` - 82 edges

## Surprising Connections (you probably didn't know these)
- `3. Folder map` --references--> `useShippingRates()`  [INFERRED]
  docs/ARCHITECTURE.md → hooks/useShippingRates.ts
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

## Communities (107 total, 8 thin omitted)

### Community 0 - "control-panel/page.tsx"
Cohesion: 0.12
Nodes (34): BATCH_STATUS, ControlPanelPage(), DeploymentsTab(), ErrorsTab(), ImportsTab(), ACTION_LABEL, ApprovalTimeline(), DeploymentNote() (+26 more)

### Community 1 - "leave-actions.ts"
Cohesion: 0.16
Nodes (26): LeaveButton(), end(), load(), save(), saveExtend(), show(), today(), authorize() (+18 more)

### Community 2 - "ManagerClientsList.tsx"
Cohesion: 0.07
Nodes (54): Client, dropdownItemColors, ManagerClientsList(), handleAddSubmit(), ManagerClientsListProps, SalesmanItem, Client, dropdownItemColors (+46 more)

### Community 3 - "PageSkeleton"
Cohesion: 0.20
Nodes (8): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), PageSkeleton()

### Community 4 - "cn"
Cohesion: 0.10
Nodes (31): AuthLayout(), PremiumToggle(), CommandPalette(), getBreadcrumbs(), Topbar(), UserMenu(), PerformanceReportButton(), recentMonths() (+23 more)

### Community 5 - "SalesmenTargetsClient.tsx"
Cohesion: 0.18
Nodes (17): ManagerTeamClientProps, currentMonth(), period(), PERIOD_OPTIONS, periodDates(), periodLabel(), periodMonths(), ProgressBar() (+9 more)

### Community 6 - "[kind]/page.tsx"
Cohesion: 0.11
Nodes (33): CompanyOverviewPage(), SOURCE_LABELS, ClientLink(), copy, Kind, KINDS, OverviewDrilldownPage(), Ctx (+25 more)

### Community 7 - "tasks-list.ts"
Cohesion: 0.19
Nodes (12): todoPrivacySql(), CLOSED, OPEN, RawRow, Scope, scopeRowsSql(), scopeSql(), taskViews (+4 more)

### Community 8 - "ClientOverview.tsx"
Cohesion: 0.24
Nodes (10): Client, ClientOverviewProps, ClientTask, STATUS_SELECT_COLORS, taskStatuses, ClientSwitcher(), go(), readRecent() (+2 more)

### Community 9 - "clients/[id]/route.ts"
Cohesion: 0.09
Nodes (38): GET(), PATCH(), PATCH(), POST(), POST(), handleStatusChange(), handleStatusChange(), Clients (+30 more)

### Community 10 - "Button"
Cohesion: 0.12
Nodes (37): Error(), TaskForm(), DocumentDialog(), ContactDetailsDialog(), ContactForm(), DeleteClientButton(), availableActions(), ConfirmDialog() (+29 more)

### Community 11 - "Skeleton"
Cohesion: 0.07
Nodes (30): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+22 more)

### Community 12 - "TaskCalendar.tsx"
Cohesion: 0.19
Nodes (24): addDays(), addMonths(), AddTaskDialog(), CalendarPerson, DayPanel(), fmt(), iso(), KIND_ORDER (+16 more)

### Community 13 - "freight.ts"
Cohesion: 0.12
Nodes (32): CargoDimensionsField(), DIMENSIONS, emptyPackageLine(), isBlank(), Summary(), validLines(), openEdit(), CargoSection() (+24 more)

### Community 14 - "getSalesPalSession"
Cohesion: 0.06
Nodes (82): handler, AccountantEnquiriesPage(), AccountantLayout(), AccountantOrdersPage(), AccountantOrdersSection(), OrdersListSkeleton(), AdminEnquiriesPage(), AdminMyClientsPage() (+74 more)

### Community 15 - "SalesmanTasksList.tsx"
Cohesion: 0.12
Nodes (27): Chip(), ManagerTasksList(), ManagerTasksListProps, SalesmanItem, UnifiedTask, assignedByLabel(), EMPTY_MESSAGES, SalesmanTasksList() (+19 more)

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
Cohesion: 0.05
Nodes (71): POST(), POST(), POST(), POST(), GET(), ACTIONS, POST(), POST() (+63 more)

### Community 20 - "AdminDashboardSections.tsx"
Cohesion: 0.10
Nodes (39): AdminDashboardPage(), CardSkeleton(), CardSmallSkeleton(), CompanyHeroSection(), DeltaBadge(), getTimeAgo(), HeroSkeleton(), KpiCardsRow() (+31 more)

### Community 21 - "company.ts"
Cohesion: 0.15
Nodes (22): Org, CompanyDocumentsPanel(), DocumentForm(), DocumentFormModal(), fileUrl(), ModalState, CompanyInfoCard(), docUrl() (+14 more)

### Community 22 - "EnquiriesClient.tsx"
Cohesion: 0.10
Nodes (42): PremiumBadge(), ApprovalChip(), CHIP, DetailsPendingChip(), CopyRefButton(), AwaitingClient(), canEditEnquiry(), CompanyTag() (+34 more)

### Community 23 - "ShippingRateTable.tsx"
Cohesion: 0.09
Nodes (36): Badge(), BadgeProps, BadgeVariant, VARIANT_CLASS, BADGE_MAP, MODE_ICON, RateCard(), RateCardBadge (+28 more)

### Community 24 - "ManagerDashboardSections.tsx"
Cohesion: 0.12
Nodes (35): ManagerDashboardPage(), PeriodKey, PeriodSelector(), ACTION_ICON_MAP, AVATAR_COLORS, FunnelAndTasksSection(), getActionIcon(), getAvatarColor() (+27 more)

### Community 25 - "prisma"
Cohesion: 0.08
Nodes (42): DELETE(), Params, PATCH(), GET(), POST(), DELETE(), load(), Params (+34 more)

### Community 26 - "AgentQuotes.tsx"
Cohesion: 0.21
Nodes (20): AgentOption, AgentQuotes(), remove(), saveDraft(), use(), Draft, Option, sameLines() (+12 more)

### Community 27 - "Changelog"
Cohesion: 0.12
Nodes (16): 1.10.1 - 2026-11-02, 1.1.0 - 2026-10-28, 1.1.1 - 2026-10-28, 1.1.2 - 2026-10-28, 1.3.0 - 2026-10-28, 1.4.1 - 2026-10-28, 1.5.0 - 2026-10-29, Added (+8 more)

### Community 28 - "utils.ts"
Cohesion: 0.09
Nodes (33): EMPTY, ROLE_TONE, UserRow, ApprovalDecision(), decide(), CreditRequestPanel(), submit(), EMPTY (+25 more)

### Community 29 - "CompanyReportPdf.tsx"
Cohesion: 0.20
Nodes (28): submit(), CompanyReportPdf(), Cut(), Footer(), PdfLogo, TARGET_STATE, Bar(), C (+20 more)

### Community 30 - "1.9.0 - 2026-10-31"
Cohesion: 0.40
Nodes (5): 1.9.0 - 2026-10-31, Added, Changed, Deploy note, Fixed

### Community 31 - "dependencies"
Cohesion: 0.06
Nodes (31): dependencies, bcryptjs, bullmq, class-variance-authority, clsx, fflate, @fontsource/inter, ioredis (+23 more)

### Community 32 - "EnquiryForm.tsx"
Cohesion: 0.12
Nodes (27): PackageLineInput, packageLinesPayload(), ClientEnquiryForm(), submit(), ChoiceChips(), emptyEnquiryForm(), EnquiryForm(), EnquiryFormState (+19 more)

### Community 33 - "package.json"
Cohesion: 0.06
Nodes (30): eslintConfig, name, prisma, seed, private, version, class-variance-authority, clsx (+22 more)

### Community 34 - "ApprovalsView.tsx"
Cohesion: 0.14
Nodes (20): ApprovalsPage(), ApprovalsPage(), ApprovalsPage(), ApprovalsView(), 4.3 Scoping (who sees which rows), createCreditRequest(), CreditRequestInput, Result (+12 more)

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
Cohesion: 0.08
Nodes (38): DashboardLayout(), DashboardIndex(), AppShell(), LogoutOverlay(), CoverBanner(), DashboardContentWrapper(), getNavGroups(), getNavItems() (+30 more)

### Community 39 - "1.2.0 - 2026-10-28"
Cohesion: 0.50
Nodes (4): 1.2.0 - 2026-10-28, Added, Changed, Fixed

### Community 40 - "prisma.ts"
Cohesion: 0.11
Nodes (36): GET(), POST(), labelMap, PATCH(), GET(), POST(), DELETE(), PATCH() (+28 more)

### Community 41 - "1.7.0 - 2026-10-29"
Cohesion: 0.50
Nodes (4): 1.7.0 - 2026-10-29, Added, Changed, Deploy note

### Community 42 - "formatDate"
Cohesion: 0.22
Nodes (13): ApprovalCard(), CreditDetails(), EnquiryDetails(), Fields(), FollowUpForm(), submit(), FollowUpModal(), formatDateTime() (+5 more)

### Community 44 - "client.ts"
Cohesion: 0.12
Nodes (19): DialogState, calculateKpiScore(), calculateKpiScoreProgress(), getKpiScoreBreakdown(), KPI_MAX_POINTS_PER_CLIENT, KPI_WEIGHTS, KpiBreakdownItem, KpiStatus (+11 more)

### Community 45 - "CompaniesClient.tsx"
Cohesion: 0.16
Nodes (27): ClientCountRow, CompaniesClient(), ManagerSalesmanRow, User, CompanyAccountantsPanel(), initials(), KINDS, Person (+19 more)

### Community 46 - "email-queue.ts"
Cohesion: 0.12
Nodes (24): 9. Background work, caching and scheduled jobs, resolveStoredPath(), writeStoredFile(), parseFilters(), text(), emailLogo(), deliverEmailJob(), EMAIL_ATTEMPTS (+16 more)

### Community 47 - "ClientHistory.tsx"
Cohesion: 0.21
Nodes (14): ClientHistory(), Empty(), RecordLink(), Route(), iconTones, KpiTile(), Tone, AppRole (+6 more)

### Community 48 - "admin/layout.tsx"
Cohesion: 0.40
Nodes (7): AdminLayout(), ManagerLayout(), SalesmanLayout(), MantineChartsProvider(), EnquiryFollowUpSync(), @mantine/charts, @mantine/core

### Community 49 - "manager-actions.ts"
Cohesion: 0.23
Nodes (15): ManagerTeamClient(), handleAddSubmit(), handleRemove(), saveCompanies(), createSalesmanAction(), removeSalesmanAction(), setSalesmanCompaniesAction(), verifyManager() (+7 more)

### Community 50 - "task.ts"
Cohesion: 0.15
Nodes (14): createLeadTasks(), Db, describe(), LEAD_PIPELINE, LEAD_TASK_DAYS, LeadClient, leadClientSelect, LEAD_TASK_CATEGORY (+6 more)

### Community 51 - "accountant/page.tsx"
Cohesion: 0.22
Nodes (14): AccountantDashboardPage(), dynamic, orderNo(), AWAITING_DETAILS(), AwaitingOrder, DEFAULT_CREDIT_DAYS, getAccountantDashboard(), getPastDuePage() (+6 more)

### Community 52 - "admin/clients/[id]/page.tsx"
Cohesion: 0.10
Nodes (38): AdminClientDetailPage(), ClientDetailContent(), HistorySection(), SearchParams, ClientDetailContent(), HistorySection(), ManagerClientDetailPage(), SearchParams (+30 more)

### Community 53 - "enquiry.ts"
Cohesion: 0.09
Nodes (35): download(), downloadEnquiryFormPdf(), DEFAULT_DIMENSION_UNIT, DEFAULT_WEIGHT_UNIT, clearanceJobRefs, ContainerCount, EnquiryDirection, enquiryDirections (+27 more)

### Community 54 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, eslint-config-next, prisma, tailwindcss, @tailwindcss/postcss, tsx, @types/node (+4 more)

### Community 55 - "1.4.0 - 2026-10-28"
Cohesion: 0.67
Nodes (3): 1.4.0 - 2026-10-28, Added, Deploy note

### Community 57 - "UsersClient"
Cohesion: 0.24
Nodes (13): roleName(), UsersClient(), remove(), save(), canManageRole(), createUser(), deleteUser(), parseUser() (+5 more)

### Community 58 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, dev, lint, prisma:generate, prisma:push, prisma:seed, seed:super-admin (+3 more)

### Community 59 - "app/layout.tsx"
Cohesion: 0.26
Nodes (8): appFont, metadata, RootLayout(), viewport, Providers(), Toaster(), TooltipProvider, next-themes

### Community 60 - "accountant/shipping-rates/page.tsx"
Cohesion: 0.27
Nodes (12): AccountantShippingRatesPage(), ShippingRatesSection(), ShippingRatesSkeleton(), AdminShippingRatesPage(), ManagerShippingRatesPage(), ShippingRatesSection(), ShippingRatesSkeleton(), OperationsShippingRatesPage() (+4 more)

### Community 61 - "Frontend Design"
Cohesion: 0.29
Nodes (6): Design principles, Frontend Design, Ground your designs in the subject matter, More on writing in design, Process: plan, review against the brief, build, critique, Restraint and self-critique

### Community 62 - "buildEnquiryFormPdf"
Cohesion: 0.33
Nodes (10): buildEnquiryFormPdf(), checkbox(), checks(), ensure(), fieldRow(), fit(), section(), textField() (+2 more)

### Community 63 - "salesman-targets.ts"
Cohesion: 0.26
Nodes (10): AdminSalesmenPage(), UsersPage(), TeamPage(), TeamSection(), TeamSkeleton(), getLeaveBadges(), SUPER_ADMIN_ROLE, getCompletedEnquiryProfit() (+2 more)

### Community 64 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 65 - "SalesPal UI Rules"
Cohesion: 0.50
Nodes (3): Docs, graphify, SalesPal UI Rules

### Community 66 - "1.6.0 - 2026-10-29"
Cohesion: 0.67
Nodes (3): 1.6.0 - 2026-10-29, Added, Changed

### Community 67 - "enquiryRef"
Cohesion: 0.11
Nodes (33): AgentQuotePage(), metadata, Notice(), DELETE(), GET(), PUT(), POST(), SENDABLE (+25 more)

### Community 69 - "bench.sh"
Cohesion: 0.83
Nodes (3): login(), run(), bench.sh script

### Community 70 - "my-overview/page.tsx"
Cohesion: 0.14
Nodes (27): GET(), CardsSkeleton(), change(), ManagerMyOverviewPage(), PerformanceCards(), TaskCards(), MonthHeroSection(), PerformanceCardsSection() (+19 more)

### Community 71 - "AgentsClient.tsx"
Cohesion: 0.10
Nodes (28): handleReset(), exportAgents(), CheckPill(), EMPTY, MultiInput(), AGENT_COLUMNS, BulkImportAgentsModal(), handleFile() (+20 more)

### Community 73 - "company-report.ts"
Cohesion: 0.15
Nodes (21): GET(), runtime, POST(), placeCountry(), DEFAULT_PARTS, DETAIL_LIMIT, filterParams(), getCompanyReport() (+13 more)

### Community 76 - "Outlook mailbox integration — spec for Claude Code"
Cohesion: 0.10
Nodes (20): At the end of each phase, Context (read the code first), Flow, Goal, Lib, Microsoft Graph, Outlook mailbox integration — spec for Claude Code, Performance and long-term rules (+12 more)

### Community 77 - "enquiry-agent.ts"
Cohesion: 0.09
Nodes (33): PATCH(), ContainerChips(), 5.4 Tables and columns, Enquiries and quotes, Orders and money, Targets, approvals, reports, Tasks, esc() (+25 more)

### Community 78 - "Pagination"
Cohesion: 0.32
Nodes (10): orderNo(), overdueClass(), PastDueTable(), flash(), remindSalesman(), ReminderActions(), reminderText(), Pagination() (+2 more)

### Community 79 - "isOwnerRole"
Cohesion: 0.08
Nodes (55): DELETE(), GET(), load(), Params, PATCH(), GET(), Params, POST() (+47 more)

### Community 80 - "calendar.ts"
Cohesion: 0.29
Nodes (10): GET(), CALENDAR_ROW_LIMIT, CalendarSummaryRow, CalendarTask, dayRange(), getCalendarSummary(), getCalendarTasks(), scopeSql() (+2 more)

### Community 81 - "Bug log"
Cohesion: 0.29
Nodes (6): 2026-10-28: A user with history can't be deleted, and clients can't be left unassigned, 2026-10-28: Company Staff count overcounted (1.0.0, `3e4186a`), 2026-11-03: A client can't be linked to more than one company (postponed), Bug log, Fixed, Open

### Community 82 - "CompanyReportForm.tsx"
Cohesion: 0.11
Nodes (25): CompanyForm(), CompanyFormModal(), KIND, LocationPicker(), Chip(), ChipGroup(), CompanyReportForm(), DeleteButton() (+17 more)

### Community 83 - "AgentsClient"
Cohesion: 0.13
Nodes (17): AgentsPage(), AgentsPage(), AgentsPage(), AgentRow, AgentsClient(), save(), toBody(), NetworkPicker() (+9 more)

### Community 84 - "TaskOverview.tsx"
Cohesion: 0.36
Nodes (6): getDueDateColor(), STATUS_PRIORITY, TaskItem, TaskOverview(), TasksSection(), TasksSkeleton()

### Community 85 - "1.11.0 - 2026-11-02"
Cohesion: 0.67
Nodes (3): 1.11.0 - 2026-11-02, Added, Changed

### Community 86 - "SalesPal Architecture"
Cohesion: 0.10
Nodes (19): 10. Environment variables, 11. Deployment and operations, 12. Known limits worth remembering, 1. Stack, 2. System overview, 3. Folder map, 4.1 Roles, 4.2 Sign-in (+11 more)

### Community 87 - "salesman-report.ts"
Cohesion: 0.27
Nodes (10): getSalesmanMonthlyReport(), MonthKey, n(), Num, parseMonth(), prevMonth(), SalesmanMonthlyReport, getTargetAchievements() (+2 more)

### Community 88 - "SendToAgentDialog.tsx"
Cohesion: 0.18
Nodes (16): EmailTemplateEditor(), EmailTemplatesClient(), SAMPLE, Saved, TemplateCard(), Agent, MailContext, Sent (+8 more)

### Community 90 - "salesman/page.tsx"
Cohesion: 0.09
Nodes (36): GET(), ChartSkeleton(), FollowUpsSection(), HeroSkeleton(), KpiCardsSection(), KpiCardsSkeleton(), MonthlyChartSection(), ORDER_MONTH_NAMES (+28 more)

### Community 91 - "types/auth.ts"
Cohesion: 0.22
Nodes (7): JWT, next-auth, next-auth/jwt, SalesPalJwt, SalesPalSessionUser, Session, User

### Community 92 - "next"
Cohesion: 0.11
Nodes (12): POST(), POST(), GET(), runtime, select, POST(), agentLinkExpired(), allowAttempt() (+4 more)

### Community 93 - "cached-queries.ts"
Cohesion: 0.16
Nodes (17): AdminClientsPage(), ClientsTableSkeleton(), ClientTableContainer(), CompaniesDashboardWrapper(), CompaniesPage(), CompaniesSkeleton(), ClientAssignee, ClientTable() (+9 more)

### Community 94 - "dashboard-org/page.tsx"
Cohesion: 0.52
Nodes (6): CompanySection(), CompanySkeleton(), SalesmanDashboardOrgPage(), ShippingRatesSection(), ShippingRatesSkeleton(), getCompanyProfiles()

### Community 95 - "bcryptjs"
Cohesion: 0.40
Nodes (3): prisma, ROLES, bcryptjs

### Community 96 - "1.14.0 - 2026-11-06"
Cohesion: 0.67
Nodes (3): 1.14.0 - 2026-11-06, Added, Changed

### Community 97 - "formatAmount"
Cohesion: 0.08
Nodes (39): OrderDetail(), OrderRole, OrderList(), flash(), openPayment(), submitPayment(), OrderListProps, orderNo() (+31 more)

### Community 98 - "orders/[id]/page.tsx"
Cohesion: 0.60
Nodes (4): OrderDetailLoading(), OrderDetailContent(), OrderDetailPage(), getOrderById

### Community 99 - "accounts/page.tsx"
Cohesion: 0.15
Nodes (14): dynamic, OwnerAccountsPage(), PERIOD_LABEL, PeriodKey, COLORS, compactMoney, fullMoney, TrendPoint (+6 more)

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

### Community 111 - "enquiry-form/[token]/page.tsx"
Cohesion: 0.36
Nodes (6): ClientEnquiryFormPage(), metadata, Notice(), CompanyLogo(), CompanyLogoEditor(), clientFormExpired()

### Community 116 - "Modal"
Cohesion: 0.08
Nodes (38): AgentQuoteForm(), blank(), ClientContactsCard(), ContactRow(), EMPTY, Main, ClientDetailModal(), ClientPicker() (+30 more)

## Knowledge Gaps
- **15 isolated node(s):** `RFC-4180`, `@fontsource/inter`, `@mantine/hooks`, `@radix-ui/react-avatar`, `@radix-ui/react-tabs` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 624 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `control-panel/page.tsx`, `leave-actions.ts`, `ManagerClientsList.tsx`, `cn`, `SalesmenTargetsClient.tsx`, `[kind]/page.tsx`, `ClientOverview.tsx`, `clients/[id]/route.ts`, `Button`, `TaskCalendar.tsx`, `getSalesPalSession`, `SalesmanTasksList.tsx`, `enquiry-flow.ts`, `AdminDashboardSections.tsx`, `company.ts`, `EnquiriesClient.tsx`, `ShippingRateTable.tsx`, `ManagerDashboardSections.tsx`, `prisma`, `utils.ts`, `package.json`, `ApprovalsView.tsx`, `Sidebar.tsx`, `prisma.ts`, `proxy.ts`, `client.ts`, `CompaniesClient.tsx`, `ClientHistory.tsx`, `admin/layout.tsx`, `manager-actions.ts`, `admin/clients/[id]/page.tsx`, `UsersClient`, `app/layout.tsx`, `accountant/shipping-rates/page.tsx`, `enquiryRef`, `my-overview/page.tsx`, `AgentsClient.tsx`, `company-report.ts`, `enquiry-agent.ts`, `Pagination`, `isOwnerRole`, `calendar.ts`, `CompanyReportForm.tsx`, `SendToAgentDialog.tsx`, `LoginForm.tsx`, `salesman/page.tsx`, `cached-queries.ts`, `formatAmount`, `orders/[id]/page.tsx`, `accounts/page.tsx`, `next.config.ts`, `enquiry-form/[token]/page.tsx`, `Modal`?**
  _High betweenness centrality (0.176) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `getSalesPalSession()` (e.g. with `2. System overview` and `7. API routes (`app/api`)`) actually correct?**
  _`getSalesPalSession()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `@fontsource/inter`, `@mantine/hooks` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `control-panel/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11794871794871795 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `control-panel/page.tsx`, `leave-actions.ts`, `ManagerClientsList.tsx`, `SalesmenTargetsClient.tsx`, `[kind]/page.tsx`, `ClientOverview.tsx`, `Button`, `Skeleton`, `TaskCalendar.tsx`, `freight.ts`, `SalesmanTasksList.tsx`, `AdminDashboardSections.tsx`, `company.ts`, `EnquiriesClient.tsx`, `ShippingRateTable.tsx`, `ManagerDashboardSections.tsx`, `AgentQuotes.tsx`, `utils.ts`, `EnquiryForm.tsx`, `ApprovalsView.tsx`, `Sidebar.tsx`, `formatDate`, `client.ts`, `CompaniesClient.tsx`, `ClientHistory.tsx`, `manager-actions.ts`, `accountant/page.tsx`, `admin/clients/[id]/page.tsx`, `UsersClient`, `my-overview/page.tsx`, `AgentsClient.tsx`, `Pagination`, `CompanyReportForm.tsx`, `AgentsClient`, `TaskOverview.tsx`, `SendToAgentDialog.tsx`, `LoginForm.tsx`, `salesman/page.tsx`, `cached-queries.ts`, `formatAmount`, `accounts/page.tsx`, `enquiry-form/[token]/page.tsx`, `Modal`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **Should `ManagerClientsList.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07423423423423424 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `utils.ts` to `control-panel/page.tsx`, `ManagerClientsList.tsx`, `cn`, `SalesmenTargetsClient.tsx`, `[kind]/page.tsx`, `ClientOverview.tsx`, `Button`, `TaskCalendar.tsx`, `freight.ts`, `getSalesPalSession`, `SalesmanTasksList.tsx`, `AdminDashboardSections.tsx`, `company.ts`, `EnquiriesClient.tsx`, `ShippingRateTable.tsx`, `ManagerDashboardSections.tsx`, `AgentQuotes.tsx`, `EnquiryForm.tsx`, `package.json`, `ApprovalsView.tsx`, `Sidebar.tsx`, `formatDate`, `client.ts`, `CompaniesClient.tsx`, `ClientHistory.tsx`, `accountant/page.tsx`, `enquiry.ts`, `enquiryRef`, `my-overview/page.tsx`, `AgentsClient.tsx`, `Pagination`, `CompanyReportForm.tsx`, `TaskOverview.tsx`, `SendToAgentDialog.tsx`, `LoginForm.tsx`, `salesman/page.tsx`, `dashboard-org/page.tsx`, `formatAmount`, `accounts/page.tsx`, `enquiry-form/[token]/page.tsx`, `Modal`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._