# Graph Report - salespal  (2026-12-27)

## Corpus Check
- 517 files · ~314,157 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .css 2, (none) 1, .ico 1)

## Summary
- 2877 nodes · 11148 edges · 123 communities (117 shown, 6 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 175 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `37335d82`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- control-panel/page.tsx
- leave-actions.ts
- ClientTable.tsx
- admin/layout.tsx
- index.mjs
- UsersClient.tsx
- [kind]/page.tsx
- formatDate
- OrderList.tsx
- clients/route.ts
- formatAmount
- Skeleton
- TaskCalendar.tsx
- freight.ts
- RolesClient.tsx
- ManagerTasksList.tsx
- 1.10.0 - 2026-11-01
- seed.ts
- 1.8.0 - 2026-10-29
- enquiry-flow.ts
- AdminDashboardSections.tsx
- cn
- EnquiryDetailSheet.tsx
- PageSkeleton
- ManagerDashboardSections.tsx
- ref_node_assert
- BulkImportClientsModal.tsx
- Changelog
- enquiries.ts
- CompanyReportPdf.tsx
- 1.9.0 - 2026-10-31
- dependencies
- EnquiryForm.tsx
- package.json
- clients-list.ts
- compilerOptions
- salesman/page.tsx
- 1.0.0 - 2026-10-28
- ApprovalsView.tsx
- 1.2.0 - 2026-10-28
- tasks-list.ts
- 1.7.0 - 2026-10-29
- proxy.ts
- email-templates/route.ts
- Sidebar.tsx
- getSalesPalSession
- can
- enquiries/route.ts
- email-queue.ts
- fx-rates.ts
- next
- accountant/page.tsx
- admin/clients/[id]/page.tsx
- enquiry.ts
- devDependencies
- 1.5.0 - 2026-10-29
- list-params.ts
- Button
- scripts
- requirePermission
- dashboard-org/page.tsx
- Frontend Design
- enquiry-form/[token]/route.ts
- agents.ts
- README.md
- SalesPal UI Rules
- Roles, permissions, approval flows and master queue: design
- companies/page.tsx
- AGENTS.md
- bench.sh
- client.ts
- cached-queries.ts
- scoping.ts
- postcss.config.mjs
- check-errors.sh
- Outlook mailbox integration — spec for Claude Code
- order.ts
- enquiry-agent.ts
- orders/[id]/page.tsx
- ClientReach.tsx
- Bug log
- accounts/page.tsx
- error-log.ts
- ManagerClientsList.tsx
- 1.11.0 - 2026-11-02
- clientStatusLabel
- my-overview/page.tsx
- In-app Outlook mailbox: design
- task.ts
- ClientHistory.tsx
- enquiry-client-form.ts
- cr-extract.ts
- CompanyReportForm.tsx
- client-quote/route.ts
- client-quote.ts
- 1.17.0 - 2026-12-27
- salesman-target.ts
- company-report.ts
- quote-lines.ts
- enquiryRef
- enquiryNeedsApproval
- salesman-report.ts
- 1.12.0 - 2026-11-04
- ShippingRateTable.tsx
- EnquiriesClient.tsx
- app/layout.tsx
- 1.13.0 - 2026-11-05
- 1.15.0 - 2026-12-05
- TaskOverview.tsx
- buildEnquiryFormPdf
- ApprovalTimeline.tsx
- Badge
- StatusBadge.tsx
- Quote options, multi-mode enquiries and client quotations — Implementation Plan
- PastDueTable.tsx
- useUrlFilters
- 1.14.0 - 2026-11-06
- dashboard/layout.tsx
- next.config.ts
- overrides
- 1.16.0 - 2026-12-06
- 1.6.0 - 2026-10-29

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
- `Task 5: Approvals pages and wording` --references--> `ApprovalsView()`  [INFERRED]
  docs/superpowers/plans/2026-12-27-approval-flows-master-queue-release-2.md → components/approvals/ApprovalsView.tsx
- `3. Folder map` --references--> `useShippingRates()`  [INFERRED]
  docs/ARCHITECTURE.md → hooks/useShippingRates.ts
- `2. System overview` --references--> `getSalesPalSession()`  [INFERRED]
  docs/ARCHITECTURE.md → lib/auth.ts
- `5.3 Schema management` --references--> `parentIdsWithCr()`  [INFERRED]
  docs/ARCHITECTURE.md → lib/clients-list.ts
- `2026-11-03: A client can't be linked to more than one company (postponed)` --references--> `resolveEnquiryClient()`  [INFERRED]
  docs/bugs/BUGS.md → lib/enquiries.ts

## Import Cycles
- None detected.

## Communities (123 total, 6 thin omitted)

### Community 0 - "control-panel/page.tsx"
Cohesion: 0.20
Nodes (21): BATCH_STATUS, ControlPanelPage(), DeploymentsTab(), ErrorsTab(), ImportsTab(), NoAccessPage(), DeploymentNote(), ErrorActions() (+13 more)

### Community 1 - "leave-actions.ts"
Cohesion: 0.16
Nodes (26): LeaveButton(), end(), load(), save(), saveExtend(), show(), today(), authorize() (+18 more)

### Community 2 - "ClientTable.tsx"
Cohesion: 0.10
Nodes (15): ClientOverview(), TaskSelect(), PremiumBadge(), PremiumToggle(), ContactRow(), Client, ClientAssignee, ClientTable() (+7 more)

### Community 3 - "admin/layout.tsx"
Cohesion: 0.40
Nodes (7): AdminLayout(), ManagerLayout(), SalesmanLayout(), MantineChartsProvider(), EnquiryFollowUpSync(), @mantine/charts, @mantine/core

### Community 4 - "index.mjs"
Cohesion: 0.12
Nodes (26): Bar(), buildCompanyReportPdf(), CompanyReportPdf(), deliverEmailJob(), emailLogo(), enquiryRef(), Footer(), getCompanyReport() (+18 more)

### Community 5 - "UsersClient.tsx"
Cohesion: 0.05
Nodes (74): DELETE(), POST(), POST(), ClientCountRow, CompaniesClient(), ManagerSalesmanRow, Org, User (+66 more)

### Community 6 - "[kind]/page.tsx"
Cohesion: 0.09
Nodes (48): CompanyOverviewPage(), SOURCE_LABELS, ClientLink(), copy, Kind, KINDS, OverviewDrilldownPage(), AdminDashboardPage() (+40 more)

### Community 7 - "formatDate"
Cohesion: 0.10
Nodes (38): Client, ClientOverviewProps, ClientTask, CrProfile, CrProfileFields(), STATUS_SELECT_COLORS, taskStatuses, NotFound() (+30 more)

### Community 8 - "OrderList.tsx"
Cohesion: 0.27
Nodes (11): OrderRole, OrderList(), flash(), openPayment(), submitPayment(), OrderListProps, orderNo(), PaidBar() (+3 more)

### Community 9 - "clients/route.ts"
Cohesion: 0.21
Nodes (24): PATCH(), PATCH(), POST(), handleStatusChange(), handleStatusChange(), cleanText(), CONTACT_FIELD_LABELS, ContactFields (+16 more)

### Community 10 - "formatAmount"
Cohesion: 0.07
Nodes (68): OrderDetail(), ContactForm(), DeleteClientButton(), EmailTemplateEditor(), TemplateCard(), AgentOption, AgentQuotes(), remove() (+60 more)

### Community 11 - "Skeleton"
Cohesion: 0.08
Nodes (25): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+17 more)

