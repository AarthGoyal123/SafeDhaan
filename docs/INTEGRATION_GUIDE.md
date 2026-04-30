# Integration Guide

This guide explains what can be done free now and what requires partner access later.

## Done For Free In This Repo

- Local backend API with demo auth and RBAC
- Mock escrow lifecycle
- Mock delivery proof validation
- Mock dispute freeze and release workflow
- PostgreSQL starter schema
- Security check script
- Legal/support/security documentation
- PWA frontend deployable on free static hosting

## Cashfree/Razorpay

What is prepared:

- API contract for escrow/payment intent
- Webhook rules
- Mock escrow-lock and release endpoints
- Environment placeholders

What you must do:

1. Create Cashfree/Razorpay business account.
2. Request payment/escrow or marketplace flow access.
3. Get sandbox credentials.
4. Add sandbox keys to deployment secrets, not GitHub.
5. Test `payment_intent`, webhook signature verification, reconciliation, release, refund.

## GST/PAN/Bank/KYC

What is prepared:

- Buyer risk model
- Verification API contract
- Environment placeholders
- Data model fields

What you must do:

1. Choose verification provider.
2. Get sandbox/API access.
3. Confirm legal consent language.
4. Add credentials to secret manager.
5. Replace mock checks with provider adapter calls.

## Evidence Uploads

What is prepared:

- Evidence table schema
- Evidence metadata endpoint behavior in local API
- Security/privacy rules

What you must do:

1. Create S3-compatible bucket.
2. Enable private bucket access only.
3. Generate signed upload/download URLs from backend.
4. Store file hashes and metadata.
5. Add retention and legal-hold rules.

## GPS/Driver Flow

What is prepared:

- Driver role
- Delivery-proof API
- Geofence and camera-source validation rules
- Frontend simulator

What you must do:

1. Decide between mobile web driver flow or native app.
2. Add browser geolocation and camera capture.
3. Store immutable delivery proof.
4. Integrate GPS partner only if live tracking is required.
