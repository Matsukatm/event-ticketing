# Event Ticketing System - Architecture & Design

## 🎯 System Overview

This is a **white-label, multi-tenant SaaS frontend** for event ticketing. The architecture supports multiple events with dynamic configuration, checkout flow, payment processing, and admin management—all from a single codebase.

## 🏗️ Architecture Decisions

### 1. **Framework Choice: React + Vite**

**Why React?**
- Industry standard for web UI
- Large ecosystem
- Performance optimization built-in
- Strong TypeScript support

**Why Vite?**
- Faster dev server (ES modules)
- Faster production builds (Rollup)
- Better HMR experience
- Smaller bundle sizes

### 2. **State Management: Zustand + React Query**

**Zustand for Client State**
- Auth status and user info
- Shopping cart
- Checkout form data
- Event configuration (local cache)

**React Query for Server State**
- Event fetching with automatic caching
- Order status polling
- Admin dashboard metrics
- Payment status updates
- Automatic refetch on stale data

**Rationale**: Separation of concerns
- Client state (auth, cart) = Zustand (simple, fast)
- Server state (events, orders) = React Query (powerful caching)

### 3. **Form Validation: React Hook Form + Zod**

- **React Hook Form**: Lightweight, performant, uncontrolled components
- **Zod**: Schema validation with TypeScript inference

**Alternative considered**: Formik (rejected: too heavy for this use case)

### 4. **Routing: React Router v6**

- Dynamic routes with URL parameters (`:slug`, `:orderId`)
- Protected routes for admin panel
- Nested layouts
- Programmatic navigation

### 5. **Styling: Tailwind CSS**

- Utility-first approach for speed
- Dynamic theming via CSS variables
- Responsive design out-of-the-box
- Small bundle size

**Dynamic Branding**:
```typescript
--primary-color: from API
--secondary-color: from API
--accent-color: from API
--font-family: from API
```

## 📊 Data Flow

### Event Browsing Flow

```
User visits /event/:slug
    ↓
EventPage loads
    ↓
useEvent hook triggers query
    ↓
API: GET /events/:slug
    ↓
EventConfig fetched → stored in eventConfigStore
    ↓
Branding applied to page
    ↓
UI renders with dynamic data
```

### Shopping & Checkout Flow

```
User selects tickets
    ↓
TicketSelector calls useCartStore.addItem()
    ↓
Items stored in cartStore (persisted to localStorage)
    ↓
Cart component reads store and displays
    ↓
User clicks "Proceed to Checkout"
    ↓
CheckoutForm collects customer details
    ↓
useCheckout hook creates order
    ↓
API: POST /orders
    ↓
Order returned → stored in checkoutStore
    ↓
Navigate to /payment-status/:orderId
    ↓
PaymentStatusPage polls payment status
    ↓
API: GET /payments/status/:orderId (every 3 seconds)
    ↓
On COMPLETED → redirect to /my-ticket/:orderId
```

### Authentication Flow

```
Admin visits /admin/login
    ↓
AdminLoginPage displays form
    ↓
Admin submits credentials
    ↓
useLogin hook triggers mutation
    ↓
API: POST /auth/admin/login
    ↓
Response: { user, token }
    ↓
authStore.setUser() and setToken()
    ↓
Token stored in localStorage
    ↓
Navigate to /admin/dashboard
    ↓
All future requests include Authorization header via axios interceptor
```

## 🔐 Security Architecture

### Authentication & Authorization

1. **Token Storage**: JWT in localStorage (alternative: httpOnly cookies)
2. **Header Injection**: axios interceptor adds `Authorization: Bearer token`
3. **401 Handling**: axios interceptor catches 401 → clears token → redirects to login
4. **Protected Routes**: `ProtectedRoute` wrapper checks `useCheckAuth().isAuthenticated`

### CORS & HTTPS

- Production deployment should enforce HTTPS only
- Backend must configure CORS to allow frontend origin
- No sensitive data in localStorage (only token)

### Input Validation

- All forms validated with Zod
- Backend assumes untrusted input (always revalidate)
- XSS protection via React's default escaping

## 🛒 Cart & Checkout Architecture

### Cart Persistence

```typescript
// useCartStore with Zustand persistence middleware
// Automatically saves to localStorage on each update
// Restored on app load

// Event-scoped: switching events clears cart
```

### Order Creation Atomicity

```typescript
// Client side:
1. Collect customer details
2. Validate with Zod
3. POST /orders with all data

// Server side should:
- Validate inventory (race condition safe)
- Lock ticket quantities
- Create order atomically
- Return orderId
```

### Payment Status Tracking

```typescript
// Frontend polls /payments/status/:orderId
// Every 3 seconds until:
// - COMPLETED → success
// - FAILED → error
// - PENDING → continue polling

// Alternative: WebSocket for real-time updates
// Alternative: Server sends email on completion
```

## 💾 State Persistence Strategy

### Zustand Stores (Auto-Persist)

```typescript
// Configured with persist middleware
// Auto-saves to localStorage on store changes
// Auto-loads from localStorage on app init

useAuthStore()        // user, token, isAuthenticated
useCartStore()        // items, eventSlug, eventId
```