### Community 12 - "TaskCalendar.tsx"
Cohesion: 0.16
Nodes (27): addDays(), addMonths(), AddTaskDialog(), Chip(), DayPanel(), fmt(), iso(), KIND_ORDER (+19 more)

### Community 13 - "freight.ts"
Cohesion: 0.10
Nodes (39): CargoDimensionsField(), CargoTotalsInput, DIMENSIONS, emptyPackageLine(), isBlank(), PackageLineInput, packageLinesPayload(), Summary() (+31 more)

### Community 14 - "RolesClient.tsx"
Cohesion: 0.09
Nodes (38): baseName(), MODULES, RolesClient(), change(), remove(), save(), Task 3: Approval Flows screen, Global Constraints (+30 more)

### Community 15 - "ManagerTasksList.tsx"
Cohesion: 0.12
Nodes (31): ClientPicker(), ManagerTasksList(), ManagerTasksListProps, SalesmanItem, UnifiedTask, assignedByLabel(), EMPTY_MESSAGES, SalesmanTasksList() (+23 more)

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
Cohesion: 0.08
Nodes (48): POST(), POST(), POST(), POST(), GET(), ACTIONS, POST(), POST() (+40 more)

### Community 20 - "AdminDashboardSections.tsx"
Cohesion: 0.10
Nodes (30): CompanyHeroSection(), DeltaBadge(), getTimeAgo(), LiveActivitySection(), MonthlyTrendSection(), CompanyComparisonCard(), CompanyComparisonCardProps, ComparisonStatus (+22 more)

