import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import { ErrorBoundary } from './layouts/ErrorBoundary';
import { useCheckAuth } from './hooks/useAuth';

// Pages
import { EventPage } from './pages/EventPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { PaymentStatusPage } from './pages/PaymentStatusPage';
import { TicketPage } from './pages/TicketPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminOrdersPage } from './pages/AdminOrdersPage';
import { AdminCheckInPage } from './pages/AdminCheckInPage';
import { AdminLogoutPage } from './pages/AdminLogoutPage';

// Create a query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

// Protected route wrapper
interface ProtectedRouteProps {
  element: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ element }) => {
  const { isAuthenticated } = useCheckAuth();
  return isAuthenticated ? <>{element}</> : <Navigate to="/admin/login" replace />;
};

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/event/:slug" element={<EventPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/payment-status/:orderId" element={<PaymentStatusPage />} />
            <Route path="/my-ticket/:orderId" element={<TicketPage />} />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin/logout" element={<AdminLogoutPage />} />
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute element={<AdminDashboardPage />} />
              }
            />
            <Route
              path="/admin/orders"
              element={<ProtectedRoute element={<AdminOrdersPage />} />}
            />
            <Route
              path="/admin/checkin"
              element={<ProtectedRoute element={<AdminCheckInPage />} />}
            />

            {/* Fallback */}
            <Route path="/" element={<Navigate to="/event/default" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
