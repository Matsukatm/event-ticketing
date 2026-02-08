# Backend File Structure & Implementation Guide

## Complete Backend File Tree

```
backend/
├── 📄 pyproject.toml                      # Python project config
├── 📄 requirements.txt                    # Dependencies (pip install)
├── 📄 .env                                # Environment variables
├── 📄 .env.example                        # Environment template
├── 📄 Dockerfile                          # Container image
├── 📄 docker-compose.yml                  # Docker Compose (FastAPI + PostgreSQL)
├── 📄 README.md                           # Backend documentation
├── 📄 .gitignore                          # Git ignore rules
│
├── 📁 app/
│   ├── 🐍 __init__.py                    # Package marker
│   ├── 🐍 main.py                        # FastAPI app entry point ✅ READY
│   ├── 🐍 config.py                      # Settings & configuration ✅ READY
│   ├── 🐍 database.py                    # SQLAlchemy setup ✅ READY
│   │
│   ├── 📁 models/
│   │   ├── 🐍 __init__.py                # Package marker
│   │   └── 🐍 base.py                    # SQLAlchemy ORM models ✅ READY
│   │                                       # (7 complete models defined)
│   │
│   ├── 📁 schemas/
│   │   ├── 🐍 __init__.py                # Package marker
│   │   ├── 🐍 event.py                   # Event Pydantic schemas ✅ READY
│   │   ├── 🐍 order.py                   # Order schemas ✅ READY
│   │   └── 🐍 admin.py                   # Admin schemas ✅ READY
│   │
│   ├── 📁 routes/
│   │   ├── 🐍 __init__.py                # Package marker
│   │   ├── 🐍 events.py                  # Event endpoints 📝 STUBS READY
│   │   │   - GET /events (list)
│   │   │   - GET /events/{slug}
│   │   │   - POST /events (admin)
│   │   │   - PUT /events/{id} (admin)
│   │   │   - DELETE /events/{id} (admin)
│   │   │
│   │   ├── 🐍 orders.py                  # Order endpoints 📝 STUBS READY
│   │   │   - POST /orders (create)
│   │   │   - GET /orders/{id}
│   │   │   - GET /orders (admin list)
│   │   │
│   │   ├── 🐍 payments.py                # Payment endpoints 📝 STUBS READY
│   │   │   - POST /payments/mpesa/initiate
│   │   │   - POST /payments/card/initiate
│   │   │   - GET /payments/{order_id}/status
│   │   │
│   │   ├── 🐍 auth.py                    # Auth endpoints 📝 STUBS READY
│   │   │   - POST /auth/login
│   │   │   - POST /auth/logout
│   │   │   - GET /auth/verify
│   │   │
│   │   └── 🐍 admin.py                   # Admin endpoints 📝 STUBS READY
│   │       - GET /admin/metrics
│   │       - GET /admin/events
│   │       - GET /admin/events/{id}/metrics
│   │       - GET /admin/orders
│   │       - POST /admin/orders/{id}/checkin
│   │
│   ├── 📁 services/                      # 🚧 TO IMPLEMENT
│   │   ├── 🐍 __init__.py
│   │   ├── 🐍 event_service.py           # Event business logic
│   │   ├── 🐍 order_service.py           # Order processing logic
│   │   ├── 🐍 payment_service.py         # Payment integration logic
│   │   └── 🐍 admin_service.py           # Admin operations logic
│   │
│   ├── 📁 middleware/                    # 🚧 TO IMPLEMENT
│   │   ├── 🐍 __init__.py
│   │   ├── 🐍 auth.py                    # JWT authentication
│   │   ├── 🐍 error_handler.py           # Global error handling
│   │   └── 🐍 logging.py                 # Request/response logging
│   │
│   ├── 📁 utils/
│   │   ├── 🐍 __init__.py                # Package marker
│   │   ├── 🐍 security.py                # JWT & password utils ✅ READY
│   │   │   - hash_password()
│   │   │   - verify_password()
│   │   │   - create_access_token()
│   │   │   - decode_token()
│   │   │
│   │   └── 🐍 constants.py               # Enums & constants ✅ READY
│   │       - OrderStatus enum
│   │       - PaymentStatus enum
│   │       - PaymentMethod enum
│   │       - EventStatus enum
│   │
│   └── 📁 tests/
│       ├── 🐍 __init__.py
│       ├── 🐍 conftest.py                # 🚧 Test configuration
│       ├── 🐍 test_events.py             # 🚧 Event tests
│       ├── 🐍 test_orders.py             # 🚧 Order tests
│       └── 🐍 test_auth.py               # 🚧 Auth tests
│
├── 📁 migrations/                        # Alembic database migrations
│   ├── 📄 env.py                         # Migration environment config
│   ├── 📄 script.py.mako                 # Migration script template
│   ├── 📄 alembic.ini                    # Alembic configuration
│   └── 📁 versions/                      # Version history
│       └── (migration files)
│
└── 📁 logs/                              # (Created at runtime)
    └── app.log
```

## File Implementation Status

### ✅ Ready to Use (No changes needed)
- `config.py` - Settings management
- `database.py` - Database connection
- `main.py` - FastAPI setup
- `models/base.py` - All 7 models defined
- `schemas/event.py` - Event schemas
- `schemas/order.py` - Order schemas
- `schemas/admin.py` - Admin schemas
- `utils/security.py` - JWT & password utilities
- `utils/constants.py` - Enums and constants
- `requirements.txt` - All dependencies listed

