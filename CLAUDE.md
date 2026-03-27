# GmmcoWorkshop

GmmcoWorkshop — A frontend-only React demo prototype that transforms GMMCO's 16-step manual workshop repair process into a real-time digital platform for an evaluation pitch.

## Tech Stack
- Frontend: React + Vite (JSX)
- Styling: Tailwind CSS
- State: Zustand (single in-memory store, no backend)
- Routing: React Router
- Icons: Lucide React
- Charts: Recharts
- QR: react-qr-code
- Deploy: Static (Vite build), local dev for demo

## Workspaces
- /Planning — Specs, architecture, decisions
- /src — Application code
- /docs — Full UI spec (WorkshopSpec.md is the source of truth for page layouts)

## Routing
| Task | Go to | Read | Skills |
|------|-------|------|--------|
| Understand what to build | /docs | WorkshopSpec.md | — |
| Spec a feature | /Planning | CONTEXT.md | — |
| Write code | /src | CONTEXT.md | frontend-design |
| Deploy or debug | /ops | CONTEXT.md | — |

## Rules
- CONTEXT.md files are living documents. Always update the relevant CONTEXT.md when making decisions, adding features, changing patterns, or shifting priorities. Do this before finishing the task.
- `docs/WorkshopSpec.md` is the authoritative source for page layouts, mock data shapes, component specs, and the demo flow script. Read it before implementing any page.
- This is a demo prototype — no auth, no backend, no persistence. Keep it simple.
