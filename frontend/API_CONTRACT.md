# API Integration Guide

## 🔌 Backend API Contract

This document describes the expected API contract between the frontend and backend.

## 🌐 Base URL

```
Production: https://api.yourdomain.com/api
Development: http://localhost:8000/api
```

## 📦 Response Format

All API responses follow this format:

```json
{
  "success": true,
  "message": "Optional message",
  "data": {},
  "error": null
}
```

### Error Response

```json
{
  "success": false,
  "message": "Error description",
  "data": null,
  "error": {
    "code": "ERROR_CODE",
    "details": "Additional details"
  }
}
```

## 🔐 Authentication

All admin endpoints require Bearer token:

```
Authorization: Bearer <jwt_token>
```

## 📚 Endpoints

### Events

#### Get Event by Slug

```
GET /events/:slug
Authorization: None
```

**Response:**

```json
{
  "data": {
    "id": "evt-123",
    "slug": "summer-festival-2026",
    "name": "Summer Festival 2026",
    "description": "An amazing summer event",
    "startDate": "2026-06-15T18:00:00Z",
    "endDate": "2026-06-15T23:00:00Z",
    "location": "Central Park, NYC",
    "status": "PUBLISHED",
    "capacity": 5000,
    "soldCount": 1250,
    "taxPercentage": 8.5,
    "platformFeePercentage": 3.0,
    "salesStartDate": "2026-05-01T00:00:00Z",
    "salesEndDate": "2026-06-15T17:00:00Z",
    "branding": {
      "logoUrl": "https://...",
      "primaryColor": "#3b82f6",
      "secondaryColor": "#1f2937",
      "accentColor": "#f59e0b",
      "fontFamily": "Segoe UI, sans-serif",
      "backgroundUrl": "https://..."
    },
    "ticketTypes": [
      {
        "id": "tkt-1",
        "name": "General Admission",
        "description": "Standard entry ticket",
        "price": 50.00,
        "currency": "USD",
        "quantity": 5000,
        "quantitySold": 1250,
        "maxPerOrder": 10,
        "minPerOrder": 1
      }
    ],
    "paymentMethods": [
      {
        "id": "pm-1",
        "name": "M-Pesa",
        "type": "MPESA",
        "enabled": true,
        "config": {}
      },
      {
        "id": "pm-2",
        "name": "Credit Card",
        "type": "CARD",
        "enabled": true,
        "config": {}
      }
    ]
  }
}
```

---

### Orders

#### Create Order

```
POST /orders
Authorization: None
Content-Type: application/json
```

**Request:**

```json
{
  "eventId": "evt-123",
  "eventSlug": "summer-festival-2026",
  "items": [
    {
      "ticketTypeId": "tkt-1",
      "quantity": 2,
      "price": 50.00,
      "name": "General Admission"
    }
  ],
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "customerPhone": "+254712345678",
  "paymentMethod": "MPESA",
  "totalAmount": 106.70,
  "tax": 8.50,
  "platformFee": 3.00,
  "subtotal": 100.00,
  "currency": "USD"
}
```

**Response:**

```json
{
  "data": {
    "id": "ord-456",
    "eventId": "evt-123",
    "eventSlug": "summer-festival-2026",
    "customerId": "cust-789",
    "tickets": [
      {
        "id": "tkt-7891",
        "ticketTypeId": "tkt-1",
        "ticketTypeName": "General Admission",
        "qrCode": "tkt-7891-qr-code-string",
        "status": "VALID",
        "usedAt": null
      },
      {
        "id": "tkt-7892",
        "ticketTypeId": "tkt-1",
        "ticketTypeName": "General Admission",
        "qrCode": "tkt-7892-qr-code-string",
        "status": "VALID",
        "usedAt": null
      }
    ],
    "totalAmount": 106.70,
    "tax": 8.50,
    "platformFee": 3.00,
    "subtotal": 100.00,
    "currency": "USD",
    "paymentMethod": "MPESA",
    "paymentStatus": "PENDING",
    "customerEmail": "john@example.com",
    "customerPhone": "+254712345678",
    "customerName": "John Doe",
    "createdAt": "2026-05-15T10:30:00Z",
    "updatedAt": "2026-05-15T10:30:00Z"
  }
}
```

#### Get Order by ID

```
GET /orders/:orderId
Authorization: None
```

**Response:** Same as Create Order response

---

### Payments

#### Initiate Payment

```
POST /payments/initiate
Authorization: None
Content-Type: application/json
```

**Request:**

```json
{
  "orderId": "ord-456",
  "amount": 106.70,
  "currency": "USD",
  "phoneNumber": "+254712345678"
}
```

**Response:**

```json
{
  "data": {
    "orderId": "ord-456",
    "status": "PENDING",
    "message": "Payment initiated. Check your phone for M-Pesa prompt.",
    "redirectUrl": null
  }
}
```

#### Get Payment Status

```
GET /payments/status/:orderId
Authorization: None
```

**Response:**

```json
{
  "data": {
    "orderId": "ord-456",
    "status": "COMPLETED",
    "message": "Payment successful",
    "redirectUrl": "/my-ticket/ord-456"
  }
}
```

**Status values:**
- `PENDING` - Waiting for payment
- `COMPLETED` - Payment successful
- `FAILED` - Payment failed

---

### Tickets

#### Validate Ticket

