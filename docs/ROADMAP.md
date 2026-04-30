# SafeDhaan Roadmap

## Phase 0: Current Static Working Model

Status: Done in this repository.

- End-to-end frontend transaction simulation
- Buyer scoring and risk blocking
- Escrow lifecycle simulation
- GPS proof validation simulation
- Dispute and lab outcome simulation
- Ops edge-case view
- Static deployment configuration

## Phase 1: MVP Backend

Goal: Replace `localStorage` demo state with a real backend.

Deliverables:

- Auth with OTP login
- PostgreSQL schema and migrations
- Orders API
- Buyer risk profile API
- Audit log
- Role-based access control
- Basic ops admin view
- Staging deployment

Recommended duration: 3-5 weeks.

## Phase 2: Escrow and Verification Integrations

Goal: Real protected transactions with provider sandbox keys.

Deliverables:

- Cashfree or Razorpay sandbox integration
- Payment webhooks and reconciliation
- GST, PAN, and bank verification adapters
- Idempotency keys
- Ledger table
- Stuck payment monitor

Recommended duration: 4-6 weeks.

## Phase 3: Logistics and Evidence

Goal: Reliable proof of dispatch and delivery.

Deliverables:

- Driver mobile web/app flow
- Camera-only delivery proof
- GPS and geofence validation
- Evidence upload to object storage
- Signed URLs
- Delivery audit trail

Recommended duration: 4-6 weeks.

## Phase 4: Disputes and Labs

Goal: Structured dispute handling with lab reports.

Deliverables:

- Dispute window automation
- Lab assignment
- Lab portal
- Signed report upload
- Deduction algorithm
- Arbitration handoff
- SLA monitor

Recommended duration: 5-7 weeks.

## Phase 5: Pilot Launch

Goal: Controlled pilot with real users and limited transaction values.

Deliverables:

- 3 buyers onboarded
- 20 mills onboarded
- Real escrow test transaction
- Support playbook
- Security review
- Legal terms and consent flow
- Daily reconciliation process

Recommended duration: 4 weeks.

## What I Need From You Next

To move from prototype to deployable MVP, decide:

- Preferred backend stack: Node/NestJS or Django
- Preferred hosting: Vercel plus Render, or AWS
- Payment partner priority: Cashfree first, Razorpay first, or both
- KYC provider access: which APIs you can get
- Domain name: whether `safedhaan.com` or another domain is available
- Pilot geography: Karnal only or Haryana-wide
- First real user roles: miller-only first, or buyer and miller together
- Whether you want a real backend scaffold in this repo next
