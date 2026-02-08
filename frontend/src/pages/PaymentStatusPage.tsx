import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { useOrder } from '../hooks/useCheckout';
import { OrderSummary } from '../components/OrderSummary';
import { CheckCircle, AlertCircle, Clock } from 'lucide-react';

export const PaymentStatusPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const [autoRetry, setAutoRetry] = useState(false);

  const { data: orderData } = useOrder(orderId!);
  const order = orderData?.data;

  // Poll for payment status updates
  useEffect(() => {
    if (!order) return;

    if (order.paymentStatus === 'COMPLETED') {
      // Payment successful, redirect after delay
      const timer = setTimeout(() => {
        navigate(`/my-ticket/${orderId}`);
      }, 3000);
      return () => clearTimeout(timer);
    }

    if (order.paymentStatus === 'FAILED' && autoRetry) {
      // Auto-retry failed payments
      const timer = setTimeout(() => {
        setAutoRetry(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [order, autoRetry, orderId, navigate]);

  if (!order) {
    return (
      <MainLayout>
        <div className="max-w-2xl mx-auto py-12 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>Loading payment details...</p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            {order.paymentStatus === 'COMPLETED' && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
                <CheckCircle className="mx-auto mb-4 text-green-600" size={48} />
                <h2 className="text-2xl font-bold text-green-700 mb-2">
                  Payment Successful!
                </h2>
                <p className="text-green-600 mb-4">
                  Your tickets have been confirmed.
                </p>
                <p className="text-sm text-gray-600">
                  Redirecting to your tickets in 3 seconds...
                </p>
              </div>
            )}

            {order.paymentStatus === 'PENDING' && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8">
                <Clock className="mx-auto mb-4 text-yellow-600" size={48} />
                <h2 className="text-2xl font-bold text-yellow-700 mb-2 text-center">
                  Waiting for Payment
                </h2>
                <p className="text-yellow-600 text-center mb-6">
                  Please complete the payment process to activate your tickets.
                </p>

                {order.paymentMethod === 'MPESA' && (
                  <div className="bg-white p-4 rounded border border-yellow-200">
                    <p className="text-sm font-semibold mb-2">
                      Complete M-Pesa Payment:
                    </p>
                    <ol className="text-sm space-y-1 list-decimal list-inside">
                      <li>Go to your M-Pesa menu</li>
                      <li>Enter your M-Pesa PIN</li>
                      <li>Wait for confirmation</li>
                      <li>Payment will be verified automatically</li>
                    </ol>
                  </div>
                )}

                <button
                  onClick={() => setAutoRetry(true)}
                  className="mt-6 w-full bg-yellow-600 text-white py-2 rounded hover:bg-yellow-700"
                >
                  Refresh Status
                </button>
              </div>
            )}

            {order.paymentStatus === 'FAILED' && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-8">
                <AlertCircle className="mx-auto mb-4 text-red-600" size={48} />
                <h2 className="text-2xl font-bold text-red-700 mb-2 text-center">
                  Payment Failed
                </h2>
                <p className="text-red-600 text-center mb-6">
                  Your payment could not be processed. Please try again.
                </p>
                <button
                  onClick={() => navigate(`/checkout`)}
                  className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700"
                >
                  Try Another Payment Method
                </button>
              </div>
            )}
          </div>

          <div>
            <OrderSummary order={order} />
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
