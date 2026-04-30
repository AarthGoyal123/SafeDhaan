# SafeDhaan API Contract

This is the first production API shape. It is intentionally provider-neutral so Cashfree, Razorpay, logistics vendors, and KYC vendors can be swapped behind service adapters.

## API Principles

- JSON over HTTPS.
- All mutating requests require `Idempotency-Key`.
- All authenticated requests require a bearer token.
- Never return secrets, full KYC documents, or full bank account numbers.
- Use opaque IDs instead of sequential database IDs in public APIs.
- All timestamps are ISO 8601 UTC.

## Common Response

```json
{
  "data": {},
  "requestId": "req_01HT...",
  "errors": []
}
```

## Error Shape

```json
{
  "data": null,
  "requestId": "req_01HT...",
  "errors": [
    {
      "code": "ESCROW_REQUIRED",
      "message": "Escrow must be locked before dispatch.",
      "field": null
    }
  ]
}
```

## Auth

### `POST /v1/auth/otp/request`

Request:

```json
{
  "phone": "+91XXXXXXXXXX",
  "purpose": "login"
}
```

### `POST /v1/auth/otp/verify`

Request:

```json
{
  "phone": "+91XXXXXXXXXX",
  "otp": "123456"
}
```

Response:

```json
{
  "data": {
    "accessToken": "redacted",
    "refreshToken": "redacted",
    "user": {
      "id": "usr_...",
      "role": "miller_owner",
      "organizationId": "org_..."
    }
  },
  "requestId": "req_...",
  "errors": []
}
```

## Buyers

### `POST /v1/buyers`

Creates buyer organization draft.

Required role: `buyer_admin` or `ops_agent`

### `POST /v1/buyers/{buyerId}/verification/start`

Starts GST, PAN, bank, and optional DigiLocker checks.

### `GET /v1/buyers/{buyerId}/risk-profile`

Response:

```json
{
  "data": {
    "buyerId": "buyer_...",
    "score": 742,
    "status": "verified",
    "orderLimit": 3500000,
    "checks": {
      "gst": "active",
      "pan": "verified",
      "bank": "verified",
      "digilocker": "not_requested"
    },
    "riskFlags": []
  },
  "requestId": "req_...",
  "errors": []
}
```

## Orders

### `POST /v1/orders`

Required role: `buyer_admin`, `buyer_operator`, `ops_agent`

Headers:

```text
Idempotency-Key: unique-client-key
```

Request:

```json
{
  "buyerId": "buyer_...",
  "millerId": "miller_...",
  "grade": "1121 Basmati Steam",
  "quantityTonnes": 30,
  "pricePerTonne": 55000,
  "specifications": {
    "brokenGrainMaxPercent": 4,
    "moistureMaxPercent": 12,
    "variety": "1121"
  },
  "deliveryAddressId": "addr_..."
}
```

Response status states:

- `draft`
- `blocked_by_risk`
- `awaiting_miller_acceptance`
- `awaiting_escrow`
- `escrow_locked`
- `in_transit`
- `delivered`
- `in_dispute`
- `released`
- `refunded`
- `cancelled`

### `POST /v1/orders/{orderId}/accept`

Required role: `miller_owner`, `miller_manager`

### `POST /v1/orders/{orderId}/cancel`

Allowed only before escrow is locked unless handled by ops workflow.

## Escrow

### `POST /v1/orders/{orderId}/escrow/payment-intent`

Creates provider payment intent after order acceptance.

### `POST /v1/webhooks/payments/{provider}`

Webhook endpoint for payment providers.

Rules:

- Verify signature.
- Store raw event.
- Deduplicate by provider event ID.
- Reconcile amount before changing state.
- Do not release funds from webhook alone unless release rules are already satisfied.

### `POST /v1/orders/{orderId}/escrow/release`

Required role: `finance_ops` or automated system actor.

Preconditions:

- Escrow locked or frozen.
- Delivery accepted.
- Dispute window expired, or dispute resolved.

### `POST /v1/orders/{orderId}/escrow/refund`

Required role: `finance_ops`.

## Logistics

### `POST /v1/orders/{orderId}/dispatch`

Required role: `miller_owner`, `miller_manager`, `ops_agent`

Preconditions:

- Escrow locked.
- Buyer and miller active.
- No risk hold.

### `POST /v1/orders/{orderId}/delivery-proof`

Required role: `driver`

Request:

```json
{
  "gps": {
    "lat": 28.6139,
    "lng": 77.209,
    "accuracyMeters": 20
  },
  "capturedAt": "2026-04-30T10:00:00Z",
  "photoObjectKey": "evidence/order_.../delivery.jpg",
  "photoSource": "camera",
  "vehicleNumber": "HR-45-8872"
}
```

Validation:

- `photoSource` must be `camera`.
- GPS must be inside configured warehouse geofence.
- Timestamp must match trip window.
- Evidence hash must match uploaded object.

## Disputes

### `POST /v1/orders/{orderId}/disputes`

Required role: `buyer_admin`, `buyer_operator`

Preconditions:

- Delivery accepted.
- Dispute window still open.
- Escrow not released.

### `POST /v1/disputes/{disputeId}/lab-assignment`

Required role: `ops_agent`

### `POST /v1/disputes/{disputeId}/lab-report`

Required role: `lab_agent`

Request:

```json
{
  "reportObjectKey": "evidence/dispute_.../report.pdf",
  "result": "spec_met",
  "measurements": {
    "brokenGrainPercent": 3.7,
    "moisturePercent": 11.4
  },
  "signedBy": "lab_user_..."
}
```

Allowed results:

- `spec_met`
- `minor_deviation`
- `major_deviation`
- `wrong_variety`
- `inconclusive`
- `evidence_destroyed`

## Ops

### `POST /v1/ops/orders/{orderId}/hold`

Creates manual hold with reason code.

### `POST /v1/ops/orders/{orderId}/override`

Requires elevated approval. Every override writes an audit entry.

## Webhook Security

- Verify provider signature before parsing business fields.
- Reject replayed timestamps.
- Store raw body hash.
- Deduplicate provider event ID.
- Process asynchronously after returning 2xx where possible.
