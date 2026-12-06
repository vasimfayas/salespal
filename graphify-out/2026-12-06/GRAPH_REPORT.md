# Graph Report - salespal  (2026-12-06)

## Corpus Check
- 505 files · ~303,670 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .css 2, (none) 1, .ico 1)

## Summary
- 2776 nodes · 10656 edges · 104 communities (98 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 156 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `11901eba`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ApprovalsView.tsx
- leave-actions.ts
- ClientOverview.tsx
- admin/layout.tsx
- index.mjs
- company-actions.ts
- [kind]/page.tsx
- AgentQuotes.tsx
- OrderList.tsx
- clients/route.ts
- Button
- Skeleton
- TaskCalendar.tsx
- freight.ts
- clients/[id]/documents/[docId]/route.ts
- SalesmanTasksList.tsx
- 1.10.0 - 2026-11-01
- seed.ts
- 1.8.0 - 2026-10-29
- enquiry-flow.ts
- AdminDashboardSections.tsx
- ClientHistory.tsx
- EnquiriesClient.tsx
- PageSkeleton
- ManagerDashboardSections.tsx
- Enquiries and quotes
- BulkImportClientsModal
- Changelog
- tasks-list.ts
- CompanyReportPdf.tsx
- 1.9.0 - 2026-10-31
- dependencies
- EnquiryForm.tsx
- package.json
- LocationsClient
- compilerOptions
- salesman/page.tsx
- 1.0.0 - 2026-10-28
- company.ts
- 1.2.0 - 2026-10-28
- task.ts
- 1.7.0 - 2026-10-29
- proxy.ts
- Sidebar.tsx
- list-params.ts
- company-documents.ts
- email-queue.ts
- utils.ts
- next
- accountant/page.tsx
- admin/clients/[id]/page.tsx
- enquiry.ts
- devDependencies
- 1.4.0 - 2026-10-28
- client-history.ts
- Modal
- scripts
- dashboard-org/page.tsx
- Frontend Design
- manager/orders/page.tsx
- AgentsClient.tsx
- README.md
- SalesPal UI Rules
- 1.6.0 - 2026-10-29
- cached-queries.ts
- AGENTS.md
- bench.sh
- PageHeader
- approvals.ts
- postcss.config.mjs
- check-errors.sh
- Outlook mailbox integration — spec for Claude Code
- formatDate
- enquiry-agent.ts
- orders/[id]/page.tsx
- cn
- Bug log
- accounts/page.tsx
- SalesPal Architecture
- ManagerClientsList.tsx
- 1.11.0 - 2026-11-02
- formatAmount
- types/auth.ts
- enquiry-form/[token]/route.ts
- admin-dashboard.ts
- enquiries.ts
- client.ts
- CompanyReportForm.tsx
- client-quote.ts
- 1.15.0 - 2026-12-05
- CompaniesClient.tsx
- company-report.ts
- salesman-report.ts
- 1.12.0 - 2026-11-04
- ShippingRateTable.tsx
- 1.13.0 - 2026-11-05
- buildEnquiryFormPdf
- getSalesPalSession
- eslint.config.mjs
- 1.14.0 - 2026-11-06
- 1.5.0 - 2026-10-29
- next.config.ts
- overrides

## God Nodes (most connected - your core abstractions)
1. `cn()` - 265 edges
2. `next` - 177 edges
3. `getSalesPalSession()` - 142 edges
4. `prisma` - 137 edges
5. `react` - 126 edges
6. `lucide-react` - 120 edges
7. `Skeleton()` - 116 edges
8. `Button` - 107 edges
9. `PageHeader()` - 95 edges
10. `formatDate()` - 86 edges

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

## Communities (104 total, 6 thin omitted)

### Community 0 - "ApprovalsView.tsx"
Cohesion: 0.09
Nodes (42): BATCH_STATUS, ControlPanelPage(), DeploymentsTab(), ErrorsTab(), ImportsTab(), ApprovalDecision(), decide(), ApprovalCard() (+34 more)

### Community 1 - "leave-actions.ts"
Cohesion: 0.15
Nodes (24): end(), load(), save(), saveExtend(), authorize(), coverCandidates(), endLeave(), extendLeave() (+16 more)

### Community 2 - "ClientOverview.tsx"
Cohesion: 0.13
Nodes (14): Client, ClientOverview(), ClientOverviewProps, ClientTask, STATUS_SELECT_COLORS, TaskSelect(), taskStatuses, clientStatusDotClass() (+6 more)

### Community 3 - "admin/layout.tsx"
Cohesion: 0.40
Nodes (7): AdminLayout(), ManagerLayout(), SalesmanLayout(), MantineChartsProvider(), EnquiryFollowUpSync(), @mantine/charts, @mantine/core

### Community 4 - "index.mjs"
Cohesion: 0.12
Nodes (26): Bar(), buildCompanyReportPdf(), CompanyReportPdf(), deliverEmailJob(), emailLogo(), enquiryRef(), Footer(), getCompanyReport() (+18 more)

### Community 5 - "company-actions.ts"
Cohesion: 0.07
Nodes (51): DELETE(), POST(), remove(), ManagerTeamClient(), handleAddSubmit(), handleRemove(), saveCompanies(), initials() (+43 more)

### Community 6 - "[kind]/page.tsx"
Cohesion: 0.16
Nodes (24): CompanyOverviewPage(), SOURCE_LABELS, ClientLink(), copy, Kind, KINDS, OverviewDrilldownPage(), Ctx (+16 more)

### Community 7 - "AgentQuotes.tsx"
Cohesion: 0.06
Nodes (54): AgentOption, AgentQuotes(), remove(), saveDraft(), use(), Draft, InBase(), LiveRateHint() (+46 more)

### Community 8 - "OrderList.tsx"
Cohesion: 0.11
Nodes (25): OrderActions(), act(), OrderRole, postJson(), OrderList(), flash(), openPayment(), submitPayment() (+17 more)

### Community 9 - "clients/route.ts"
Cohesion: 0.12
Nodes (37): DELETE(), PATCH(), PATCH(), allowedOrgIdsFor(), GET(), POST(), POST(), handleStatusChange() (+29 more)

### Community 10 - "Button"
Cohesion: 0.10
Nodes (42): Error(), AddTaskDialog(), TaskForm(), ContactForm(), DeleteClientButton(), EmailTemplateEditor(), availableActions(), ConfirmDialog() (+34 more)

### Community 11 - "Skeleton"
Cohesion: 0.07
Nodes (27): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+19 more)

