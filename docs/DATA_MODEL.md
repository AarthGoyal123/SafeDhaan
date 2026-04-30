# SafeDhaan Data Model

This is a production-oriented PostgreSQL model. It keeps payment, KYC, evidence, and audit data separated so access can be controlled tightly.

## Main Entities

```mermaid
erDiagram
  ORGANIZATION ||--o{ USER : has
  ORGANIZATION ||--o{ ORDER : participates
  BUYER_PROFILE ||--|| ORGANIZATION : describes
  MILLER_PROFILE ||--|| ORGANIZATION : describes
  ORDER ||--|| ESCROW_ACCOUNTING : has
  ORDER ||--o{ DELIVERY_EVENT : has
  ORDER ||--o{ EVIDENCE_FILE : has
  ORDER ||--o{ DISPUTE : may_have
  DISPUTE ||--o{ LAB_REPORT : has
  ORDER ||--o{ AUDIT_EVENT : writes
  USER ||--o{ AUDIT_EVENT : performs
```

## Tables

### `organizations`

- `id`
- `type`: `miller`, `buyer`, `logistics_partner`, `lab`, `internal`
- `legal_name`
- `display_name`
- `status`: `draft`, `active`, `suspended`, `closed`
- `created_at`
- `updated_at`

### `users`

- `id`
- `organization_id`
- `role`
- `phone_hash`
- `email_hash`
- `status`
- `last_login_at`
- `created_at`
- `updated_at`

Never store plaintext phone/email in ordinary application tables if not required. Store encrypted values in a separate PII vault table or managed identity provider.

### `buyer_profiles`

- `organization_id`
- `score`
- `order_limit_paise`
- `gst_status`
- `pan_status`
- `bank_status`
- `digilocker_status`
- `gst_filings_last_12_months`
- `completed_orders`
- `dispute_count`
- `risk_status`
- `last_verified_at`

### `orders`

- `id`
- `buyer_org_id`
- `miller_org_id`
- `status`
- `grade`
- `quantity_tonnes`
- `price_per_tonne_paise`
- `total_amount_paise`
- `specifications_json`
- `delivery_address_id`
- `risk_hold_reason`
- `accepted_at`
- `expires_at`
- `created_at`
- `updated_at`

### `escrow_accounting`

- `id`
- `order_id`
- `provider`
- `provider_reference`
- `status`: `not_started`, `intent_created`, `partially_paid`, `locked`, `frozen`, `released`, `refunded`, `failed`
- `expected_amount_paise`
- `received_amount_paise`
- `released_amount_paise`
- `refunded_amount_paise`
- `fee_amount_paise`
- `last_reconciled_at`
- `created_at`
- `updated_at`

### `payment_events`

- `id`
- `provider`
- `provider_event_id`
- `event_type`
- `raw_body_hash`
- `signature_valid`
- `processed_at`
- `created_at`

Unique key: `(provider, provider_event_id)`.

### `delivery_events`

- `id`
- `order_id`
- `driver_user_id`
- `vehicle_number`
- `status`
- `lat`
- `lng`
- `accuracy_meters`
- `distance_from_warehouse_meters`
- `photo_source`
- `captured_at`
- `validation_result`
- `created_at`

### `evidence_files`

- `id`
- `order_id`
- `dispute_id`
- `type`: `loading_photo`, `delivery_photo`, `lab_report`, `invoice`, `contract`
- `object_key`
- `sha256_hash`
- `uploaded_by`
- `visibility`
- `retention_until`
- `created_at`

### `disputes`

- `id`
- `order_id`
- `raised_by_user_id`
- `status`: `open`, `lab_assigned`, `report_received`, `resolved`, `appealed`
- `reason`
- `buyer_claim_json`
- `miller_response`
- `lab_due_at`
- `resolved_at`
- `created_at`
- `updated_at`

### `lab_reports`

- `id`
- `dispute_id`
- `lab_org_id`
- `result`
- `measurements_json`
- `report_file_id`
- `signed_by_user_id`
- `created_at`

### `audit_events`

- `id`
- `actor_user_id`
- `actor_type`: `user`, `system`, `provider_webhook`
- `entity_type`
- `entity_id`
- `action`
- `before_hash`
- `after_hash`
- `metadata_json`
- `created_at`

Partition by month once volume grows.

## Sensitive Data Strategy

- Keep KYC documents in object storage, not database rows.
- Store hashes and metadata in PostgreSQL.
- Encrypt PII fields with application-level encryption or a managed vault.
- Mask account numbers, PAN, Aadhaar, phone, and email in all UI and API responses.
- Give ops temporary signed URLs instead of direct bucket access.
- Use short-lived tokens for evidence download.

## Indexes

- `orders(status, created_at)`
- `orders(buyer_org_id, created_at)`
- `orders(miller_org_id, created_at)`
- `escrow_accounting(order_id)`
- `payment_events(provider, provider_event_id)` unique
- `delivery_events(order_id, captured_at)`
- `disputes(order_id, status)`
- `audit_events(entity_type, entity_id, created_at)`

## Retention

- Audit events: 7 years
- Payment events: 7 years
- KYC verification metadata: as legally required
- Evidence files: 7 years or active legal hold
- OTP/session logs: 90 days unless security incident requires longer retention
