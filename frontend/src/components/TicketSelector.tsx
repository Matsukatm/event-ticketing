import React, { useState } from 'react';
import type { TicketType } from '../types';
import { useCartStore } from '../store/cartStore';

interface TicketSelectorProps {
  tickets: TicketType[];
  eventSlug: string;
  eventId: string;
}

export const TicketSelector: React.FC<TicketSelectorProps> = ({
  tickets,
  eventSlug,
  eventId,
}) => {
  const { addItem } = useCartStore();
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [message, setMessage] = useState('');

  const handleQuantityChange = (ticketTypeId: string, quantity: number) => {
    setQuantities((prev) => ({
      ...prev,
      [ticketTypeId]: quantity,
    }));
  };

  const handleAddToCart = (ticket: TicketType) => {
    const quantity = quantities[ticket.id] || 1;

    if (quantity < ticket.minPerOrder || quantity > ticket.maxPerOrder) {
      setMessage(
        `Quantity must be between ${ticket.minPerOrder} and ${ticket.maxPerOrder}`
      );
      return;
    }

    if (ticket.quantitySold + quantity > ticket.quantity) {
      setMessage('Not enough tickets available');
      return;
    }

    addItem(
      {
        ticketTypeId: ticket.id,
        quantity,
        price: ticket.price,
        name: ticket.name,
      },
      eventSlug,
      eventId
    );

    setMessage(`✓ ${quantity} ${ticket.name} ticket(s) added`);
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="space-y-6">
      {message && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
          {message}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tickets.map((ticket) => {
          const available = ticket.quantity - ticket.quantitySold;
          const quantity = quantities[ticket.id] || 1;

          return (
            <div
              key={ticket.id}
              className="border rounded-lg p-6 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2">{ticket.name}</h3>
              <p className="text-gray-600 mb-3">{ticket.description}</p>
              <div className="mb-4">
                <p className="text-2xl font-bold text-blue-600">
                  {ticket.price.toFixed(2)} {ticket.currency}
                </p>
                <p className="text-sm text-gray-500">
                  {available} of {ticket.quantity} available
                </p>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <label htmlFor={`qty-${ticket.id}`} className="text-sm">
                  Quantity:
                </label>
                <select
                  id={`qty-${ticket.id}`}
                  value={quantity}
                  onChange={(e) =>
                    handleQuantityChange(ticket.id, parseInt(e.target.value))
                  }
                  disabled={available === 0}
                  className="px-2 py-1 border rounded disabled:opacity-50"
                >
                  {Array.from(
                    {
                      length: Math.min(
                        ticket.maxPerOrder,
                        available,
                        10
                      ),
                    },
                    (_, i) => i + 1
                  ).map((q) => (
                    <option key={q} value={q}>
                      {q}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => handleAddToCart(ticket)}
                disabled={available === 0}
                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                {available === 0 ? 'Sold Out' : 'Add to Cart'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