### Community 12 - "TaskCalendar.tsx"
Cohesion: 0.11
Nodes (36): GET(), addDays(), addMonths(), CalendarPerson, Chip(), DayPanel(), fmt(), iso() (+28 more)

### Community 13 - "freight.ts"
Cohesion: 0.11
Nodes (29): CargoDimensionsField(), CargoTotalsInput, DIMENSIONS, isBlank(), PackageLineInput, packageLinesPayload(), Summary(), typed() (+21 more)

### Community 14 - "clients/[id]/documents/[docId]/route.ts"
Cohesion: 0.27
Nodes (15): DELETE(), GET(), load(), Params, PATCH(), GET(), Params, POST() (+7 more)

### Community 15 - "SalesmanTasksList.tsx"
Cohesion: 0.10
Nodes (39): FollowUpsSection(), orderNo(), overdueClass(), PastDueTable(), flash(), remindSalesman(), ReminderActions(), reminderText() (+31 more)

### Community 16 - "1.10.0 - 2026-11-01"
Cohesion: 0.40
Nodes (5): 1.10.0 - 2026-11-01, Added, Changed, Deploy note, Fixed

### Community 17 - "seed.ts"
Cohesion: 0.09
Nodes (35): AIR_ORIGINS, between(), CANCEL_REASONS, chance(), CLIENT_PREFIX, CLIENT_SECTOR, dateOnly(), daysAgo() (+27 more)

### Community 18 - "1.8.0 - 2026-10-29"
Cohesion: 0.40
Nodes (5): 1.8.0 - 2026-10-29, Added, Changed, Deploy note, Fixed

### Community 19 - "enquiry-flow.ts"
Cohesion: 0.07
Nodes (46): POST(), POST(), ACTIONS, POST(), 5.5 Status flows (summary), Task 8: Using another mode's option switches the enquiry, enquiryNeedsApproval(), BLACKLISTED_ERROR (+38 more)