### Community 21 - "cn"
Cohesion: 0.08
Nodes (37): LoginForm(), LoginPage(), PermissionsContext, usePermissions(), ClientQuoteAccept(), MODE_NAME, Option, Lookup (+29 more)

### Community 22 - "EnquiryDetailSheet.tsx"
Cohesion: 0.09
Nodes (34): ApprovalChip(), CHIP, DetailsPendingChip(), ClientChoiceChip(), CopyRefButton(), EnquiryDetailSheet(), EVENT_TEXT, Field() (+26 more)

### Community 23 - "PageSkeleton"
Cohesion: 0.19
Nodes (13): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+5 more)

### Community 24 - "ManagerDashboardSections.tsx"
Cohesion: 0.10
Nodes (43): GET(), ManagerDashboardPage(), PeriodKey, PeriodSelector(), ManagerTeamClientProps, ACTION_ICON_MAP, AVATAR_COLORS, FunnelAndTasksSection() (+35 more)

### Community 25 - "ref_node_assert"
Cohesion: 0.14
Nodes (10): pdf-lib, NONE, base, base, blockedByPendingDetails(), containersLabel(), equipmentLabel(), firstReeferTemp() (+2 more)

### Community 26 - "BulkImportClientsModal.tsx"
Cohesion: 0.12
Nodes (22): handleReset(), exportAgents(), handleFile(), downloadAgentTemplate(), split(), BulkImportClientsModal(), close(), handleFile() (+14 more)

### Community 27 - "Changelog"
Cohesion: 0.11
Nodes (18): 1.10.1 - 2026-11-02, 1.14.1 - 2026-12-05, 1.1.0 - 2026-10-28, 1.1.1 - 2026-10-28, 1.1.2 - 2026-10-28, 1.3.0 - 2026-10-28, 1.4.0 - 2026-10-28, 1.4.1 - 2026-10-28 (+10 more)

### Community 28 - "enquiries.ts"
Cohesion: 0.26
Nodes (14): clientChoiceOf(), enquiryListInclude(), enquiryListOrder(), EnquiryPage, enquirySearchWhere(), EnquiryWithList, findEnquiryItem(), getEnquiriesPage() (+6 more)

### Community 29 - "CompanyReportPdf.tsx"
Cohesion: 0.21
Nodes (28): submit(), CompanyReportPdf(), Cut(), Footer(), TARGET_STATE, Bar(), C, Col (+20 more)

### Community 30 - "1.9.0 - 2026-10-31"
Cohesion: 0.40
Nodes (5): 1.9.0 - 2026-10-31, Added, Changed, Deploy note, Fixed

### Community 31 - "dependencies"
Cohesion: 0.06
Nodes (32): dependencies, bcryptjs, bullmq, class-variance-authority, clsx, fflate, @fontsource/inter, ioredis (+24 more)

### Community 32 - "EnquiryForm.tsx"
Cohesion: 0.12
Nodes (36): ClientEnquiryForm(), emptyEnquiryForm(), EnquiryForm(), EnquiryFormState, MODE_LABEL, MODES, PAYMENT_LABEL, Section() (+28 more)

### Community 33 - "package.json"
Cohesion: 0.07
Nodes (28): eslintConfig, name, prisma, seed, private, version, class-variance-authority, clsx (+20 more)

