// Event Types
export interface EventBranding {
  logoUrl: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  fontFamily: string;
  backgroundUrl?: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  type: 'MPESA' | 'CARD' | 'BANK_TRANSFER';
  enabled: boolean;
  config?: Record<string, unknown>;
}

export interface TicketType {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  quantitySold: number;
  maxPerOrder: number;
  minPerOrder: number;
  currency: string;
}

export interface EventConfig {
  id: string;
  slug: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  location: string;
  status: 'DRAFT' | 'PUBLISHED' | 'CANCELLED' | 'COMPLETED';
  branding: EventBranding;
  ticketTypes: TicketType[];
  paymentMethods: PaymentMethod[];
  salesStartDate: string;
  salesEndDate: string;
  capacity: number;
  soldCount: number;
  taxPercentage: number;
  platformFeePercentage: number;
  currency: string;
}

// Cart Types
export interface CartItem {
  ticketTypeId: string;
  quantity: number;
  price: number;
  name: string;
}

export interface Cart {
  items: CartItem[];
  eventSlug: string;
  eventId: string;
}

// Order Types
export interface OrderTicket {
  id: string;
  ticketTypeId: string;
  ticketTypeName: string;
  qrCode: string;
  status: 'VALID' | 'USED' | 'CANCELLED';
  usedAt?: string;
}

export interface Order {
  id: string;
  eventId: string;
  eventSlug: string;
  customerId: string;
  tickets: OrderTicket[];
  totalAmount: number;
  tax: number;
  platformFee: number;
  subtotal: number;
  currency: string;
  paymentMethod: string;
  paymentStatus: 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';
  createdAt: string;
  updatedAt: string;
  customerEmail: string;
  customerPhone: string;
  customerName: string;
}

// Checkout Types
export interface CheckoutData {
  eventId: string;
  eventSlug: string;
  items: CartItem[];
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  paymentMethod: string;
  totalAmount: number;
  tax: number;
  platformFee: number;
  subtotal: number;
  currency: string;
}

export interface PaymentRequest {
  orderId: string;
  amount: number;
  currency: string;
  phoneNumber?: string;
  cardToken?: string;
}

export interface PaymentStatus {
  orderId: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  message: string;
  redirectUrl?: string;
}

// Auth Types
export interface AdminUser {
  id: string;
  email: string;
  role: 'ADMIN' | 'EVENT_MANAGER' | 'SUPPORT';
  name: string;
  createdAt: string;
}

export interface AuthState {
  user: AdminUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: AdminUser;
  token: string;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Admin Dashboard Types
export interface AdminMetrics {
  totalEvents: number;
  activeEvents: number;
  totalRevenue: number;
  totalOrders: number;
  totalTicketsSold: number;
  pendingPayments: number;
}

export interface AdminEventWithMetrics extends EventConfig {
  metrics: {
    totalOrders: number;
    totalRevenue: number;
    ticketsSold: number;
    pendingPayments: number;
  };
}