### Community 20 - "AdminDashboardSections.tsx"
Cohesion: 0.15
Nodes (31): AdminDashboardPage(), CardSkeleton(), CardSmallSkeleton(), CompanyHeroSection(), DeltaBadge(), getTimeAgo(), HeroSkeleton(), KpiCardsRow() (+23 more)

### Community 21 - "ClientHistory.tsx"
Cohesion: 0.13
Nodes (24): OrderDetail(), ClientHistory(), Empty(), RecordLink(), Route(), OrderStatusBadge(), TONES, iconTones (+16 more)

### Community 22 - "EnquiriesClient.tsx"
Cohesion: 0.06
Nodes (61): ApprovalChip(), CHIP, DetailsPendingChip(), emptyPackageLine(), ClientChoiceChip(), MODE_NAME, CopyRefButton(), AwaitingClient() (+53 more)

### Community 23 - "PageSkeleton"
Cohesion: 0.19
Nodes (13): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+5 more)

### Community 24 - "ManagerDashboardSections.tsx"
Cohesion: 0.13
Nodes (32): GET(), ManagerDashboardPage(), PeriodKey, PeriodSelector(), ACTION_ICON_MAP, AVATAR_COLORS, FunnelAndTasksSection(), getActionIcon() (+24 more)

### Community 25 - "Enquiries and quotes"
Cohesion: 0.08
Nodes (27): Enquiries and quotes, Part 2 — Extra modes, Task 3: Mode-specific parsing shared by main and extra modes, Task 4: Store extra modes, Task 6: Options carry a mode, Task 7: Send to agent for a chosen mode, enquiryListOrder(), measurement() (+19 more)

### Community 26 - "BulkImportClientsModal"
Cohesion: 0.43
Nodes (7): handleReset(), BulkImportClientsModal(), close(), handleFile(), reset(), resolveSalesman(), runImport()

### Community 27 - "Changelog"
Cohesion: 0.12
Nodes (15): 1.10.1 - 2026-11-02, 1.14.1 - 2026-12-05, 1.1.0 - 2026-10-28, 1.1.1 - 2026-10-28, 1.1.2 - 2026-10-28, 1.3.0 - 2026-10-28, 1.4.1 - 2026-10-28, Added (+7 more)

### Community 28 - "tasks-list.ts"
Cohesion: 0.14
Nodes (21): ManagerTasksPage(), ManagerTasksSection(), ManagerTasksSkeleton(), SalesmanTasksPage(), TasksListSection(), TasksListSkeleton(), getCoveredUserIds(), CLOSED (+13 more)

### Community 29 - "CompanyReportPdf.tsx"
Cohesion: 0.20
Nodes (29): submit(), CompanyReportPdf(), Cut(), Footer(), TARGET_STATE, Bar(), C, Col (+21 more)

### Community 30 - "1.9.0 - 2026-10-31"
Cohesion: 0.40
Nodes (5): 1.9.0 - 2026-10-31, Added, Changed, Deploy note, Fixed

### Community 31 - "dependencies"
Cohesion: 0.06
Nodes (32): dependencies, bcryptjs, bullmq, class-variance-authority, clsx, fflate, @fontsource/inter, ioredis (+24 more)

### Community 32 - "EnquiryForm.tsx"
Cohesion: 0.11
Nodes (37): ClientPicker(), Option, ClientEnquiryForm(), EnquiryForm(), EnquiryFormState, MODE_LABEL, MODES, PAYMENT_LABEL (+29 more)

### Community 33 - "package.json"
Cohesion: 0.07
Nodes (26): name, prisma, seed, private, version, class-variance-authority, clsx, @fontsource/inter (+18 more)

### Community 34 - "LocationsClient"
Cohesion: 0.53
Nodes (5): LocationsClient(), changed(), remove(), save(), resetLocations()

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 36 - "salesman/page.tsx"
Cohesion: 0.09
Nodes (42): GET(), CardsSkeleton(), change(), ManagerMyOverviewPage(), PerformanceCards(), TaskCards(), ChartSkeleton(), HeroSkeleton() (+34 more)

### Community 37 - "1.0.0 - 2026-10-28"
Cohesion: 0.50
Nodes (4): 1.0.0 - 2026-10-28, Added, Changed, Fixed

