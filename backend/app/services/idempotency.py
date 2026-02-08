import hashlib
import json
from datetime import datetime, timedelta
from sqlalchemy.orm import Session
from app.models.idempotency import IdempotencyKey
from app.database import get_db
from typing import Optional, Dict, Any


class IdempotencyService:
    """Service for handling idempotent operations"""

    def __init__(self, db: Session):
        self.db = db

    def get_idempotent_response(self, key: str, endpoint: str) -> Optional[Dict[str, Any]]:
        """Get cached response for idempotent request"""
        idempotency_record = self.db.query(IdempotencyKey).filter(
            IdempotencyKey.key == key,
            IdempotencyKey.endpoint == endpoint,
            IdempotencyKey.expires_at > datetime.utcnow()
        ).first()

        if idempotency_record:
            try:
                return json.loads(idempotency_record.response_hash)
            except json.JSONDecodeError:
                return None
        return None

    def store_idempotent_response(self, key: str, endpoint: str, response_data: Dict[str, Any], ttl_minutes: int = 24 * 60):
        """Store response for idempotent request"""
        expires_at = datetime.utcnow() + timedelta(minutes=ttl_minutes)

        # Create hash of response for storage
        response_hash = hashlib.sha256(
            json.dumps(response_data, sort_keys=True).encode()
        ).hexdigest()

        idempotency_record = IdempotencyKey(
            key=key,
            endpoint=endpoint,
            response_hash=response_hash,
            expires_at=expires_at
        )

        self.db.add(idempotency_record)
        self.db.commit()

    def is_duplicate_webhook(self, provider: str, reference: str) -> bool:
        """Check if webhook is duplicate based on provider and reference"""
        # This would be implemented with a separate table for webhook tracking
        # For now, return False (not implemented)
        return False