```
POST /tickets/validate
Authorization: None
Content-Type: application/json
```

**Request:**

```json
{
  "qrCode": "tkt-7891-qr-code-string"
}
```

**Response:**

```json
{
  "data": {
    "id": "tkt-7891",
    "ticketTypeId": "tkt-1",
    "ticketTypeName": "General Admission",
    "qrCode": "tkt-7891-qr-code-string",
    "status": "VALID",
    "orderId": "ord-456",
    "eventId": "evt-123"
  }
}
```

#### Check-In Ticket

```
POST /tickets/:ticketId/checkin
Authorization: Bearer <admin_token>
```

**Response:**

```json
{
  "data": {
    "id": "tkt-7891",
    "status": "USED",
    "usedAt": "2026-06-15T19:30:00Z"
  }
}
```

---

### Admin Authentication

#### Admin Login

```
POST /auth/admin/login
Authorization: None
Content-Type: application/json
```

**Request:**

```json
{
  "email": "admin@example.com",
  "password": "secure_password_123"
}
```

**Response:**

```json
{
  "data": {
    "user": {
      "id": "admin-123",
      "email": "admin@example.com",
      "name": "Admin User",
      "role": "ADMIN",
      "createdAt": "2026-01-01T00:00:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

#### Admin Logout

```
POST /auth/admin/logout
Authorization: Bearer <admin_token>
```

**Response:**

```json
{
  "data": null,
  "success": true
}
```

#### Get Current Admin

```
GET /auth/admin/me
Authorization: Bearer <admin_token>
```

**Response:**

```json
{
  "data": {
    "id": "admin-123",
    "email": "admin@example.com",
    "name": "Admin User",
    "role": "ADMIN",
    "createdAt": "2026-01-01T00:00:00Z"
  }
}
```

---

### Admin Dashboard

#### Get Metrics

```
GET /admin/metrics
Authorization: Bearer <admin_token>
```

**Response:**

```json
{
  "data": {
    "totalEvents": 25,
    "activeEvents": 5,
    "totalRevenue": 125000.50,
    "totalOrders": 2500,
    "totalTicketsSold": 8750,
    "pendingPayments": 45
  }
}
```

#### Get Events

```
GET /admin/events?page=1&limit=10
Authorization: Bearer <admin_token>
```

**Response:**

```json
{
  "data": [
    {
      "id": "evt-123",
      "slug": "summer-festival-2026",
      "name": "Summer Festival 2026",
      "status": "PUBLISHED",
      "startDate": "2026-06-15T18:00:00Z",
      "metrics": {
        "totalOrders": 250,
        "totalRevenue": 12500.00,
        "ticketsSold": 500,
        "pendingPayments": 5
      }
    }
  ],
  "total": 25,
  "page": 1,
  "limit": 10,
  "totalPages": 3
}
```

#### Get Orders

```
GET /admin/orders?eventId=evt-123&status=COMPLETED&page=1&limit=10
Authorization: Bearer <admin_token>
```

**Response:**

```json
{
  "data": [
    {
      "id": "ord-456",
      "customerName": "John Doe",
      "customerEmail": "john@example.com",
      "totalAmount": 106.70,
      "currency": "USD",
      "paymentStatus": "COMPLETED",
      "createdAt": "2026-05-15T10:30:00Z"
    }
  ],
  "total": 250,
  "page": 1,
  "limit": 10,
  "totalPages": 25
}
```

---

## 🔄 Error Codes

| Code | HTTP | Description |
|------|------|-------------|
| `EVENT_NOT_FOUND` | 404 | Event doesn't exist |
| `INVALID_TICKET_TYPE` | 400 | Ticket type not available |
| `INSUFFICIENT_INVENTORY` | 400 | Not enough tickets available |
| `PAYMENT_FAILED` | 402 | Payment processing failed |
| `INVALID_CREDENTIALS` | 401 | Wrong login credentials |
| `UNAUTHORIZED` | 401 | Missing or invalid token |
| `FORBIDDEN` | 403 | Insufficient permissions |
| `INVALID_REQUEST` | 400 | Invalid request format |
| `SERVER_ERROR` | 500 | Internal server error |

---

## 🧪 Testing with cURL

### Get Event

```bash
curl -X GET http://localhost:8000/api/events/test-event
```

### Create Order

```bash
curl -X POST http://localhost:8000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "eventId": "evt-123",
    "eventSlug": "test-event",
    "items": [{"ticketTypeId": "tkt-1", "quantity": 1, "price": 50, "name": "General"}],
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "customerPhone": "+254712345678",
    "paymentMethod": "MPESA",
    "totalAmount": 54.5,
    "tax": 4.5,
    "platformFee": 0,
    "subtotal": 50,
    "currency": "USD"
  }'
```

### Admin Login

```bash
curl -X POST http://localhost:8000/api/auth/admin/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password123"
  }'
```

---

## ⏱️ Rate Limiting

- Default: 1000 requests per minute per IP
- Payment endpoints: 10 requests per minute per IP
- Admin endpoints: 100 requests per minute per token

---

## 🔄 Webhook Events (Optional)

If backend sends webhooks:

```
POST /webhooks/payment-completed
POST /webhooks/ticket-used
POST /webhooks/order-refunded
```

---

**Version:** 1.0
**Last Updated:** 2026-02-07
