from sqlalchemy import Column, String, DateTime, Text, Index
from sqlalchemy.sql import func
from app.models.base import Base


class IdempotencyKey(Base):
    """Idempotency key table for preventing duplicate operations"""
    __tablename__ = "idempotency_keys"

    key = Column(String(255), primary_key=True, index=True)
    endpoint = Column(String(500), nullable=False)
    response_hash = Column(Text, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    expires_at = Column(DateTime(timezone=True), nullable=False)

    # Index for cleanup
    __table_args__ = (
        Index('ix_idempotency_expires_at', 'expires_at'),
    )


class TokenBlacklist(Base):
    """Blacklisted JWT tokens"""
    __tablename__ = "token_blacklist"

    token = Column(String(500), primary_key=True, index=True)
    blacklisted_at = Column(DateTime(timezone=True), server_default=func.now())
    expires_at = Column(DateTime(timezone=True), nullable=False)

    # Index for cleanup
    __table_args__ = (
        Index('ix_token_blacklist_expires_at', 'expires_at'),
    )
