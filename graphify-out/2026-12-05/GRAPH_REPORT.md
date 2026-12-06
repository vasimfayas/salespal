# Graph Report - salespal  (2026-12-05)

## Corpus Check
- 497 files · ~299,017 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .css 2, (none) 1, .ico 1)

## Summary
- 2734 nodes · 10491 edges · 110 communities (105 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 146 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ad553067`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ApprovalsView.tsx
- leave-actions.ts
- utils.ts
- hasRole
- ClientReach.tsx
- ClientDocumentsCard.tsx
- [kind]/page.tsx
- tasks-list.ts
- OrderList.tsx
- clients/route.ts
- OrderActions.tsx
- Skeleton
- TaskCalendar.tsx
- freight.ts
- list-params.ts
- SalesmanTasksList.tsx
- 1.10.0 - 2026-11-01
- seed.ts
- 1.8.0 - 2026-10-29
- enquiries.ts
- cn
- Enquiries and quotes
- EnquiriesClient.tsx
- ShippingRateModal.tsx
- ManagerDashboardSections.tsx
- revalidateEnquiryPages
- formatAmount
- Changelog
- AgentsClient.tsx
- CompanyReportPdf.tsx
- 1.9.0 - 2026-10-31
- dependencies
- EnquiryForm.tsx
- package.json
- enquiry-agent.ts
- compilerOptions
- pipeline-metrics.ts
- 1.0.0 - 2026-10-28
- Sidebar.tsx
- 1.2.0 - 2026-10-28
- scoping.ts
- 1.7.0 - 2026-10-29
- types/auth.ts
- task.ts
- AdminDashboardSections.tsx
- EnquiryFollowUpModals.tsx
- email-queue.ts
- CompaniesClient.tsx
- admin/layout.tsx
- Modal
- next
- accountant/page.tsx
- admin/clients/[id]/page.tsx
- enquiry.ts
- devDependencies
- 1.4.0 - 2026-10-28
- enquiry-fields.ts
- Input.tsx
- scripts
- agents.ts
- dashboard-org/page.tsx
- Frontend Design
- buildEnquiryFormPdf
- README.md
- SalesPal UI Rules
- 1.6.0 - 2026-10-29
- AGENTS.md
- bench.sh
- ClientHistory.tsx
- client.ts
- company-report.ts
- postcss.config.mjs
- check-errors.sh
- Outlook mailbox integration — spec for Claude Code
- agent-quote/[token]/page.tsx
- enquiry-follow-ups.ts
- index.mjs
- Bug log
- manager-actions.ts
- ManagerClientsList.tsx
- 1.11.0 - 2026-11-02
- SalesPal Architecture
- SendToAgentDialog
- SendQuoteDialog.tsx
- salesman/page.tsx
- user-actions.ts
- cached-queries.ts
- Quote options, multi-mode enquiries and client quotations — design
- react
- 1.15.0 - 2026-12-05
- SalesmenTargetsClient.tsx
- ShippingRateModal
- accounts/page.tsx
- CompanyReportForm.tsx
- manager/orders/page.tsx
- 1.12.0 - 2026-11-04
- ShippingRateTable.tsx
- next.config.ts
- overrides
- 1.13.0 - 2026-11-05
- EnquiryStageActions.tsx
- formatDate
- salesman-report.ts
- app/layout.tsx
- getSalesPalSession
- 3. Folder map
- 1.14.0 - 2026-11-06
- 1.5.0 - 2026-10-29
- bcryptjs

## God Nodes (most connected - your core abstractions)
1. `cn()` - 263 edges
2. `next` - 176 edges
3. `getSalesPalSession()` - 140 edges
4. `prisma` - 135 edges
5. `react` - 125 edges
6. `lucide-react` - 120 edges
7. `Skeleton()` - 114 edges
8. `Button` - 106 edges
9. `PageHeader()` - 93 edges
10. `formatDate()` - 85 edges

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

## Communities (110 total, 5 thin omitted)

### Community 0 - "ApprovalsView.tsx"
Cohesion: 0.06
Nodes (52): BATCH_STATUS, ControlPanelPage(), DeploymentsTab(), ErrorsTab(), ImportsTab(), ApprovalCard(), CreditDetails(), EnquiryDetails() (+44 more)

### Community 1 - "leave-actions.ts"
Cohesion: 0.13
Nodes (29): CoverBanner(), LeaveButton(), end(), load(), save(), saveExtend(), show(), today() (+21 more)

### Community 2 - "utils.ts"
Cohesion: 0.14
Nodes (10): Client, ClientOverview(), ClientOverviewProps, ClientTask, STATUS_SELECT_COLORS, TaskSelect(), taskStatuses, PremiumBadge() (+2 more)

### Community 3 - "hasRole"
Cohesion: 0.14
Nodes (31): POST(), DELETE(), load(), Params, PATCH(), POST(), GET(), GET() (+23 more)

### Community 4 - "ClientReach.tsx"
Cohesion: 0.13
Nodes (20): AuthLayout(), Action(), ClientReach(), Contact, Option, options(), subscribe(), ThemeToggle() (+12 more)

### Community 5 - "ClientDocumentsCard.tsx"
Cohesion: 0.13
Nodes (26): Org, DialogState, CompanyDocumentsPanel(), DocumentForm(), DocumentFormModal(), fileUrl(), ModalState, CompanyInfoCard() (+18 more)

### Community 6 - "[kind]/page.tsx"
Cohesion: 0.14
Nodes (25): ClientLink(), copy, Kind, KINDS, OverviewDrilldownPage(), clientsEntering(), countLostEnquiries(), DrillClient (+17 more)

### Community 7 - "tasks-list.ts"
Cohesion: 0.16
Nodes (19): ManagerTasksPage(), ManagerTasksSection(), ManagerTasksSkeleton(), SalesmanTasksPage(), TasksListSection(), TasksListSkeleton(), getCoveredUserIds(), CLOSED (+11 more)

### Community 8 - "OrderList.tsx"
Cohesion: 0.08
Nodes (35): OrderDetail(), ContactDetailsDialog(), ContactForm(), ContactPromptTarget, OrderRole, OrderList(), flash(), openPayment() (+27 more)

### Community 9 - "clients/route.ts"
Cohesion: 0.10
Nodes (38): PATCH(), PATCH(), POST(), POST(), cleanText(), contactRequiredMessage(), MAX_EXTRA_CONTACTS, departmentTaken() (+30 more)

### Community 10 - "OrderActions.tsx"
Cohesion: 0.17
Nodes (22): TaskForm(), DocumentDialog(), DeleteClientButton(), CommandPalette(), DetailsForm(), OPEN, OrderActions(), act() (+14 more)

### Community 11 - "Skeleton"
Cohesion: 0.06
Nodes (38): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+30 more)

### Community 12 - "TaskCalendar.tsx"
Cohesion: 0.16
Nodes (27): addDays(), addMonths(), AddTaskDialog(), CalendarPerson, Chip(), DayPanel(), fmt(), iso() (+19 more)

### Community 13 - "freight.ts"
Cohesion: 0.09
Nodes (38): CargoDimensionsField(), CargoTotalsInput, DIMENSIONS, isBlank(), PackageLineInput, packageLinesPayload(), Summary(), typed() (+30 more)

### Community 14 - "list-params.ts"
Cohesion: 0.09
Nodes (47): GET(), EmailTemplatesPage(), AdminMyClientsPage(), MyClientsSection(), AdminOrdersPage(), ManagerEnquiriesPage(), ManagerMyClientsPage(), MyClientsSection() (+39 more)

### Community 15 - "SalesmanTasksList.tsx"
Cohesion: 0.12
Nodes (29): FollowUpsSection(), ClientPicker(), Option, ManagerTasksList(), ManagerTasksListProps, SalesmanItem, UnifiedTask, assignedByLabel() (+21 more)

### Community 16 - "1.10.0 - 2026-11-01"
Cohesion: 0.40
Nodes (5): 1.10.0 - 2026-11-01, Added, Changed, Deploy note, Fixed

### Community 17 - "seed.ts"
Cohesion: 0.08
Nodes (36): AIR_ORIGINS, between(), CANCEL_REASONS, chance(), CLIENT_PREFIX, CLIENT_SECTOR, dateOnly(), daysAgo() (+28 more)

### Community 18 - "1.8.0 - 2026-10-29"
Cohesion: 0.40
Nodes (5): 1.8.0 - 2026-10-29, Added, Changed, Deploy note, Fixed

### Community 19 - "enquiries.ts"
Cohesion: 0.07
Nodes (57): POST(), PATCH(), ACTIONS, POST(), POST(), quickDetails(), ACTIONS, POST() (+49 more)

### Community 20 - "cn"
Cohesion: 0.14
Nodes (30): CompanyOverviewPage(), SOURCE_LABELS, AdminDashboardPage(), CardSkeleton(), CardSmallSkeleton(), CompanyHeroSection(), HeroSkeleton(), KpiSkeleton() (+22 more)

### Community 21 - "Enquiries and quotes"
Cohesion: 0.19
Nodes (12): Enquiries and quotes, Part 1 — Options, Task 1: Agent optional on quote options, Task 2: Grouped, numbered options in the quote dialog, agentNetworks(), enquiryListOrder(), readOptionAgentId(), readOptionMode() (+4 more)

### Community 22 - "EnquiriesClient.tsx"
Cohesion: 0.08
Nodes (46): ApprovalChip(), CHIP, DetailsPendingChip(), emptyPackageLine(), ClientChoiceChip(), MODE_NAME, CopyRefButton(), AwaitingClient() (+38 more)

### Community 23 - "ShippingRateModal.tsx"
Cohesion: 0.17
Nodes (16): emptyForm, MODES, PLACE, ShippingRateModalProps, ShippingRateTableProps, ExchangeRates, airCarriers, carriersByMode (+8 more)

### Community 24 - "ManagerDashboardSections.tsx"
Cohesion: 0.12
Nodes (35): ManagerDashboardPage(), PeriodKey, PeriodSelector(), ACTION_ICON_MAP, AVATAR_COLORS, FunnelAndTasksSection(), getActionIcon(), getAvatarColor() (+27 more)

### Community 25 - "revalidateEnquiryPages"
Cohesion: 0.12
Nodes (29): POST(), GET(), MODE_NAME, POST(), POST(), Ctx, DELETE(), load() (+21 more)

### Community 26 - "formatAmount"
Cohesion: 0.18
Nodes (23): AgentOption, AgentQuotes(), remove(), saveDraft(), use(), Draft, Option, sameLines() (+15 more)

### Community 27 - "Changelog"
Cohesion: 0.12
Nodes (15): 1.10.1 - 2026-11-02, 1.14.1 - 2026-12-05, 1.1.0 - 2026-10-28, 1.1.1 - 2026-10-28, 1.1.2 - 2026-10-28, 1.3.0 - 2026-10-28, 1.4.1 - 2026-10-28, Added (+7 more)

### Community 28 - "AgentsClient.tsx"
Cohesion: 0.12
Nodes (20): AgentRow, AgentsClient(), exportAgents(), save(), CheckPill(), EMPTY, MultiInput(), toBody() (+12 more)

### Community 29 - "CompanyReportPdf.tsx"
Cohesion: 0.20
Nodes (28): submit(), CompanyReportPdf(), Cut(), Footer(), TARGET_STATE, Bar(), C, Col (+20 more)

### Community 30 - "1.9.0 - 2026-10-31"
Cohesion: 0.40
Nodes (5): 1.9.0 - 2026-10-31, Added, Changed, Deploy note, Fixed

### Community 31 - "dependencies"
Cohesion: 0.06
Nodes (31): dependencies, bcryptjs, bullmq, class-variance-authority, clsx, fflate, @fontsource/inter, ioredis (+23 more)

### Community 32 - "EnquiryForm.tsx"
Cohesion: 0.15
Nodes (30): EnquiryForm(), EnquiryFormState, MODE_LABEL, MODES, PAYMENT_LABEL, emptyExtraMode(), ExtraModeCard(), extraModeInput (+22 more)

### Community 33 - "package.json"
Cohesion: 0.07
Nodes (28): eslintConfig, name, prisma, seed, private, version, class-variance-authority, clsx (+20 more)

### Community 34 - "enquiry-agent.ts"
Cohesion: 0.07
Nodes (55): DELETE(), GET(), PUT(), POST(), POST(), POST(), SENDABLE, POST() (+47 more)

### Community 35 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 36 - "pipeline-metrics.ts"
Cohesion: 0.20
Nodes (18): KpiCardsSection(), getAdminKpiCounts, getManagerKpiCards, clientScope(), COHORT_DAYS, cohortFunnel(), currentStatusCounts(), eventScope() (+10 more)

### Community 37 - "1.0.0 - 2026-10-28"
Cohesion: 0.50
Nodes (4): 1.0.0 - 2026-10-28, Added, Changed, Fixed

### Community 38 - "Sidebar.tsx"
Cohesion: 0.05
Nodes (61): LoginForm(), LoginPage(), DashboardLayout(), DashboardIndex(), AppShell(), LogoutOverlay(), DashboardContentWrapper(), getBreadcrumbs() (+53 more)

### Community 39 - "1.2.0 - 2026-10-28"
Cohesion: 0.50
Nodes (4): 1.2.0 - 2026-10-28, Added, Changed, Fixed

### Community 40 - "scoping.ts"
Cohesion: 0.11
Nodes (42): GET(), allowedOrgIdsFor(), GET(), CalendarPage(), decide(), submit(), 4.3 Scoping (who sees which rows), createCreditRequest() (+34 more)

### Community 41 - "1.7.0 - 2026-10-29"
Cohesion: 0.50
Nodes (4): 1.7.0 - 2026-10-29, Added, Changed, Deploy note

### Community 42 - "types/auth.ts"
Cohesion: 0.22
Nodes (7): JWT, next-auth, next-auth/jwt, SalesPalJwt, SalesPalSessionUser, Session, User

### Community 43 - "task.ts"
Cohesion: 0.12
Nodes (24): GET(), PATCH(), GET(), GET(), POST(), DELETE(), PATCH(), DELETE() (+16 more)

### Community 44 - "AdminDashboardSections.tsx"
Cohesion: 0.10
Nodes (28): clientStatusDot, BottomSkeleton(), DeltaBadge(), getTimeAgo(), KpiCardsRow(), LiveActivitySection(), MiddleSkeleton(), CompanyComparisonCard() (+20 more)

### Community 45 - "EnquiryFollowUpModals.tsx"
Cohesion: 0.48
Nodes (6): FollowUpForm(), submit(), FollowUpModal(), formatDateTime(), ModalHeader(), postJson()

### Community 46 - "email-queue.ts"
Cohesion: 0.14
Nodes (19): GET(), safeName(), canViewCompanyDocuments(), readDocumentFile(), emailLogo(), TYPES, deliverEmailJob(), EMAIL_ATTEMPTS (+11 more)

### Community 47 - "CompaniesClient.tsx"
Cohesion: 0.15
Nodes (29): ClientCountRow, CompaniesClient(), ManagerSalesmanRow, User, CompanyAccountantsPanel(), initials(), KINDS, Person (+21 more)

### Community 48 - "admin/layout.tsx"
Cohesion: 0.40
Nodes (7): AdminLayout(), ManagerLayout(), SalesmanLayout(), MantineChartsProvider(), EnquiryFollowUpSync(), @mantine/charts, @mantine/core

### Community 49 - "Modal"
Cohesion: 0.13
Nodes (27): EMPTY, ROLE_TONE, roleName(), UserRow, UsersClient(), save(), CreditRequestPanel(), EMPTY (+19 more)

### Community 50 - "next"
Cohesion: 0.10
Nodes (15): labelMap, Params, PATCH(), POST(), GET(), FOLLOW_UP_CATEGORIES, KINDS, LOCATION_EDITOR_ROLES (+7 more)

### Community 51 - "accountant/page.tsx"
Cohesion: 0.16
Nodes (22): AccountantEnquiriesPage(), AccountantOrdersPage(), AccountantOrdersSection(), OrdersListSkeleton(), AccountantDashboardPage(), dynamic, orderNo(), OperationsEnquiriesPage() (+14 more)

### Community 52 - "admin/clients/[id]/page.tsx"
Cohesion: 0.05
Nodes (77): DELETE(), GET(), load(), Params, PATCH(), GET(), Params, POST() (+69 more)

### Community 53 - "enquiry.ts"
Cohesion: 0.09
Nodes (37): ChoiceChips(), EquipmentInput, GroupLabel(), JOB_REF_GROUPS, resizeTemps(), ContainerCount, EnquiryDirection, EnquiryFollowUpItem (+29 more)

### Community 54 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, eslint-config-next, prisma, tailwindcss, @tailwindcss/postcss, tsx, @types/node (+4 more)

### Community 55 - "1.4.0 - 2026-10-28"
Cohesion: 0.67
Nodes (3): 1.4.0 - 2026-10-28, Added, Deploy note

### Community 56 - "enquiry-fields.ts"
Cohesion: 0.09
Nodes (28): Part 2 — Extra modes, Task 3: Mode-specific parsing shared by main and extra modes, Task 4: Store extra modes, Task 6: Options carry a mode, Task 7: Send to agent for a chosen mode, containerCounts(), measurement(), ModeDetails (+20 more)

### Community 57 - "Input.tsx"
Cohesion: 0.30
Nodes (9): EMPTY, Latest, controlBase, controlHeight, errorClass, hintClass, labelClass, InputProps (+1 more)

### Community 58 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, dev, lint, prisma:generate, prisma:push, prisma:seed, seed:super-admin (+3 more)

### Community 59 - "agents.ts"
Cohesion: 0.21
Nodes (13): DELETE(), Params, PATCH(), POST(), NetworkPicker(), AGENT_EDITOR_ROLES, AGENT_LOCK_ROLES, networkSuggestions() (+5 more)

### Community 60 - "dashboard-org/page.tsx"
Cohesion: 0.19
Nodes (18): AccountantShippingRatesPage(), ShippingRatesSection(), ShippingRatesSkeleton(), AdminShippingRatesPage(), ManagerShippingRatesPage(), ShippingRatesSection(), ShippingRatesSkeleton(), OperationsShippingRatesPage() (+10 more)

### Community 61 - "Frontend Design"
Cohesion: 0.29
Nodes (6): Design principles, Frontend Design, Ground your designs in the subject matter, More on writing in design, Process: plan, review against the brief, build, critique, Restraint and self-critique

### Community 62 - "buildEnquiryFormPdf"
Cohesion: 0.39
Nodes (9): buildEnquiryFormPdf(), checkbox(), checks(), ensure(), fieldRow(), fit(), section(), textField() (+1 more)

### Community 64 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 65 - "SalesPal UI Rules"
Cohesion: 0.50
Nodes (3): Docs, graphify, SalesPal UI Rules

### Community 66 - "1.6.0 - 2026-10-29"
Cohesion: 0.67
Nodes (3): 1.6.0 - 2026-10-29, Added, Changed

### Community 69 - "bench.sh"
Cohesion: 0.83
Nodes (3): login(), run(), bench.sh script

### Community 70 - "ClientHistory.tsx"
Cohesion: 0.13
Nodes (26): orderNo(), overdueClass(), PastDueTable(), flash(), remindSalesman(), ReminderActions(), reminderText(), ClientHistory() (+18 more)

### Community 71 - "client.ts"
Cohesion: 0.08
Nodes (33): clientStatusDotClass(), ClientStatusDropdown(), ClientSwitcher(), go(), readRecent(), rememberClient(), Result, Client (+25 more)

### Community 73 - "company-report.ts"
Cohesion: 0.10
Nodes (33): GET(), GET(), runtime, GET(), POST(), runtime, select, PdfLogo (+25 more)

### Community 76 - "Outlook mailbox integration — spec for Claude Code"
Cohesion: 0.10
Nodes (20): At the end of each phase, Context (read the code first), Flow, Goal, Lib, Microsoft Graph, Outlook mailbox integration — spec for Claude Code, Performance and long-term rules (+12 more)

### Community 77 - "agent-quote/[token]/page.tsx"
Cohesion: 0.19
Nodes (15): AgentQuotePage(), metadata, Notice(), ClientEnquiryFormPage(), metadata, Notice(), ClientQuotePage(), metadata (+7 more)

### Community 78 - "enquiry-follow-ups.ts"
Cohesion: 0.13
Nodes (21): POST(), POST(), POST(), POST(), 5.5 Status flows (summary), 9. Background work, caching and scheduled jobs, APPROVAL_KEEP_MONTHS, sweepDormantClients() (+13 more)

### Community 79 - "index.mjs"
Cohesion: 0.12
Nodes (26): Bar(), buildCompanyReportPdf(), CompanyReportPdf(), deliverEmailJob(), emailLogo(), enquiryRef(), Footer(), getCompanyReport() (+18 more)

### Community 81 - "Bug log"
Cohesion: 0.29
Nodes (6): 2026-10-28: A user with history can't be deleted, and clients can't be left unassigned, 2026-10-28: Company Staff count overcounted (1.0.0, `3e4186a`), 2026-11-03: A client can't be linked to more than one company (postponed), Bug log, Fixed, Open

### Community 83 - "manager-actions.ts"
Cohesion: 0.21
Nodes (17): DELETE(), POST(), ManagerTeamClient(), handleAddSubmit(), handleRemove(), saveCompanies(), createSalesmanAction(), removeSalesmanAction() (+9 more)

### Community 84 - "ManagerClientsList.tsx"
Cohesion: 0.07
Nodes (48): Client, dropdownItemColors, ManagerClientsList(), handleAddSubmit(), handleReset(), handleStatusChange(), ManagerClientsListProps, SalesmanItem (+40 more)

### Community 85 - "1.11.0 - 2026-11-02"
Cohesion: 0.67
Nodes (3): 1.11.0 - 2026-11-02, Added, Changed

### Community 86 - "SalesPal Architecture"
Cohesion: 0.12
Nodes (16): 10. Environment variables, 11. Deployment and operations, 12. Known limits worth remembering, 1. Stack, 2. System overview, 4.1 Roles, 4.2 Sign-in, 4. Roles, authentication and data scoping (+8 more)

### Community 87 - "SendToAgentDialog"
Cohesion: 0.18
Nodes (10): SendToAgentDialog(), review(), submit(), Global Constraints, Part 3 — Client quotation, Quote options, multi-mode enquiries and client quotations — Implementation Plan, Review Focus, Task 10: Quotation PDF (+2 more)

### Community 88 - "SendQuoteDialog.tsx"
Cohesion: 0.13
Nodes (22): EmailTemplateEditor(), EmailTemplatesClient(), SAMPLE, Saved, TemplateCard(), isoDate(), SendQuoteBody(), Agent (+14 more)

### Community 90 - "salesman/page.tsx"
Cohesion: 0.10
Nodes (37): GET(), GET(), CardsSkeleton(), change(), ManagerMyOverviewPage(), PerformanceCards(), TaskCards(), ChartSkeleton() (+29 more)

### Community 91 - "user-actions.ts"
Cohesion: 0.33
Nodes (10): remove(), canManageRole(), createUser(), deleteUser(), parseUser(), Result, revalidateUsers(), updateUser() (+2 more)

### Community 93 - "cached-queries.ts"
Cohesion: 0.17
Nodes (19): AdminClientsPage(), ClientsTableSkeleton(), ClientTableContainer(), CompaniesDashboardWrapper(), CompaniesPage(), CompaniesSkeleton(), OrderDetailLoading(), OrderDetailContent() (+11 more)

### Community 94 - "Quote options, multi-mode enquiries and client quotations — design"
Cohesion: 0.12
Nodes (15): Anti-goals (failure even if it works), Approaches considered, Behaviour, Client quotation, Constraints, Data model (all additive), Delivery order, Goals (+7 more)

### Community 95 - "react"
Cohesion: 0.18
Nodes (15): Error(), AgentQuoteForm(), ApprovalDecision(), MODE_NAME, ClientEnquiryForm(), Section(), CopyLinkButton(), Result (+7 more)

### Community 96 - "1.15.0 - 2026-12-05"
Cohesion: 0.67
Nodes (3): 1.15.0 - 2026-12-05, Added, Changed

### Community 97 - "SalesmenTargetsClient.tsx"
Cohesion: 0.19
Nodes (18): ManagerTeamClientProps, currentMonth(), period(), PERIOD_OPTIONS, periodDates(), periodLabel(), periodMonths(), ProgressBar() (+10 more)

### Community 98 - "ShippingRateModal"
Cohesion: 0.33
Nodes (4): ShippingRateModal(), priceOf(), convert(), rateUnit()

### Community 100 - "accounts/page.tsx"
Cohesion: 0.15
Nodes (14): dynamic, OwnerAccountsPage(), PERIOD_LABEL, PeriodKey, COLORS, compactMoney, fullMoney, TrendPoint (+6 more)

### Community 101 - "CompanyReportForm.tsx"
Cohesion: 0.09
Nodes (28): KIND, EMPTY, KINDS, LocationsClient(), changed(), remove(), save(), Chip() (+20 more)

### Community 102 - "manager/orders/page.tsx"
Cohesion: 0.83
Nodes (3): ManagerOrdersPage(), ManagerOrdersSection(), OrdersListSkeleton()

### Community 103 - "1.12.0 - 2026-11-04"
Cohesion: 0.67
Nodes (3): 1.12.0 - 2026-11-04, Added, Changed

### Community 104 - "ShippingRateTable.tsx"
Cohesion: 0.16
Nodes (18): Badge(), BadgeProps, BadgeVariant, VARIANT_CLASS, BADGE_MAP, MODE_ICON, RateCard(), RateCardBadge (+10 more)

### Community 106 - "overrides"
Cohesion: 0.67
Nodes (3): nodemailer, overrides, next-auth

### Community 107 - "1.13.0 - 2026-11-05"
Cohesion: 0.50
Nodes (4): 1.13.0 - 2026-11-05, Added, Changed, Removed

### Community 108 - "EnquiryStageActions.tsx"
Cohesion: 0.27
Nodes (11): Action, availableActions(), ConfirmDialog(), EnquiryStageActions(), META, orderToReopen(), primaryAction(), rowActions() (+3 more)

### Community 109 - "formatDate"
Cohesion: 0.12
Nodes (17): ClientStatusTabs(), ClientTable(), getDueDateColor(), STATUS_PRIORITY, TaskItem, TaskOverview(), ApprovalBadge(), submit() (+9 more)

### Community 110 - "salesman-report.ts"
Cohesion: 0.24
Nodes (13): GET(), runtime, currentMonthKey(), getSalesmanMonthlyReport(), MonthKey, n(), Num, parseMonth() (+5 more)

### Community 112 - "app/layout.tsx"
Cohesion: 0.26
Nodes (8): appFont, metadata, RootLayout(), viewport, Providers(), Toaster(), TooltipProvider, next-themes

### Community 114 - "getSalesPalSession"
Cohesion: 0.09
Nodes (38): handler, DELETE(), POST(), GET(), runtime, DELETE(), runtime, AgentsPage() (+30 more)

### Community 116 - "3. Folder map"
Cohesion: 0.25
Nodes (5): 3. Folder map, useKpi(), useShippingRates(), useTasks(), TaskListItem

### Community 117 - "1.14.0 - 2026-11-06"
Cohesion: 0.67
Nodes (3): 1.14.0 - 2026-11-06, Added, Changed

### Community 118 - "1.5.0 - 2026-10-29"
Cohesion: 0.67
Nodes (3): 1.5.0 - 2026-10-29, Added, Deploy note

### Community 121 - "bcryptjs"
Cohesion: 0.40
Nodes (3): prisma, ROLES, bcryptjs

## Knowledge Gaps
- **15 isolated node(s):** `RFC-4180`, `@fontsource/inter`, `@mantine/hooks`, `@radix-ui/react-avatar`, `@radix-ui/react-tabs` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 666 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `ApprovalsView.tsx`, `leave-actions.ts`, `utils.ts`, `hasRole`, `ClientDocumentsCard.tsx`, `[kind]/page.tsx`, `OrderList.tsx`, `clients/route.ts`, `OrderActions.tsx`, `TaskCalendar.tsx`, `list-params.ts`, `SalesmanTasksList.tsx`, `enquiries.ts`, `cn`, `EnquiriesClient.tsx`, `ManagerDashboardSections.tsx`, `revalidateEnquiryPages`, `AgentsClient.tsx`, `package.json`, `enquiry-agent.ts`, `Sidebar.tsx`, `scoping.ts`, `task.ts`, `AdminDashboardSections.tsx`, `email-queue.ts`, `CompaniesClient.tsx`, `admin/layout.tsx`, `Modal`, `admin/clients/[id]/page.tsx`, `Input.tsx`, `agents.ts`, `dashboard-org/page.tsx`, `ClientHistory.tsx`, `client.ts`, `company-report.ts`, `agent-quote/[token]/page.tsx`, `enquiry-follow-ups.ts`, `manager-actions.ts`, `ManagerClientsList.tsx`, `SendQuoteDialog.tsx`, `salesman/page.tsx`, `user-actions.ts`, `cached-queries.ts`, `react`, `SalesmenTargetsClient.tsx`, `accounts/page.tsx`, `CompanyReportForm.tsx`, `ShippingRateTable.tsx`, `next.config.ts`, `EnquiryStageActions.tsx`, `salesman-report.ts`, `app/layout.tsx`, `getSalesPalSession`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `getSalesPalSession()` (e.g. with `2. System overview` and `7. API routes (`app/api`)`) actually correct?**
  _`getSalesPalSession()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `@fontsource/inter`, `@mantine/hooks` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ApprovalsView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06346153846153846 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `ApprovalsView.tsx`, `leave-actions.ts`, `utils.ts`, `ClientReach.tsx`, `ClientDocumentsCard.tsx`, `OrderList.tsx`, `OrderActions.tsx`, `Skeleton`, `TaskCalendar.tsx`, `freight.ts`, `SalesmanTasksList.tsx`, `EnquiriesClient.tsx`, `ShippingRateModal.tsx`, `ManagerDashboardSections.tsx`, `formatAmount`, `AgentsClient.tsx`, `EnquiryForm.tsx`, `Sidebar.tsx`, `AdminDashboardSections.tsx`, `CompaniesClient.tsx`, `Modal`, `accountant/page.tsx`, `admin/clients/[id]/page.tsx`, `enquiry.ts`, `Input.tsx`, `agents.ts`, `ClientHistory.tsx`, `client.ts`, `agent-quote/[token]/page.tsx`, `manager-actions.ts`, `ManagerClientsList.tsx`, `SendToAgentDialog`, `SendQuoteDialog.tsx`, `salesman/page.tsx`, `react`, `SalesmenTargetsClient.tsx`, `ShippingRateModal`, `accounts/page.tsx`, `CompanyReportForm.tsx`, `ShippingRateTable.tsx`, `EnquiryStageActions.tsx`, `formatDate`, `getSalesPalSession`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **Should `leave-actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13109243697478992 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `ApprovalsView.tsx`, `utils.ts`, `ClientReach.tsx`, `ClientDocumentsCard.tsx`, `tasks-list.ts`, `OrderList.tsx`, `OrderActions.tsx`, `TaskCalendar.tsx`, `list-params.ts`, `SalesmanTasksList.tsx`, `cn`, `EnquiriesClient.tsx`, `ShippingRateModal.tsx`, `ManagerDashboardSections.tsx`, `formatAmount`, `AgentsClient.tsx`, `EnquiryForm.tsx`, `package.json`, `Sidebar.tsx`, `AdminDashboardSections.tsx`, `EnquiryFollowUpModals.tsx`, `CompaniesClient.tsx`, `admin/layout.tsx`, `Modal`, `accountant/page.tsx`, `admin/clients/[id]/page.tsx`, `enquiry.ts`, `Input.tsx`, `dashboard-org/page.tsx`, `ClientHistory.tsx`, `client.ts`, `index.mjs`, `ManagerClientsList.tsx`, `SendQuoteDialog.tsx`, `salesman/page.tsx`, `cached-queries.ts`, `SalesmenTargetsClient.tsx`, `CompanyReportForm.tsx`, `manager/orders/page.tsx`, `ShippingRateTable.tsx`, `EnquiryStageActions.tsx`, `getSalesPalSession`, `3. Folder map`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._