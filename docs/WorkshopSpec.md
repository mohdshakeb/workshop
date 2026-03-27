# GMMCO Workshop Platform — Demo Prototype Spec

## Purpose
A frontend-only React demo to present to GMMCO's evaluation team. Goal: show their 16-step manual workshop process transformed into a clean, real-time digital platform. No backend — all data is mock/in-memory state.

---

## Design Direction

**Aesthetic:** Industrial-precision meets modern dashboard. Think Figma's UI clarity + Bloomberg Terminal's density. Dark sidebar, light content area. The vibe should say "enterprise-grade control room" — not startup SaaS.

**Color palette:**
- Primary: Deep navy `#0F172A` (sidebar, headers)
- Accent: Signal orange `#F97316` (alerts, SLA warnings, CTAs)
- Success: `#22C55E`
- Warning: `#EAB308`
- Risk/Overdue: `#EF4444`
- Background: `#F8FAFC`
- Cards: `#FFFFFF`

**Typography:**
- Headings: DM Sans (bold, 700)
- Body/Data: IBM Plex Sans (clean, legible at small sizes)
- Monospace numbers (KPIs, timestamps): JetBrains Mono

**Design rules:**
- No rounded cards > 8px radius
- Data-dense where needed — this isn't a consumer app
- Status pills with colored dots (not full-color backgrounds)
- Subtle shadows, never heavy drop-shadows
- Timestamps in relative format ("2h ago") with exact on hover

---

## Tech Stack

- **React** (Vite scaffold)
- **Tailwind CSS** for styling
- **React Router** for page navigation
- **Lucide React** for icons
- **Recharts** for any charts
- **zustand** for state management (lightweight, no boilerplate) — with **Immer middleware** for clean nested state updates
- **react-qr-code** for QR generation
- **framer-motion** for animations (card transitions, tab cross-fades, notification slide-ins, toast animations)
- **dayjs** (+ relativeTime plugin) for "2h ago" timestamp formatting

All data lives in a single zustand store with pre-seeded mock jobs.

---

## Mock Data Structure

```js
// Core job object
{
  id: "WS-2026-1042",
  componentType: "Engine",          // Engine | Transmission | Hydraulic | Torque Converter
  machineModel: "CAT 950GC",
  serialNumber: "S3N-00482",
  customerName: "Tata Steel Ltd",
  branchCode: "CHN",                // Chennai workshop
  currentStage: 5,                  // Index into STAGES array
  priority: "high",                 // low | normal | high | critical
  createdAt: "2026-03-18T09:30:00",
  estimatedCompletion: "2026-04-02",
  assignedTechnician: "Ravi Kumar",
  stages: [
    {
      id: 1,
      name: "Gate Entry",
      status: "completed",           // completed | in-progress | pending | blocked
      startedAt: "2026-03-18T09:30:00",
      completedAt: "2026-03-18T10:15:00",
      technician: "Ravi Kumar",
      formData: { /* filled form fields */ },
      photos: ["gate-entry-1.jpg"],
      notes: ""
    },
    // ... more stages
  ],
  parts: [
    { partNo: "5P-8500", name: "Cylinder Head", qty: 1, status: "received", eta: null },
    { partNo: "1W-6541", name: "Gasket Kit", qty: 2, status: "ordered", eta: "2026-03-28" },
    { partNo: "8T-4778", name: "Piston Ring Set", qty: 6, status: "pending", eta: null },
  ],
  auditLog: [
    // Mix of stage events, user actions, and system events
    { type: "stage-start",  action: "Stage started: Gate Entry", user: "Ravi Kumar", role: "Technician", timestamp: "2026-03-18T09:30:00" },
    { type: "photo",        action: "Photo added: Front view on arrival", user: "Ravi Kumar", role: "Technician", timestamp: "2026-03-18T09:35:00" },
    { type: "stage-complete", action: "Stage completed: Gate Entry", user: "Ravi Kumar", role: "Technician", timestamp: "2026-03-18T10:15:00" },
    { type: "stage-start",  action: "Stage started: Inspection", user: "Ravi Kumar", role: "Technician", timestamp: "2026-03-18T10:20:00" },
    { type: "form-submit",  action: "Inspection checklist submitted", user: "Ravi Kumar", role: "Technician", timestamp: "2026-03-18T11:45:00" },
    { type: "field-edit",   action: "Field corrected: Cylinder Head condition Good → Damaged", user: "Suresh Nair", role: "Workshop Manager", timestamp: "2026-03-18T14:10:00" },
    { type: "photo",        action: "Photo added: Damage close-up", user: "Ravi Kumar", role: "Technician", timestamp: "2026-03-18T11:50:00" },
    { type: "stage-complete", action: "Stage completed: Inspection", user: "Ravi Kumar", role: "Technician", timestamp: "2026-03-18T15:00:00" },
    { type: "priority-change", action: "Priority changed: Normal → High", user: "Suresh Nair", role: "Workshop Manager", timestamp: "2026-03-22T15:00:00" },
    { type: "system",       action: "SLA warning triggered: Parts delay detected", user: "System", role: "System", timestamp: "2026-03-22T10:00:00" },
    { type: "approval",     action: "Estimate approved (₹4,85,000)", user: "Priya Sharma", role: "Branch Manager", timestamp: "2026-03-20T16:30:00" },
    { type: "parts",        action: "Parts received: Cylinder Head (1 of 1)", user: "Amit Patel", role: "Stores Team", timestamp: "2026-03-24T09:15:00" },
  ],
  slaStatus: "at-risk",             // on-track | at-risk | breached
  tatDays: 12,                       // current elapsed days
  targetTatDays: 18,
  notifications: [
    { type: "sla-warning", message: "Parts delay may breach TAT", timestamp: "2026-03-24T14:00:00" },
  ]
}
```

