# Codebase Context — GmmcoWorkshop

## Code Structure

```
src/
├── main.jsx
├── App.jsx                    # Router setup
├── store/
│   └── useStore.js            # Zustand store with Immer middleware + all actions
├── data/
│   ├── mockJobs.js            # 8-10 pre-seeded jobs at various stages
│   └── constants.js           # STAGES, PHASES, component types, customers, branches
├── utils/
│   └── time.js                # dayjs relative timestamp helper
├── components/
│   ├── Layout/
│   │   ├── Sidebar.jsx
│   │   ├── TopBar.jsx
│   │   ├── AppLayout.jsx      # Sidebar + TopBar + <Outlet>
│   │   └── NotificationDrawer.jsx  # Slide-out drawer triggered by bell icon
│   ├── Dashboard/
│   │   ├── KPIStrip.jsx
│   │   ├── PipelineBoard.jsx  # Phase-grouped columns (5 phases, stages nested)
│   │   └── JobCard.jsx
│   ├── JobDetail/
│   │   ├── JobHeader.jsx
│   │   ├── StageProgressBar.jsx
│   │   ├── TimelineTab.jsx
│   │   ├── FormsTab.jsx
│   │   ├── PartsTab.jsx
│   │   ├── DocumentsTab.jsx
│   │   └── QRCodeDisplay.jsx
│   ├── Forms/
│   │   ├── InspectionForm.jsx
│   │   └── FormField.jsx      # Reusable checkbox, dropdown, radio, photo
│   ├── JobCreation/
│   │   └── GateEntryForm.jsx
│   └── shared/
│       ├── StatusBadge.jsx
│       ├── Toast.jsx
│       └── ProgressRing.jsx
├── pages/
│   ├── DashboardPage.jsx
│   ├── AllJobsPage.jsx        # Filterable, sortable table view
│   ├── JobDetailPage.jsx
│   ├── JobFormPage.jsx
│   └── NewJobPage.jsx
└── styles/
    └── globals.css            # Tailwind directives + CSS custom properties
```

## Naming Conventions

- **Files:** PascalCase for components (`JobCard.jsx`), camelCase for data/utils (`mockJobs.js`, `useStore.js`)
- **Components:** PascalCase (`StageProgressBar`)
- **Hooks/Store:** camelCase with `use` prefix (`useStore`)
- **Variables/Functions:** camelCase
- **Constants:** SCREAMING_SNAKE for top-level arrays (`STAGES`, `COMPONENT_TYPES`)

## Patterns to Follow

- **Read from store, write via actions:** Components call `useStore(state => state.jobs)` to read and `useStore(state => state.advanceStage)` to write. No direct state mutation outside the store.
- **Mock data seeded in `data/mockJobs.js`**, imported once into the store's initial state. Never hardcode data inside components.
- **Relative timestamps:** Display times as "2h ago" using a shared utility; show exact datetime on hover via `title` attribute.
- **Status pills with colored dots:** Use `StatusBadge.jsx` for all status indicators — never full-color background badges.
- **Audit log entries are immutable:** `advanceStage` appends to `auditLog`, never edits past entries.

## Patterns to Avoid

- **No prop drilling beyond 2 levels** — use zustand for shared state instead.
- **No direct DOM manipulation** — keep all state in the store.
- **No heavy drop shadows** — use `shadow-sm` at most. The design spec explicitly prohibits heavy shadows.
- **No card border-radius > 8px** — `rounded` (4px) or `rounded-lg` (8px) only.

## Testing Requirements

- No tests required for this prototype. It's a demo build.

## Key Libraries

- `zustand` + `zustand/middleware/immer` — global store with clean nested mutation syntax
- `react-router-dom` — client-side routing (`/`, `/jobs`, `/jobs/:id`, `/jobs/:id/form`, `/jobs/new`)
- `lucide-react` — icons (Truck, Search, Wrench, Droplets, etc. — see STAGES constant)
- `recharts` — charts if needed for KPI cards (ProgressRing may use SVG directly)
- `react-qr-code` — QR code rendered from job ID string
- `framer-motion` — layout animations on job cards, tab cross-fades, notification slide-ins, toast enter/exit
- `dayjs` + `dayjs/plugin/relativeTime` — "2h ago" timestamp formatting with `dayjs(ts).fromNow()`

## Reference Documentation

- Full page-by-page UI spec: `docs/WorkshopSpec.md`
- Mock data shape and STAGES constant: `docs/WorkshopSpec.md` → "Mock Data Structure" and "STAGES Constant"
- Demo presentation order: `docs/WorkshopSpec.md` → "Demo Flow Script"
- Scripted answers for skipped features: `docs/WorkshopSpec.md` → "What This Prototype Deliberately Skips"

## Skills

- **`testing-skill`** — Not needed for this prototype
- **`frontend-design`** — Invoke when building UI components to maintain the industrial-precision aesthetic
