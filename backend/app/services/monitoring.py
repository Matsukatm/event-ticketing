from prometheus_client import Counter, Histogram, Gauge, generate_latest
from fastapi import Response
from typing import Callable
import time
import logging

# Metrics
orders_created = Counter('orders_created_total', 'Total number of orders created', ['status'])
refunds_requested = Counter('refunds_requested_total', 'Total number of refunds requested')
payout_failures = Counter('payout_failures_total', 'Total number of payout failures')

request_duration = Histogram(
    'http_request_duration_seconds',
    'HTTP request duration in seconds',
    ['method', 'endpoint', 'status_code']
)

active_connections = Gauge('active_connections', 'Number of active connections')

# Logger setup
logger = logging.getLogger(__name__)


def setup_monitoring():
    """Setup monitoring and logging"""
    logging.basicConfig(
        level=logging.INFO,
        format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
    )


def metrics_endpoint():
    """Prometheus metrics endpoint"""
    return Response(
        generate_latest(),
        media_type="text/plain; charset=utf-8"
    )


def log_request(request_id: str, method: str, path: str, status_code: int, duration: float):
    """Log request with correlation ID"""
    logger.info(
        f"Request {request_id}: {method} {path} - {status_code} - {duration:.3f}s"
    )


class MetricsMiddleware:
    """Middleware to collect request metrics"""

    def __init__(self, app):
        self.app = app

    async def __call__(self, scope, receive, send):
        if scope["type"] != "http":
            return await self.app(scope, receive, send)

        start_time = time.time()
        method = scope["method"]
        path = scope["path"]

        # Process request
        response_status = 200
        response_started = False

        async def send_wrapper(message):
            nonlocal response_status, response_started
            if message["type"] == "http.response.start":
                response_status = message["status"]
                response_started = True
            await send(message)

        await self.app(scope, receive, send_wrapper)

        # Record metrics
        duration = time.time() - start_time
        request_duration.labels(
            method=method,
            endpoint=path,
            status_code=str(response_status)
        ).observe(duration)
