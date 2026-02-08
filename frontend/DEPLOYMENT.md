# Deployment Guide - Event Ticketing Frontend

## 📋 Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Backend API endpoints verified
- [ ] SSL/HTTPS enabled
- [ ] CORS configured on backend
- [ ] Payment provider credentials set
- [ ] Analytics integrated (optional)
- [ ] Email/SMS provider configured
- [ ] Database backups configured
- [ ] Monitoring/alerts set up

## 🌍 Environment Configuration

### Production Environment Variables

```env
# .env.production
VITE_API_BASE_URL=https://api.yourdomain.com/api
```

### Development Environment Variables

```env
# .env.development
VITE_API_BASE_URL=http://localhost:8000/api
```

## 🏗️ Build Process

### Production Build

```bash
# Install dependencies
npm ci

# Type check
npm run lint

# Build
npm run build

# Verify build
ls -la dist/
```

### Build Output

```
dist/
├── index.html        # Main entry point
├── assets/
│   ├── index-*.js    # Vendor chunk (React, Router, Query, etc.)
│   ├── index-*.js    # App chunk
│   └── index-*.css   # Styles
```

## 🚀 Deployment Platforms

### Vercel (Recommended for Vite)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Production deployment
vercel --prod
```

**vercel.json config:**

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "env": {
    "VITE_API_BASE_URL": "@api_base_url"
  }
}
```

### Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy

# Production
netlify deploy --prod
```

**netlify.toml config:**

```toml
[build]
command = "npm run build"
publish = "dist"

[build.environment]
VITE_API_BASE_URL = "https://api.yourdomain.com/api"

[[redirects]]
from = "/*"
to = "/index.html"
status = 200
```

### AWS S3 + CloudFront

```bash
# Build
npm run build

# Upload to S3
aws s3 sync dist/ s3://your-bucket-name/

# Invalidate CloudFront cache
aws cloudfront create-invalidation \
  --distribution-id YOUR_DIST_ID \
  --paths "/*"
```

### Docker Deployment

**Dockerfile:**

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**nginx.conf:**

```nginx
events {
  worker_connections 1024;
}

http {
  server {
    listen 80;
    root /usr/share/nginx/html;
    index index.html;

    # SPA routing: all routes point to index.html
    location / {
      try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
      expires 1y;
      add_header Cache-Control "public, immutable";
    }

    # Don't cache HTML (it has hash in filename via Vite)
    location ~ index.html$ {
      expires 0;
      add_header Cache-Control "public, must-revalidate";
    }
  }
}
```

## 🔒 Security Configuration

### HTTPS/SSL

- Use Let's Encrypt (free) or commercial CA
- Enforce HTTPS redirect
- Set HSTS header

```nginx
# nginx example
server {
  listen 443 ssl http2;
  ssl_certificate /etc/ssl/certs/cert.pem;
  ssl_certificate_key /etc/ssl/private/key.pem;
  
  # Redirect HTTP to HTTPS
  if ($scheme != "https") {
    return 301 https://$server_name$request_uri;
  }

  # HSTS
  add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
}
```

### CORS Configuration

**Backend (FastAPI example):**

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://yourdomain.com", "https://www.yourdomain.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### Content Security Policy (CSP)

```nginx
add_header Content-Security-Policy "
  default-src 'self';
  script-src 'self' 'unsafe-inline';
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: https:;
  font-src 'self';
  connect-src 'self' https://api.yourdomain.com;
  frame-ancestors 'none';
" always;
```

## 📊 Performance Optimization

### Bundle Analysis

```bash
# Install analyzer
npm install --save-dev rollup-plugin-visualizer

# Add to vite.config.ts:
import { visualizer } from 'rollup-plugin-visualizer';

export default {
  plugins: [
    visualizer({
      open: true,
      gzipSize: true,
    }),
  ],
}

# Build and analyze
npm run build
```

### Compression

```bash
# Enable gzip on server
gzip on;
gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
gzip_min_length 1000;
gzip_comp_level 6;
```

### CDN Configuration

- Use CDN for static assets (JS, CSS, images)
- Set appropriate cache headers
- Example: Cloudflare, AWS CloudFront, Akamai

## 🔍 Monitoring & Logging

### Error Tracking

**Sentry Integration:**

```typescript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  environment: import.meta.env.MODE,
  tracesSampleRate: 1.0,
});
```

### Application Insights

```typescript
// Application Insights (Azure)
import { ApplicationInsights } from '@microsoft/applicationinsights-web';

const appInsights = new ApplicationInsights({
  config: {
    instrumentationKey: 'YOUR_KEY',
  }
});
```

### Logging

```typescript
// Console logging in development
if (import.meta.env.DEV) {
  console.log('API Call:', method, url);
}

// Structured logging in production
if (import.meta.env.PROD) {
  // Send to logging service (Datadog, LogRocket, etc.)
}
```

## 🧪 Pre-Deployment Testing

### Lighthouse Audit

```bash
# Chrome DevTools → Lighthouse
# Target metrics:
# - Performance: > 90
# - Accessibility: > 90
# - Best Practices: > 90
# - SEO: > 90
```

### Load Testing

```bash
# K6 load test
k6 run load-test.js

# Apache Bench
ab -n 1000 -c 100 https://yourdomain.com

# Wrk
wrk -t12 -c400 -d30s https://yourdomain.com
```

### Smoke Tests

```typescript
// Automated smoke tests
describe('Smoke Tests', () => {
  test('Home page loads', async () => {
    const response = await fetch('https://yourdomain.com');
    expect(response.status).toBe(200);
  });

  test('Event page loads', async () => {
    const response = await fetch('https://yourdomain.com/event/test-event');
    expect(response.status).toBe(200);
  });

  test('API endpoints respond', async () => {
    const response = await fetch('https://api.yourdomain.com/api/health');
    expect(response.status).toBe(200);
  });
});
```

## 📈 Scaling Considerations

### Global Distribution

- Use multi-region deployments
- Implement failover/high availability
- Database read replicas for reporting

### Rate Limiting

- Implement on API endpoints
- Frontend retry logic with exponential backoff

### Database Optimization

- Indexes on frequently queried columns
- Connection pooling
- Query optimization

## 🔄 CI/CD Pipeline

### GitHub Actions Example

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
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
      
      - name: Deploy to Vercel
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
        run: |
          npm install -g vercel
          vercel --prod --token $VERCEL_TOKEN
```

## 🛡️ Rollback Strategy

### Versioning

```bash
# Tag releases
git tag v1.0.0
git push origin v1.0.0

# Rollback to previous version
git checkout v0.9.9
npm run build
# Deploy...
```

### Blue-Green Deployment

- Maintain two production environments
- Switch traffic after validation
- Allows instant rollback

## 📞 Post-Deployment

### Verification Steps

1. Load production site in multiple browsers
2. Test critical user flows (browse, checkout, payment)
3. Verify analytics tracking
4. Check error tracking integration
5. Monitor server logs for errors
6. Verify email/SMS notifications

### Monitoring

- Set up uptime monitoring (UptimeRobot, Pingdom)
- Configure alerts for errors/performance issues
- Daily review of logs and metrics

---

**Deployment Runbook**: Create runbook for deployment, rollback, and incident response procedures.
