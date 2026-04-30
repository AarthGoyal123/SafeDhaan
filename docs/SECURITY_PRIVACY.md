# SafeDhaan Security and Privacy Plan

SafeDhaan handles high-value commercial transactions, payment status, KYC checks, location proof, and dispute evidence. Treat the platform as fintech-grade infrastructure from the beginning.

## Non-Negotiables

- Never commit secrets to GitHub.
- Never log full PAN, Aadhaar, bank account numbers, OTPs, access tokens, or payment secrets.
- Never store escrow funds directly in SafeDhaan accounts unless the legal and RBI model explicitly permits it.
- Always use licensed payment/escrow partners for money movement.
- Always maintain an immutable audit trail for money, evidence, and manual override actions.

## Secret Handling

Use environment variables locally and a secret manager in deployment.

Recommended:

- AWS Secrets Manager or SSM Parameter Store
- Vercel/Netlify encrypted environment variables for static/frontend config
- GitHub Actions secrets for CI/CD

Rules:

- `.env` and `.env.*` are ignored.
- `.env.example` contains placeholders only.
- Rotate any key immediately if it was ever pasted into chat, GitHub, logs, screenshots, or a public ticket.
- Use separate keys for development, staging, and production.
- Use least-privilege API keys for each provider.

## Authentication

Pilot:

- Phone OTP login
- Role-based access control
- Session expiry
- Admin-only manual user creation

Production:

- MFA for ops, finance, and admin roles
- Device/session management
- Refresh token rotation
- Suspicious login alerts
- IP/device fingerprinting for finance actions

## Authorization

Use server-side RBAC on every endpoint. Frontend role checks are only UX helpers.

Critical permissions:

- Only buyer roles can create buyer-side orders.
- Only miller roles can accept dispatch obligations.
- Only finance/system actors can trigger release/refund.
- Only lab users assigned to a case can upload lab reports.
- Ops overrides require elevated approval and audit logs.

## Data Protection

- TLS everywhere.
- Encrypt database disks.
- Encrypt sensitive fields at application level or in a PII vault.
- Use signed URLs for evidence upload/download.
- Store file hashes for tamper detection.
- Mask sensitive identifiers in UI and API responses.
- Separate production data from staging and development.

## Payment Security

- Verify webhook signatures before processing.
- Deduplicate webhook events by provider event ID.
- Reconcile expected and received amount before escrow state changes.
- Never trust frontend payment status.
- Require idempotency keys for release and refund.
- Keep append-only ledger entries.

## Evidence Security

- Driver delivery photo must be captured in app, not uploaded from gallery.
- Store GPS coordinates, timestamp, device metadata, and file hash.
- Validate geofence server-side.
- Keep original evidence immutable.
- Any edited/annotated copy must reference the original file.

## Privacy and DPDP Readiness

- Collect clear consent for KYC, GPS, evidence, and notifications.
- Show purpose for each data collection step.
- Provide data correction and deletion request process where legally allowed.
- Keep retention schedule documented.
- Appoint a data protection owner before pilot launch.

## Threat Model

| Threat | Control |
| --- | --- |
| Buyer places large order with weak KYC | Score-based limits and risk holds |
| Miller ships before payment | Dispatch endpoint requires locked escrow |
| Fake payment screenshot | Payment status comes only from provider webhook and reconciliation |
| Fake delivery photo | Camera-only capture, geofence, timestamp, hash |
| Buyer destroys sample evidence | Dispute rule resolves in miller favor |
| Lab uploads false report | Random lab assignment, signed report, second-lab appeal, lab reliability scoring |
| Duplicate webhook releases money twice | Idempotency and ledger constraints |
| Ops misuse | RBAC, MFA, approvals, audit logs |
| Secret leak | `.gitignore`, secret manager, rotation process |

## Security Checklist Before Real Pilot

- Complete dependency and static analysis checks.
- Add rate limits for auth and payment endpoints.
- Add WAF or managed edge protection.
- Add database backups and restore drill.
- Add centralized logs with redaction.
- Add monitoring for failed webhooks and stuck escrows.
- Add incident response contacts.
- Perform third-party security review before handling real money.
