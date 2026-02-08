from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime


class EventBrandingSchema(BaseModel):
    """Event branding schema"""
    logo_url: Optional[str] = None
    primary_color: Optional[str] = None
    secondary_color: Optional[str] = None
    accent_color: Optional[str] = None
    font_family: Optional[str] = None
    background_url: Optional[str] = None


class TicketTypeSchema(BaseModel):
    """Ticket type schema"""
    id: Optional[str] = None
    name: str
    description: Optional[str] = None
    price: float
    quantity: int
    max_per_order: int = 10
    min_per_order: int = 1
    currency: str = "USD"


class PaymentMethodSchema(BaseModel):
    """Payment method schema"""
    id: Optional[str] = None
    name: str
    type: str
    enabled: bool = True
    config: dict = {}


class EventCreateSchema(BaseModel):
    """Event create schema"""
    slug: str
    name: str
    description: str
    location: str
    start_date: datetime
    end_date: datetime
    sales_start_date: datetime
    sales_end_date: datetime
    capacity: int
    tax_percentage: float = 0.0
    platform_fee_percentage: float = 0.0
    currency: str = "USD"
    branding: Optional[EventBrandingSchema] = None
    ticket_types: List[TicketTypeSchema]
    payment_methods: List[PaymentMethodSchema]


class EventResponseSchema(BaseModel):
    """Event response schema"""
    id: str
    slug: str
    name: str
    description: str
    location: str
    status: str
    start_date: datetime
    end_date: datetime
    sales_start_date: datetime
    sales_end_date: datetime
    capacity: int
    sold_count: int
    tax_percentage: float
    platform_fee_percentage: float
    currency: str
    branding: dict
    ticket_types: List[TicketTypeSchema]
    payment_methods: List[PaymentMethodSchema]
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True


class PaginatedResponseSchema(BaseModel):
    """Paginated response schema"""
    data: List
    total: int
    page: int
    limit: int
    total_pages: int
