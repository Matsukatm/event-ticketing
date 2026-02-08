# Quick Integration Guide

## Starting the Project

```bash
# 1. Install dependencies (already done)
npm install

# 2. Start development server
npm run dev

# 3. Navigate to http://localhost:3000
```

## Environment Setup

Create/update `.env` file:
```env
VITE_API_BASE_URL=http://localhost:3001/api
```

## API Endpoints Required

All endpoints documented in `API_CONTRACT.md`. Summary:

### Events
- `GET /events?page=1&limit=10` - List events
- `GET /events/:slug` - Get event by slug
- `POST /events` - Create event (admin)
- `PUT /events/:id` - Update event (admin)
- `DELETE /events/:id` - Delete event (admin)

### Orders
- `POST /orders` - Create order
- `GET /orders/:id` - Get order details
- `GET /orders?eventId=&status=` - List orders (admin)

### Payments
- `POST /payments/mpesa/initiate` - Start M-Pesa payment
- `POST /payments/card/initiate` - Start card payment
- `GET /payments/:orderId/status` - Check payment status

### Authentication (Admin)
- `POST /auth/login` - Admin login
- `POST /auth/logout` - Admin logout
- `GET /auth/verify` - Verify token

### Admin Dashboard
- `GET /admin/metrics` - Dashboard metrics
- `GET /admin/events?page=1&limit=10` - Admin events
- `GET /admin/events/:id/metrics` - Event metrics
- `GET /admin/orders` - All orders
- `POST /admin/orders/:id/checkin` - Check-in ticket

## Key Files to Understand

### API Layer
- `src/api/client.ts` - Axios configuration with interceptors
- `src/api/endpoints.ts` - All API endpoint functions

### State Management
- `src/store/authStore.ts` - User authentication state
- `src/store/cartStore.ts` - Shopping cart state (persisted)
- `src/store/eventConfigStore.ts` - Current event config (persisted)
- `src/store/checkoutStore.ts` - Checkout/payment state

### Hooks for Data Fetching
- `src/hooks/useEvent.ts` - Event queries
- `src/hooks/useAuth.ts` - Login/logout mutations
- `src/hooks/useCheckout.ts` - Order creation & payment polling
- `src/hooks/useAdmin.ts` - Admin dashboard data

### Pages
- Public: `/event/:slug`, `/checkout`, `/payment-status/:orderId`, `/my-ticket/:orderId`
- Admin: `/admin/login`, `/admin/dashboard`, `/admin/orders`, `/admin/checkin`, `/admin/logout`

## Common Tasks

### Adding a New API Endpoint
1. Add function to `src/api/endpoints.ts`:
```typescript
export const eventApi = {
  newMethod: () => apiClient.get('/events/new-endpoint'),
};
```

2. Use in a hook or component with useQuery/useMutation:
```typescript
const { data } = useQuery({
  queryKey: ['key'],
  queryFn: () => eventApi.newMethod().then(res => res.data),
});
```

### Modifying Event Branding
1. Branding comes from `EventConfig.branding` from backend
2. Applied automatically via `src/utils/branding.ts` `applyBranding()`
3. CSS variables: `--primary-color`, `--secondary-color`, `--accent-color`

### Adding Form Validation
1. Add schema to `src/utils/validation.ts`:
```typescript
const mySchema = z.object({
  field: z.string().min(1),
});
```

2. Use in component:
```typescript
const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: zodResolver(mySchema),
});
```

### Payment Status Polling
Payment polling is already implemented in `useCheckout.ts`:
- Polls every 3 seconds until payment completes
- Automatically retries on failure
- Updates UI in real-time

## Troubleshooting

### "Cannot GET /event/:slug"
- Backend event endpoint not returning expected structure
- Check `API_CONTRACT.md` for exact response format

### Cart not persisting
- Check browser localStorage: `cart_key` in `src/store/cartStore.ts`
- Clear cache and try again

### Admin login fails
- Verify backend `POST /auth/login` returns `{ user, token }`
- Check token is stored: localStorage.auth_token

### Build fails
- Run `npm install` to ensure all dependencies
- Clear node_modules: `rm -r node_modules && npm install`
- Check TypeScript: `npm run type-check`

## Performance Tips

1. **Lazy load pages** - Already configured in Vite
2. **Caching** - React Query with 5-min stale time for events
3. **Persistence** - Cart and config cached in localStorage
4. **Code splitting** - Automatic via Vite

## Security Checklist

- [ ] Backend validates all request data
- [ ] Backend implements CORS correctly
- [ ] API uses HTTPS in production
- [ ] JWT tokens have expiry
- [ ] Admin routes require authentication
- [ ] Sensitive data not logged to console
- [ ] Database validates money amounts

## Production Deployment

1. Set `VITE_API_BASE_URL` to production backend
2. Run `npm run build` to generate optimized dist/
3. Deploy dist/ folder to your hosting:
   - Vercel: `vercel --prod`
   - Netlify: Drag & drop dist/
   - Traditional: Upload dist/ to web server

See `DEPLOYMENT.md` for detailed hosting guides.

## Support

- **API Issues**: Check `API_CONTRACT.md`
- **Architecture**: See `ARCHITECTURE.md`
- **Deployment**: See `DEPLOYMENT.md`
- **Testing**: See `TESTING.md`
