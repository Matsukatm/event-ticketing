import hmac
import hashlib
import json
from typing import Dict, Any
from app.config import settings


def generate_ticket_signature(ticket_id: str, event_id: str, secret_key: str = None) -> str:
    """Generate HMAC signature for ticket verification"""
    if not secret_key:
        secret_key = settings.ticket_secret_key

    message = f"{ticket_id}:{event_id}"
    signature = hmac.new(
        secret_key.encode(),
        message.encode(),
        hashlib.sha256
    ).hexdigest()

    return signature


def verify_ticket_signature(ticket_id: str, event_id: str, signature: str, secret_key: str = None) -> bool:
    """Verify HMAC signature for ticket"""
    if not secret_key:
        secret_key = settings.ticket_secret_key

    expected_signature = generate_ticket_signature(ticket_id, event_id, secret_key)
    return hmac.compare_digest(expected_signature, signature)


def generate_qr_payload(ticket_id: str, event_id: str) -> Dict[str, Any]:
    """Generate QR code payload with signature"""
    signature = generate_ticket_signature(ticket_id, event_id)
    payload = {
        "ticket_id": ticket_id,
        "event_id": event_id,
        "signature": signature,
        "timestamp": "2024-01-01T00:00:00Z"  # Add timestamp for additional security
    }
    return payload


def verify_qr_payload(payload: Dict[str, Any]) -> bool:
    """Verify QR code payload"""
    required_fields = ["ticket_id", "event_id", "signature"]
    if not all(field in payload for field in required_fields):
        return False

    ticket_id = payload["ticket_id"]
    event_id = payload["event_id"]
    signature = payload["signature"]

    return verify_ticket_signature(ticket_id, event_id, signature)
