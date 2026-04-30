# Security Testing Checklist

## Free Checks Added

Run:

```powershell
npm run check
```

This performs:

- Frontend JavaScript syntax check
- Backend JavaScript syntax check
- Repository scan for obvious committed secrets
- Old-branding and broken-encoding scan

## Manual Checks Before Public Demo

- Open app in mobile browser.
- Confirm no real private data is visible.
- Confirm first-run onboarding warns users not to enter sensitive data.
- Confirm Trust Kit says escrow is simulated.
- Confirm `.env` is not committed.
- Confirm GitHub repo has no secrets in commit history.

## Checks Before Real Payments

- Webhook signature verification.
- Idempotency on payment events.
- Duplicate webhook tests.
- Partial payment tests.
- Refund/release authorization tests.
- RBAC tests for every role.
- Evidence upload access-control tests.
- Rate limiting on auth and payment endpoints.
- Database backup and restore drill.
- Third-party security review.

## Free Tools You Can Use Later

- GitHub secret scanning alerts
- npm audit if dependencies are added
- OWASP ZAP baseline scan against staging
- Browser Lighthouse for PWA/accessibility/performance
- Manual API tests with curl/Postman
