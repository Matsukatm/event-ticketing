import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { EventHero } from '../components/EventHero';
import { EventDetails } from '../components/EventDetails';
import { TicketSelector } from '../components/TicketSelector';
import { Cart } from '../components/Cart';
import { useEvent } from '../hooks/useEvent';
import { useEventConfigStore } from '../store/eventConfigStore';
import { hasEventEnded, isEventOnSale } from '../utils/formatters';

export const EventPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { isLoading, error } = useEvent(slug!);
  const { eventConfig } = useEventConfigStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex justify-center items-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p>Loading event...</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (error || !eventConfig) {
    return (
      <MainLayout>
        <div className="text-center py-12">
          <h1 className="text-3xl font-bold text-red-600 mb-4">Event Not Found</h1>
          <p className="text-gray-600 mb-6">
            The event you're looking for doesn't exist or has been removed.
          </p>
          <a
            href="/"
            className="text-blue-600 hover:underline font-semibold"
          >
            Browse other events
          </a>
        </div>
      </MainLayout>
    );
  }

  const isOnSale = isEventOnSale(
    eventConfig.salesStartDate,
    eventConfig.salesEndDate
  );
  const hasEnded = hasEventEnded(eventConfig.endDate);

  return (
    <MainLayout>
      <EventHero event={eventConfig} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2">
          <EventDetails event={eventConfig} />

          {!hasEnded && isOnSale && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Select Tickets</h2>
              <TicketSelector
                tickets={eventConfig.ticketTypes}
                eventSlug={eventConfig.slug}
                eventId={eventConfig.id}
              />
            </div>
          )}

          {!isOnSale && !hasEnded && (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
              <p className="text-yellow-700">
                Tickets will be available starting from{' '}
                {new Date(eventConfig.salesStartDate).toLocaleString()}
              </p>
            </div>
          )}

          {hasEnded && (
            <div className="bg-red-50 border-l-4 border-red-400 p-4">
              <p className="text-red-700">This event has ended.</p>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <Cart />
        </div>
      </div>
    </MainLayout>
  );
};
