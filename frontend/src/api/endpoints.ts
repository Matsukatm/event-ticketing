import apiClient from './client';
import type {
  EventConfig,
  Order,
  PaymentStatus,
  PaymentRequest,
  LoginResponse,
  LoginCredentials,
  AdminMetrics,
  AdminEventWithMetrics,
  PaginatedResponse,
  CheckoutData,
} from '../types';

// Event Endpoints
export const eventApi = {
  getBySlug: (slug: string) => apiClient.get<EventConfig>(`/events/${slug}`),
  
  getAll: (page = 1, limit = 10) =>
    apiClient.get<PaginatedResponse<EventConfig>>('/events', {
      params: { page, limit },
    }),
  
  create: (data: Partial<EventConfig>) =>
    apiClient.post<EventConfig>('/events', data),
  
  update: (id: string, data: Partial<EventConfig>) =>
    apiClient.put<EventConfig>(`/events/${id}`, data),
  
  delete: (id: string) => apiClient.delete(`/events/${id}`),
};

// Order Endpoints
export const orderApi = {
  create: (data: CheckoutData) =>
    apiClient.post<Order>('/orders', data),
  
  getById: (orderId: string) =>
    apiClient.get<Order>(`/orders/${orderId}`),
  
  getByEventId: (eventId: string, page = 1, limit = 10) =>
    apiClient.get<PaginatedResponse<Order>>(`/events/${eventId}/orders`, {
      params: { page, limit },
    }),
  
  getAll: (page = 1, limit = 10, status?: string) =>
    apiClient.get<PaginatedResponse<Order>>('/orders', {
      params: { page, limit, status },
    }),
  
  cancel: (orderId: string) =>
    apiClient.post(`/orders/${orderId}/cancel`),
  
  refund: (orderId: string) =>
    apiClient.post(`/orders/${orderId}/refund`),
};

// Payment Endpoints
export const paymentApi = {
  initiate: (data: PaymentRequest) =>
    apiClient.post<PaymentStatus>('/payments/initiate', data),
  
  getStatus: (orderId: string) =>
    apiClient.get<PaymentStatus>(`/payments/status/${orderId}`),
  
  poll: (orderId: string) =>
    apiClient.get<PaymentStatus>(`/payments/poll/${orderId}`),
  
  webhook: (data: Record<string, unknown>) =>
    apiClient.post('/payments/webhook', data),
};

// Ticket Endpoints
export const ticketApi = {
  getById: (ticketId: string) =>
    apiClient.get(`/tickets/${ticketId}`),
  
  validate: (qrCode: string) =>
    apiClient.post(`/tickets/validate`, { qrCode }),
  
  checkIn: (ticketId: string) =>
    apiClient.post(`/tickets/${ticketId}/checkin`),
};

// Auth Endpoints
export const authApi = {
  login: (credentials: LoginCredentials) =>
    apiClient.post<LoginResponse>('/auth/admin/login', credentials),
  
  logout: () => apiClient.post('/auth/admin/logout'),
  
  me: () => apiClient.get('/auth/admin/me'),
};

// Admin Dashboard Endpoints
export const adminApi = {
  getMetrics: () =>
    apiClient.get<AdminMetrics>('/admin/metrics'),
  
  getEvents: (page = 1, limit = 10) =>
    apiClient.get<PaginatedResponse<AdminEventWithMetrics>>(
      '/admin/events',
      { params: { page, limit } }
    ),
  
  getEventMetrics: (eventId: string) =>
    apiClient.get(`/admin/events/${eventId}/metrics`),
  
  getOrders: (eventId?: string, status?: string, page = 1, limit = 10) =>
    apiClient.get<PaginatedResponse<Order>>('/admin/orders', {
      params: { eventId, status, page, limit },
    }),
  
  exportOrders: (eventId: string) =>
    apiClient.get(`/admin/events/${eventId}/orders/export`, {
      responseType: 'blob',
    }),
};