### Community 38 - "company.ts"
Cohesion: 0.15
Nodes (22): Org, CompanyDocumentsPanel(), DocumentForm(), DocumentFormModal(), fileUrl(), ModalState, CompanyInfoCard(), docUrl() (+14 more)

### Community 39 - "1.2.0 - 2026-10-28"
Cohesion: 0.50
Nodes (4): 1.2.0 - 2026-10-28, Added, Changed, Fixed

### Community 40 - "task.ts"
Cohesion: 0.09
Nodes (30): GET(), PATCH(), GET(), GET(), POST(), DELETE(), PATCH(), DELETE() (+22 more)

### Community 41 - "1.7.0 - 2026-10-29"
Cohesion: 0.50
Nodes (4): 1.7.0 - 2026-10-29, Added, Changed, Deploy note

### Community 44 - "Sidebar.tsx"
Cohesion: 0.06
Nodes (56): DashboardLayout(), DashboardIndex(), appFont, metadata, RootLayout(), viewport, Providers(), AppShell() (+48 more)

### Community 45 - "list-params.ts"
Cohesion: 0.10
Nodes (39): GET(), AdminEnquiriesPage(), AdminMyClientsPage(), MyClientsSection(), ManagerEnquiriesPage(), ManagerMyClientsPage(), MyClientsSection(), ClientsListSection() (+31 more)

### Community 46 - "company-documents.ts"
Cohesion: 0.12
Nodes (30): DELETE(), findDocument(), GET(), Params, PATCH(), revalidateCompanies(), GET(), safeName() (+22 more)

### Community 48 - "email-queue.ts"
Cohesion: 0.21
Nodes (13): emailLogo(), deliverEmailJob(), EMAIL_ATTEMPTS, EMAIL_QUEUE, EmailJobStatus, emailQueue(), mailConfigured(), sendMail() (+5 more)

