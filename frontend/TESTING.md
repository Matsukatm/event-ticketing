# Testing Guide - Event Ticketing Frontend

## 🧪 Testing Strategy

This document covers testing approaches for the Event Ticketing frontend.

## 📋 Unit Testing (Future Implementation)

Recommended setup: **Vitest + React Testing Library**

### Example Unit Tests

```typescript
// src/__tests__/hooks/useEvent.test.ts
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEvent } from '../../hooks/useEvent';

describe('useEvent', () => {
  it('should fetch event configuration', async () => {
    const queryClient = new QueryClient();
    const wrapper = ({ children }) => (
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    );

    const { result } = renderHook(() => useEvent('test-event'), { wrapper });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data?.name).toBe('Test Event');
  });

  it('should handle errors', async () => {
    // Mock API error
    // Verify error state
  });
});
```

### Component Tests

```typescript
// src/__tests__/components/TicketSelector.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { TicketSelector } from '../../components/TicketSelector';

describe('TicketSelector', () => {
  it('should render ticket options', () => {
    const tickets = [
      {
        id: '1',
        name: 'General',
        price: 50,
        quantity: 100,
        quantitySold: 0,
        maxPerOrder: 10,
        minPerOrder: 1,
        currency: 'USD',
        description: 'General admission',
      },
    ];

    render(
      <TicketSelector tickets={tickets} eventSlug="test" eventId="1" />
    );

    expect(screen.getByText('General')).toBeInTheDocument();
    expect(screen.getByText('$50.00')).toBeInTheDocument();
  });

  it('should add tickets to cart', () => {
    // Test add to cart functionality
  });
});
```

## 🔄 Integration Testing

### Checkout Flow Test

```typescript
describe('Checkout Flow', () => {
  it('should complete purchase successfully', async () => {
    // 1. Navigate to event
    // 2. Select tickets
    // 3. Add to cart
    // 4. Proceed to checkout
    // 5. Fill customer details
    // 6. Select payment method
    // 7. Submit order
    // 8. Verify order created
    // 9. Verify redirected to payment status
  });

  it('should handle payment failure gracefully', async () => {
    // Similar to above but verify error handling
  });
});
```

## 🎯 E2E Testing (Recommended: Playwright or Cypress)

### Playwright Setup

```bash
npm install --save-dev @playwright/test
```

### Example E2E Tests

```typescript
// e2e/checkout.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Ticket Purchase Flow', () => {
  test('should purchase tickets successfully', async ({ page }) => {
    // Navigate to event page
    await page.goto('http://localhost:3000/event/test-event');
    
    // Wait for page to load
    await page.waitForSelector('[data-testid="event-hero"]');
    expect(await page.locator('h1').first().textContent()).toContain('Test Event');

    // Select tickets
    await page.locator('select[name="qty-ticket-1"]').selectOption('2');
    await page.locator('button:has-text("Add to Cart")').click();

    // Verify cart updated
    await expect(page.locator('[data-testid="cart-count"]')).toContainText('2');

    // Proceed to checkout
    await page.locator('button:has-text("Proceed to Checkout")').click();
    await page.waitForURL('**/checkout');

    // Fill customer details
    await page.fill('[name="customerName"]', 'John Doe');
    await page.fill('[name="customerEmail"]', 'john@example.com');
    await page.fill('[name="customerPhone"]', '+254712345678');

    // Select payment method
    await page.locator('input[value="MPESA"]').check();

    // Submit
    await page.locator('button:has-text("Complete Purchase")').click();

    // Verify redirected to payment status
    await page.waitForURL('**/payment-status/**');
    await expect(page.locator('[data-testid="payment-pending"]')).toBeVisible();
  });

  test('should handle payment timeout', async ({ page }) => {
    // Navigate through checkout
    // Simulate payment timeout
    // Verify error message
    // Verify retry option
  });

  test('should validate form inputs', async ({ page }) => {
    await page.goto('http://localhost:3000/checkout');
    
    // Try empty submission
    await page.locator('button:has-text("Complete Purchase")').click();
    
    // Verify validation errors
    await expect(page.locator('[data-testid="error-customerName"]')).toBeVisible();
    await expect(page.locator('[data-testid="error-customerEmail"]')).toBeVisible();
  });
});
```

### playwright.config.ts

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
```

### Run E2E Tests

```bash
# Install
npm install --save-dev @playwright/test

# Run tests
npx playwright test

# Run in headed mode
npx playwright test --headed

# Run specific test
npx playwright test e2e/checkout.spec.ts

