# SafeDhaan User Guide

This guide explains how to use the current market-ready prototype without exposing sensitive information.

## Demo Rule

Use sample or masked data only. Do not enter real bank details, PAN, Aadhaar, private buyer data, or real KYC documents in the static prototype.

## First Demo Flow

1. Open the app.
2. Read the first-run onboarding card.
3. Go to `Guide`.
4. Follow the 3-minute demo path:
   - Command Center
   - Verification
   - Escrow
   - Logistics
   - Disputes
5. Open `Trust Kit` to explain what is ready and what is still simulated.

## Miller Flow

1. Open `Command Center`.
2. Review incoming orders.
3. Check buyer score and order value.
4. Open `Escrow`.
5. Lock escrow in the simulator.
6. Open `Logistics`.
7. Dispatch truck after escrow lock.
8. Validate delivery proof.
9. If there is no dispute, release payout.

## Buyer Flow

1. Create a new order.
2. Confirm quantity, grade, and price.
3. Deposit escrow in the simulated flow.
4. Track delivery state.
5. Raise a dispute only after delivery proof is accepted.

## Ops Flow

1. Open `Ops & Edge Cases`.
2. Review blocked states.
3. Check audit trail.
4. Reset demo data when needed.
5. Use `Pilot CRM` to track mills in the launch funnel.

## Field Sales Flow

1. Open `Miller Tools`.
2. Enter the miller's monthly volume, average value, payment delay, interest rate, and default/deduction risk.
3. Show estimated monthly savings.
4. Copy or print the protected order summary.
5. Add the mill to `Pilot CRM`.

## What Works Offline

After first load, the app shell, screens, scripts, and icon are cached by the service worker. This is useful for field demos. User-created demo data is stored only in that browser through `localStorage`.
