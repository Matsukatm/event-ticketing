import React from 'react';
import { useCartStore } from '../store/cartStore';
import { useNavigate } from 'react-router-dom';
import { formatPrice } from '../utils/formatters';
import { X } from 'lucide-react';

export const Cart: React.FC = () => {
  const navigate = useNavigate();
  const { cart, removeItem, updateQuantity, getTotal } = useCartStore();

  if (!cart || cart.items.length === 0) {
    return (
      <div className="bg-gray-100 rounded-lg p-6 text-center">
        <p className="text-gray-600 mb-4">Your cart is empty</p>
        <button
          onClick={() => navigate(-1)}
          className="text-blue-600 hover:underline"
        >
          Continue shopping
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">Cart Summary</h2>

      <div className="space-y-4 mb-6">
        {cart.items.map((item) => (
          <div
            key={item.ticketTypeId}
            className="flex justify-between items-center p-4 border rounded"
          >
            <div className="flex-1">
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-gray-600">
                {item.quantity} x {formatPrice(item.price, cart.items[0] ? 'USD' : 'USD')}
              </p>
            </div>
            <div className="text-right mr-4">
              <p className="font-semibold">
                {formatPrice(item.price * item.quantity)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={item.quantity}
                onChange={(e) =>
                  updateQuantity(item.ticketTypeId, parseInt(e.target.value))
                }
                className="px-2 py-1 border rounded"
              >
                {Array.from({ length: 10 }, (_, i) => i + 1).map((q) => (
                  <option key={q} value={q}>
                    {q}
                  </option>
                ))}
              </select>
              <button
                onClick={() => removeItem(item.ticketTypeId)}
                className="p-1 text-red-600 hover:bg-red-50 rounded"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t pt-4">
        <div className="flex justify-between text-lg font-bold mb-6">
          <span>Total:</span>
          <span>{formatPrice(getTotal())}</span>
        </div>

        <button
          onClick={() => navigate('/checkout')}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-semibold transition"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};
