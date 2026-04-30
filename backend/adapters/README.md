# Provider Adapter Stubs

These files define how paid or partner integrations should be wrapped later. Keep the app code dependent on SafeDhaan interfaces, not directly on Cashfree, Razorpay, GST, PAN, bank, DigiLocker, GPS, or storage providers.

## Current Free Mode

The local backend uses mock behavior only:

- Escrow lock/release is simulated.
- KYC checks are documented but not called.
- Evidence upload stores metadata only.
- GPS checks accept provided distance/source fields.

## Production Rule

Real credentials must live in a secret manager or deployment environment variables. Never commit keys to GitHub.
