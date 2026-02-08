import React from 'react';
import { Navigate } from 'react-router-dom';
import { useCheckAuth } from '../hooks/useAuth';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const { isAuthenticated, user } = useCheckAuth();

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white">
        <div className="p-4">
          <h1 className="text-2xl font-bold">Admin Panel</h1>
        </div>
        <nav className="mt-8">
          <a
            href="/admin/dashboard"
            className="block px-4 py-2 hover:bg-gray-700"
          >
            Dashboard
          </a>
          <a
            href="/admin/events"
            className="block px-4 py-2 hover:bg-gray-700"
          >
            Events
          </a>
          <a
            href="/admin/orders"
            className="block px-4 py-2 hover:bg-gray-700"
          >
            Orders
          </a>
          <a
            href="/admin/checkin"
            className="block px-4 py-2 hover:bg-gray-700"
          >
            Check-in
          </a>
        </nav>
        <div className="absolute bottom-0 w-64 p-4 border-t border-gray-700">
          <p className="text-sm">{user?.name}</p>
          <a href="/admin/logout" className="text-sm text-gray-400 hover:text-white">
            Logout
          </a>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
};
