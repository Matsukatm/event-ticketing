import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { CheckoutForm } from '../components/CheckoutForm';
import { useCartStore } from '../store/cartStore';
import { useCheckout } from '../hooks/useCheckout';
import { useEventConfigStore } from '../store/eventConfigStore';
import { calculateOrderTotal, formatPrice } from '../utils/formatters';

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { cart, clear: clearCart, getTotal } = useCartStore();
  const { eventConfig } = useEventConfigStore();
  const { mutate: createOrder, isPending } = useCheckout();
  const [error, setError] = useState('');

  if (!cart || cart.items.length === 0 || !eventConfig) {
    return (
      <MainLayout>
        <div className="max-w-2xl mx-auto py-12 text-center">
          <h1 className="text-3xl font-bold mb-4">Cart is Empty</h1>
          <p className="text-gray-600 mb-6">
            Please select some tickets before checking out.
          </p>
          <button
            onClick={() => navigate(-1)}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Back to Event
          </button>
        </div>
      </MainLayout>
    );
  }

  const subtotal = getTotal();
  const { tax, platformFee, total } = calculateOrderTotal(
    subtotal,
    eventConfig.taxPercentage,
    eventConfig.platformFeePercentage
  );

  const handleSubmit = async (formData: any) => {
    setError('');

    try {
      const orderData = {
        eventId: eventConfig.id,
        eventSlug: eventConfig.slug,
        items: cart.items,
        customerName: formData.customerName,
        customerEmail: formData.customerEmail,
        customerPhone: formData.customerPhone,
        paymentMethod: formData.paymentMethod,
        totalAmount: total,
        tax,
        platformFee,
        subtotal,
        currency: eventConfig.currency || 'USD',
      };

      createOrder(orderData, {
        onSuccess: (order) => {
          clearCart();
          navigate(`/payment-status/${order.id}`);
        },
        onError: (err) => {
          setError(
            err instanceof Error ? err.message : 'Failed to create order'
          );
        },
      });
    } catch (err) {
      setError('An unexpected error occurred');
    }
  };

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto py-8">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-bold mb-6">Billing Details</h2>
            <CheckoutForm
              event={eventConfig}
              onSubmit={handleSubmit}
              isLoading={isPending}
            />
          </div>

          <div>
            <h2 className="text-xl font-bold mb-6">Order Review</h2>
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h3 className="font-semibold mb-4">Items</h3>
              <div className="space-y-2 mb-4">
                {cart.items.map((item) => (
                  <div key={item.ticketTypeId} className="flex justify-between text-sm">
                    <span>{item.name} x {item.quantity}</span>
                    <span>
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Tax ({eventConfig.taxPercentage}%)</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Platform Fee ({eventConfig.platformFeePercentage}%)</span>
                  <span>{formatPrice(platformFee)}</span>
                </div>
              </div>

              <div className="border-t pt-4 mt-4">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
