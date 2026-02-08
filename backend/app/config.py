from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    """Application settings"""

    # Database
    database_url: str = "mysql+pymysql://user:password@localhost:3306/event_ticketing"

    # Redis
    redis_url: str = "redis://localhost:6379/0"

    # JWT
    secret_key: str = "your-secret-key-change-in-production"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30

    # Payment Gateway
    mpesa_api_key: Optional[str] = None
    mpesa_merchant_id: Optional[str] = None
    card_api_key: Optional[str] = None

    # API
    api_port: int = 8000
    environment: str = "development"

    # Frontend
    frontend_url: str = "http://localhost:3000"

    # Security
    cors_origins: list = ["http://localhost:3000", "http://localhost:5173"]

    # Ticket Security
    ticket_secret_key: str = "ticket-secret-key-change-in-production"

    # Monitoring
    sentry_dsn: Optional[str] = None

    # Kill Switches
    payments_enabled: bool = True
    refunds_enabled: bool = True
    checkins_enabled: bool = True

    # Rate Limiting
    rate_limit_auth: str = "5/minute"
    rate_limit_payments: str = "10/minute"
    rate_limit_checkin: str = "30/minute"

    class Config:
        env_file = ".env"
        case_sensitive = False


settings = Settings()