**Pre-seed 8-10 jobs** at various stages so the dashboard looks alive. Include:
- 2 jobs at early stages (Gate Entry, Inspection)
- 3 jobs in mid-stages (Disassembly, Assessment, Estimation)
- 2 jobs in late stages (Assembly, Testing)
- 1 job ready for dispatch
- 1 job with SLA breached (red indicators)
- 1 job blocked on parts

---

## STAGES Constant

```js
const STAGES = [
  { id: 1,  name: "Gate Entry",         icon: "Truck" },
  { id: 2,  name: "Inspection",         icon: "Search" },
  { id: 3,  name: "Dismantling",        icon: "Wrench" },
  { id: 4,  name: "Cleaning",           icon: "Droplets" },
  { id: 5,  name: "Reusability Check",  icon: "CheckCircle" },
  { id: 6,  name: "Failure Analysis",   icon: "AlertTriangle" },
  { id: 7,  name: "Estimation",         icon: "FileText" },
  { id: 8,  name: "Customer Inspection",icon: "Users" },
  { id: 9,  name: "PO & Parts Order",   icon: "ShoppingCart" },
  { id: 10, name: "Vendor Repair",      icon: "ExternalLink" },
  { id: 11, name: "Assembly",           icon: "Cog" },
  { id: 12, name: "Testing",            icon: "Activity" },
  { id: 13, name: "Painting & PDI",     icon: "Paintbrush" },
  { id: 14, name: "Dispatch",           icon: "PackageCheck" },
];
```

---

## Page-by-Page Spec

### PAGE 1: Workshop Command Center (Dashboard)

**Route:** `/`

**Purpose:** The opening screen. First thing GMMCO evaluators see. Must immediately communicate: "your chaos is now organized."

**Layout:**

```
┌──────────────────────────────────────────────────────────┐
│  [Sidebar]  │  KPI Strip (4 cards)                       │
│             │─────────────────────────────────────────────│
│  Dashboard  │  Pipeline View (phase-grouped columns)     │
│  All Jobs   │  [Intake] [Assessment] [Planning] [Exec] [Delivery]│
│  New Job    │   Gate Entry  Dismantling  Estimation  Assembly  Dispatch│
│             │   ┌─────┐    ┌─────┐      ┌─────┐    ┌─────┐          │
│             │   │Job42│    │Job38│      │Job40│    │Job35│          │
│             │   │Job45│    └─────┘      └─────┘    └─────┘          │
│             │   └─────┘    Cleaning                                  │
│             │              ┌─────┐                                    │
│             │              │Job39│                                    │
│             │              └─────┘                                    │
└──────────────────────────────────────────────────────────┘
```

