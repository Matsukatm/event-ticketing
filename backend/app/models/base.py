from sqlalchemy import Column, String, Integer, Float, DateTime, Boolean, JSON, ForeignKey, Enum, Index
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from datetime import datetime
from app.database import Base
from uuid import uuid4
import enum


class InstallmentStatus(str, enum.Enum):
    PENDING = "PENDING"
    PAID = "PAID"
    FAILED = "FAILED"


class LedgerType(str, enum.Enum):
    DEBIT = "DEBIT"  # Money coming in (payments)
    CREDIT = "CREDIT"  # Money going out (refunds)


class Event(Base):
    """Event model"""
    __tablename__ = "events"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid4()))
    slug = Column(String, unique=True, index=True)
    name = Column(String, index=True)
    description = Column(String)
    location = Column(String)
    status = Column(String, default="DRAFT")  # DRAFT, PUBLISHED, CANCELLED, COMPLETED
    
    start_date = Column(DateTime)
    end_date = Column(DateTime)
    sales_start_date = Column(DateTime)
    sales_end_date = Column(DateTime)
    
    capacity = Column(Integer, default=0)
    sold_count = Column(Integer, default=0)
    
    tax_percentage = Column(Float, default=0.0)
    platform_fee_percentage = Column(Float, default=0.0)
    currency = Column(String, default="USD")
    
    branding = Column(JSON, default={})  # {logoUrl, primaryColor, secondaryColor, accentColor, fontFamily}
    
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    # Relationships
    ticket_types = relationship("TicketType", back_populates="event", cascade="all, delete-orphan")
    orders = relationship("Order", back_populates="event", cascade="all, delete-orphan")
    payment_methods = relationship("EventPaymentMethod", back_populates="event", cascade="all, delete-orphan")


class TicketType(Base):
    """Ticket type model"""
    __tablename__ = "ticket_types"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid4()))
    event_id = Column(String, ForeignKey("events.id"), index=True)
    
    name = Column(String)
    description = Column(String)
    price = Column(Float)
    quantity = Column(Integer)
    quantity_sold = Column(Integer, default=0)
    
    max_per_order = Column(Integer, default=10)
    min_per_order = Column(Integer, default=1)
    
    currency = Column(String, default="USD")
    
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    # Relationships
    event = relationship("Event", back_populates="ticket_types")
    order_tickets = relationship("OrderTicket", back_populates="ticket_type", cascade="all, delete-orphan")


class Order(Base):
    """Order model"""
    __tablename__ = "orders"

    id = Column(String, primary_key=True, default=lambda: str(uuid4()))
    event_id = Column(String, ForeignKey("events.id"), index=True)

    customer_name = Column(String)
    customer_email = Column(String, index=True)
    customer_phone = Column(String)

    subtotal = Column(Float)
    tax = Column(Float, default=0.0)
    platform_fee = Column(Float, default=0.0)
    total_amount = Column(Float)
    currency = Column(String, default="USD")

    # Installment fields
    total_paid = Column(Float, default=0.0)
    is_fully_paid = Column(Boolean, default=False)

    payment_status = Column(String, default="PENDING")  # PENDING, PROCESSING, COMPLETED, FAILED, REFUNDED
    payment_method = Column(String)  # MPESA, CARD, BANK_TRANSFER
    order_status = Column(String, default="PENDING")

    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())

    # Relationships
    event = relationship("Event", back_populates="orders")
    tickets = relationship("OrderTicket", back_populates="order", cascade="all, delete-orphan")
    payment = relationship("Payment", back_populates="order", uselist=False, cascade="all, delete-orphan")
    installments = relationship("InstallmentPayment", back_populates="order", cascade="all, delete-orphan")
    ledger_entries = relationship("Ledger", back_populates="order", cascade="all, delete-orphan")


class OrderTicket(Base):
    """Order ticket (order items) model"""
    __tablename__ = "order_tickets"

    id = Column(String, primary_key=True, default=lambda: str(uuid4()))
    order_id = Column(String, ForeignKey("orders.id"), index=True)
    ticket_type_id = Column(String, ForeignKey("ticket_types.id"), index=True)

    quantity = Column(Integer)
    price = Column(Float)

    qr_code = Column(String, nullable=True)
    qr_signature = Column(String, nullable=True)  # HMAC signature for verification
    checkin_date = Column(DateTime, nullable=True)
    checked_in = Column(Boolean, default=False)

    created_at = Column(DateTime, server_default=func.now())

    # Relationships
    order = relationship("Order", back_populates="tickets")
    ticket_type = relationship("TicketType", back_populates="order_tickets")

    # Unique constraint for check-in to prevent double check-in
    __table_args__ = (
        Index('ix_order_ticket_checkin', 'id', 'checked_in'),
    )


class Payment(Base):
    """Payment model"""
    __tablename__ = "payments"

    id = Column(String, primary_key=True, default=lambda: str(uuid4()))
    order_id = Column(String, ForeignKey("orders.id"), unique=True, index=True)

    amount = Column(Float)
    currency = Column(String, default="USD")

    status = Column(String, default="PENDING")  # PENDING, PROCESSING, COMPLETED, FAILED, REFUNDED
    method = Column(String)  # MPESA, CARD, BANK_TRANSFER

    transaction_id = Column(String, nullable=True, unique=True)
    reference_id = Column(String, nullable=True)

    metadata = Column(JSON, default={})  # Payment gateway response

    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())

    # Relationships
    order = relationship("Order", back_populates="payment")


class InstallmentPayment(Base):
    """Installment payment model"""
    __tablename__ = "installment_payments"

    id = Column(String, primary_key=True, default=lambda: str(uuid4()))
    order_id = Column(String, ForeignKey("orders.id"), index=True)

    amount = Column(Float)
    status = Column(Enum(InstallmentStatus), default=InstallmentStatus.PENDING)
    paid_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, server_default=func.now())

    # Relationships
    order = relationship("Order", back_populates="installments")


class Ledger(Base):
    """Financial ledger for audit trail"""
    __tablename__ = "ledger"

    id = Column(String, primary_key=True, default=lambda: str(uuid4()))
    order_id = Column(String, ForeignKey("orders.id"), index=True)
    installment_id = Column(String, ForeignKey("installment_payments.id"), nullable=True, index=True)

    type = Column(Enum(LedgerType))
    amount = Column(Float)
    description = Column(String)

    created_at = Column(DateTime, server_default=func.now())

    # Relationships
    order = relationship("Order", back_populates="ledger_entries")
    installment = relationship("InstallmentPayment", back_populates="ledger_entries")


class AdminUser(Base):
    """Admin user model"""
    __tablename__ = "admin_users"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid4()))
    email = Column(String, unique=True, index=True)
    username = Column(String, unique=True, index=True)
    password_hash = Column(String)
    
    is_active = Column(Boolean, default=True)
    permissions = Column(JSON, default=[])  # List of permission strings
    
    created_at = Column(DateTime, server_default=func.now())
    last_login = Column(DateTime, nullable=True)
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())


class EventPaymentMethod(Base):
    """Event payment method configuration"""
    __tablename__ = "event_payment_methods"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid4()))
    event_id = Column(String, ForeignKey("events.id"), index=True)
    
    name = Column(String)
    type = Column(String)  # MPESA, CARD, BANK_TRANSFER
    enabled = Column(Boolean, default=True)
    config = Column(JSON, default={})
    
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    # Relationships
    event = relationship("Event", back_populates="payment_methods")
