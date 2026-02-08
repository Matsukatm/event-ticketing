import React from 'react';
import type { EventConfig } from '../types';
import { formatDate, hasEventEnded } from '../utils/formatters';

interface EventDetailsProps {
  event: EventConfig;
}

export const EventDetails: React.FC<EventDetailsProps> = ({ event }) => {
  return (
    <div className="bg-white rounded-lg shadow p-6 mb-8">
      <h2 className="text-2xl font-bold mb-4">Event Details</h2>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold text-gray-700 mb-2">Description</h3>
          <p className="text-gray-600">{event.description}</p>
        </div>

        <div>
          <h3 className="font-semibold text-gray-700 mb-2">When</h3>
          <p className="text-gray-600">
            {formatDate(event.startDate)} - {formatDate(event.endDate)}
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-gray-700 mb-2">Where</h3>
          <p className="text-gray-600">{event.location}</p>
        </div>

        <div>
          <h3 className="font-semibold text-gray-700 mb-2">Capacity</h3>
          <p className="text-gray-600">
            {event.soldCount} / {event.capacity} sold
          </p>
          <div className="mt-2 bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{
                width: `${(event.soldCount / event.capacity) * 100}%`,
              }}
            ></div>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-gray-700 mb-2">Status</h3>
          <p>
            {hasEventEnded(event.endDate) ? (
              <span className="text-red-600 font-semibold">Event Ended</span>
            ) : (
              <span className="text-green-600 font-semibold">Active</span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};
