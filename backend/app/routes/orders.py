from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import or_
from app.database import get_db
from app.models.base import Order, InstallmentPayment, InstallmentStatus
from app.schemas.order import InstallmentCreateSchema, InstallmentResponseSchema, BalanceResponseSchema
from app.services.idempotency import IdempotencyService
from app.services.ledger_service import LedgerService
from app.utils.ticket_security import generate_qr_code
from typing import List
from pydantic import BaseModel
import uuid

router = APIRouter()


class InstallmentListResponse(BaseModel):
    installments: List[InstallmentResponseSchema]
    total_count: int


@router.post("/orders/{order_id}/installments", response_model=InstallmentResponseSchema)
async def create_installment(
    order_id: str,
    installment_data: InstallmentCreateSchema,
    db: Session = Depends(get_db)
):
    """Create a new installment payment for an order"""
    # Get order
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    # Check if order is already fully paid
    if order.is_fully_paid:
        raise HTTPException(status_code=400, detail="Order is already fully paid")

    # Calculate remaining balance
    remaining_balance = order.total_amount - order.total_paid
    if installment_data.amount > remaining_balance:
        raise HTTPException(status_code=400, detail=f"Installment amount exceeds remaining balance of {remaining_balance}")

    # Minimum installment check (configurable, e.g., 10% of total)
    min_installment = order.total_amount * 0.1
    if installment_data.amount < min_installment:
        raise HTTPException(status_code=400, detail=f"Minimum installment amount is {min_installment}")

    # Create idempotency key
    idempotency_key = str(uuid.uuid4())
    if not IdempotencyService.check_and_store(db, idempotency_key, f"installment_{order_id}"):
        raise HTTPException(status_code=409, detail="Duplicate request")

    # Create installment
    installment = InstallmentPayment(
        order_id=order_id,
        amount=installment_data.amount,
        status=InstallmentStatus.PENDING
    )
    db.add(installment)
    db.commit()
    db.refresh(installment)

    # Here you would trigger the actual payment provider (M-Pesa, card, etc.)
    # For now, simulate success
    installment.status = InstallmentStatus.PAID
    installment.paid_at = db.func.now()
    db.commit()

    # Update order total_paid
    order.total_paid += installment_data.amount
    if order.total_paid >= order.total_amount:
        order.is_fully_paid = True
        # Issue tickets
        for ticket in order.tickets:
            if not ticket.qr_code:
                ticket.qr_code = generate_qr_code(ticket.id)
                ticket.qr_signature = "signature"  # Generate proper signature
        order.order_status = "COMPLETED"

    db.commit()

    # Create ledger entry
    LedgerService.create_debit_entry(
        db, order, installment_data.amount,
        f"Installment payment via {installment_data.payment_method}",
        installment
    )

    return InstallmentResponseSchema.from_orm(installment)


@router.get("/orders/{order_id}/installments", response_model=InstallmentListResponse)
async def get_installments(order_id: str, db: Session = Depends(get_db)):
    """Get all installments for an order"""
    installments = db.query(InstallmentPayment).filter(InstallmentPayment.order_id == order_id).all()
    return InstallmentListResponse(
        installments=[InstallmentResponseSchema.from_orm(inst) for inst in installments],
        total_count=len(installments)
    )


@router.get("/orders/{order_id}/balance", response_model=BalanceResponseSchema)
async def get_order_balance(order_id: str, db: Session = Depends(get_db)):
    """Get balance information for an order"""
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    remaining_balance = order.total_amount - order.total_paid
    return BalanceResponseSchema(
        total_amount=order.total_amount,
        total_paid=order.total_paid,
        remaining_balance=remaining_balance,
        is_fully_paid=order.is_fully_paid
    )


@router.post("/orders")
async def create_order():
    """Create new order"""
    return {"message": "Create order endpoint - to be implemented"}


@router.get("/orders/{id}")
async def get_order(id: str):
    """Get order details"""
    return {"message": "Get order endpoint - to be implemented"}


@router.get("/orders")
async def list_orders(status: str = None, page: int = 1, limit: int = 10):
    """List orders (admin)"""
    return {"data": [], "total": 0, "page": page, "limit": limit, "total_pages": 0}
