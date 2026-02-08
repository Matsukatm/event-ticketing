import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Cart, CartItem } from '../types';

interface CartStore {
  cart: Cart | null;
  addItem: (item: CartItem, eventSlug: string, eventId: string) => void;
  removeItem: (ticketTypeId: string) => void;
  updateQuantity: (ticketTypeId: string, quantity: number) => void;
  clear: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cart: null,

      addItem: (item, eventSlug, eventId) =>
        set((state) => {
          if (
            state.cart &&
            (state.cart.eventSlug !== eventSlug ||
              state.cart.eventId !== eventId)
          ) {
            // Clear cart if switching events
            return {
              cart: {
                items: [item],
                eventSlug,
                eventId,
              },
            };
          }

          const existingItem = state.cart?.items.find(
            (i) => i.ticketTypeId === item.ticketTypeId
          );

          if (existingItem) {
            return {
              cart: {
                items: state.cart!.items.map((i) =>
                  i.ticketTypeId === item.ticketTypeId
                    ? {
                        ...i,
                        quantity: i.quantity + item.quantity,
                      }
                    : i
                ),
                eventSlug,
                eventId,
              },
            };
          }

          return {
            cart: {
              items: [...(state.cart?.items || []), item],
              eventSlug,
              eventId,
            },
          };
        }),

      removeItem: (ticketTypeId) =>
        set((state) => ({
          cart: state.cart
            ? {
                ...state.cart,
                items: state.cart.items.filter(
                  (i) => i.ticketTypeId !== ticketTypeId
                ),
              }
            : null,
        })),

      updateQuantity: (ticketTypeId, quantity) =>
        set((state) => ({
          cart: state.cart
            ? {
                ...state.cart,
                items:
                  quantity <= 0
                    ? state.cart.items.filter(
                        (i) => i.ticketTypeId !== ticketTypeId
                      )
                    : state.cart.items.map((i) =>
                        i.ticketTypeId === ticketTypeId
                          ? { ...i, quantity }
                          : i
                      ),
              }
            : null,
        })),

      clear: () => set({ cart: null }),

      getTotal: () => {
        const state = get();
        return (
          state.cart?.items.reduce(
            (total, item) => total + item.price * item.quantity,
            0
          ) || 0
        );
      },

      getItemCount: () => {
        const state = get();
        return (
          state.cart?.items.reduce((count, item) => count + item.quantity, 0) ||
          0
        );
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);