### Community 34 - "clients-list.ts"
Cohesion: 0.16
Nodes (20): ClientsTableSkeleton(), ManagerClientsPage(), ManagerClientsSection(), ManagerMyClientsPage(), MyClientsSection(), SalesmanDrilldownPage(), ClientsListSection(), ClientsTableSkeleton() (+12 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 36 - "salesman/page.tsx"
Cohesion: 0.10
Nodes (35): ChartSkeleton(), FollowUpsSection(), HeroSkeleton(), KpiCardsSection(), KpiCardsSkeleton(), MonthHeroSection(), MonthlyChartSection(), ORDER_MONTH_NAMES (+27 more)

### Community 37 - "1.0.0 - 2026-10-28"
Cohesion: 0.50
Nodes (4): 1.0.0 - 2026-10-28, Added, Changed, Fixed

### Community 38 - "ApprovalsView.tsx"
Cohesion: 0.18
Nodes (16): ApprovalDecision(), decide(), ApprovalCard(), CreditDetails(), EnquiryDetails(), Fields(), decideApprovalAction(), applyOutcome() (+8 more)

### Community 39 - "1.2.0 - 2026-10-28"
Cohesion: 0.50
Nodes (4): 1.2.0 - 2026-10-28, Added, Changed, Fixed

### Community 40 - "tasks-list.ts"
Cohesion: 0.13
Nodes (26): ManagerTasksPage(), ManagerTasksSection(), ManagerTasksSkeleton(), SalesmanTasksPage(), TasksListSection(), TasksListSkeleton(), intParam(), pageParam() (+18 more)

### Community 41 - "1.7.0 - 2026-10-29"
Cohesion: 0.50
Nodes (4): 1.7.0 - 2026-10-29, Added, Changed, Deploy note

### Community 43 - "email-templates/route.ts"
Cohesion: 0.20
Nodes (15): DELETE(), GET(), PUT(), SAMPLE, Saved, COMMON, getEmailTemplate(), EMAIL_DEFAULTS (+7 more)

### Community 44 - "Sidebar.tsx"
Cohesion: 0.07
Nodes (49): DashboardIndex(), AppShell(), LogoutOverlay(), DashboardContentWrapper(), getBreadcrumbs(), getNavGroups(), getNavItems(), GROUPS (+41 more)

### Community 45 - "getSalesPalSession"
Cohesion: 0.11
Nodes (31): handler, DELETE(), runtime, ApprovalsPage(), AccountantLayout(), ApprovalsPage(), EmailTemplatesPage(), LocationsPage() (+23 more)

### Community 46 - "can"
Cohesion: 0.08
Nodes (59): DELETE(), DELETE(), load(), Params, PATCH(), POST(), DELETE(), GET() (+51 more)

### Community 47 - "enquiries/route.ts"
Cohesion: 0.12
Nodes (31): PATCH(), GET(), POST(), quickDetails(), Enquiries and quotes, Part 2 — Extra modes, Task 3: Mode-specific parsing shared by main and extra modes, Task 4: Store extra modes (+23 more)

### Community 48 - "email-queue.ts"
Cohesion: 0.15
Nodes (17): emailLogo(), TYPES, deliverEmailJob(), EMAIL_ATTEMPTS, EMAIL_QUEUE, EmailJobStatus, emailQueue(), queueEmail() (+9 more)

### Community 49 - "fx-rates.ts"
Cohesion: 0.38
Nodes (5): FX_FEED_URL, getQarRates(), QarRates, qarRatesFrom(), currencyTypes

### Community 50 - "next"
Cohesion: 0.09
Nodes (29): Params, PATCH(), POST(), labelMap, DELETE(), Params, PATCH(), POST() (+21 more)

### Community 51 - "accountant/page.tsx"
Cohesion: 0.15
Nodes (25): AccountantEnquiriesPage(), AccountantOrdersPage(), AccountantOrdersSection(), OrdersListSkeleton(), AccountantDashboardPage(), dynamic, orderNo(), OperationsClients() (+17 more)

### Community 52 - "admin/clients/[id]/page.tsx"
Cohesion: 0.10
Nodes (35): AdminClientDetailPage(), ClientDetailContent(), HistorySection(), SearchParams, ClientDetailContent(), HistorySection(), ManagerClientDetailPage(), SearchParams (+27 more)

### Community 53 - "enquiry.ts"
Cohesion: 0.09
Nodes (48): ContainerChips(), EquipmentInput, GroupLabel(), JOB_REF_GROUPS, ModeEquipmentFields(), ReeferTemps(), resizeTemps(), containerCounts() (+40 more)

### Community 54 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, eslint-config-next, prisma, tailwindcss, @tailwindcss/postcss, tsx, @types/node (+4 more)

### Community 55 - "1.5.0 - 2026-10-29"
Cohesion: 0.67
Nodes (3): 1.5.0 - 2026-10-29, Added, Deploy note

### Community 56 - "list-params.ts"
Cohesion: 0.16
Nodes (18): AdminOrdersPage(), ManagerOrdersPage(), ManagerOrdersSection(), OrdersListSkeleton(), OrdersListSection(), OrdersListSkeleton(), SalesmanOrdersPage(), PAGE_SIZE (+10 more)

### Community 57 - "Button"
Cohesion: 0.08
Nodes (47): Error(), AgentQuoteForm(), AgentsClient(), save(), CheckPill(), EMPTY, MultiInput(), toBody() (+39 more)

### Community 58 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, dev, lint, prisma:generate, prisma:push, prisma:seed, seed:super-admin (+3 more)

### Community 59 - "requirePermission"
Cohesion: 0.22
Nodes (15): AgentsPage(), AgentsPage(), AdminClientsPage(), ClientsTableSkeleton(), ClientTableContainer(), AdminEnquiriesPage(), AdminMyClientsPage(), MyClientsSection() (+7 more)

### Community 60 - "dashboard-org/page.tsx"
Cohesion: 0.19
Nodes (18): AccountantShippingRatesPage(), ShippingRatesSection(), ShippingRatesSkeleton(), AdminShippingRatesPage(), ManagerShippingRatesPage(), ShippingRatesSection(), ShippingRatesSkeleton(), OperationsShippingRatesPage() (+10 more)

### Community 61 - "Frontend Design"
Cohesion: 0.29
Nodes (6): Design principles, Frontend Design, Ground your designs in the subject matter, More on writing in design, Process: plan, review against the brief, build, critique, Restraint and self-critique

### Community 62 - "enquiry-form/[token]/route.ts"
Cohesion: 0.28
Nodes (10): POST(), POST(), POST(), POST(), agentLinkExpired(), clientFormExpired(), allowAttempt(), clearAttempts() (+2 more)

### Community 63 - "agents.ts"
Cohesion: 0.14
Nodes (18): NetworkPicker(), CompanyForm(), KIND, hintClass, useLocations(), agentNetworks(), distinctNetworks(), networkSuggestions() (+10 more)

### Community 64 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 65 - "SalesPal UI Rules"
Cohesion: 0.50
Nodes (3): Docs, graphify, SalesPal UI Rules

### Community 66 - "Roles, permissions, approval flows and master queue: design"
Cohesion: 0.15
Nodes (12): Anti-goals (failure even if it works), Approaches considered, Approval flows, Data (additive only), Goals, Left to the builder, Master queue, Project rule (+4 more)

### Community 67 - "companies/page.tsx"
Cohesion: 0.38
Nodes (9): CompaniesDashboardWrapper(), CompaniesPage(), CompaniesSkeleton(), getCachedAdminCompaniesPageAccountants, getCachedAdminCompaniesPageClientCounts, getCachedAdminCompaniesPageManagers, getCachedAdminCompaniesPageOrgs, getCachedAdminCompaniesPageRelations (+1 more)

### Community 69 - "bench.sh"
Cohesion: 0.83
Nodes (3): login(), run(), bench.sh script

### Community 70 - "client.ts"
Cohesion: 0.12
Nodes (18): clientStatusDot, ClientStatusDropdown(), colors, CLIENT_DOC_TYPES, clientCategories, clientCategoryLabels, ClientDocType, ClientDocumentItem (+10 more)

### Community 71 - "cached-queries.ts"
Cohesion: 0.21
Nodes (12): POST(), GET(), PATCH(), GET(), GET(), getCachedSalesmanTasks, getMonthlyOrderStats, orderPaymentsInclude (+4 more)

### Community 73 - "scoping.ts"
Cohesion: 0.09
Nodes (50): GET(), POST(), allowedOrgIdsFor(), GET(), CalendarPage(), CreditAgreementCard(), submit(), CalendarPerson (+42 more)

### Community 76 - "Outlook mailbox integration — spec for Claude Code"
Cohesion: 0.10
Nodes (20): At the end of each phase, Context (read the code first), Flow, Goal, Lib, Microsoft Graph, Outlook mailbox integration — spec for Claude Code, Performance and long-term rules (+12 more)

### Community 77 - "order.ts"
Cohesion: 0.10
Nodes (17): JWT, next-auth, next-auth/jwt, SalesPalJwt, SalesPalSessionUser, Session, User, MonthlyOrderStat (+9 more)

### Community 78 - "enquiry-agent.ts"
Cohesion: 0.15
Nodes (20): AgentQuotePage(), metadata, Notice(), POST(), SENDABLE, agentForOrgWhere(), AgentEnquiry, agentEnquirySelect (+12 more)

### Community 79 - "orders/[id]/page.tsx"
Cohesion: 0.60
Nodes (4): OrderDetailLoading(), OrderDetailContent(), OrderDetailPage(), getOrderById

### Community 80 - "ClientReach.tsx"
Cohesion: 0.14
Nodes (19): AuthLayout(), Action(), ClientReach(), Contact, Option, options(), subscribe(), ThemeToggle() (+11 more)

### Community 81 - "Bug log"
Cohesion: 0.29
Nodes (6): 2026-10-28: A user with history can't be deleted, and clients can't be left unassigned, 2026-10-28: Company Staff count overcounted (1.0.0, `3e4186a`), 2026-11-03: A client can't be linked to more than one company (postponed), Bug log, Fixed, Open

### Community 82 - "accounts/page.tsx"
Cohesion: 0.12
Nodes (18): dynamic, OwnerAccountsPage(), PERIOD_LABEL, PeriodKey, COLORS, compactMoney, fullMoney, TrendPoint (+10 more)

### Community 83 - "error-log.ts"
Cohesion: 0.21
Nodes (7): Clients, onRequestError(), register(), cut(), ERROR_KEEP_DAYS, Input, logError()

### Community 84 - "ManagerClientsList.tsx"
Cohesion: 0.12
Nodes (28): Client, dropdownItemColors, ManagerClientsList(), handleAddSubmit(), ManagerClientsListProps, SalesmanItem, Client, dropdownItemColors (+20 more)

### Community 85 - "1.11.0 - 2026-11-02"
Cohesion: 0.67
Nodes (3): 1.11.0 - 2026-11-02, Added, Changed

### Community 86 - "clientStatusLabel"
Cohesion: 0.16
Nodes (16): clientStatusDotClass(), ClientSwitcher(), go(), readRecent(), rememberClient(), Result, submit(), calculateKpiScore() (+8 more)

### Community 87 - "my-overview/page.tsx"
Cohesion: 0.23
Nodes (12): CardsSkeleton(), change(), ManagerMyOverviewPage(), PerformanceCards(), TaskCards(), chip, StatCard(), StatCardTheme (+4 more)

### Community 88 - "In-app Outlook mailbox: design"
Cohesion: 0.22
Nodes (8): Approaches considered, Changes to the base spec, In-app Outlook mailbox: design, Needed from the owner before Phase 1 can be tested, Non-goals, Rules, What the user gets, Why

### Community 89 - "task.ts"
Cohesion: 0.08
Nodes (38): GET(), GET(), PATCH(), GET(), GET(), POST(), DELETE(), PATCH() (+30 more)

### Community 90 - "ClientHistory.tsx"
Cohesion: 0.32
Nodes (11): ClientHistory(), Empty(), RecordLink(), Route(), AppRole, enquiryHref(), orderHref(), orderNo() (+3 more)

### Community 91 - "enquiry-client-form.ts"
Cohesion: 0.31
Nodes (9): POST(), esc(), renderEmail(), CLIENT_FORM_VALID_DAYS, clientFormPath(), clientFormUrl(), newClientFormToken(), sendClientFormEmail() (+1 more)

### Community 92 - "cr-extract.ts"
Cohesion: 0.06
Nodes (34): addFiles(), readCr(), 10. Environment variables, 11. Deployment and operations, 12. Known limits worth remembering, 1. Stack, 2. System overview, 3. Folder map (+26 more)

### Community 93 - "CompanyReportForm.tsx"
Cohesion: 0.18
Nodes (15): Chip(), ChipGroup(), CompanyReportForm(), DeleteButton(), ExpiryNote(), FilterNote(), iso(), Job (+7 more)

### Community 94 - "client-quote/route.ts"
Cohesion: 0.35
Nodes (9): POST(), POST(), clientQuotePath(), newClientQuoteToken(), parseClientQuoteRequest(), pdfFileName(), prepareClientQuote(), writeStoredFile() (+1 more)

### Community 95 - "client-quote.ts"
Cohesion: 0.22
Nodes (11): buildClientQuoteSnapshot(), CLIENT_QUOTE_DEFAULT_DAYS, CLIENT_QUOTE_STATUSES, ClientQuoteOption, clientQuoteSummary(), MODE_NAME, money(), buildClientQuotePdf() (+3 more)

### Community 96 - "1.17.0 - 2026-12-27"
Cohesion: 0.50
Nodes (4): 1.17.0 - 2026-12-27, Added, Changed, Fixed

### Community 97 - "salesman-target.ts"
Cohesion: 0.50
Nodes (3): SalesmanTargetRow, SalesmanTargetView, TargetState

### Community 98 - "company-report.ts"
Cohesion: 0.10
Nodes (33): GET(), GET(), runtime, GET(), POST(), runtime, select, PdfLogo (+25 more)

### Community 99 - "quote-lines.ts"
Cohesion: 0.09
Nodes (35): Ctx, DELETE(), load(), PATCH(), POST(), Part 1 — Options, Task 1: Agent optional on quote options, Anti-goals (failure even if it works) (+27 more)

### Community 100 - "enquiryRef"
Cohesion: 0.21
Nodes (16): MODE_NAME, POST(), ClientEnquiryFormPage(), metadata, Notice(), ClientQuotePage(), metadata, Notice() (+8 more)

### Community 101 - "enquiryNeedsApproval"
Cohesion: 0.17
Nodes (11): Approval Flows and Master Queue (Release 2) Implementation Plan, Decisions to confirm, Global Constraints, Review Focus, Rollback, Task 1: Step rules and data, Task 5: Approvals pages and wording, Task 6: Verify and document (+3 more)

### Community 102 - "salesman-report.ts"
Cohesion: 0.27
Nodes (11): GET(), runtime, currentMonthKey(), getSalesmanMonthlyReport(), MonthKey, n(), Num, parseMonth() (+3 more)

### Community 103 - "1.12.0 - 2026-11-04"
Cohesion: 0.67
Nodes (3): 1.12.0 - 2026-11-04, Added, Changed

### Community 104 - "ShippingRateTable.tsx"
Cohesion: 0.09
Nodes (36): Badge(), BadgeVariant, BADGE_MAP, MODE_ICON, RateCard(), RateCardBadge, RateCardProps, emptyForm (+28 more)

### Community 105 - "EnquiriesClient.tsx"
Cohesion: 0.13
Nodes (25): useCan(), AwaitingClient(), canEditEnquiry(), CompanyTag(), daysOpen(), DgBadge(), EnquiriesClient(), flash() (+17 more)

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

### Community 111 - "ApprovalTimeline.tsx"
Cohesion: 0.29
Nodes (9): ACTION_LABEL, ApprovalTimeline(), APPROVAL_FLOWS, ApprovalLogEntry, ApprovalType, CreditAgreementData, EnquiryApprovalData, STEP_LABELS (+1 more)

### Community 112 - "Badge"
Cohesion: 0.27
Nodes (8): ApprovalBadge(), getDueDateColor(), Task, TaskCard(), Task, TaskList(), Badge(), OrderApprovalStatus

### Community 113 - "StatusBadge.tsx"
Cohesion: 0.25
Nodes (9): OrderStatusBadge(), TONES, STATUS_ICONS, STATUS_TONES, StatusBadge(), StatusTone, TONE_ICONS, toneClasses (+1 more)

### Community 114 - "Quote options, multi-mode enquiries and client quotations — Implementation Plan"
Cohesion: 0.22
Nodes (8): Global Constraints, Part 3 — Client quotation, Quote options, multi-mode enquiries and client quotations — Implementation Plan, Review Focus, Task 10: Quotation PDF, Task 11: Send and download, Task 13: Show the client's choice, Task 9: Snapshot without cost

### Community 115 - "PastDueTable.tsx"
Cohesion: 0.50
Nodes (7): orderNo(), overdueClass(), PastDueTable(), flash(), remindSalesman(), ReminderActions(), reminderText()

### Community 116 - "useUrlFilters"
Cohesion: 0.43
Nodes (5): ClientStatusTabs(), ErrorStatusFilter(), PanelTabs(), FilterTabs(), useUrlFilters()

### Community 117 - "1.14.0 - 2026-11-06"
Cohesion: 0.67
Nodes (3): 1.14.0 - 2026-11-06, Added, Changed

### Community 118 - "dashboard/layout.tsx"
Cohesion: 0.60
Nodes (4): DashboardLayout(), PermissionsProvider(), CoverBanner(), getCoveringFor()

### Community 120 - "overrides"
Cohesion: 0.67
Nodes (3): nodemailer, overrides, next-auth

### Community 121 - "1.16.0 - 2026-12-06"
Cohesion: 0.50
Nodes (4): 1.16.0 - 2026-12-06, Added, Changed, Fixed

### Community 122 - "1.6.0 - 2026-10-29"
Cohesion: 0.67
Nodes (3): 1.6.0 - 2026-10-29, Added, Changed

## Knowledge Gaps
- **15 isolated node(s):** `RFC-4180`, `@fontsource/inter`, `@mantine/hooks`, `@radix-ui/react-avatar`, `@radix-ui/react-tabs` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 718 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `control-panel/page.tsx`, `leave-actions.ts`, `ClientTable.tsx`, `admin/layout.tsx`, `UsersClient.tsx`, `[kind]/page.tsx`, `formatDate`, `OrderList.tsx`, `clients/route.ts`, `formatAmount`, `TaskCalendar.tsx`, `RolesClient.tsx`, `ManagerTasksList.tsx`, `enquiry-flow.ts`, `AdminDashboardSections.tsx`, `cn`, `EnquiryDetailSheet.tsx`, `ManagerDashboardSections.tsx`, `enquiries.ts`, `package.json`, `clients-list.ts`, `salesman/page.tsx`, `ApprovalsView.tsx`, `proxy.ts`, `email-templates/route.ts`, `Sidebar.tsx`, `getSalesPalSession`, `can`, `enquiries/route.ts`, `admin/clients/[id]/page.tsx`, `list-params.ts`, `Button`, `dashboard-org/page.tsx`, `enquiry-form/[token]/route.ts`, `agents.ts`, `companies/page.tsx`, `cached-queries.ts`, `scoping.ts`, `enquiry-agent.ts`, `orders/[id]/page.tsx`, `accounts/page.tsx`, `error-log.ts`, `ManagerClientsList.tsx`, `clientStatusLabel`, `my-overview/page.tsx`, `task.ts`, `ClientHistory.tsx`, `client-quote/route.ts`, `company-report.ts`, `quote-lines.ts`, `enquiryRef`, `salesman-report.ts`, `ShippingRateTable.tsx`, `EnquiriesClient.tsx`, `app/layout.tsx`, `dashboard/layout.tsx`, `next.config.ts`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `getSalesPalSession()` (e.g. with `2. System overview` and `7. API routes (`app/api`)`) actually correct?**
  _`getSalesPalSession()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `@fontsource/inter`, `@mantine/hooks` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ClientTable.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10098522167487685 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `control-panel/page.tsx`, `leave-actions.ts`, `ClientTable.tsx`, `UsersClient.tsx`, `[kind]/page.tsx`, `formatDate`, `OrderList.tsx`, `formatAmount`, `Skeleton`, `TaskCalendar.tsx`, `freight.ts`, `RolesClient.tsx`, `ManagerTasksList.tsx`, `AdminDashboardSections.tsx`, `EnquiryDetailSheet.tsx`, `PageSkeleton`, `ManagerDashboardSections.tsx`, `BulkImportClientsModal.tsx`, `EnquiryForm.tsx`, `salesman/page.tsx`, `ApprovalsView.tsx`, `Sidebar.tsx`, `getSalesPalSession`, `accountant/page.tsx`, `enquiry.ts`, `Button`, `agents.ts`, `client.ts`, `ClientReach.tsx`, `accounts/page.tsx`, `ManagerClientsList.tsx`, `clientStatusLabel`, `my-overview/page.tsx`, `ClientHistory.tsx`, `CompanyReportForm.tsx`, `enquiryRef`, `ShippingRateTable.tsx`, `EnquiriesClient.tsx`, `TaskOverview.tsx`, `ApprovalTimeline.tsx`, `Badge`, `StatusBadge.tsx`, `PastDueTable.tsx`, `useUrlFilters`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Should `index.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.12413793103448276 - nodes in this community are weakly interconnected._
- **Why does `react` connect `cn` to `control-panel/page.tsx`, `ClientTable.tsx`, `admin/layout.tsx`, `index.mjs`, `UsersClient.tsx`, `[kind]/page.tsx`, `formatDate`, `OrderList.tsx`, `formatAmount`, `TaskCalendar.tsx`, `RolesClient.tsx`, `ManagerTasksList.tsx`, `AdminDashboardSections.tsx`, `EnquiryDetailSheet.tsx`, `ManagerDashboardSections.tsx`, `BulkImportClientsModal.tsx`, `EnquiryForm.tsx`, `package.json`, `clients-list.ts`, `salesman/page.tsx`, `tasks-list.ts`, `email-templates/route.ts`, `Sidebar.tsx`, `getSalesPalSession`, `next`, `accountant/page.tsx`, `admin/clients/[id]/page.tsx`, `enquiry.ts`, `list-params.ts`, `Button`, `requirePermission`, `dashboard-org/page.tsx`, `agents.ts`, `companies/page.tsx`, `orders/[id]/page.tsx`, `ClientReach.tsx`, `ManagerClientsList.tsx`, `clientStatusLabel`, `my-overview/page.tsx`, `cr-extract.ts`, `CompanyReportForm.tsx`, `ShippingRateTable.tsx`, `EnquiriesClient.tsx`, `PastDueTable.tsx`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._