> **Design note:** 14 individual columns at 1280px would yield ~74px per column — too narrow for meaningful cards. Instead, stages are grouped into 5 phases. Each phase is a wide column (~200px) with stage sub-headers inside. Jobs stack under their current stage within each phase. No horizontal scrolling needed.

**Components:**

**A. Top KPI Strip** — 4 cards in a row:
| KPI | Value | Visual |
|-----|-------|--------|
| Active Jobs | 10 | Number + small trend arrow |
| Avg TAT | 14.2 days | Number + target comparison bar |
| On-Time Rate | 78% | Circular progress ring |
| Bay Utilization | 82% | Circular progress ring |

Each card has a subtle comparison label: "Target: ≥85%" in muted text below.

**B. Pipeline View** — Phase-grouped board (5 phase columns, stages nested within):

Phase grouping:
| Phase | Stages |
|-------|--------|
| Intake | Gate Entry, Inspection |
| Assessment | Dismantling, Cleaning, Reusability Check, Failure Analysis |
| Planning & Parts | Estimation, Customer Inspection, PO & Parts Order, Vendor Repair |
| Execution | Assembly, Testing, Painting & PDI |
| Delivery | Dispatch |

- Each phase is a wide column (~200px) with a phase header showing total job count badge
- Within each phase column, stages appear as labeled sub-sections with their Lucide icon
- Jobs appear as compact cards under their current stage sub-section
- Each job card shows:
  - Job ID (bold, monospace)
  - Component type + Machine model (one line)
  - Customer name
  - SLA status dot (green/yellow/red)
  - Assigned technician avatar placeholder + name
  - Days in current stage (small label)
- Clicking a job card navigates to its detail page
- All 5 phases fit at 1280px without horizontal scrolling
- Job cards animate into position when stages advance (framer-motion `layout` prop)

**C. Notification Feed** — Slide-out drawer (triggered by bell icon in TopBar, not a fixed panel — preserves horizontal space for the pipeline):
- Stack of notification items, newest first
- Each item: colored left-border (orange=warning, red=breach, blue=info, green=complete)
- Shows: icon + message + relative timestamp
- Example notifications:
  - 🔴 "SLA Breached: Job WS-2026-1038 exceeded target TAT"
  - 🟡 "Parts Delay: Job WS-2026-1042 waiting on Gasket Kit"
  - 🟢 "Stage Complete: Job WS-2026-1035 moved to Assembly"
  - 🔵 "New Job: WS-2026-1050 created — CAT 320D Hydraulic Pump"

**Interactions:**
- Click any job card → navigate to `/jobs/:id`
- Hover on job card → subtle lift + show "View Details" tooltip
- KPI cards are static (no click needed)
- Notification items clickable → navigate to relevant job

---

### PAGE 2: Job Detail View

**Route:** `/jobs/:id`

**Purpose:** Full view of a single job's lifecycle. This is where GMMCO sees "everything in one place" replacing their manual job file.

**Layout:**

```
┌──────────────────────────────────────────────────────────┐
│  [Sidebar]  │  ← Back to Dashboard                      │
│             │  Job Header (ID, model, customer, QR)      │
│             │─────────────────────────────────────────────│
│             │  Stage Progress Bar (horizontal timeline)   │
│             │  ○──●──●──●──◉──○──○──○──○──○──○──○──○──○  │
│             │─────────────────────────────────────────────│
│             │  Tab Bar: [Activity Log] [Forms] [Parts] [Docs]│
│             │─────────────────────────────────────────────│
│             │  Tab Content Area                           │
└──────────────────────────────────────────────────────────┘
```

**Components:**

**A. Job Header:**
- Left side: Job ID (large, monospace), Component type badge, Machine model, Serial number
- Middle: Customer name, Branch, Assigned technician, Priority badge
- Right side: QR code (generated from job ID), SLA status indicator with days remaining
- Below header: Two key metrics as pills — "TAT: 12/18 days" and "Parts: 60% received"

