import React, { useState } from 'react';
import type { PaymentMethod } from '../types';
import { formatPrice } from '../utils/formatters';

interface PaymentFormProps {
  paymentMethod: PaymentMethod;
  amount: number;
  currency: string;
  onSubmit: (data: any) => void;
  isLoading: boolean;
}

export const PaymentForm: React.FC<PaymentFormProps> = ({
  paymentMethod,
  amount,
  currency,
  onSubmit,
  isLoading,
}) => {
  const [formData, setFormData] = useState({
    phoneNumber: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {paymentMethod.type === 'MPESA' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            M-Pesa Phone Number
          </label>
          <input
            type="tel"
            required
            value={formData.phoneNumber}
            onChange={(e) =>
              setFormData({ ...formData, phoneNumber: e.target.value })
            }
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600"
            placeholder="+254712345678"
          />
          <p className="text-xs text-gray-500 mt-1">
            You will receive an M-Pesa prompt to complete the payment
          </p>
        </div>
      )}

      {paymentMethod.type === 'CARD' && (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Card Number
            </label>
            <input
              type="text"
              required
              value={formData.cardNumber}
              onChange={(e) =>
                setFormData({ ...formData, cardNumber: e.target.value })
              }
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600"
              placeholder="4111 1111 1111 1111"
              maxLength={19}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Expiry Date
              </label>
              <input
                type="text"
                required
                value={formData.expiryDate}
                onChange={(e) =>
                  setFormData({ ...formData, expiryDate: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600"
                placeholder="MM/YY"
                maxLength={5}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                CVV
              </label>
              <input
                type="text"
                required
                value={formData.cvv}
                onChange={(e) =>
                  setFormData({ ...formData, cvv: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600"
                placeholder="123"
                maxLength={4}
              />
            </div>
          </div>
        </>
      )}

      <div className="bg-gray-100 p-4 rounded-lg">
        <p className="text-sm text-gray-600">Amount to Pay:</p>
        <p className="text-2xl font-bold">
          {formatPrice(amount, currency)}
        </p>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 font-semibold transition"
      >
        {isLoading ? 'Processing Payment...' : 'Pay Now'}
      </button>
    </form>
  );
};