# Debug mode
npx playwright test --debug
```

## ✅ Manual Testing Checklist

### Public Event Flow

- [ ] Load event page with correct slug
- [ ] Event details display correctly
- [ ] Ticket prices match config
- [ ] Branding (colors, logo) applies correctly
- [ ] Can select tickets and add to cart
- [ ] Cart persists on page reload
- [ ] Can modify cart quantities
- [ ] Can remove items from cart
- [ ] Checkout form validates
- [ ] Payment method options show correctly
- [ ] Order created successfully
- [ ] Payment status page polls correctly
- [ ] Tickets display with QR codes
- [ ] Can download/print tickets

### Admin Flow

- [ ] Admin login page accessible
- [ ] Can login with valid credentials
- [ ] Invalid credentials show error
- [ ] Redirected to dashboard on success
- [ ] Dashboard shows correct metrics
- [ ] Can view events list
- [ ] Can view orders with filters
- [ ] Can access check-in page
- [ ] Can scan/enter QR codes
- [ ] Logout clears session
- [ ] Unauthenticated access redirects to login

### Edge Cases

- [ ] Event with no tickets available
- [ ] Event sales not started
- [ ] Event has ended
- [ ] Network timeout handling
- [ ] API error responses
- [ ] Cart overflow (max quantity exceeded)
- [ ] Payment timeout/retry
- [ ] Multiple browser tabs
- [ ] Mobile responsiveness
- [ ] Accessibility (keyboard navigation, screen readers)

## 🔍 Performance Testing

### Lighthouse Audit

```bash
# Run in Chrome DevTools
# Target: >90 on all metrics

# Or use CLI
npm install --save-dev @lighthouse/cli
```

### Bundle Analysis

```bash
# Add to vite.config.ts:
import { visualizer } from 'rollup-plugin-visualizer';

# Build and analyze
npm run build
open dist/stats.html
```

### Load Testing

```bash
# Using K6
npm install --save-dev k6

# k6/load-test.js
import http from 'k6/http';
import { check } from 'k6';

export let options = {
  stages: [
    { duration: '30s', target: 20 },
    { duration: '1m30s', target: 100 },
    { duration: '20s', target: 0 },
  ],
};

export default function () {
  let response = http.get('http://localhost:3000/event/test-event');
  check(response, {
    'status is 200': (r) => r.status === 200,
  });
}

# Run
k6 run k6/load-test.js
```

## 📊 Monitoring & Debugging

### Browser DevTools

- **Network Tab**: Monitor API calls
- **Performance Tab**: Check rendering performance
- **Console**: Check for errors and warnings
- **React DevTools**: Inspect component hierarchy
- **Redux/Zustand DevTools**: Check state changes

### Error Tracking Setup

```typescript
// src/api/client.ts
apiClient.interceptors.response.use(
  response => response,
  error => {
    if (error.response) {
      console.error('API Error:', {
        status: error.response.status,
        data: error.response.data,
        url: error.config.url,
      });
      
      // Send to error tracking service
      trackError(error);
    }
    return Promise.reject(error);
  }
);
```

## 🚀 CI/CD Testing

### Pre-commit Hooks

```bash
npm install --save-dev husky lint-staged

# .husky/pre-commit
#!/bin/sh
. "$(dirname "$0")/_/husky.sh"
npm run lint
npm run build
```

### GitHub Actions

```yaml
name: Test

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - run: npm ci
      - run: npm run lint
      - run: npm run build
      - run: npm run test:e2e (if configured)
```

## 📝 Test Data

### Mock Event

```json
{
  "id": "evt-test",
  "slug": "test-event",
  "name": "Test Event",
  "startDate": "2026-06-15T18:00:00Z",
  "endDate": "2026-06-15T23:00:00Z",
  "location": "Test Venue",
  "capacity": 1000,
  "soldCount": 500,
  "taxPercentage": 8.5,
  "platformFeePercentage": 3.0,
  "salesStartDate": "2026-05-01T00:00:00Z",
  "salesEndDate": "2026-06-15T17:00:00Z",
  "branding": {
    "logoUrl": "https://example.com/logo.png",
    "primaryColor": "#3b82f6",
    "secondaryColor": "#1f2937",
    "accentColor": "#f59e0b",
    "fontFamily": "sans-serif"
  },
  "ticketTypes": [
    {
      "id": "tkt-1",
      "name": "General Admission",
      "price": 50.00,
      "currency": "USD",
      "quantity": 1000,
      "quantitySold": 500,
      "maxPerOrder": 10,
      "minPerOrder": 1
    }
  ],
  "paymentMethods": [
    {
      "id": "pm-1",
      "name": "M-Pesa",
      "type": "MPESA",
      "enabled": true
    },
    {
      "id": "pm-2",
      "name": "Card",
      "type": "CARD",
      "enabled": true
    }
  ]
}
```

---

**Testing Standards**: Maintain >80% code coverage for critical paths (auth, checkout, payment).
