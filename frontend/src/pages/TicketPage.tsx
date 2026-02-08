import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { TicketDisplay } from '../components/TicketDisplay';
import { useOrder } from '../hooks/useCheckout';
import { formatEventDateTime } from '../utils/formatters';

export const TicketPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { data: orderData, isLoading } = useOrder(orderId!);

  const order = orderData?.data;

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex justify-center items-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p>Loading your tickets...</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!order) {
    return (
      <MainLayout>
        <div className="text-center py-12">
          <h1 className="text-3xl font-bold text-red-600 mb-4">Ticket Not Found</h1>
          <p className="text-gray-600">
            The ticket you're looking for doesn't exist.
          </p>
        </div>
      </MainLayout>
    );
  }

  if (order.paymentStatus !== 'COMPLETED') {
    return (
      <Navigate to={`/payment-status/${orderId}`} replace />
    );
  }

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto py-8">
        <h1 className="text-3xl font-bold mb-2">Your Tickets</h1>
        <p className="text-gray-600 mb-8">
          Order #{order.id} • {order.tickets.length} ticket(s)
        </p>

        <div className="space-y-6">
          {order.tickets.map((ticket) => (
            <TicketDisplay
              key={ticket.id}
              ticket={ticket}
              eventName={order.eventSlug}
              eventDate={formatEventDateTime(new Date().toISOString())} // In production, get from event config
              customerName={order.customerName}
            />
          ))}
        </div>

        <div className="mt-8 bg-blue-50 border-l-4 border-blue-400 p-4">
          <h3 className="font-semibold text-blue-900 mb-2">Event Details</h3>
          <p className="text-blue-800 text-sm">
            Please arrive at least 30 minutes before the event starts.
            Bring a valid ID and present your QR code at the entrance.
          </p>
        </div>
      </div>
    </MainLayout>
  );
};
