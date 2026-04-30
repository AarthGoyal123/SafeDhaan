# SafeDhaan System Design

## Goal

SafeDhaan must make high-value rice trades safer by verifying buyers, locking money before dispatch, tracking delivery, and resolving quality disputes with independent lab evidence. The system should scale from a Karnal pilot to multi-state operations without rewriting the product.

## Core Requirements

- Buyers cannot place unrestricted orders until KYC, GST, PAN, and bank checks pass.
- Millers cannot dispatch unless escrow is locked.
- Delivery confirmation requires GPS plus camera-only geo-tagged proof.
- Buyer disputes must be raised inside the allowed window.
- Escrow freezes during disputes and releases only after rules are satisfied.
- All money movement and evidence decisions must be auditable.
- Sensitive user, bank, KYC, and payment data must stay encrypted and access-controlled.

## Architecture

```mermaid
flowchart LR
  Web[Web App] --> API[API Gateway]
  Driver[Driver App] --> API
  Lab[Lab Portal] --> API
  API --> Auth[Auth Service]
  API --> Orders[Order Service]
  API --> Risk[Verification & Risk Service]
  API --> Escrow[Escrow Service]
  API --> Logistics[Logistics Service]
  API --> Disputes[Dispute Service]
  API --> Evidence[Evidence Service]
  Orders --> DB[(PostgreSQL)]
  Risk --> DB
  Escrow --> DB
  Logistics --> DB
  Disputes --> DB
  Evidence --> Store[(Object Storage)]
  Escrow --> Payments[Cashfree/Razorpay]
  Risk --> Verify[GST/PAN/Bank/DigiLocker APIs]
  Logistics --> GPS[GPS Partner APIs]
  Disputes --> Queue[(Event Queue)]
  Escrow --> Queue
  Logistics --> Queue
  Queue --> Notifications[SMS/WhatsApp/Email]
  Queue --> Audit[Audit Log Worker]
```

## Recommended Production Stack

- Frontend: Next.js with TypeScript
- Driver app: React Native or Flutter
- Backend: NestJS with TypeScript or Django REST Framework
- Database: PostgreSQL
- Cache and job locks: Redis
- Queue: BullMQ, SQS, or RabbitMQ
- Evidence storage: S3-compatible bucket with signed URLs
- Search and analytics: OpenSearch or PostgreSQL full-text search at first
- Observability: OpenTelemetry, Sentry, structured logs
- Hosting: AWS Mumbai region or equivalent India-region cloud

## Service Boundaries

### Auth Service

Handles users, roles, sessions, passwordless login, MFA, device binding, and access tokens.

Roles:

- `miller_owner`
- `miller_manager`
- `buyer_admin`
- `buyer_operator`
- `driver`
- `lab_agent`
- `ops_agent`
- `finance_ops`
- `admin`

### Verification & Risk Service

Owns buyer score, KYC status, GST filing regularity, PAN status, bank verification, order limits, risk holds, and manual review triggers.

### Order Service

Owns order creation, specifications, pricing, parties, contract state, and lifecycle transitions.

### Escrow Service

Owns payment intent, escrow status, release/refund/freeze decisions, payment provider webhooks, reconciliation, and ledger entries.

### Logistics Service

Owns transporter assignment, GPS session, route status, geofence checks, delivery proof, driver evidence, and arrival confirmation.

### Evidence Service

Owns signed upload URLs, file metadata, hashes, retention, chain of custody, and access policies.

### Dispute Service

Owns dispute window checks, lab assignment, sample status, report upload, outcome rules, deduction calculations, and arbitration handoff.

### Notification Service

Owns SMS, WhatsApp, email, push notifications, escalation timers, and SLA reminders.

## Data Flow: Happy Path

```mermaid
sequenceDiagram
  participant Buyer
  participant SafeDhaan
  participant Escrow
  participant Miller
  participant Driver
  participant Ops

  Buyer->>SafeDhaan: Create order
  SafeDhaan->>SafeDhaan: Verify buyer score and limits
  Miller->>SafeDhaan: Accept order
  SafeDhaan->>Escrow: Create escrow payment request
  Buyer->>Escrow: Deposit funds
  Escrow->>SafeDhaan: Webhook funds locked
  SafeDhaan->>Miller: Dispatch enabled
  Driver->>SafeDhaan: GPS tracking and loading proof
  Driver->>SafeDhaan: Geo-tagged delivery photo
  SafeDhaan->>SafeDhaan: Start dispute window
  SafeDhaan->>Escrow: Release funds after window
  SafeDhaan->>Ops: Audit entry and reconciliation
```

## Data Flow: Dispute Path

```mermaid
sequenceDiagram
  participant Buyer
  participant SafeDhaan
  participant Escrow
  participant Lab
  participant Miller

  Buyer->>SafeDhaan: Raise quality dispute inside window
  SafeDhaan->>Escrow: Freeze escrow
  SafeDhaan->>Lab: Assign lab case
  Lab->>SafeDhaan: Upload signed report
  SafeDhaan->>SafeDhaan: Apply dispute rules
  SafeDhaan->>Escrow: Release/refund by result
  SafeDhaan->>Buyer: Outcome notice
  SafeDhaan->>Miller: Outcome notice
```

## Scaling Plan

### Pilot

- Single region: Haryana
- Monolith backend with clear modules
- PostgreSQL primary database
- S3 evidence bucket
- Manual ops override panel

### State Expansion

- Add queue workers for payment webhooks, notifications, lab assignment, and reconciliation
- Add read replicas for dashboards
- Add audit event table partitioning by month
- Separate object storage buckets by environment

### National Scale

- Split high-risk modules into services: payments, logistics, evidence, disputes
- Use event-driven architecture for escrow, delivery, and dispute workflows
- Add regional data partitioning if required
- Introduce fraud scoring, anomaly detection, and lab/transporter reliability scoring

## Reliability Targets

- API uptime: 99.9% for pilot, 99.95% after Series A
- Escrow webhook processing: under 60 seconds p95
- Delivery proof validation: under 10 seconds p95
- Dispute creation: under 5 seconds p95
- Evidence file durability: 99.999999999% if using S3-class storage

## Critical Edge Cases

- Buyer refuses escrow: order expires, no dispatch.
- Payment provider webhook delayed: poll provider and keep order in pending state.
- Provider outage: route new payments to backup provider, keep existing ledger immutable.
- Platform outage: pause automated release timers until recovery.
- Driver uploads gallery photo: reject proof.
- Delivery proof outside geofence: route to ops review.
- Buyer opens all bags before lab sampling: dispute favors miller.
- Lab misses SLA: assign second lab or ops escalation.
- Duplicate webhook: process idempotently using provider event ID.
- Partial payment: keep order blocked until full escrow plus fees are received.
- Refund requested after release: block automatic refund and route to legal/ops.

## Idempotency

Every write endpoint that changes order, escrow, evidence, or dispute state should require an idempotency key. Store keys with request hash, response hash, user ID, and expiration.

## Auditability

Create an append-only audit log for:

- Login and role changes
- KYC changes
- Order state transitions
- Payment webhook events
- Escrow release/refund/freeze
- GPS proof upload and validation result
- Lab assignment and report upload
- Manual ops override

Audit entries must include actor, action, entity, timestamp, IP/device metadata where appropriate, and before/after state hashes.
