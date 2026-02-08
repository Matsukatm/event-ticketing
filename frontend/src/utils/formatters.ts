/**
 * Format price to display currency
 */
export const formatPrice = (
  amount: number,
  currency: string = 'USD',
  locale: string = 'en-US'
): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
};

/**
 * Format date to readable format
 */
export const formatDate = (
  dateString: string,
  format: 'short' | 'long' = 'long'
): string => {
  const date = new Date(dateString);
  if (format === 'short') {
    return date.toLocaleDateString();
  }
  return date.toLocaleString();
};

/**
 * Format date time for event display
 */
export const formatEventDateTime = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Check if event is currently on sale
 */
export const isEventOnSale = (
  salesStartDate: string,
  salesEndDate: string
): boolean => {
  const now = new Date();
  const startDate = new Date(salesStartDate);
  const endDate = new Date(salesEndDate);
  return now >= startDate && now <= endDate;
};

/**
 * Check if event has started
 */
export const hasEventStarted = (startDate: string): boolean => {
  return new Date() >= new Date(startDate);
};

/**
 * Check if event has ended
 */
export const hasEventEnded = (endDate: string): boolean => {
  return new Date() >= new Date(endDate);
};

/**
 * Calculate remaining time until event
 */
export const getTimeUntilEvent = (
  startDate: string
): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
} | null => {
  const now = new Date().getTime();
  const eventTime = new Date(startDate).getTime();
  const distance = eventTime - now;

  if (distance < 0) {
    return null; // Event has started
  }

  return {
    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
    hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((distance % (1000 * 60)) / 1000),
  };
};

/**
 * Generate order reference number
 */
export const generateOrderRef = (): string => {
  return `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
};

/**
 * Check if ticket type is available
 */
export const isTicketAvailable = (
  quantity: number,
  quantitySold: number,
  totalQuantity: number
): boolean => {
  return quantitySold + quantity <= totalQuantity;
};

/**
 * Calculate total with tax and platform fee
 */
export const calculateOrderTotal = (
  subtotal: number,
  taxPercentage: number,
  platformFeePercentage: number
): { tax: number; platformFee: number; total: number } => {
  const tax = subtotal * (taxPercentage / 100);
  const platformFee = subtotal * (platformFeePercentage / 100);
  const total = subtotal + tax + platformFee;

  return {
    tax: Math.round(tax * 100) / 100,
    platformFee: Math.round(platformFee * 100) / 100,
    total: Math.round(total * 100) / 100,
  };
};
