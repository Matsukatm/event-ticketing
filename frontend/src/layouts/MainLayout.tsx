import React from 'react';
import { useEventConfigStore } from '../store/eventConfigStore';
import { applyBranding } from '../theme/branding';
import { useEffect } from 'react';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const { eventConfig } = useEventConfigStore();

  useEffect(() => {
    if (eventConfig?.branding) {
      applyBranding(eventConfig.branding);
    }
  }, [eventConfig?.branding]);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4">
          {eventConfig?.branding.logoUrl && (
            <img
              src={eventConfig.branding.logoUrl}
              alt={eventConfig.name}
              className="h-12"
            />
          )}
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 py-8">{children}</main>
      <footer className="bg-gray-900 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <p>&copy; 2026 Event Ticketing. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
