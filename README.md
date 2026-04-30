# SafeDhaan

SafeDhaan is a deployable working prototype for a B2B rice-trade safety platform. It models the full transaction lifecycle for rice millers, buyers, logistics partners, labs, and operations teams.

## Current Prototype Coverage

- Role-aware command center for miller, buyer, and ops views
- Buyer verification scores, KYC status, GST filing history, and trade limits
- Order creation with risk blocking for incomplete KYC or limit breaches
- Escrow-first transaction state machine
- No-escrow, no-dispatch enforcement
- GPS dispatch and delivery proof validation
- Camera-only proof and 200 m warehouse geofence checks
- Quality dispute freeze flow
- Lab outcomes for spec met, minor deviation, major deviation, and destroyed evidence
- Automatic payout, refund, cancellation, and blocked-state handling
- Persistent browser demo state through `localStorage`
- Audit trail for every operational action
- Installable PWA shell with offline cache after first load
- Miller savings calculator for payment-delay/default-loss comparison
- Pilot CRM for tracking first mills without paid software
- Printable/copyable protected order summary for sales and onboarding
- Hindi sales pitch helper for field visits
- First-run guided onboarding and in-app product guide
- Trust Kit that explains public-demo readiness and real-launch limitations
- Mobile-responsive UI and light/dark mode
- Netlify, Vercel, GitHub Pages, and static-host deployment support

## Run Locally

```powershell
python -m http.server 4173
```

Open:

```text
http://127.0.0.1:4173
```

Optional syntax check:

```powershell
npm run check
```

## Local Backend

The repo now includes a zero-cost local mock backend. It uses only Node.js built-in modules and demonstrates auth, roles, order APIs, escrow simulation, delivery proof checks, disputes, evidence metadata, and audit logs.

Run:

```powershell
npm run api
```

Health check:

```text
http://127.0.0.1:8080/health
```

## Deploy

This project is static and has no build step.

The current version costs nothing to run beyond whatever free hosting tier you choose. It does not require paid APIs or a backend yet.

### Netlify

Connect the GitHub repo and use:

- Build command: leave empty
- Publish directory: `.`

`netlify.toml` is already included.

### Vercel

Import the repo as a static project. `vercel.json` is already included.

### GitHub Pages

Use the `main` branch and root folder. `.nojekyll` is included.

## What Is Still Needed For Production

This prototype is intentionally deployable without paid APIs, but a real launch will need:

- Authentication and role-based access control
- Backend database for users, orders, audit logs, and evidence files
- Cashfree or Razorpay escrow/payment integration
- GST, PAN, bank verification, and DigiLocker KYC APIs
- Logistics GPS partner integration or driver mobile app
- Secure evidence upload storage
- NABL lab partner portal and report signing flow
- Legal terms, arbitration clauses, privacy policy, and DPDP consent flow
- Security testing, rate limiting, monitoring, and backup/restore process

## System Design Pack

Production planning has been added under `docs/`:

- [`docs/SYSTEM_DESIGN.md`](docs/SYSTEM_DESIGN.md): scalable architecture, service boundaries, edge cases, reliability, auditability
- [`docs/API_CONTRACT.md`](docs/API_CONTRACT.md): first backend API contract for auth, buyers, orders, escrow, logistics, disputes, and ops
- [`docs/DATA_MODEL.md`](docs/DATA_MODEL.md): PostgreSQL-oriented production data model
- [`docs/SECURITY_PRIVACY.md`](docs/SECURITY_PRIVACY.md): secret handling, RBAC, payment security, evidence security, DPDP readiness
- [`docs/DEPLOYMENT_PLAN.md`](docs/DEPLOYMENT_PLAN.md): static prototype deployment and production deployment path
- [`docs/ROADMAP.md`](docs/ROADMAP.md): phased path from prototype to real pilot
- [`docs/USER_GUIDE.md`](docs/USER_GUIDE.md): how millers, buyers, ops, and sales users should use the app
- [`docs/MARKET_LAUNCH_CHECKLIST.md`](docs/MARKET_LAUNCH_CHECKLIST.md): public demo, field pilot, and real transaction readiness checklist
- [`docs/GITHUB_PAGES_STEPS.md`](docs/GITHUB_PAGES_STEPS.md): exact steps to enable the free public deployed link
- [`docs/INTEGRATION_GUIDE.md`](docs/INTEGRATION_GUIDE.md): free mock integrations now and paid/partner integrations later
- [`docs/LEGAL_TEMPLATES.md`](docs/LEGAL_TEMPLATES.md): starter legal/privacy/consent text for lawyer review
- [`docs/SUPPORT_PLAYBOOK.md`](docs/SUPPORT_PLAYBOOK.md): free pilot support process and escalation plan
- [`docs/SECURITY_TESTING.md`](docs/SECURITY_TESTING.md): free checks now and pre-money security checklist

## Sensitive Information Policy

No real secrets should be committed to this repository. Use `.env.example` for placeholder names only, and keep real values in local `.env` files or a deployment secret manager.

The repo ignores `.env`, `.env.*`, private keys, credentials folders, and common generated artifacts.

For public demos, use masked phone numbers and sample company names. Keep real buyer, miller, bank, KYC, and payment information outside GitHub until a secure backend and access-control layer are live.

## Recommended Production Stack

- Frontend: React or Next.js
- Backend: Node.js/NestJS or Django
- Database: PostgreSQL
- File storage: S3-compatible bucket with signed URLs
- Payments: Cashfree and Razorpay escrow/payment aggregator APIs
- Hosting: Vercel or AWS for frontend, Render/Fly/AWS for API, managed PostgreSQL
