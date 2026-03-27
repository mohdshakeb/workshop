# Planning Context — GmmcoWorkshop

## What Is GmmcoWorkshop

A frontend-only React demo prototype for GMMCO's evaluation team. It transforms their 16-step manual workshop repair process into a clean, real-time digital platform. No backend — all state is mock/in-memory. The goal is to make evaluators feel "your chaos is now organized" within the first 30 seconds of the demo.

## Tech Stack

- **Framework:** React + Vite (JSX)
- **Target:** Desktop-first (1280px+), secondary tablet landscape (1024px). No mobile.
- **Storage:** In-memory zustand store with pre-seeded mock data. No persistence needed.
- **Styling:** Tailwind CSS
- **Routing:** React Router
- **Icons:** Lucide React
- **Charts:** Recharts
- **State:** Zustand with Immer middleware (single store, clean nested mutations)
- **QR:** react-qr-code
- **Animation:** framer-motion (card transitions, tab fades, notification slide-ins, toast animations)
- **Time:** dayjs + relativeTime plugin ("2h ago" formatting)

## Current Priorities

1. Get the zustand store + mock data shape right first — everything renders from it
2. Build Layout + Dashboard — hero screen, first thing evaluators see
3. Build Job Detail — the deep-dive view
4. Build Inspection Form — the tablet floor experience
5. Build Job Creation (Gate Entry) — the QR moment
6. Build All Jobs page — filterable/sortable table view

## Architectural Principles

- **Mock-first, no backend:** All data lives in a single zustand store. Actions (advanceStage, createJob) mutate in-memory state only.
- **Demo-optimized:** Every screen is built to support the presentation script in WorkshopSpec.md. Order of implementation follows the demo flow.
- **Industrial aesthetic, not startup SaaS:** Dark sidebar + light content area, data-dense, enterprise control-room feel.
- **Tablet-safe forms:** Form touch targets ≥44px, high contrast — technicians use these on the workshop floor.
- **Skips deliberately:** Auth, offline mode, SAP integration, AI layer — all out of scope. See WorkshopSpec.md "What This Prototype Deliberately Skips" for scripted answers.

## MVP Features

1. **Workshop Command Center (Dashboard)** — KPI strip, phase-grouped pipeline (5 columns, 14 stages nested), notification drawer
2. **Job Detail View** — stage progress bar, timeline/audit trail tab, forms tab, parts tab, docs tab, QR code
3. **Digital Inspection Form** — tablet-first checklist with checkboxes, dropdowns, photo placeholders, sign-off
4. **Gate Entry / Job Creation** — register new component, auto-TAT estimate, QR code generation on submit
5. **All Jobs List** — sortable table with phase/SLA filter pills, search integration

## User Flow

```
Demo start → Dashboard (KPIs + pipeline)
  → Click mid-stage job → Job Detail (stage bar + parts)
    → Activity Log tab (audit trail, field corrections)
    → Forms tab → Fill inspection checklist → Submit → Stage advances
  → Back to Dashboard (pipeline updated, notification appears)
  → New Job → Gate Entry form → Submit → QR code generated
  → Point to blocked job (parts delay, system-flagged)
```

## Architecture Decisions

### 2026-03-26 — Single Zustand Store
**Decision:** All mock data and actions live in one zustand store (`src/store/useStore.js`). No Context API, no prop drilling.
**Rationale:** Simplest path for a demo. Zustand has no boilerplate and any component can read/write state without lifting state up.

### 2026-03-26 — Vite + JSX (not TypeScript)
**Decision:** Plain JSX, not TSX.
**Rationale:** Faster to scaffold a demo; no type overhead. The prototype is not production code.

### 2026-03-26 — Frontend-Only, No Backend
**Decision:** Zero backend, zero persistence.
**Rationale:** This is a pitch prototype. Scripted responses handle all "what about X" questions from evaluators (see WorkshopSpec.md).

### 2026-03-26 — Design Language
**Decision:** Navy `#0F172A` sidebar, `#F8FAFC` background, signal orange `#F97316` accent. DM Sans headings, IBM Plex Sans body, JetBrains Mono for KPIs/timestamps. Card radius ≤8px.
**Rationale:** "Industrial-precision meets modern dashboard" — must feel enterprise-grade, not consumer SaaS.

### 2026-03-26 — Phase-Grouped Pipeline (Not 14-Column Kanban)
**Decision:** Group the 14 stages into 5 phase columns (Intake, Assessment, Planning & Parts, Execution, Delivery) with stages nested as sub-sections within each phase.
**Rationale:** 14 individual columns at 1280px = ~74px per column, too narrow for readable job cards. Phase grouping fits at 1280px without horizontal scrolling, communicates the workflow better, and delivers the "chaos → organized" first impression.

### 2026-03-26 — Notification Drawer (Not Fixed Panel)
**Decision:** Notifications live in a slide-out drawer triggered by the bell icon in TopBar, not a permanently visible right panel.
**Rationale:** A fixed panel eats ~280px of horizontal space permanently. The pipeline board needs that space. A drawer is more modern and keeps the dashboard focused.

### 2026-03-26 — Immer Middleware for Zustand
**Decision:** Use `zustand/middleware/immer` for all store actions.
**Rationale:** The data model is deeply nested (jobs → stages → formData, jobs → auditLog[]). Without Immer, every update requires verbose spread operators 3-4 levels deep. Immer allows direct mutation syntax with no new dependency (built into zustand).

### 2026-03-26 — framer-motion for Animations
**Decision:** Add framer-motion from day one, not as a polish pass.
**Rationale:** For a demo prototype, animations are the product — they sell "real software" vs. "wireframe." Building with framer-motion from the start means layout animations on job cards, tab cross-fades, and notification slide-ins are built-in, not bolted on.
