from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.compression import GZipMiddleware
from contextlib import asynccontextmanager
from sqlalchemy.orm import Session
from app.config import settings
from app.database import engine, Base, get_db
from app.routes import events, orders, payments, auth, admin
from app.middleware.request_id import RequestIDMiddleware
from app.middleware.rate_limiting import limiter
from app.services.monitoring import setup_monitoring, metrics_endpoint, MetricsMiddleware
from app.services.token_blacklist import TokenBlacklistService
import logging
import sentry_sdk

# Configure logging and monitoring
setup_monitoring()
logger = logging.getLogger(__name__)

# Initialize Sentry
if settings.sentry_dsn:
    sentry_sdk.init(dsn=settings.sentry_dsn, enable_tracing=True)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Lifespan context manager for startup/shutdown"""
    # Startup
    logger.info("Creating database tables...")
    Base.metadata.create_all(bind=engine)
    logger.info("✅ Application startup complete")

    yield

    # Shutdown
    logger.info("🛑 Application shutdown")


# Create FastAPI app
app = FastAPI(
    title="Event Ticketing Backend",
    description="White-label event ticketing system API",
    version="1.0.0",
    lifespan=lifespan
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Add compression middleware
app.add_middleware(GZipMiddleware, minimum_size=1000)


# Health check
@app.get("/health", tags=["Health"])
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "environment": settings.environment,
    }


# Root endpoint
@app.get("/", tags=["Root"])
async def root():
    """Root endpoint"""
    return {
        "message": "Event Ticketing Backend API",
        "version": "1.0.0",
        "docs": "/docs",
    }


# Include routes with rate limiting
app.include_router(events.router, prefix="/api", tags=["Events"])
app.include_router(orders.router, prefix="/api", tags=["Orders"])
app.include_router(payments.router, prefix="/api", tags=["Payments"])
app.include_router(auth.router, prefix="/api", tags=["Auth"])
app.include_router(admin.router, prefix="/api", tags=["Admin"])


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=settings.api_port,
        reload=settings.environment == "development"
    )
