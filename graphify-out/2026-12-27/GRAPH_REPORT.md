# Graph Report - salespal  (2026-12-06)

## Corpus Check
- 505 files · ~304,355 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .css 2, (none) 1, .ico 1)

## Summary
- 2780 nodes · 10673 edges · 117 communities (111 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 156 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8a12c863`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ApprovalsView.tsx
- LeaveButton.tsx
- ClientOverview.tsx
- admin/layout.tsx
- index.mjs
- CompaniesClient.tsx
- [kind]/page.tsx
- formatAmount
- OrderList.tsx
- clients/route.ts
- EnquiryStageActions.tsx
- Skeleton
- TaskCalendar.tsx
- EnquiryDetailSheet.tsx
- clients/[id]/documents/[docId]/route.ts
- SalesmanTasksList.tsx
- 1.10.0 - 2026-11-01
- seed.ts
- 1.8.0 - 2026-10-29
- enquiry-flow.ts
- cn
- react
- EnquiriesClient.tsx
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
- LocationsClient.tsx
- compilerOptions
- salesman/page.tsx
- 1.0.0 - 2026-10-28
- company.ts
- 1.2.0 - 2026-10-28
- lead-tasks.ts
- 1.7.0 - 2026-10-29
- proxy.ts
- SendQuoteDialog.tsx
- Sidebar.tsx
- getSalesPalSession
- company-documents.ts
- Enquiries and quotes
- email-queue.ts
- Input.tsx
- next
- accountant-dashboard.ts
- admin/clients/[id]/page.tsx
- enquiry.ts
- devDependencies
- 1.4.0 - 2026-10-28
- client.ts
- formatDate
- scripts
- ManagerClientsList
- dashboard-org/page.tsx
- Frontend Design
- buttonVariants
- AgentsClient.tsx
- README.md
- SalesPal UI Rules
- 1.6.0 - 2026-10-29
- cached-queries.ts
- AGENTS.md
- bench.sh
- team/page.tsx
- agents.ts
- scoping.ts
- postcss.config.mjs
- check-errors.sh
- Outlook mailbox integration — spec for Claude Code
- Badge
- enquiry-agent.ts
- orders/[id]/page.tsx
- ThemeToggle.tsx
- Bug log
- accounts/page.tsx
- task.ts
- ManagerClientsList.tsx
- 1.11.0 - 2026-11-02
- kpi.ts
- EmailTemplatesClient.tsx
- Input
- my-overview/page.tsx
- utils.ts
- revalidateEnquiryPages
- ClientDocumentsCard.tsx
- CompanyReportForm.tsx
- client-quote/route.ts
- client-quote.ts
- 1.15.0 - 2026-12-05
- SalesmenTargetsClient.tsx
- report-pdf.tsx
- Quote options, multi-mode enquiries and client quotations — design
- quote/[token]/page.tsx
- PastDueTable.tsx
- company-report.ts
- 1.12.0 - 2026-11-04
- ShippingRateTable.tsx
- agent-quote/[token]/page.tsx
- app/layout.tsx
- 1.13.0 - 2026-11-05
- Quote options, multi-mode enquiries and client quotations — Implementation Plan
- TaskOverview.tsx
- buildEnquiryFormPdf
- ClientSwitcher.tsx
- parseEnquiryDetails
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
10. `formatDate()` - 87 edges

## Surprising Connections (you probably didn't know these)
- `3. Folder map` --references--> `useShippingRates()`  [INFERRED]
  docs/ARCHITECTURE.md → hooks/useShippingRates.ts
- `3. Folder map` --references--> `useTasks()`  [INFERRED]
  docs/ARCHITECTURE.md → hooks/useTasks.ts
- `2. System overview` --references--> `getSalesPalSession()`  [INFERRED]
  docs/ARCHITECTURE.md → lib/auth.ts
- `7. API routes (`app/api`)` --references--> `getSalesPalSession()`  [INFERRED]
  docs/ARCHITECTURE.md → lib/auth.ts
- `5.3 Schema management` --references--> `parentIdsWithCr()`  [INFERRED]
  docs/ARCHITECTURE.md → lib/clients-list.ts

## Import Cycles
- None detected.

## Communities (117 total, 6 thin omitted)

### Community 0 - "ApprovalsView.tsx"
Cohesion: 0.06
Nodes (50): POST(), BATCH_STATUS, ControlPanelPage(), DeploymentsTab(), ErrorsTab(), ImportsTab(), ApprovalDecision(), decide() (+42 more)

### Community 1 - "LeaveButton.tsx"
Cohesion: 0.17
Nodes (25): LeaveButton(), end(), load(), saveExtend(), show(), today(), authorize(), coverCandidates() (+17 more)

### Community 2 - "ClientOverview.tsx"
Cohesion: 0.14
Nodes (11): Client, ClientOverview(), ClientOverviewProps, ClientTask, CrProfile, CrProfileFields(), STATUS_SELECT_COLORS, TaskSelect() (+3 more)

### Community 3 - "admin/layout.tsx"
Cohesion: 0.40
Nodes (7): AdminLayout(), ManagerLayout(), SalesmanLayout(), MantineChartsProvider(), EnquiryFollowUpSync(), @mantine/charts, @mantine/core

### Community 4 - "index.mjs"
Cohesion: 0.12
Nodes (26): Bar(), buildCompanyReportPdf(), CompanyReportPdf(), deliverEmailJob(), emailLogo(), enquiryRef(), Footer(), getCompanyReport() (+18 more)

### Community 5 - "CompaniesClient.tsx"
Cohesion: 0.05
Nodes (73): ClientCountRow, CompaniesClient(), ManagerSalesmanRow, User, remove(), save(), ManagerTeamClient(), handleAddSubmit() (+65 more)

### Community 6 - "[kind]/page.tsx"
Cohesion: 0.11
Nodes (36): CompanyOverviewPage(), SOURCE_LABELS, ClientLink(), copy, Kind, KINDS, OverviewDrilldownPage(), DashboardFilters() (+28 more)

### Community 7 - "formatAmount"
Cohesion: 0.12
Nodes (34): AgentOption, AgentQuotes(), remove(), saveDraft(), use(), Draft, InBase(), LiveRateHint() (+26 more)

### Community 8 - "OrderList.tsx"
Cohesion: 0.08
Nodes (31): OrderDetail(), OrderRole, OrderList(), flash(), openPayment(), submitPayment(), OrderListProps, orderNo() (+23 more)

### Community 9 - "clients/route.ts"
Cohesion: 0.16
Nodes (27): DELETE(), GET(), PATCH(), PATCH(), allowedOrgIdsFor(), GET(), POST(), cleanText() (+19 more)

### Community 10 - "EnquiryStageActions.tsx"
Cohesion: 0.14
Nodes (32): TaskForm(), DocumentDialog(), ContactDetailsDialog(), ContactForm(), DeleteClientButton(), Action, availableActions(), ConfirmDialog() (+24 more)

### Community 11 - "Skeleton"
Cohesion: 0.08
Nodes (25): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+17 more)

### Community 12 - "TaskCalendar.tsx"
Cohesion: 0.15
Nodes (28): addDays(), addMonths(), AddTaskDialog(), CalendarPerson, Chip(), DayPanel(), fmt(), iso() (+20 more)

### Community 13 - "EnquiryDetailSheet.tsx"
Cohesion: 0.08
Nodes (44): CargoDimensionsField(), CargoTotalsInput, DIMENSIONS, emptyPackageLine(), isBlank(), PackageLineInput, Summary(), typed() (+36 more)

### Community 14 - "clients/[id]/documents/[docId]/route.ts"
Cohesion: 0.26
Nodes (17): DELETE(), GET(), load(), Params, PATCH(), GET(), Params, POST() (+9 more)

### Community 15 - "SalesmanTasksList.tsx"
Cohesion: 0.14
Nodes (25): FollowUpsSection(), ManagerTasksList(), ManagerTasksListProps, SalesmanItem, UnifiedTask, assignedByLabel(), EMPTY_MESSAGES, SalesmanTasksList() (+17 more)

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
Nodes (59): POST(), PATCH(), ACTIONS, POST(), GET(), POST(), quickDetails(), POST() (+51 more)

### Community 20 - "cn"
Cohesion: 0.11
Nodes (39): AdminDashboardPage(), clientStatusDot, CardSkeleton(), CardSmallSkeleton(), CompanyHeroSection(), DeltaBadge(), getTimeAgo(), HeroSkeleton() (+31 more)

### Community 21 - "react"
Cohesion: 0.19
Nodes (12): LoginForm(), LoginPage(), Error(), MODE_NAME, Option, CopyLinkButton(), Result, AddTaskModal() (+4 more)

### Community 22 - "EnquiriesClient.tsx"
Cohesion: 0.09
Nodes (39): ApprovalChip(), CHIP, DetailsPendingChip(), ClientChoiceChip(), CopyRefButton(), AwaitingClient(), canEditEnquiry(), CompanyTag() (+31 more)

### Community 23 - "PageSkeleton"
Cohesion: 0.19
Nodes (13): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+5 more)

### Community 24 - "ManagerDashboardSections.tsx"
Cohesion: 0.15
Nodes (29): ManagerDashboardPage(), PeriodKey, PeriodSelector(), ACTION_ICON_MAP, AVATAR_COLORS, FunnelAndTasksSection(), getActionIcon(), getAvatarColor() (+21 more)

### Community 25 - "ref_node_assert"
Cohesion: 0.15
Nodes (7): enquiryOwnerId(), readOptionAgentId(), readOptionMode(), NONE, base, base, blockedByPendingDetails()

### Community 26 - "BulkImportClientsModal.tsx"
Cohesion: 0.14
Nodes (17): handleReset(), SalesmanClientsListProps, BulkImportClientsModal(), close(), handleFile(), reset(), resolveSalesman(), runImport() (+9 more)

### Community 27 - "Changelog"
Cohesion: 0.12
Nodes (15): 1.10.1 - 2026-11-02, 1.14.1 - 2026-12-05, 1.1.0 - 2026-10-28, 1.1.1 - 2026-10-28, 1.1.2 - 2026-10-28, 1.3.0 - 2026-10-28, 1.4.1 - 2026-10-28, Added (+7 more)

### Community 28 - "enquiries.ts"
Cohesion: 0.08
Nodes (45): POST(), GET(), clientFilterWhere(), ClientListItem, ClientListRow, clientListSelect, toListItem(), enquiryListInclude() (+37 more)

### Community 29 - "enquiryRef"
Cohesion: 0.22
Nodes (27): submit(), CompanyReportPdf(), Cut(), Footer(), TARGET_STATE, Bar(), C, Col (+19 more)

### Community 30 - "1.9.0 - 2026-10-31"
Cohesion: 0.40
Nodes (5): 1.9.0 - 2026-10-31, Added, Changed, Deploy note, Fixed

### Community 31 - "dependencies"
Cohesion: 0.06
Nodes (32): dependencies, bcryptjs, bullmq, class-variance-authority, clsx, fflate, @fontsource/inter, ioredis (+24 more)

### Community 32 - "EnquiryForm.tsx"
Cohesion: 0.14
Nodes (33): ClientPicker(), EnquiryForm(), EnquiryFormState, MODE_LABEL, MODES, PAYMENT_LABEL, emptyExtraMode(), ExtraModeCard() (+25 more)

### Community 33 - "package.json"
Cohesion: 0.06
Nodes (30): eslintConfig, name, prisma, seed, private, version, class-variance-authority, clsx (+22 more)

### Community 34 - "LocationsClient.tsx"
Cohesion: 0.16
Nodes (16): KIND, EMPTY, KINDS, LocationsClient(), changed(), remove(), save(), resetLocations() (+8 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 36 - "salesman/page.tsx"
Cohesion: 0.13
Nodes (21): GET(), ChartSkeleton(), HeroSkeleton(), KpiCardsSkeleton(), MonthlyChartSection(), ORDER_MONTH_NAMES, OrderStatsSection(), QUICK_ACTIONS (+13 more)

### Community 37 - "1.0.0 - 2026-10-28"
Cohesion: 0.50
Nodes (4): 1.0.0 - 2026-10-28, Added, Changed, Fixed

### Community 38 - "company.ts"
Cohesion: 0.16
Nodes (21): Org, CompanyDocumentsPanel(), DocumentForm(), DocumentFormModal(), fileUrl(), ModalState, CompanyInfoCard(), docUrl() (+13 more)

### Community 39 - "1.2.0 - 2026-10-28"
Cohesion: 0.50
Nodes (4): 1.2.0 - 2026-10-28, Added, Changed, Fixed

### Community 40 - "lead-tasks.ts"
Cohesion: 0.25
Nodes (8): createLeadTasks(), Db, describe(), LEAD_PIPELINE, LEAD_TASK_DAYS, LeadClient, leadClientSelect, OPEN_TASK_STATUSES

### Community 41 - "1.7.0 - 2026-10-29"
Cohesion: 0.50
Nodes (4): 1.7.0 - 2026-10-29, Added, Changed, Deploy note

### Community 43 - "SendQuoteDialog.tsx"
Cohesion: 0.14
Nodes (16): EmailTemplateEditor(), TemplateCard(), isoDate(), SendQuoteBody(), SendQuoteDialog(), Agent, MailContext, SendToAgentDialog() (+8 more)

### Community 44 - "Sidebar.tsx"
Cohesion: 0.06
Nodes (53): DashboardLayout(), DashboardIndex(), AppShell(), LogoutOverlay(), CommandPalette(), CoverBanner(), DashboardContentWrapper(), getBreadcrumbs() (+45 more)

### Community 45 - "getSalesPalSession"
Cohesion: 0.07
Nodes (71): handler, DELETE(), runtime, ApprovalsPage(), AccountantEnquiriesPage(), AccountantLayout(), AccountantOrdersPage(), AccountantOrdersSection() (+63 more)

### Community 46 - "company-documents.ts"
Cohesion: 0.17
Nodes (21): DELETE(), findDocument(), GET(), Params, PATCH(), revalidateCompanies(), GET(), safeName() (+13 more)

### Community 47 - "Enquiries and quotes"
Cohesion: 0.13
Nodes (22): Enquiries and quotes, Part 2 — Extra modes, Task 3: Mode-specific parsing shared by main and extra modes, Task 4: Store extra modes, Task 6: Options carry a mode, Task 7: Send to agent for a chosen mode, containerCounts(), ModeDetails (+14 more)

### Community 48 - "email-queue.ts"
Cohesion: 0.17
Nodes (17): GET(), readDocumentFile(), emailLogo(), TYPES, deliverEmailJob(), EMAIL_ATTEMPTS, EMAIL_QUEUE, EmailJobStatus (+9 more)

### Community 49 - "Input.tsx"
Cohesion: 0.19
Nodes (15): CreditRequestPanel(), submit(), EMPTY, Latest, emptyForm, MODES, PLACE, controlBase (+7 more)

### Community 50 - "next"
Cohesion: 0.06
Nodes (56): GET(), labelMap, DELETE(), load(), Params, PATCH(), POST(), GET() (+48 more)

### Community 51 - "accountant-dashboard.ts"
Cohesion: 0.24
Nodes (11): AWAITING_DETAILS(), AwaitingOrder, DEFAULT_CREDIT_DAYS, getAccountantDashboard(), getPastDuePage(), PAST_DUE_PAGE_SIZE, PastDuePage, ReceivableOrder (+3 more)

### Community 52 - "admin/clients/[id]/page.tsx"
Cohesion: 0.06
Nodes (68): AdminClientDetailPage(), ClientDetailContent(), HistorySection(), SearchParams, ClientDetailContent(), HistorySection(), ManagerClientDetailPage(), SearchParams (+60 more)

### Community 53 - "enquiry.ts"
Cohesion: 0.09
Nodes (42): ChoiceChips(), EquipmentInput, GroupLabel(), JOB_REF_GROUPS, resizeTemps(), ENQUIRY_FIELD_LABELS, EnquiryDetails, ContainerCount (+34 more)

### Community 54 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, eslint-config-next, prisma, tailwindcss, @tailwindcss/postcss, tsx, @types/node (+4 more)

### Community 55 - "1.4.0 - 2026-10-28"
Cohesion: 0.67
Nodes (3): 1.4.0 - 2026-10-28, Added, Deploy note

### Community 56 - "client.ts"
Cohesion: 0.13
Nodes (17): ClientStatusDropdown(), Client, ClientAssignee, Company, Manager, ManagerSalesman, colors, clientCategories (+9 more)

### Community 57 - "formatDate"
Cohesion: 0.13
Nodes (25): EMPTY, ROLE_TONE, roleName(), UserRow, UsersClient(), ClientDetailModal(), StatCardWithDetails(), SendToClientDialog() (+17 more)

### Community 58 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, dev, lint, prisma:generate, prisma:push, prisma:seed, seed:super-admin (+3 more)

### Community 59 - "ManagerClientsList"
Cohesion: 0.18
Nodes (15): ManagerClientsList(), handleAddSubmit(), handleStatusChange(), SalesmanClientsList(), handleAddSubmit(), handleStatusChange(), defaultCompanyId(), filledContacts() (+7 more)

### Community 60 - "dashboard-org/page.tsx"
Cohesion: 0.19
Nodes (18): AccountantShippingRatesPage(), ShippingRatesSection(), ShippingRatesSkeleton(), AdminShippingRatesPage(), ManagerShippingRatesPage(), ShippingRatesSection(), ShippingRatesSkeleton(), OperationsShippingRatesPage() (+10 more)

### Community 61 - "Frontend Design"
Cohesion: 0.29
Nodes (6): Design principles, Frontend Design, Ground your designs in the subject matter, More on writing in design, Process: plan, review against the brief, build, critique, Restraint and self-critique

### Community 62 - "buttonVariants"
Cohesion: 0.15
Nodes (11): NotFound(), Action(), ClientReach(), Contact, Option, options(), ClientStatusTabs(), ClientTable() (+3 more)

### Community 63 - "AgentsClient.tsx"
Cohesion: 0.12
Nodes (24): AgentsPage(), AgentsPage(), AgentsPage(), AgentRow, AgentsClient(), exportAgents(), save(), CheckPill() (+16 more)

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
Cohesion: 0.38
Nodes (10): CompaniesDashboardWrapper(), CompaniesPage(), CompaniesSkeleton(), getCachedAdminCompaniesPageAccountants, getCachedAdminCompaniesPageClientCounts, getCachedAdminCompaniesPageManagers, getCachedAdminCompaniesPageOrgs, getCachedAdminCompaniesPageRelations (+2 more)

### Community 69 - "bench.sh"
Cohesion: 0.83
Nodes (3): login(), run(), bench.sh script

### Community 70 - "team/page.tsx"
Cohesion: 0.36
Nodes (7): UsersPage(), TeamPage(), TeamSection(), TeamSkeleton(), getLeaveBadges(), getCompletedEnquiryProfit(), getSalesmenWithTargets()

### Community 71 - "agents.ts"
Cohesion: 0.20
Nodes (14): DELETE(), Params, PATCH(), POST(), NetworkPicker(), AGENT_EDITOR_ROLES, AGENT_LOCK_ROLES, distinctNetworks() (+6 more)

### Community 73 - "scoping.ts"
Cohesion: 0.07
Nodes (64): GET(), GET(), POST(), PATCH(), GET(), POST(), DELETE(), PATCH() (+56 more)

### Community 76 - "Outlook mailbox integration — spec for Claude Code"
Cohesion: 0.10
Nodes (20): At the end of each phase, Context (read the code first), Flow, Goal, Lib, Microsoft Graph, Outlook mailbox integration — spec for Claude Code, Performance and long-term rules (+12 more)

### Community 77 - "Badge"
Cohesion: 0.27
Nodes (8): ApprovalBadge(), getDueDateColor(), Task, TaskCard(), Task, TaskList(), Badge(), OrderApprovalStatus

### Community 78 - "enquiry-agent.ts"
Cohesion: 0.17
Nodes (21): DELETE(), GET(), PUT(), POST(), SENDABLE, getEmailTemplate(), isTemplateKey(), AGENT_LINK_VALID_DAYS (+13 more)

### Community 79 - "orders/[id]/page.tsx"
Cohesion: 0.60
Nodes (4): OrderDetailLoading(), OrderDetailContent(), OrderDetailPage(), getOrderById

### Community 80 - "ThemeToggle.tsx"
Cohesion: 0.21
Nodes (13): AuthLayout(), subscribe(), ThemeToggle(), useMounted(), DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuRadioItem (+5 more)

### Community 81 - "Bug log"
Cohesion: 0.29
Nodes (6): 2026-10-28: A user with history can't be deleted, and clients can't be left unassigned, 2026-10-28: Company Staff count overcounted (1.0.0, `3e4186a`), 2026-11-03: A client can't be linked to more than one company (postponed), Bug log, Fixed, Open

### Community 82 - "accounts/page.tsx"
Cohesion: 0.14
Nodes (15): dynamic, OwnerAccountsPage(), PERIOD_LABEL, PeriodKey, COLORS, compactMoney, fullMoney, TrendPoint (+7 more)

### Community 83 - "task.ts"
Cohesion: 0.10
Nodes (20): ActionTask, KIND_BADGE, RowTask, STATUS_SELECT_COLORS, useTasks(), MOVES_FROM, OUTCOME_STATUS, OutcomeError (+12 more)

### Community 84 - "ManagerClientsList.tsx"
Cohesion: 0.14
Nodes (19): Client, dropdownItemColors, ManagerClientsListProps, SalesmanItem, Client, dropdownItemColors, pickableStatuses, ClientNameField() (+11 more)

### Community 85 - "1.11.0 - 2026-11-02"
Cohesion: 0.67
Nodes (3): 1.11.0 - 2026-11-02, Added, Changed

### Community 86 - "kpi.ts"
Cohesion: 0.29
Nodes (7): calculateKpiScore(), calculateKpiScoreProgress(), getKpiScoreBreakdown(), KPI_MAX_POINTS_PER_CLIENT, KPI_WEIGHTS, KpiBreakdownItem, KpiStatus

### Community 87 - "EmailTemplatesClient.tsx"
Cohesion: 0.23
Nodes (13): EmailTemplatesClient(), SAMPLE, Saved, COMMON, EMAIL_TEMPLATE_EDITOR_ROLES, EMAIL_DEFAULTS, EMAIL_TEMPLATE_KEYS, EmailTemplate (+5 more)

### Community 88 - "Input"
Cohesion: 0.21
Nodes (13): ClientEnquiryFormPage(), metadata, Notice(), packageLinesPayload(), ClientEnquiryForm(), submit(), emptyEnquiryForm(), Section() (+5 more)

### Community 89 - "my-overview/page.tsx"
Cohesion: 0.09
Nodes (46): GET(), CardsSkeleton(), change(), ManagerMyOverviewPage(), PerformanceCards(), TaskCards(), KpiCardsSection(), MonthHeroSection() (+38 more)

### Community 90 - "utils.ts"
Cohesion: 0.24
Nodes (11): ROLE_LABELS, UserMenu(), PerformanceReportButton(), recentMonths(), Avatar(), sizes, Popover, PopoverClose (+3 more)

### Community 91 - "revalidateEnquiryPages"
Cohesion: 0.14
Nodes (21): POST(), Ctx, DELETE(), load(), PATCH(), POST(), POST(), POST() (+13 more)

### Community 92 - "ClientDocumentsCard.tsx"
Cohesion: 0.10
Nodes (25): CrReadNote(), DialogState, addFiles(), readCr(), 5.4 Tables and columns, Orders and money, Targets, approvals, reports, Tasks (+17 more)

### Community 93 - "CompanyReportForm.tsx"
Cohesion: 0.15
Nodes (17): POST(), Chip(), ChipGroup(), CompanyReportForm(), DeleteButton(), ExpiryNote(), FilterNote(), iso() (+9 more)

### Community 94 - "client-quote/route.ts"
Cohesion: 0.25
Nodes (13): POST(), POST(), clientQuotePath(), newClientQuoteToken(), pdfFileName(), writeStoredFile(), queueEmail(), CLIENT_FORM_VALID_DAYS (+5 more)

### Community 95 - "client-quote.ts"
Cohesion: 0.17
Nodes (18): MODE_NAME, buildClientQuoteSnapshot(), CLIENT_QUOTE_DEFAULT_DAYS, CLIENT_QUOTE_STATUSES, clientChoiceOf(), ClientQuoteOption, clientQuoteSummary(), MODE_NAME (+10 more)

### Community 96 - "1.15.0 - 2026-12-05"
Cohesion: 0.67
Nodes (3): 1.15.0 - 2026-12-05, Added, Changed

### Community 97 - "SalesmenTargetsClient.tsx"
Cohesion: 0.16
Nodes (18): ManagerTeamClientProps, currentMonth(), period(), PERIOD_OPTIONS, periodDates(), periodLabel(), periodMonths(), ProgressBar() (+10 more)

### Community 98 - "report-pdf.tsx"
Cohesion: 0.16
Nodes (18): GET(), runtime, GET(), POST(), runtime, select, PdfLogo, 9. Background work, caching and scheduled jobs (+10 more)

### Community 99 - "Quote options, multi-mode enquiries and client quotations — design"
Cohesion: 0.12
Nodes (15): Anti-goals (failure even if it works), Approaches considered, Behaviour, Client quotation, Constraints, Data model (all additive), Delivery order, Goals (+7 more)

### Community 100 - "quote/[token]/page.tsx"
Cohesion: 0.24
Nodes (12): MODE_NAME, POST(), ClientQuotePage(), metadata, Notice(), Shell(), ClientQuoteAccept(), Task 12: Client page and acceptance (+4 more)

### Community 101 - "PastDueTable.tsx"
Cohesion: 0.26
Nodes (11): orderNo(), overdueClass(), PastDueTable(), flash(), remindSalesman(), ReminderActions(), reminderText(), 3. Folder map (+3 more)

### Community 102 - "company-report.ts"
Cohesion: 0.14
Nodes (21): placeCountry(), CompanyReport, DEFAULT_PARTS, DETAIL_LIMIT, getCompanyReport(), n(), Num, placesIn() (+13 more)

### Community 103 - "1.12.0 - 2026-11-04"
Cohesion: 0.67
Nodes (3): 1.12.0 - 2026-11-04, Added, Changed

### Community 104 - "ShippingRateTable.tsx"
Cohesion: 0.09
Nodes (35): Badge(), BadgeProps, BadgeVariant, VARIANT_CLASS, BADGE_MAP, MODE_ICON, RateCard(), RateCardBadge (+27 more)

### Community 105 - "agent-quote/[token]/page.tsx"
Cohesion: 0.26
Nodes (8): AgentQuotePage(), metadata, Notice(), AgentQuoteForm(), CompanyLogo(), CompanyLogoEditor(), agentLinkExpired(), COMPANY_LOGO_ACCEPT

### Community 106 - "app/layout.tsx"
Cohesion: 0.26
Nodes (8): appFont, metadata, RootLayout(), viewport, Providers(), Toaster(), TooltipProvider, next-themes

### Community 107 - "1.13.0 - 2026-11-05"
Cohesion: 0.50
Nodes (4): 1.13.0 - 2026-11-05, Added, Changed, Removed

### Community 108 - "Quote options, multi-mode enquiries and client quotations — Implementation Plan"
Cohesion: 0.18
Nodes (10): Global Constraints, Part 1 — Options, Part 3 — Client quotation, Quote options, multi-mode enquiries and client quotations — Implementation Plan, Review Focus, Task 10: Quotation PDF, Task 13: Show the client's choice, Task 1: Agent optional on quote options (+2 more)

### Community 109 - "TaskOverview.tsx"
Cohesion: 0.36
Nodes (6): getDueDateColor(), STATUS_PRIORITY, TaskItem, TaskOverview(), TasksSection(), TasksSkeleton()

### Community 110 - "buildEnquiryFormPdf"
Cohesion: 0.39
Nodes (9): buildEnquiryFormPdf(), checkbox(), checks(), ensure(), fieldRow(), fit(), section(), textField() (+1 more)

### Community 111 - "ClientSwitcher.tsx"
Cohesion: 0.52
Nodes (6): clientStatusDotClass(), ClientSwitcher(), go(), readRecent(), rememberClient(), Result

### Community 112 - "parseEnquiryDetails"
Cohesion: 0.40
Nodes (6): measurement(), packingList(), parseEnquiryDetails(), unNumbers(), round3(), toKg()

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 672 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `ApprovalsView.tsx`, `LeaveButton.tsx`, `ClientOverview.tsx`, `CompaniesClient.tsx`, `[kind]/page.tsx`, `formatAmount`, `OrderList.tsx`, `EnquiryStageActions.tsx`, `Skeleton`, `TaskCalendar.tsx`, `EnquiryDetailSheet.tsx`, `SalesmanTasksList.tsx`, `react`, `EnquiriesClient.tsx`, `PageSkeleton`, `ManagerDashboardSections.tsx`, `BulkImportClientsModal.tsx`, `EnquiryForm.tsx`, `LocationsClient.tsx`, `salesman/page.tsx`, `company.ts`, `SendQuoteDialog.tsx`, `Sidebar.tsx`, `getSalesPalSession`, `Input.tsx`, `admin/clients/[id]/page.tsx`, `enquiry.ts`, `client.ts`, `formatDate`, `ManagerClientsList`, `buttonVariants`, `AgentsClient.tsx`, `agents.ts`, `Badge`, `ThemeToggle.tsx`, `accounts/page.tsx`, `task.ts`, `ManagerClientsList.tsx`, `EmailTemplatesClient.tsx`, `Input`, `my-overview/page.tsx`, `utils.ts`, `ClientDocumentsCard.tsx`, `CompanyReportForm.tsx`, `client-quote.ts`, `SalesmenTargetsClient.tsx`, `quote/[token]/page.tsx`, `PastDueTable.tsx`, `ShippingRateTable.tsx`, `agent-quote/[token]/page.tsx`, `TaskOverview.tsx`, `ClientSwitcher.tsx`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `getSalesPalSession()` (e.g. with `2. System overview` and `7. API routes (`app/api`)`) actually correct?**
  _`getSalesPalSession()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `@fontsource/inter`, `@mantine/hooks` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ApprovalsView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06448412698412699 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `ApprovalsView.tsx`, `LeaveButton.tsx`, `ClientOverview.tsx`, `admin/layout.tsx`, `CompaniesClient.tsx`, `[kind]/page.tsx`, `OrderList.tsx`, `clients/route.ts`, `EnquiryStageActions.tsx`, `TaskCalendar.tsx`, `EnquiryDetailSheet.tsx`, `clients/[id]/documents/[docId]/route.ts`, `SalesmanTasksList.tsx`, `enquiry-flow.ts`, `cn`, `react`, `EnquiriesClient.tsx`, `ManagerDashboardSections.tsx`, `enquiries.ts`, `package.json`, `LocationsClient.tsx`, `salesman/page.tsx`, `company.ts`, `proxy.ts`, `Sidebar.tsx`, `getSalesPalSession`, `company-documents.ts`, `Input.tsx`, `admin/clients/[id]/page.tsx`, `client.ts`, `formatDate`, `dashboard-org/page.tsx`, `buttonVariants`, `AgentsClient.tsx`, `cached-queries.ts`, `agents.ts`, `scoping.ts`, `enquiry-agent.ts`, `orders/[id]/page.tsx`, `accounts/page.tsx`, `task.ts`, `ManagerClientsList.tsx`, `EmailTemplatesClient.tsx`, `Input`, `my-overview/page.tsx`, `revalidateEnquiryPages`, `ClientDocumentsCard.tsx`, `CompanyReportForm.tsx`, `client-quote/route.ts`, `SalesmenTargetsClient.tsx`, `report-pdf.tsx`, `quote/[token]/page.tsx`, `PastDueTable.tsx`, `ShippingRateTable.tsx`, `agent-quote/[token]/page.tsx`, `app/layout.tsx`, `ClientSwitcher.tsx`, `next.config.ts`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **Should `ClientOverview.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14035087719298245 - nodes in this community are weakly interconnected._
- **Why does `Skeleton()` connect `Skeleton` to `cached-queries.ts`, `salesman/page.tsx`, `team/page.tsx`, `TaskCalendar.tsx`, `getSalesPalSession`, `TaskOverview.tsx`, `orders/[id]/page.tsx`, `admin/clients/[id]/page.tsx`, `cn`, `PageSkeleton`, `ManagerDashboardSections.tsx`, `my-overview/page.tsx`, `dashboard-org/page.tsx`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._