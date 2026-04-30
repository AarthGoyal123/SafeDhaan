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
node --check app.js
```

## Deploy

This project is static and has no build step.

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

## Recommended Production Stack

- Frontend: React or Next.js
- Backend: Node.js/NestJS or Django
- Database: PostgreSQL
- File storage: S3-compatible bucket with signed URLs
- Payments: Cashfree and Razorpay escrow/payment aggregator APIs
- Hosting: Vercel or AWS for frontend, Render/Fly/AWS for API, managed PostgreSQL
