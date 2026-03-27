# GmmcoWorkshop — Implementation Checklist

## Phase 0: Project Scaffold & Toolchain
- [ ] Create `package.json` with all dependencies
- [ ] Create `index.html` with Google Fonts preconnect
- [ ] Create `vite.config.js` with React + Tailwind v4 plugins
- [ ] Create `src/main.jsx` entry point
- [ ] Create `src/App.jsx` placeholder
- [ ] Create `src/styles/globals.css` with Tailwind v4 `@theme` config
- [ ] `npm install` succeeds
- [ ] `npm run dev` boots without errors
- [ ] Tailwind classes apply (test with `text-accent bg-bg`)
- [ ] All 3 fonts load (DM Sans, IBM Plex Sans, JetBrains Mono)

## Phase 1: Store, Mock Data, Constants, Utilities
- [ ] Create `src/data/constants.js` (STAGES, PHASES, lookups)
- [ ] Create `src/data/mockJobs.js` (10 pre-seeded jobs at varied stages)
- [ ] Create `src/store/useStore.js` (Zustand + Immer, all state + actions)
- [ ] Create `src/utils/time.js` (dayjs helpers)
- [ ] Console log confirms 10 jobs with correct stage distribution
- [ ] `timeAgo()` returns relative strings
- [ ] `advanceStage()` correctly mutates job state

## Phase 2: Layout Shell + Dashboard (Hero Screen)
- [ ] Rewrite `src/App.jsx` with React Router
- [ ] Create `src/components/Layout/AppLayout.jsx`
- [ ] Create `src/components/Layout/Sidebar.jsx`
- [ ] Create `src/components/Layout/TopBar.jsx`
- [ ] Create `src/components/Layout/NotificationDrawer.jsx`
- [ ] Create `src/components/shared/StatusBadge.jsx`
- [ ] Create `src/components/shared/Toast.jsx`
- [ ] Create `src/components/shared/ProgressRing.jsx`
- [ ] Create `src/components/Dashboard/KPIStrip.jsx`
- [ ] Create `src/components/Dashboard/PipelineBoard.jsx`
- [ ] Create `src/components/Dashboard/JobCard.jsx`
- [ ] Create `src/pages/DashboardPage.jsx`
- [ ] Dashboard loads at `/` with sidebar + top bar
- [ ] 5 pipeline columns fit at 1280px without scrolling
- [ ] Job cards show ID, component, customer, SLA dot, technician
- [ ] Clicking job card navigates to `/jobs/:id`
- [ ] KPIs computed from mock data
- [ ] Notification drawer slides out from right
- [ ] Fonts correct: DM Sans headings, IBM Plex Sans body, JetBrains Mono numbers

## Phase 3: Job Detail Page
- [ ] Create `src/pages/JobDetailPage.jsx`
- [ ] Create `src/components/JobDetail/JobHeader.jsx`
- [ ] Create `src/components/JobDetail/StageProgressBar.jsx`
- [ ] Create `src/components/JobDetail/TimelineTab.jsx`
- [ ] Create `src/components/JobDetail/FormsTab.jsx`
- [ ] Create `src/components/JobDetail/PartsTab.jsx`
- [ ] Create `src/components/JobDetail/DocumentsTab.jsx`
- [ ] Create `src/components/JobDetail/QRCodeDisplay.jsx`
- [ ] Progress bar shows 14 dots with correct states
- [ ] Current stage dot pulses
- [ ] 4 tabs switch with cross-fade animation
- [ ] Timeline shows stage entries + audit entries
- [ ] "Complete Stage" advances job + shows toast
- [ ] Parts tab shows colored status pills + progress bar
- [ ] QR code renders from job ID
- [ ] Back button returns to dashboard

## Phase 4: Inspection Form (Tablet Experience)
- [ ] Create `src/pages/JobFormPage.jsx`
- [ ] Create `src/components/Forms/InspectionForm.jsx`
- [ ] Create `src/components/Forms/FormField.jsx`
- [ ] 4 form sections render with correct field types
- [ ] Touch targets >= 44px
- [ ] Checkboxes, dropdowns, radios all functional
- [ ] Photo placeholders show "captured" state on click
- [ ] Validation shows inline red messages on empty required fields
- [ ] Submit advances stage + navigates back to job detail
- [ ] "Save Draft" shows toast
- [ ] Usable at 1024px tablet width

## Phase 5: Job Creation / Gate Entry
- [ ] Create `src/pages/NewJobPage.jsx`
- [ ] Create `src/components/JobCreation/GateEntryForm.jsx`
- [ ] Implement `createJob` action in store
- [ ] Dropdowns populated from constants
- [ ] TAT auto-calculates on component type change
- [ ] Submit creates job + shows success state with QR code
- [ ] "Go to Job Details" navigates to new job
- [ ] New job appears in dashboard pipeline under Intake
- [ ] Notification drawer shows "New Job" notification

## Phase 6: All Jobs List
- [ ] Create `src/pages/AllJobsPage.jsx`
- [ ] 8-column sortable table renders all jobs
- [ ] Column header click sorts ascending/descending
- [ ] Phase filter pills filter correctly
- [ ] SLA filter pills (At Risk, Breached) work
- [ ] Multiple filters combine
- [ ] Search bar filters by ID, customer, component
- [ ] Row click navigates to job detail
- [ ] "+ New Job" button navigates to `/jobs/new`

## Phase 7: Polish & Demo Flow Verification
- [ ] Page transitions (opacity + y fade)
- [ ] JobCard layout animations on stage advance
- [ ] Tab cross-fade in job detail
- [ ] NotificationDrawer slide animation
- [ ] Toast enter/exit animations
- [ ] Current stage dot pulse on progress bar
- [ ] Typography audit: correct font families everywhere
- [ ] Shadow audit: shadow-sm max
- [ ] Border radius audit: rounded-lg (8px) max
- [ ] Status pills: colored dots only
- [ ] Demo flow walkthrough passes end-to-end
- [ ] Test at 1024px tablet width
