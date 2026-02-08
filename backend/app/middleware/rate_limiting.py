from slowapi import Limiter
from slowapi.util import get_remote_address
from app.config import settings

# Rate limiter instance
limiter = Limiter(key_func=get_remote_address)

# Rate limit configurations
auth_limiter = limiter.limit(settings.rate_limit_auth)
payment_limiter = limiter.limit(settings.rate_limit_payments)
checkin_limiter = limiter.limit(settings.rate_limit_checkin)