### 📝 Stubs Ready for Implementation
- `routes/events.py` - Endpoint stubs
- `routes/orders.py` - Endpoint stubs
- `routes/payments.py` - Endpoint stubs
- `routes/auth.py` - Endpoint stubs
- `routes/admin.py` - Endpoint stubs

### 🚧 To Implement (New files needed)
- `services/event_service.py`
- `services/order_service.py`
- `services/payment_service.py`
- `services/admin_service.py`
- `middleware/auth.py`
- `middleware/error_handler.py`
- `middleware/logging.py`
- `tests/conftest.py`
- `tests/test_events.py`
- `tests/test_orders.py`
- `tests/test_auth.py`

## Database Models Summary

### Event
```python
- id (str, PK)
- slug (str, unique)
- name (str)
- description (str)
- location (str)
- status (str) - DRAFT, PUBLISHED, CANCELLED, COMPLETED
- start_date, end_date
- sales_start_date, sales_end_date
- capacity, sold_count
- tax_percentage, platform_fee_percentage
- currency (str)
- branding (JSON) - logoUrl, primaryColor, etc.
```

### TicketType
```python
- id (str, PK)
- event_id (FK)
- name (str)
- description (str)
- price (float)
- quantity (int)
- quantity_sold (int)
- max_per_order, min_per_order
- currency (str)
```

### Order
```python
- id (str, PK)
- event_id (FK)
- customer_name (str)
- customer_email (str)
- customer_phone (str)
- subtotal, tax, platform_fee, total_amount (float)
- currency (str)
- payment_status (str)
- payment_method (str)
- order_status (str)
```

### OrderTicket
```python
- id (str, PK)
- order_id (FK)
- ticket_type_id (FK)
- quantity (int)
- price (float)
- qr_code (str, nullable)
- checkin_date (datetime, nullable)
```

### Payment
```python
- id (str, PK)
- order_id (FK, unique)
- amount (float)
- currency (str)
- status (str)
- method (str)
- transaction_id (str, unique, nullable)
- reference_id (str, nullable)
- metadata (JSON)
```

### AdminUser
```python
- id (str, PK)
- email (str, unique)
- username (str, unique)
- password_hash (str)
- is_active (bool)
- permissions (JSON) - List of permission strings
- last_login (datetime)
```

### EventPaymentMethod
```python
- id (str, PK)
- event_id (FK)
- name (str)
- type (str) - MPESA, CARD, BANK_TRANSFER
- enabled (bool)
- config (JSON)
```

## Implementation Priority

### Phase 1: Core Infrastructure
1. **event_service.py** - Event CRUD
   - get_event_by_slug()
   - list_events()
   - create_event()
   - update_event()
   - delete_event()

2. **order_service.py** - Order management
   - create_order()
   - get_order()
   - list_orders()
   - update_order_status()
   - check_inventory()

### Phase 2: Payment Processing
3. **payment_service.py** - Payment integration
   - initiate_mpesa_payment()
   - initiate_card_payment()
   - check_payment_status()
   - record_payment()

### Phase 3: Admin Operations
4. **admin_service.py** - Admin functions
   - get_metrics()
   - get_admin_events()
   - get_event_metrics()
   - admin_list_orders()
   - checkin_ticket()

### Phase 4: Middleware & Security
5. **middleware/auth.py** - JWT authentication
6. **middleware/error_handler.py** - Global errors
7. **middleware/logging.py** - Request logging

### Phase 5: Testing
8. Write comprehensive unit tests
9. Write integration tests
10. Load testing

## Dependencies Included

```
fastapi==0.104.1           # Web framework
uvicorn==0.24.0            # ASGI server
pydantic==2.5.0            # Data validation
python-jose==3.3.0         # JWT tokens
passlib==1.7.4             # Password hashing
sqlalchemy==2.0.23         # ORM
alembic==1.13.0            # Migrations
psycopg2-binary==2.9.9     # PostgreSQL driver
python-dotenv==1.0.0       # Environment variables
bcrypt==4.1.1              # Password encryption
cryptography==41.0.7       # Encryption library
requests==2.31.0           # HTTP library
pytest==7.4.3              # Testing framework
pytest-asyncio==0.21.1     # Async test support
```

## Getting Started

```bash
# 1. Create virtual environment
python -m venv venv

# 2. Activate it
venv\Scripts\activate  # Windows
# OR source venv/bin/activate  # macOS/Linux

# 3. Install dependencies
pip install -r requirements.txt

# 4. Create database
createdb event_ticketing_db

# 5. Start development server
uvicorn app.main:app --reload
```

## API Documentation

Once running, access at: `http://localhost:8000/docs`
- Swagger UI with interactive testing
- Auto-generated from FastAPI/Pydantic
- Try out endpoints directly

## Next Steps

1. Implement `services/event_service.py`
2. Update `routes/events.py` to use the service
3. Test endpoints using Swagger UI
4. Implement remaining services
5. Add middleware
6. Write tests
7. Deploy

---

**Backend Status**: Ready for development! 🚀
