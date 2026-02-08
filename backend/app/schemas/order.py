from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime


class OrderTicketSchema(BaseModel):
    """Order ticket schema"""
    id: Optional[str] = None
    ticket_type_id: str
    quantity: int
    price: float
    name: str


class OrderCreateSchema(BaseModel):
    """Order create schema"""
    event_id: str
    event_slug: str
    customer_name: str
    customer_email: EmailStr
    customer_phone: str
    items: list  # CartItem[]
    payment_method: str
    total_amount: float
    tax: float
    platform_fee: float
    subtotal: float
    currency: str


class OrderResponseSchema(BaseModel):
    """Order response schema"""
    id: str
    event_id: str
    customer_name: str
    customer_email: str
    customer_phone: str
    total_amount: float
    tax: float
    platform_fee: float
    subtotal: float
    currency: str
    total_paid: float
    is_fully_paid: bool
    payment_status: str
    payment_method: str
    order_status: str
    tickets: list
    installments: List[InstallmentResponseSchema] = []
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