**B. Stage Progress Bar:**
- Horizontal timeline showing all 14 stages as dots/nodes
- Completed stages: filled green dot with checkmark
- Current stage: larger pulsing/highlighted dot (orange or blue)
- Upcoming stages: hollow gray dots
- Blocked stages: red dot with X icon
- Stage names visible below dots (rotated or on hover)
- Clicking a stage dot scrolls the timeline tab to that stage's entry

**C. Tab: Timeline & Audit Trail (default)**

This tab serves double duty — it's both the stage progression view AND the full audit trail. Every action on the job is logged here with who did it and when. This is a key demo moment: point to it and say "every single action is logged — nothing falls through the cracks."

- Vertical timeline with two types of entries intermixed:
  
  **Stage entries** (prominent, full-width cards):
  - Stage name + status badge (completed/in-progress/blocked)
  - Start time → end time (or "In Progress" if current)
  - Duration in hours
  - Technician name + role badge
  - Any notes or photos attached (photo thumbnails)
  - Current stage has a "Complete Stage" action button

  **Audit entries** (compact, indented under their parent stage):
  - Small icon + action description + user name + role + timestamp
  - Examples to seed in mock data:
    - 🟢 "Stage started" — Ravi Kumar (Technician) — 18 Mar, 9:30 AM
    - 📋 "Inspection checklist submitted" — Ravi Kumar (Technician) — 18 Mar, 11:45 AM
    - ✏️ "Field corrected: Cylinder Head condition Good → Damaged" — Suresh Nair (Workshop Manager) — 18 Mar, 2:10 PM
    - 📷 "Photo added: Front view damage" — Ravi Kumar (Technician) — 18 Mar, 11:50 AM
    - ✅ "Estimate approved (₹4,85,000)" — Priya Sharma (Branch Manager) — 20 Mar, 4:30 PM
    - 🔔 "SLA warning triggered: Parts delay detected" — System — 22 Mar, 10:00 AM
    - 📦 "Parts received: Cylinder Head (1 of 1)" — Stores Team — 24 Mar, 9:15 AM
    - 🔄 "Job priority changed: Normal → High" — Suresh Nair (Workshop Manager) — 22 Mar, 3:00 PM

- Each audit entry shows the user's **name and role** — this demonstrates that managers can act on technician-level tasks but it's always traceable
- System-generated entries (SLA alerts, auto-notifications) show "System" as the actor
- A filter toggle at the top: "Show: All | Stage changes only | Edits only" — defaults to All

**D. Tab: Forms**
- Shows completed form entries for past stages (view-only)
- For the current stage: shows an active, fillable form (see PAGE 3 spec)
- Each form entry is collapsible accordion:
  - Stage name as header
  - Checklist items with ✓/✗ status
  - Photo thumbnails
  - Remarks text

**E. Tab: Parts**
- Table view of all parts for this job:
  | Part No | Part Name | Qty | Status | ETA |
  - Status column uses colored pills: Received (green), Ordered (blue), Pending (gray), Delayed (red)
- Top summary bar: "X of Y parts received (Z%)" with a progress bar
- A visual indicator when all parts are received: "✅ Ready for Assembly"

**F. Tab: Documents**
- List of documents attached to this job (mock data):
  - Technical Report PDF
  - AFA Report
  - Estimation Document
  - Test Report
  - Customer Approval
- Each item: file icon + name + upload date + "View" button (shows a placeholder)

**Interactions:**
- "Complete Stage" button on current stage → triggers confirmation dialog → moves job to next stage → shows success toast → updates progress bar
- Tab switching is instant (no API calls to fake)
- QR code renders from job ID string
- Back button returns to dashboard

---

### PAGE 3: Digital Form (Inspection Checklist)

**Route:** `/jobs/:id/form` (also embedded in Job Detail > Forms tab)

**Purpose:** Demonstrate the tablet-first digital form experience that replaces paper checklists. This is the most tactile part of the demo — evaluators will want to see what technicians actually use on the floor.

**Layout:**

