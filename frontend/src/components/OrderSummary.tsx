import React from 'react';
import type { Order } from '../types';
import { formatPrice, formatDate } from '../utils/formatters';

interface OrderSummaryProps {
  order: Order;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({ order }) => {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

      <div className="space-y-4 mb-6">
        <div className="flex justify-between">
          <span>Order ID:</span>
          <span className="font-mono">{order.id}</span>
        </div>
        <div className="flex justify-between">
          <span>Date:</span>
          <span>{formatDate(order.createdAt)}</span>
        </div>
        <div className="flex justify-between">
          <span>Status:</span>
          <span
            className={`px-3 py-1 rounded text-white ${
              order.paymentStatus === 'COMPLETED'
                ? 'bg-green-600'
                : order.paymentStatus === 'PENDING'
                  ? 'bg-yellow-600'
                  : 'bg-red-600'
            }`}
          >
            {order.paymentStatus}
          </span>
        </div>
      </div>

      <div className="border-t pt-4 space-y-2 mb-4">
        <div className="flex justify-between">
          <span>Subtotal:</span>
          <span>{formatPrice(order.subtotal, order.currency)}</span>
        </div>
        <div className="flex justify-between">
          <span>Tax:</span>
          <span>{formatPrice(order.tax, order.currency)}</span>
        </div>
        <div className="flex justify-between">
          <span>Platform Fee:</span>
          <span>{formatPrice(order.platformFee, order.currency)}</span>
        </div>
      </div>

      <div className="border-t pt-4">
        <div className="flex justify-between text-lg font-bold">
          <span>Total:</span>
          <span>{formatPrice(order.totalAmount, order.currency)}</span>
        </div>
      </div>
    </div>
  );
};
