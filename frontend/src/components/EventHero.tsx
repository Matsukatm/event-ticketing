import React from 'react';
import type { EventConfig } from '../types';
import { formatEventDateTime, hasEventEnded, isEventOnSale } from '../utils/formatters';

interface EventHeroProps {
  event: EventConfig;
}

export const EventHero: React.FC<EventHeroProps> = ({ event }) => {
  const isOnSale = isEventOnSale(event.salesStartDate, event.salesEndDate);
  const hasEnded = hasEventEnded(event.endDate);

  return (
    <div
      className="relative h-96 rounded-lg overflow-hidden mb-8"
      style={{
        backgroundImage: event.branding.backgroundUrl
          ? `url(${event.branding.backgroundUrl})`
          : undefined,
        backgroundColor: event.branding.primaryColor,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      <div className="relative h-full flex flex-col justify-end p-8">
        <h1 className="text-4xl font-bold text-white mb-2">{event.name}</h1>
        <div className="text-white space-y-1">
          <p>📍 {event.location}</p>
          <p>📅 {formatEventDateTime(event.startDate)}</p>
          <p>
            Capacity: {event.soldCount} / {event.capacity}
          </p>
        </div>
        {hasEnded && (
          <div className="mt-4 bg-red-600 text-white px-4 py-2 rounded inline-block">
            This event has ended
          </div>
        )}
        {!isOnSale && !hasEnded && (
          <div className="mt-4 bg-yellow-600 text-white px-4 py-2 rounded inline-block">
            Sales not yet open
          </div>
        )}
      </div>
    </div>
  );
};