```
┌──────────────────────────────────────────────────────────┐
│  Form Header: "On Arrival Inspection — CAT 950GC Engine" │
│  Job: WS-2026-1042 │ Technician: Ravi Kumar │ Stage 2    │
│──────────────────────────────────────────────────────────│
│                                                          │
│  Section 1: General Condition                            │
│  ┌──────────────────────────────────────────────┐        │
│  │ ☐ External casing intact                     │        │
│  │ ☐ No visible oil leak                        │        │
│  │ ☐ All mounting bolts present                 │        │
│  │ ☐ Labels/tags readable                       │        │
│  │   Remarks: [________________]                │        │
│  └──────────────────────────────────────────────┘        │
│                                                          │
│  Section 2: Component Verification                       │
│  ┌──────────────────────────────────────────────┐        │
│  │ Cylinder Head condition:  [Good ▼]           │        │
│  │ Turbocharger present:     ◉ Yes  ○ No        │        │
│  │ Oil Pan condition:        [Damaged ▼]         │        │
│  │ Wiring Harness:           ◉ Yes  ○ No        │        │
│  └──────────────────────────────────────────────┘        │
│                                                          │
│  Section 3: Photo Evidence                               │
│  ┌──────────────────────────────────────────────┐        │
│  │  [📷 Add Photo]  [📷 Add Photo]  [📷 Add Photo] │     │
│  │  Front View      Left Side      Damage Close-up│      │
│  └──────────────────────────────────────────────┘        │
│                                                          │
│  Section 4: Sign-off                                     │
│  ┌──────────────────────────────────────────────┐        │
│  │  Technician Signature: [Signature Pad Area]  │        │
│  │  Supervisor:           [Select ▼]             │        │
│  │  Date/Time:            Auto-filled            │        │
│  └──────────────────────────────────────────────┘        │
│                                                          │
│  [Save Draft]                    [Submit & Move to Next] │
└──────────────────────────────────────────────────────────┘
```

**Form elements to include:**
- Checkboxes (toggle style, large touch targets for tablet)
- Dropdown selects (Good / Fair / Damaged / Missing)
- Radio buttons (Yes / No)
- Text input for remarks
- Photo upload placeholders (show camera icon, clicking shows a "Photo captured" mock)
- Signature pad area (can be a simple canvas or just a styled box with "Tap to sign")
- Auto-filled timestamp and technician name

**Design notes:**
- Large touch targets (min 44px) — remember this is for workshop tablets
- High contrast for outdoor/workshop visibility
- Form sections as distinct cards with section numbers
- Progress indicator at top: "Section 2 of 4"
- Sticky bottom bar with Save Draft + Submit buttons

**Interactions:**
- Toggle checkboxes on/off
- Select dropdown values
- "Submit & Move to Next" → success confirmation → returns to job detail with stage advanced
- "Save Draft" → shows toast "Draft saved" (mock, no persistence needed)
- Form validation: if required fields are empty, show inline red messages on submit attempt

---

### PAGE 4: Job Creation (Gate Entry)

**Route:** `/jobs/new`

**Purpose:** Show how a new component entering the workshop gets digitally registered. Replaces the manual register + paper WO creation.

**Layout:**

```
┌──────────────────────────────────────────────────────────┐
│  "New Job — Digital Gate Entry"                          │
│──────────────────────────────────────────────────────────│
│                                                          │
│  Component Information                                   │
│  ┌──────────────────────────────────────────────┐        │
│  │ Component Type:  [Engine ▼]                  │        │
│  │ Machine Model:   [CAT 950GC ▼]              │        │
│  │ Serial Number:   [______________]            │        │
│  │ SMU Hours:       [______________]            │        │
│  └──────────────────────────────────────────────┘        │
│                                                          │
│  Customer & Branch                                       │
│  ┌──────────────────────────────────────────────┐        │
│  │ Customer:       [Tata Steel Ltd ▼]           │        │
│  │ Branch:          [Chennai ▼]                 │        │
│  │ Priority:        ○ Normal  ◉ High  ○ Critical│        │
│  │ Estimated TAT:   Auto-calculated: 18 days    │        │
│  └──────────────────────────────────────────────┘        │
│                                                          │
│  Arrival Condition                                       │
│  ┌──────────────────────────────────────────────┐        │
│  │  [📷 Photo 1]  [📷 Photo 2]  [📷 Photo 3]  │        │
│  │  Remarks: [__________________________________]│       │
│  └──────────────────────────────────────────────┘        │
│                                                          │
│              [Create Job & Generate QR Code]              │
│──────────────────────────────────────────────────────────│
│  ┌─────────── Success State ───────────────────┐         │
│  │  ✅ Job Created: WS-2026-1050               │         │
│  │  [QR CODE]                                   │         │
│  │  Component: CAT 950GC Engine                 │         │
│  │  Customer: Tata Steel Ltd                    │         │
│  │  [Print Job Card]  [Go to Job Details]       │         │
│  └──────────────────────────────────────────────┘        │
└──────────────────────────────────────────────────────────┘
```

