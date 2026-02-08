import { z } from 'zod';

// Event validation
export const eventConfigSchema = z.object({
  slug: z.string().min(1, 'Event slug is required'),
  name: z.string().min(1, 'Event name is required'),
  description: z.string().optional(),
  startDate: z.string().datetime('Invalid start date'),
  endDate: z.string().datetime('Invalid end date'),
});

// Checkout validation
export const checkoutSchema = z.object({
  customerName: z.string().min(2, 'Name must be at least 2 characters'),
  customerEmail: z.string().email('Invalid email address'),
  customerPhone: z.string().min(9, 'Invalid phone number'),
  paymentMethod: z.enum(['MPESA', 'CARD', 'BANK_TRANSFER']),
});

// Login validation
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

// Ticket selection validation
export const ticketSelectionSchema = z.object({
  ticketTypeId: z.string().min(1, 'Ticket type is required'),
  quantity: z
    .number()
    .min(1, 'Quantity must be at least 1')
    .max(100, 'Quantity cannot exceed 100'),
});
