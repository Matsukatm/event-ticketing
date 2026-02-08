import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { checkoutSchema } from '../utils/validation';
import type { EventConfig } from '../types';

interface CheckoutFormProps {
  event: EventConfig;
  onSubmit: (data: any) => void;
  isLoading: boolean;
  totalAmount: number;
  totalPaid?: number;
  isFullyPaid?: boolean;
}

type CheckoutFormData = {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  paymentMethod: 'MPESA' | 'CARD' | 'BANK_TRANSFER';
  payInInstallments?: boolean;
  installmentAmount?: number;
};

export const CheckoutForm: React.FC<CheckoutFormProps> = ({
  event,
  onSubmit,
  isLoading,
  totalAmount,
  totalPaid = 0,
  isFullyPaid = false,
}) => {
  const [payInInstallments, setPayInInstallments] = useState(false);
  const remainingBalance = totalAmount - totalPaid;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
  });

  const enabledMethods = event.paymentMethods.filter((m) => m.enabled);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Full Name *
        </label>
        <input
          {...register('customerName')}
          type="text"
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
          placeholder="John Doe"
        />
        {errors.customerName && (
          <p className="text-red-600 text-sm mt-1">
            {errors.customerName.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email *
        </label>
        <input
          {...register('customerEmail')}
          type="email"
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
          placeholder="john@example.com"
        />
        {errors.customerEmail && (
          <p className="text-red-600 text-sm mt-1">
            {errors.customerEmail.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Phone Number *
        </label>
        <input
          {...register('customerPhone')}
          type="tel"
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
          placeholder="+254712345678"
        />
        {errors.customerPhone && (
          <p className="text-red-600 text-sm mt-1">
            {errors.customerPhone.message}
          </p>
        )}
      </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Payment Method *
          </label>
          <div className="space-y-2">
            {enabledMethods.map((method) => (
              <label key={method.id} className="flex items-center">
                <input
                  {...register('paymentMethod')}
                  type="radio"
                  value={method.type}
                  className="mr-2"
                />
                <span>{method.name}</span>
              </label>
            ))}
          </div>
          {errors.paymentMethod && (
            <p className="text-red-600 text-sm mt-1">
              {errors.paymentMethod.message}
            </p>
          )}
        </div>

        {/* Installment Amount Input */}
        {payInInstallments && !isFullyPaid && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Installment Amount *
            </label>
            <input
              {...register('installmentAmount', {
                required: payInInstallments,
                min: totalAmount * 0.1,
                max: remainingBalance
              })}
              type="number"
              step="0.01"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              placeholder={`Min: $${(totalAmount * 0.1).toFixed(2)}`}
            />
            {errors.installmentAmount && (
              <p className="text-red-600 text-sm mt-1">
                {errors.installmentAmount.message}
              </p>
            )}
            <p className="text-sm text-gray-600 mt-1">
              Remaining balance: ${remainingBalance.toFixed(2)}
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading || enabledMethods.length === 0 || isFullyPaid}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 font-semibold transition"
        >
          {isLoading ? 'Processing...' : payInInstallments ? 'Pay Installment' : 'Complete Purchase'}
        </button>
      </form>
    </div>
  );
};