**Interactions:**
- Dropdowns pre-populated with mock options (4-5 machine models, 4-5 customers, 3 branches)
- "Estimated TAT" auto-calculates based on component type (mock logic: Engine=18d, Transmission=14d, Hydraulic=10d)
- On submit → show success state with generated QR code + job ID
- "Print Job Card" → mock (shows browser print dialog or just a toast)
- "Go to Job Details" → navigates to `/jobs/:newId`
- New job appears on dashboard pipeline in "Gate Entry" column

---

### PAGE 5: All Jobs (List View)

**Route:** `/jobs`

**Purpose:** A filterable, sortable table of all jobs. The sidebar links here via "All Jobs." Gives evaluators the "can I search/filter?" answer and complements the visual pipeline with a data-dense list.

**Layout:**

```
┌──────────────────────────────────────────────────────────┐
│  [Sidebar]  │  "All Jobs"  + [+ New Job] button          │
│             │─────────────────────────────────────────────│
│             │  Filter pills: [All] [Intake] [Assessment]  │
│             │    [Planning] [Execution] [Delivery]         │
│             │    [At Risk] [Breached]                      │
│             │─────────────────────────────────────────────│
│             │  ┌─────────────────────────────────────────┐│
│             │  │ Job ID  │ Component │ Customer │ Stage  ││
│             │  │         │           │          │ SLA    ││
│             │  │         │           │          │ Tech   ││
│             │  │         │           │          │ TAT    ││
│             │  │ (sortable columns, clickable rows)      ││
│             │  └─────────────────────────────────────────┘│
└──────────────────────────────────────────────────────────┘
```

**Table columns:**
| Column | Content | Sortable? |
|--------|---------|-----------|
| Job ID | Monospace, bold | Yes |
| Component | Type + Machine model | Yes |
| Customer | Customer name | Yes |
| Stage | Current stage name + stage number badge | Yes |
| SLA Status | Status dot + label (On Track / At Risk / Breached) | Yes |
| Technician | Assigned technician name | Yes |
| TAT | "12/18 days" format | Yes (by elapsed) |
| Priority | Badge (low/normal/high/critical) | Yes |

**Filter pills** at top filter by phase group or SLA status. Active filter is highlighted (orange). Multiple filters can be combined.

**Interactions:**
- Click any row → navigate to `/jobs/:id`
- Click column header → sort ascending/descending (toggle)
- Filter pills are toggleable
- Top-bar search input filters this table by job ID, customer name, or component type
- "New Job" button → navigates to `/jobs/new`

---

## Global Components

### Sidebar Navigation
- Logo area (placeholder "GMMCO Workshop Platform")
- Nav items with icons:
  - Dashboard (LayoutDashboard icon)
  - All Jobs (List icon)
  - New Job (PlusCircle icon) — highlighted as primary CTA
- Bottom: mock user avatar + "Workshop Admin" + "Chennai Branch"
- Active nav item has left accent border (orange)

### Top Bar
- Breadcrumb trail (Dashboard > Job WS-2026-1042)
- Search bar (placeholder, non-functional is fine)
- Notification bell with count badge
- Clicking bell opens notification drawer/dropdown

### Toast Notifications
- Appear top-right
- Auto-dismiss after 4 seconds
- Types: success (green), warning (yellow), error (red), info (blue)

---

## Responsive Considerations
- Primary target: 1280px+ desktop (for demo presentation)
- Secondary: tablet landscape (1024px) — show that forms work on tablets
- Don't spend time on mobile phone layout

---

## Demo Flow Script (Presentation Order)

