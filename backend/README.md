# FastAPI Event Ticketing Backend

Complete FastAPI backend for white-label event ticketing system.

## Features

- ✅ Event management (CRUD)
- ✅ Ticket type management
- ✅ Order processing
- ✅ Payment integration (M-Pesa, Card, Bank Transfer)
- ✅ Admin authentication with JWT
- ✅ Check-in management
- ✅ Order metrics and analytics
- ✅ Database with SQLAlchemy ORM
- ✅ Request validation with Pydantic
- ✅ Rate limiting and security
- ✅ Comprehensive error handling

## Project Structure

```
app/
├── main.py                    # FastAPI application entry point
├── config.py                  # Configuration settings
├── database.py               # Database connection and session
├── models/
│   ├── __init__.py
│   ├── event.py             # Event model
│   ├── ticket.py            # Ticket and TicketType models
│   ├── order.py             # Order and OrderTicket models
│   ├── payment.py           # Payment model
│   ├── admin.py             # Admin user model
│   └── base.py              # Base model class
├── schemas/
│   ├── __init__.py
│   ├── event.py             # Event request/response schemas
│   ├── ticket.py            # Ticket schemas
│   ├── order.py             # Order schemas
│   ├── payment.py           # Payment schemas
│   ├── admin.py             # Admin schemas
│   └── common.py            # Common schemas
├── routes/
│   ├── __init__.py
│   ├── events.py            # Event endpoints
│   ├── orders.py            # Order endpoints
│   ├── payments.py          # Payment endpoints
│   ├── tickets.py           # Ticket endpoints
│   ├── auth.py              # Authentication endpoints
│   └── admin.py             # Admin endpoints
├── middleware/
│   ├── __init__.py
│   ├── auth.py              # JWT authentication
│   ├── error_handler.py     # Global error handling
│   └── logging.py           # Request/response logging
├── services/
│   ├── __init__.py
│   ├── event_service.py     # Event business logic
│   ├── order_service.py     # Order business logic
│   ├── payment_service.py   # Payment processing
│   └── admin_service.py     # Admin operations
├── utils/
│   ├── __init__.py
│   ├── security.py          # JWT and password utilities
│   ├── validators.py        # Custom validators
│   ├── decorators.py        # Custom decorators
│   └── constants.py         # Application constants
├── migrations/              # Alembic database migrations
│   └── versions/
└── tests/
    ├── __init__.py
    ├── conftest.py
    ├── test_events.py
    ├── test_orders.py
    └── test_auth.py
```

## Setup Instructions

### 1. Create Python Virtual Environment

```bash
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Environment Configuration

Create `.env` file:

```env
# Database
DATABASE_URL=mysql+pymysql://user:password@localhost:3306/event_ticketing

# JWT
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Payment Gateway
MPESA_API_KEY=your-mpesa-api-key
MPESA_MERCHANT_ID=your-merchant-id
CARD_API_KEY=your-card-provider-key

# API
API_PORT=8000
ENVIRONMENT=development

# Frontend
FRONTEND_URL=http://localhost:3000
```

### 4. Database Setup

```bash
# Create database
createdb event_ticketing

# Run migrations
alembic upgrade head

# Seed initial data (optional)
python -m app.scripts.seed
```

### 5. Run Development Server

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Server will be available at: `http://localhost:8000`

API Documentation: `http://localhost:8000/docs` (Swagger UI)

## API Endpoints

### Events
- `GET /api/events` - List all events
- `GET /api/events/{slug}` - Get event by slug
- `POST /api/events` - Create event (admin)
- `PUT /api/events/{id}` - Update event (admin)
- `DELETE /api/events/{id}` - Delete event (admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/{id}` - Get order details
- `GET /api/orders` - List orders (admin with filtering)

### Payments
- `POST /api/payments/mpesa/initiate` - Initiate M-Pesa payment
- `POST /api/payments/card/initiate` - Initiate card payment
- `GET /api/payments/{order_id}/status` - Check payment status

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Admin logout
- `GET /api/auth/verify` - Verify token

### Admin
- `GET /api/admin/metrics` - Dashboard metrics
- `GET /api/admin/events` - Admin events list
- `GET /api/admin/events/{id}/metrics` - Event metrics
- `GET /api/admin/orders` - Orders (filtered)
- `POST /api/admin/orders/{id}/checkin` - Check-in ticket

## Database Models

### Event
- id, slug, name, description
- startDate, endDate, location
- status (DRAFT, PUBLISHED, CANCELLED, COMPLETED)
- branding (colors, logo, fonts)
- taxPercentage, platformFeePercentage
- capacity, soldCount
- salesStartDate, salesEndDate

### TicketType
- id, eventId, name, description
- price, quantity, quantitySold
- maxPerOrder, minPerOrder
- currency

### Order
- id, eventId, customerId
- customerName, customerEmail, customerPhone
- totalAmount, tax, platformFee, subtotal
- paymentStatus, paymentMethod
- createdAt, updatedAt

### Payment
- id, orderId, amount, currency
- status, method
- transactionId
- metadata (response from payment gateway)
- createdAt, updatedAt

### AdminUser
- id, email, username, passwordHash
- permissions, isActive
- createdAt, lastLogin

## Running Tests

```bash
pytest
pytest -v                    # Verbose
pytest --cov               # With coverage
pytest -s                  # Show print statements
```

## Deployment

### Docker

```bash
docker build -t event-ticketing-backend .
docker run -p 8000:8000 event-ticketing-backend
```

### Production

See `DEPLOYMENT.md` for detailed deployment instructions for:
- AWS (EC2, RDS)
- Heroku
- DigitalOcean
- Azure

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| DATABASE_URL | MySQL connection string | Yes |
| SECRET_KEY | JWT secret key | Yes |
| ALGORITHM | JWT algorithm | No (default: HS256) |
| ACCESS_TOKEN_EXPIRE_MINUTES | Token expiry | No (default: 30) |
| MPESA_API_KEY | M-Pesa API key | No |
| CARD_API_KEY | Card payment API key | No |
| API_PORT | Server port | No (default: 8000) |
| ENVIRONMENT | Dev/Prod environment | No (default: development) |
| FRONTEND_URL | Frontend origin URL | Yes (for CORS) |

## Key Technologies

- **FastAPI** - Modern async web framework
- **SQLAlchemy** - SQL toolkit and ORM
- **Alembic** - Database migrations
- **Pydantic** - Data validation
- **PyJWT** - JWT handling
- **Passlib** - Password hashing
- **MySQL** - Primary database

## Security Features

- ✅ JWT authentication
- ✅ Password hashing with bcrypt
- ✅ CORS configuration
- ✅ Rate limiting
- ✅ Input validation with Pydantic
- ✅ SQL injection prevention (ORM)
- ✅ HTTPS ready
- ✅ Secure headers

## Contributing

1. Create feature branch
2. Make changes
3. Write tests
4. Run linting: `flake8`
5. Run type checking: `mypy`
6. Submit PR

## Support

For issues or questions, refer to:
- API_CONTRACT.md - Complete endpoint documentation
- ARCHITECTURE.md - Design decisions
- DEPLOYMENT.md - Deployment guide
