# SafeDhaan Deployment Plan

## Current Prototype

The current repo is a static working model. It can be deployed immediately to Netlify, Vercel, GitHub Pages, Cloudflare Pages, or any static host.

No secrets are required for the current prototype.

The current prototype includes an installable PWA manifest and service worker. After the first successful load, core screens can open again from the browser cache for field demos with weak connectivity.

## Environments

Use four environments:

- `local`: developer machine
- `preview`: every pull request
- `staging`: production-like test environment
- `production`: real users and real transactions

## Static Prototype Deployment

### Netlify

- Build command: empty
- Publish directory: `.`
- Config file: `netlify.toml`

### Vercel

- Framework preset: Other
- Build command: empty
- Output directory: `.`
- Config file: `vercel.json`

### GitHub Pages

- Branch: `main`
- Folder: root
- `.nojekyll` is included

## Free Deployment Recommendation

For zero cost, use GitHub Pages first. It is enough for demos, pilot conversations, investor links, and mobile PWA install testing. Move to Netlify or Vercel only if you want preview deployments and easier custom-domain workflows.

## Production Deployment Architecture

```mermaid
flowchart TB
  DNS[DNS] --> CDN[CDN/WAF]
  CDN --> Web[Next.js Frontend]
  CDN --> API[API Gateway]
  API --> App[Backend API]
  App --> DB[(Managed PostgreSQL)]
  App --> Redis[(Redis)]
  App --> Queue[(Queue)]
  App --> S3[(Evidence Storage)]
  Queue --> Workers[Background Workers]
  Workers --> Payments[Payment Providers]
  Workers --> KYC[KYC Providers]
  Workers --> Notify[Notifications]
  Workers --> GPS[GPS Providers]
```

## Recommended First Production Setup

- Frontend: Vercel or Cloudflare Pages
- API: Render, Fly.io, Railway, or AWS ECS
- Database: Neon, Supabase, RDS, or Render PostgreSQL
- Redis: Upstash or managed Redis
- Storage: AWS S3 in India region
- Queue: managed Redis queue for pilot, SQS for scale
- Secrets: provider secret manager, never files

## CI/CD

Checks on every pull request:

- JavaScript/TypeScript lint
- Unit tests
- API contract tests
- Security audit
- Secret scanning
- Build check

Production deploy:

1. Merge to `main`.
2. Deploy to staging.
3. Run smoke tests.
4. Approve production deploy.
5. Run post-deploy health checks.

## Monitoring

Minimum dashboards:

- API latency and error rate
- Webhook failures
- Escrow stuck states
- Dispatch blocked states
- Dispute SLA breaches
- Evidence upload failures
- Login failures
- Database CPU, memory, disk, and connection pool

## Backup and Recovery

- PostgreSQL point-in-time recovery
- Daily backup restore test in staging
- Object storage versioning for evidence
- Separate audit log backup
- Documented recovery time objective and recovery point objective

Suggested targets:

- RPO: 15 minutes for transaction data
- RTO: 4 hours for pilot, 1 hour after scale

## Release Safety

- Use feature flags for payment provider changes.
- Never deploy escrow release logic on Friday night or before bank holidays.
- Maintain manual ops fallback for stuck transactions.
- Keep old provider adapters available until reconciliation is complete.

## Domain Plan

Suggested domains:

- `app.safedhaan.com`: production app
- `api.safedhaan.com`: production API
- `staging.safedhaan.com`: staging frontend
- `status.safedhaan.com`: public status page

Do not put API keys, database URLs, or provider credentials in DNS records, frontend code, README files, screenshots, or public issue comments.
