import redis
from datetime import datetime, timedelta
from app.config import settings


class TokenBlacklistService:
    """Service for managing JWT token blacklisting using Redis"""

    def __init__(self):
        self.redis_client = redis.from_url(settings.redis_url)

    def blacklist_token(self, token: str, expires_in_minutes: int = 30):
        """Add token to blacklist"""
        expires_at = datetime.utcnow() + timedelta(minutes=expires_in_minutes)
        self.redis_client.setex(
            f"blacklist:{token}",
            expires_in_minutes * 60,  # Convert to seconds
            str(expires_at.timestamp())
        )

    def is_token_blacklisted(self, token: str) -> bool:
        """Check if token is blacklisted"""
        return self.redis_client.exists(f"blacklist:{token}")

    def cleanup_expired_tokens(self):
        """Redis automatically expires keys, but this can be called for manual cleanup"""
        # Redis handles expiration automatically
        pass
