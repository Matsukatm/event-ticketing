import { create } from 'zustand';
import type { CheckoutData, Order } from '../types';

interface CheckoutStore {
  checkoutData: CheckoutData | null;
  currentOrder: Order | null;
  paymentPending: boolean;
  paymentError?: string;
  setCheckoutData: (data: CheckoutData) => void;
  setCurrentOrder: (order: Order | null) => void;
  setPaymentPending: (pending: boolean) => void;
  setPaymentError: (error?: string) => void;
  reset: () => void;
}

export const useCheckoutStore = create<CheckoutStore>((set) => ({
  checkoutData: null,
  currentOrder: null,
  paymentPending: false,
  paymentError: undefined,

  setCheckoutData: (data) => set({ checkoutData: data, paymentError: undefined }),
  
  setCurrentOrder: (order) => set({ currentOrder: order }),
  
  setPaymentPending: (pending) => set({ paymentPending: pending }),
  
  setPaymentError: (error) => set({ paymentError: error }),
  
  reset: () =>
    set({
      checkoutData: null,
      currentOrder: null,
      paymentPending: false,
      paymentError: undefined,
    }),
}));
