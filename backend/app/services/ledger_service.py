from sqlalchemy.orm import Session
from app.models.base import Ledger, LedgerType, Order, InstallmentPayment
from app.database import get_db
from typing import Optional


class LedgerService:
    """Service for managing financial ledger entries"""

    @staticmethod
    def create_debit_entry(db: Session, order: Order, amount: float, description: str, installment: Optional[InstallmentPayment] = None) -> Ledger:
        """Create a debit entry (money coming in)"""
        ledger_entry = Ledger(
            order_id=order.id,
            installment_id=installment.id if installment else None,
            type=LedgerType.DEBIT,
            amount=amount,
            description=description
        )
        db.add(ledger_entry)
        db.commit()
        db.refresh(ledger_entry)
        return ledger_entry

    @staticmethod
    def create_credit_entry(db: Session, order: Order, amount: float, description: str, installment: Optional[InstallmentPayment] = None) -> Ledger:
        """Create a credit entry (money going out)"""
        ledger_entry = Ledger(
            order_id=order.id,
            installment_id=installment.id if installment else None,
            type=LedgerType.CREDIT,
            amount=amount,
            description=description
        )
        db.add(ledger_entry)
        db.commit()
        db.refresh(ledger_entry)
        return ledger_entry

    @staticmethod
    def get_order_balance(db: Session, order_id: str) -> float:
        """Calculate the net balance for an order (debits - credits)"""
        from sqlalchemy import func

        result = db.query(
            func.sum(Ledger.amount).label('total_debits')
        ).filter(
            Ledger.order_id == order_id,
            Ledger.type == LedgerType.DEBIT
        ).first()

        total_debits = result.total_debits or 0.0

        result = db.query(
            func.sum(Ledger.amount).label('total_credits')
        ).filter(
            Ledger.order_id == order_id,
            Ledger.type == LedgerType.CREDIT
        ).first()

        total_credits = result.total_credits or 0.0

        return total_debits - total_credits

    @staticmethod
    def validate_ledger_consistency(db: Session, order_id: str) -> bool:
        """Validate that ledger entries match the order's total_paid"""
        order = db.query(Order).filter(Order.id == order_id).first()
        if not order:
            return False

        balance = LedgerService.get_order_balance(db, order_id)
        return abs(balance - order.total_paid) < 0.01  # Allow for small floating point differences
