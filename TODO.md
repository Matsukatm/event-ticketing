# TODO: Implement Lipa Pole Pole / Installment Payment Tickets

## Backend Models
- [x] Add Ledger model to base.py for financial audit trail (DEBIT/CREDIT entries)
- [x] Add InstallmentPayment model to base.py with id, order_id, amount, status, paid_at, created_at
- [x] Update Order model in base.py: Add total_paid (decimal, default 0), is_fully_paid (boolean, default False), installments relationship

## Backend Services
- [x] Create ledger_service.py in services/ for creating ledger entries (DEBIT for payments, CREDIT for refunds)
- [ ] Update existing payment services to handle installments with idempotency and concurrency (row-level locks)

## Backend Routes
- [x] Update orders.py: Add POST /api/orders/{order_id}/installments (create installment, trigger payment)
- [x] Update orders.py: Add GET /api/orders/{order_id}/installments (list installments)
- [x] Update orders.py: Add GET /api/orders/{order_id}/balance (remaining balance)
- [ ] Implement webhook endpoint for installment updates (update status, total_paid, issue tickets if fully paid)
- [ ] Ensure minimum installment logic (configurable per event, e.g., 10% of ticket price)

## Business Logic
- [ ] Implement ticket issuance only when is_fully_paid=True (update OrderTicket with QR codes)
- [ ] Handle refunds proportionally for partial payments
- [ ] Ensure concurrency safety with DB row-level locks on Order updates
- [ ] Tie each installment to an idempotency key

## Frontend
- [ ] Update CheckoutForm.tsx: Add "Pay in Installments" toggle, display remaining balance, input for installment amount
- [ ] Update AdminOrdersPage.tsx: Display installment status, filters (fully paid, pending, overdue), manual actions
- [ ] Update api/endpoints.ts: Add new API calls for installments

## Schemas
- [ ] Update schemas/order.py: Add schemas for InstallmentPayment, balance response, etc.

## Notifications & Events
- [ ] Integrate email/SMS notifications for installment payments and full payment (assume Celery or add stubs)
- [ ] Add scheduled reminders for pending installments (optional)

## Testing
- [ ] Unit tests for installment creation, partial payment accumulation, full payment triggers ticket issuance
- [ ] Concurrency tests for simultaneous payments
- [ ] Webhook replay tests
- [ ] Ledger consistency checks: sum(credits) - sum(debits) = total_paid
