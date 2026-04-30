# SafeDhaan Local Backend

This is a zero-cost local mock backend using only Node.js built-in modules. It is not a production server, but it gives the project working API flows for auth, RBAC, orders, escrow simulation, delivery proof validation, disputes, evidence metadata, and audit logs.

## Run

```powershell
npm run api
```

Health check:

```text
http://127.0.0.1:8080/health
```

## Demo Users

Use OTP `123456` after requesting OTP.

| Role | Phone |
| --- | --- |
| founder | `9000000000` |
| miller | `9111111111` |
| buyer | `9222222222` |
| ops | `9333333333` |

## Example Flow

1. `POST /v1/auth/otp/request`
2. `POST /v1/auth/otp/verify`
3. Use `accessToken` as `Authorization: Bearer <token>`
4. `GET /v1/orders`
5. `POST /v1/orders/{id}/escrow-lock`
6. `POST /v1/orders/{id}/dispatch`
7. `POST /v1/orders/{id}/delivery-proof`
8. `POST /v1/orders/{id}/release`

## Important

- Tokens are demo-only and not secure.
- Data is in memory and resets when the server restarts.
- Real production must use the API contract, database schema, real auth, real payment webhooks, and secure evidence storage.