### Community 49 - "utils.ts"
Cohesion: 0.10
Nodes (28): LoginForm(), LoginPage(), EMPTY, Latest, MODE_NAME, Lookup, NameMatch, Lookup (+20 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (59): DELETE(), Params, PATCH(), GET(), POST(), POST(), labelMap, DELETE() (+51 more)

### Community 51 - "accountant/page.tsx"
Cohesion: 0.15
Nodes (24): AccountantEnquiriesPage(), AccountantOrdersPage(), AccountantOrdersSection(), OrdersListSkeleton(), AccountantDashboardPage(), dynamic, orderNo(), OperationsClients() (+16 more)

### Community 52 - "admin/clients/[id]/page.tsx"
Cohesion: 0.15
Nodes (28): AdminClientDetailPage(), ClientDetailContent(), HistorySection(), SearchParams, ClientDetailContent(), HistorySection(), ManagerClientDetailPage(), SearchParams (+20 more)

### Community 53 - "enquiry.ts"
Cohesion: 0.08
Nodes (54): quickDetails(), EquipmentInput, GroupLabel(), JOB_REF_GROUPS, resizeTemps(), containerCounts(), ENQUIRY_FIELD_LABELS, EnquiryDetails (+46 more)

### Community 54 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, eslint-config-next, prisma, tailwindcss, @tailwindcss/postcss, tsx, @types/node (+4 more)

### Community 55 - "1.4.0 - 2026-10-28"
Cohesion: 0.67
Nodes (3): 1.4.0 - 2026-10-28, Added, Deploy note

### Community 56 - "client-history.ts"
Cohesion: 0.20
Nodes (11): CLIENT_HISTORY_PAGE_SIZE, ClientEnquiryRow, ClientHistory, ClientOrderRow, ClientSummary, getClientEnquiriesPage(), getClientSummary(), n() (+3 more)

### Community 57 - "Modal"
Cohesion: 0.10
Nodes (34): EMPTY, ROLE_TONE, roleName(), UserRow, UsersClient(), save(), AgentQuoteForm(), CreditRequestPanel() (+26 more)

### Community 58 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, dev, lint, prisma:generate, prisma:push, prisma:seed, seed:super-admin (+3 more)

### Community 60 - "dashboard-org/page.tsx"
Cohesion: 0.20
Nodes (17): AccountantShippingRatesPage(), ShippingRatesSection(), ShippingRatesSkeleton(), ManagerShippingRatesPage(), ShippingRatesSection(), ShippingRatesSkeleton(), OperationsShippingRatesPage(), ShippingRatesSection() (+9 more)

### Community 61 - "Frontend Design"
Cohesion: 0.29
Nodes (6): Design principles, Frontend Design, Ground your designs in the subject matter, More on writing in design, Process: plan, review against the brief, build, critique, Restraint and self-critique

### Community 62 - "manager/orders/page.tsx"
Cohesion: 0.33
Nodes (8): ManagerOrdersPage(), ManagerOrdersSection(), OrdersListSkeleton(), OrdersListSection(), OrdersListSkeleton(), SalesmanOrdersPage(), getOrdersPage(), toOrderRow()

### Community 63 - "AgentsClient.tsx"
Cohesion: 0.09
Nodes (25): AgentsClient(), exportAgents(), save(), CheckPill(), EMPTY, MultiInput(), toBody(), AGENT_COLUMNS (+17 more)

### Community 64 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 65 - "SalesPal UI Rules"
Cohesion: 0.50
Nodes (3): Docs, graphify, SalesPal UI Rules

### Community 66 - "1.6.0 - 2026-10-29"
Cohesion: 0.67
Nodes (3): 1.6.0 - 2026-10-29, Added, Changed

### Community 67 - "cached-queries.ts"
Cohesion: 0.17
Nodes (21): AgentsPage(), AgentsPage(), AdminClientsPage(), ClientsTableSkeleton(), ClientTableContainer(), CompaniesDashboardWrapper(), CompaniesPage(), CompaniesSkeleton() (+13 more)

### Community 69 - "bench.sh"
Cohesion: 0.83
Nodes (3): login(), run(), bench.sh script

### Community 70 - "PageHeader"
Cohesion: 0.16
Nodes (18): ApprovalsPage(), ApprovalsPage(), LocationsPage(), ReportsPage(), AdminSalesmenPage(), ApprovalsPage(), ClientsTableSkeleton(), ManagerClientsPage() (+10 more)

### Community 73 - "approvals.ts"
Cohesion: 0.15
Nodes (23): POST(), submit(), 4.3 Scoping (who sees which rows), createCreditRequest(), CreditRequestInput, Result, applyOutcome(), APPROVAL_KEEP_MONTHS (+15 more)

### Community 76 - "Outlook mailbox integration — spec for Claude Code"
Cohesion: 0.10
Nodes (20): At the end of each phase, Context (read the code first), Flow, Goal, Lib, Microsoft Graph, Outlook mailbox integration — spec for Claude Code, Performance and long-term rules (+12 more)

### Community 77 - "formatDate"
Cohesion: 0.14
Nodes (18): clientStatusDot, getDueDateColor(), STATUS_PRIORITY, TaskItem, TaskOverview(), ApprovalBadge(), submit(), submit() (+10 more)

### Community 78 - "enquiry-agent.ts"
Cohesion: 0.08
Nodes (53): AgentQuotePage(), metadata, Notice(), DELETE(), GET(), PUT(), POST(), POST() (+45 more)

### Community 79 - "orders/[id]/page.tsx"
Cohesion: 0.60
Nodes (4): OrderDetailLoading(), OrderDetailContent(), OrderDetailPage(), getOrderById

### Community 80 - "cn"
Cohesion: 0.11
Nodes (25): AuthLayout(), ClientQuoteAccept(), SmartAlertBanner(), ChoiceChips(), CommandPalette(), UserMenu(), PerformanceReportButton(), recentMonths() (+17 more)

### Community 81 - "Bug log"
Cohesion: 0.29
Nodes (6): 2026-10-28: A user with history can't be deleted, and clients can't be left unassigned, 2026-10-28: Company Staff count overcounted (1.0.0, `3e4186a`), 2026-11-03: A client can't be linked to more than one company (postponed), Bug log, Fixed, Open

### Community 82 - "accounts/page.tsx"
Cohesion: 0.14
Nodes (16): dynamic, OwnerAccountsPage(), PERIOD_LABEL, PeriodKey, MonthlyTrendSection(), COLORS, compactMoney, fullMoney (+8 more)

### Community 83 - "SalesPal Architecture"
Cohesion: 0.09
Nodes (20): 10. Environment variables, 11. Deployment and operations, 12. Known limits worth remembering, 1. Stack, 2. System overview, 3. Folder map, 4.1 Roles, 4.2 Sign-in (+12 more)

### Community 84 - "ManagerClientsList.tsx"
Cohesion: 0.07
Nodes (48): Client, dropdownItemColors, ManagerClientsList(), handleAddSubmit(), ManagerClientsListProps, SalesmanItem, Client, dropdownItemColors (+40 more)

### Community 85 - "1.11.0 - 2026-11-02"
Cohesion: 0.67
Nodes (3): 1.11.0 - 2026-11-02, Added, Changed

### Community 86 - "formatAmount"
Cohesion: 0.10
Nodes (23): SalesmanDrilldownPage(), CompanyComparisonCard(), CompanyComparisonCardProps, ComparisonStatus, getInitials(), KpiTile(), PIPELINE_STAGE_COLORS, STATUS_THEME (+15 more)

### Community 87 - "types/auth.ts"
Cohesion: 0.22
Nodes (7): JWT, next-auth, next-auth/jwt, SalesPalJwt, SalesPalSessionUser, Session, User

### Community 88 - "enquiry-form/[token]/route.ts"
Cohesion: 0.13
Nodes (17): POST(), POST(), POST(), POST(), Clients, onRequestError(), register(), clientFormExpired() (+9 more)

### Community 89 - "admin-dashboard.ts"
Cohesion: 0.10
Nodes (29): CACHE, Counts, getAdminCompanyEntries, getAdminCompanyScorecards, getAdminKpiCounts, getAdminLostEnquiryCounts, getAdminOnboardingTrend, getAdminTaskHealth (+21 more)

### Community 91 - "enquiries.ts"
Cohesion: 0.13
Nodes (33): POST(), Ctx, DELETE(), load(), PATCH(), POST(), PATCH(), GET() (+25 more)

### Community 92 - "client.ts"
Cohesion: 0.09
Nodes (33): remove(), companyAge(), CrReadNote(), DialogState, DocumentDialog(), addFiles(), readCr(), submit() (+25 more)

### Community 93 - "CompanyReportForm.tsx"
Cohesion: 0.11
Nodes (24): CompanyForm(), CompanyFormModal(), CompanyFormValues, KIND, Chip(), ChipGroup(), CompanyReportForm(), DeleteButton() (+16 more)

### Community 95 - "client-quote.ts"
Cohesion: 0.07
Nodes (44): MODE_NAME, POST(), POST(), ClientQuotePage(), metadata, Notice(), Shell(), Global Constraints (+36 more)

### Community 96 - "1.15.0 - 2026-12-05"
Cohesion: 0.67
Nodes (3): 1.15.0 - 2026-12-05, Added, Changed

### Community 97 - "CompaniesClient.tsx"
Cohesion: 0.09
Nodes (32): ClientCountRow, CompaniesClient(), ManagerSalesmanRow, User, ManagerTeamClientProps, CompanyAccountantsPanel(), CompanyLogoEditor(), EmailTemplatesClient() (+24 more)

### Community 98 - "company-report.ts"
Cohesion: 0.10
Nodes (33): GET(), GET(), runtime, GET(), POST(), runtime, select, PdfLogo (+25 more)

### Community 102 - "salesman-report.ts"
Cohesion: 0.27
Nodes (11): GET(), runtime, currentMonthKey(), getSalesmanMonthlyReport(), MonthKey, n(), Num, parseMonth() (+3 more)

### Community 103 - "1.12.0 - 2026-11-04"
Cohesion: 0.67
Nodes (3): 1.12.0 - 2026-11-04, Added, Changed

### Community 104 - "ShippingRateTable.tsx"
Cohesion: 0.09
Nodes (33): Badge(), BadgeProps, BadgeVariant, VARIANT_CLASS, BADGE_MAP, MODE_ICON, RateCard(), RateCardBadge (+25 more)

### Community 107 - "1.13.0 - 2026-11-05"
Cohesion: 0.50
Nodes (4): 1.13.0 - 2026-11-05, Added, Changed, Removed

### Community 110 - "buildEnquiryFormPdf"
Cohesion: 0.27
Nodes (12): EnquiryPdfButton(), download(), buildEnquiryFormPdf(), checkbox(), checks(), ensure(), fieldRow(), fit() (+4 more)

### Community 115 - "getSalesPalSession"
Cohesion: 0.18
Nodes (16): handler, POST(), DELETE(), POST(), AccountantLayout(), AdminOrdersPage(), AdminShippingRatesPage(), AdminTasksPage() (+8 more)

### Community 116 - "eslint.config.mjs"
Cohesion: 0.50
Nodes (3): eslintConfig, eslint, eslint-config-next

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 670 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `ApprovalsView.tsx`, `leave-actions.ts`, `ClientOverview.tsx`, `admin/layout.tsx`, `company-actions.ts`, `[kind]/page.tsx`, `OrderList.tsx`, `clients/route.ts`, `Button`, `TaskCalendar.tsx`, `clients/[id]/documents/[docId]/route.ts`, `SalesmanTasksList.tsx`, `enquiry-flow.ts`, `AdminDashboardSections.tsx`, `ClientHistory.tsx`, `EnquiriesClient.tsx`, `ManagerDashboardSections.tsx`, `package.json`, `salesman/page.tsx`, `company.ts`, `task.ts`, `proxy.ts`, `Sidebar.tsx`, `company-documents.ts`, `utils.ts`, `admin/clients/[id]/page.tsx`, `Modal`, `AgentsClient.tsx`, `cached-queries.ts`, `PageHeader`, `approvals.ts`, `enquiry-agent.ts`, `orders/[id]/page.tsx`, `cn`, `accounts/page.tsx`, `ManagerClientsList.tsx`, `formatAmount`, `enquiry-form/[token]/route.ts`, `admin-dashboard.ts`, `enquiries.ts`, `client.ts`, `CompanyReportForm.tsx`, `client-quote.ts`, `CompaniesClient.tsx`, `company-report.ts`, `salesman-report.ts`, `ShippingRateTable.tsx`, `getSalesPalSession`, `next.config.ts`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `getSalesPalSession()` (e.g. with `2. System overview` and `7. API routes (`app/api`)`) actually correct?**
  _`getSalesPalSession()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `@fontsource/inter`, `@mantine/hooks` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ApprovalsView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09268707482993198 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `ApprovalsView.tsx`, `ClientOverview.tsx`, `company-actions.ts`, `[kind]/page.tsx`, `AgentQuotes.tsx`, `OrderList.tsx`, `Button`, `Skeleton`, `TaskCalendar.tsx`, `freight.ts`, `SalesmanTasksList.tsx`, `AdminDashboardSections.tsx`, `ClientHistory.tsx`, `EnquiriesClient.tsx`, `PageSkeleton`, `ManagerDashboardSections.tsx`, `BulkImportClientsModal`, `EnquiryForm.tsx`, `LocationsClient`, `salesman/page.tsx`, `company.ts`, `Sidebar.tsx`, `utils.ts`, `accountant/page.tsx`, `admin/clients/[id]/page.tsx`, `enquiry.ts`, `Modal`, `AgentsClient.tsx`, `PageHeader`, `formatDate`, `enquiry-agent.ts`, `accounts/page.tsx`, `ManagerClientsList.tsx`, `formatAmount`, `client.ts`, `CompanyReportForm.tsx`, `CompaniesClient.tsx`, `ShippingRateTable.tsx`?**
  _High betweenness centrality (0.117) - this node is a cross-community bridge._
- **Should `ClientOverview.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `utils.ts` to `ApprovalsView.tsx`, `ClientOverview.tsx`, `company-actions.ts`, `[kind]/page.tsx`, `AgentQuotes.tsx`, `OrderList.tsx`, `Button`, `TaskCalendar.tsx`, `freight.ts`, `SalesmanTasksList.tsx`, `AdminDashboardSections.tsx`, `ClientHistory.tsx`, `EnquiriesClient.tsx`, `ManagerDashboardSections.tsx`, `EnquiryForm.tsx`, `package.json`, `salesman/page.tsx`, `company.ts`, `Sidebar.tsx`, `accountant/page.tsx`, `enquiry.ts`, `Modal`, `dashboard-org/page.tsx`, `AgentsClient.tsx`, `formatDate`, `enquiry-agent.ts`, `cn`, `accounts/page.tsx`, `ManagerClientsList.tsx`, `formatAmount`, `client.ts`, `CompanyReportForm.tsx`, `client-quote.ts`, `CompaniesClient.tsx`, `ShippingRateTable.tsx`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._