When presenting to GMMCO, walk through in this order:

1. **Open Dashboard** → "Here's your real-time command center. You can see every active job across all stages at a glance." Point to KPIs, pipeline view, notification feed.

2. **Click a mid-stage job** → "Let's look at Job 1042 — a CAT 950GC engine currently in Reusability Check." Show the stage progress bar, parts status.

3. **Show the Activity Log** → "Every action on this job is tracked — who did it, when, and what changed." Scroll through the audit entries. Point to the field correction by the Workshop Manager: "See here — the manager corrected a technician's entry, and both the original and the correction are logged. Full traceability, no paper trail needed."

4. **Go to Forms tab** → "Here's what your technicians see on their tablets." Show the digital checklist. Fill in a few items. Click submit.

5. **Show stage advance** → "Notice the job automatically moved to the next stage, a notification was triggered, and a new entry appeared in the activity log."

6. **Go back to Dashboard** → "See how the pipeline updated in real-time. And the notification feed shows the stage transition."

7. **Click New Job** → "When a new component arrives, the security guard or technician creates a digital gate entry." Fill in the form. Submit. Show QR code generation.

8. **Point to blocked job** → "This job is blocked because parts are delayed. The system flagged it automatically — no one had to manually track this."

---

## File Structure

```
src/
├── main.jsx
├── App.jsx                    # Router setup
├── store/
│   └── useStore.js            # Zustand store with Immer middleware + mock data
├── data/
│   ├── mockJobs.js            # Pre-seeded job data (8-10 jobs)
│   └── constants.js           # STAGES, PHASES, component types, customers, branches
├── utils/
│   └── time.js                # dayjs relative timestamp helper
├── components/
│   ├── Layout/
│   │   ├── Sidebar.jsx
│   │   ├── TopBar.jsx
│   │   ├── AppLayout.jsx      # Sidebar + TopBar + Outlet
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
│   │   └── FormField.jsx      # Reusable form field components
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
    └── globals.css             # Tailwind directives + CSS custom properties
```

---

## What This Prototype Deliberately Skips

| Feature | Why skipped | What to say in demo |
|---------|-------------|---------------------|
| SAP integration | No backend | "Bi-directional SAP sync is built into the architecture — job hours, POs, and parts data flow automatically" |
| AI/ML predictions | Complex, needs data | "The AI layer predicts delays, suggests technician assignments, and forecasts parts demand — trained on your historical data" |
| Offline mode | PWA complexity | "Technicians can fill forms offline on the workshop floor — data syncs when connectivity returns" |
| Role-based access | Auth complexity | "Different views for technicians, planners, managers, and customers — each sees only what's relevant" |
| GMMCOAssist integration | External system | "Customer notifications route through GMMCOAssist — they see live status updates in their existing app" |
| Vendor repair tracking | Low demo impact | "Vendor repairs are tracked with digital gate passes, SLAs, and before/after evidence capture" |
| Full 16-step forms | Repetitive | "Each of the 16 stages has model-specific digital forms — we're showing the inspection form as a representative example" |

---

## Implementation Notes for Cursor/Claude Code

1. **Start with the store** — get mock data shape right first, everything renders from it
2. **Build Layout + Dashboard** — this is the hero screen
3. **Build Job Detail** — the deep-dive view
4. **Build Form** — the tablet experience
5. **Build Job Creation** — the QR moment
6. **Build All Jobs page** — filterable table view
7. **Polish** — framer-motion animations baked in throughout, notification toasts
8. **Seed more data** — make the dashboard look busy and real

Use `zustand` with Immer middleware for clean nested mutations:
```js
import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'

const useStore = create(immer((set) => ({
  jobs: [...mockJobs],
  advanceStage: (jobId) => set((state) => {
    const job = state.jobs.find(j => j.id === jobId);
    const current = job.stages.find(s => s.status === 'in-progress');
    current.status = 'completed';
    current.completedAt = new Date().toISOString();
    const next = job.stages.find(s => s.id === current.id + 1);
    if (next) {
      next.status = 'in-progress';
      next.startedAt = new Date().toISOString();
      job.currentStage = next.id;
    }
    // append audit log entry, push notification, etc.
  }),
})))
```