# Operations Context — GmmcoWorkshop

## Infrastructure

- **Platform:** Local dev only (Vite dev server). No deployment target defined yet.
- **Build system:** Vite
- **CI/CD:** None — this is a demo prototype
- **Signing:** N/A

## Deploy Process

### Development
1. `npm install` — install dependencies
2. `npm run dev` — start Vite dev server (typically http://localhost:5173)
3. Open in Chrome at 1280px+ width for the intended demo experience

### Demo Presentation
- Run `npm run dev` before the meeting
- Open to Dashboard (`/`) — this is the first screen evaluators see
- Follow the demo flow script in `docs/WorksopSpec.md` → "Demo Flow Script"

### Release Build
1. `npm run build` — outputs to `dist/`
2. `npm run preview` — serve the production build locally to verify
3. Can be hosted as a static site (Vercel, Netlify, or any static host) if needed

### Pre-release Checklist
- All 4 pages load without errors
- Dashboard pipeline shows 8-10 pre-seeded jobs across stages
- Stage advance (Complete Stage button) works and updates pipeline
- QR code renders on job detail and after gate entry creation
- Notification feed populates and notifications are clickable
- Forms tab shows active form for current stage

## Runbook Conventions

- Runbooks go in `ops/runbooks/`
- Each runbook covers one operational task
- Format: numbered steps, no ambiguity, copy-pasteable commands
- Include "Verify" step at the end of every runbook

## Monitoring

- N/A for this prototype

## Skills

- No ops-specific skills needed for this prototype