### React Query Cache

```typescript
// Auto-cached via React Query
// Configurable stale times:
// - Event: 5 minutes
// - Orders: 2 minutes
// - Orders (admin): 2 minutes

// Cleared on logout
```

## 🎨 Theming System

### Dynamic Branding

1. Event config fetched from backend
2. Contains branding object:
```typescript
{
  logoUrl: string,
  primaryColor: string,    // hex
  secondaryColor: string,
  accentColor: string,
  fontFamily: string,
  backgroundUrl?: string
}
```

3. Applied via `applyBranding()` function:
```typescript
// Sets CSS variables on document.documentElement
--primary-color: #3b82f6
--secondary-color: #1f2937
...
```

4. Tailwind config uses CSS variables:
```typescript
colors: {
  primary: 'var(--primary-color)',
  ...
}
```

### Fallbacks

- Default colors if not provided
- System fonts if custom font unavailable

## 📱 Responsive Design

- Mobile-first approach
- Tailwind breakpoints: sm, md, lg, xl
- Touch-friendly buttons (min 44px)
- Flexible grid layouts

## 🚀 Performance Optimizations

### Code Splitting

```typescript
// vite.config.ts
rollupOptions: {
  output: {
    manualChunks: {
      'vendor': [
        'react',
        'react-dom',
        'react-router-dom',
        'zustand',
        '@tanstack/react-query',
      ],
    },
  },
}
```

### Query Caching

- Events cached for 5 minutes
- Orders cached for 2 minutes
- Admin metrics cached for 5 minutes

### Component Splitting

- Lazy loading possible via React.lazy()
- Each page is a separate route bundle

## 🧪 Error Handling Strategy

### Levels

1. **Error Boundary**: Global error catching
2. **API Level**: axios interceptors (401 logout)
3. **Form Level**: Zod validation + field errors
4. **Component Level**: try-catch in async functions

### User Feedback

- Inline validation messages (Zod)
- Toast-style notifications (if integrated)
- Fallback error pages
- Helpful error messages

## 🔄 API Integration Pattern

### Centralized Endpoints

```typescript
// src/api/endpoints.ts
export const eventApi = {
  getBySlug: (slug) => apiClient.get(`/events/${slug}`),
  ...
}

export const orderApi = {
  create: (data) => apiClient.post(`/orders`, data),
  ...
}

// Usage:
const { data } = useQuery({
  queryFn: () => eventApi.getBySlug(slug),
})
```

### Request/Response Interceptors

```typescript
// Request: Inject auth token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response: Handle 401
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);
```

## 📝 Type Safety

### TypeScript Configuration

- Strict mode enabled
- All props typed
- No implicit `any`
- Exported types for all data structures

### Type Definitions

```typescript
// Single source of truth for all types
src/types/index.ts

EventConfig
Order
OrderTicket
Cart
CartItem
CheckoutData
PaymentStatus
AdminUser
...
```

## 🧩 Component Architecture

### Presentational vs Container

- **Presentational**: EventHero, TicketDisplay, Cart (no logic)
- **Container**: EventPage (with hooks and data fetching)

### Props Drilling Prevention

- Use stores for global state (auth, cart)
- Use context for layout-level data (MainLayout, AdminLayout)
- Keep local state in components

## 📊 Admin Dashboard

### Metrics View

- Real-time dashboard using TanStack Query
- Configurable refresh rates
- Export capabilities (future enhancement)

### Order Management

- Filterable orders table
- Pagination support
- Search by order ID (future enhancement)

### Check-In Scanner

- QR code scanning (via device camera)
- Manual fallback input
- Real-time validation via API

## 🔗 Integration Points with Backend

### Required Endpoints

**Public**:
- GET /api/events/:slug
- POST /api/orders
- GET /api/orders/:id
- POST /api/payments/initiate
- GET /api/payments/status/:orderId
- POST /api/tickets/validate

**Admin**:
- POST /api/auth/admin/login
- POST /api/auth/admin/logout
- GET /api/auth/admin/me
- GET /api/admin/metrics
- GET /api/admin/events
- GET /api/admin/orders

### Error Response Format

```typescript
{
  success: boolean,
  message?: string,
  error?: string,
  data?: T
}
```

## 🚨 Known Limitations & Future Enhancements

### Current Limitations

- No WebSocket support (polling instead)
- Single-tab only for auth (no cross-tab sync)
- No offline support
- No payment retry logic

### Future Enhancements

- WebSocket for real-time updates
- Offline mode with service worker
- Advanced order search/filtering
- Email delivery tracking
- SMS notifications
- Multiple language support
- Dark mode theme switcher
- Analytics integration

## 📈 Scalability Considerations

### Frontend

- Code splitting already configured
- Caching strategy via React Query
- Image optimization needed
- CDN deployment recommended

### Backend Requirements

- Rate limiting on payment endpoints
- Order inventory locking mechanism
- Payment provider integration
- Email/SMS service integration

---

**Architecture Summary**: This is a modern, scalable React frontend with clear separation of concerns, comprehensive error handling, and production-ready security practices.
