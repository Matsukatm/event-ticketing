import React from 'react';
import { AdminLayout } from '../layouts/AdminLayout';
import { useAdminMetrics, useAdminEvents } from '../hooks/useAdmin';
import { formatPrice } from '../utils/formatters';

export const AdminDashboardPage: React.FC = () => {
  const { data: metrics, isLoading: metricsLoading } = useAdminMetrics();
  const { data: events, isLoading: eventsLoading } = useAdminEvents();

  if (metricsLoading || eventsLoading) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-600 text-sm font-semibold mb-2">
            Total Events
          </h3>
          <p className="text-3xl font-bold text-blue-600">
            {metrics?.totalEvents}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-600 text-sm font-semibold mb-2">
            Active Events
          </h3>
          <p className="text-3xl font-bold text-green-600">
            {metrics?.activeEvents}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-600 text-sm font-semibold mb-2">
            Total Revenue
          </h3>
          <p className="text-3xl font-bold text-green-600">
            {formatPrice(metrics?.totalRevenue || 0)}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-600 text-sm font-semibold mb-2">
            Total Orders
          </h3>
          <p className="text-3xl font-bold text-purple-600">
            {metrics?.totalOrders}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-600 text-sm font-semibold mb-2">
            Tickets Sold
          </h3>
          <p className="text-3xl font-bold text-orange-600">
            {metrics?.totalTicketsSold}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-600 text-sm font-semibold mb-2">
            Pending Payments
          </h3>
          <p className="text-3xl font-bold text-yellow-600">
            {metrics?.pendingPayments}
          </p>
        </div>
      </div>

      {/* Recent Events */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-xl font-bold">Recent Events</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold">
                  Event
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold">
                  Orders
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold">
                  Revenue
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {(events || []).map((event: any) => (
                <tr key={event.id} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-4">{event.name}</td>
                  <td className="px-6 py-4">{event.metrics.totalOrders}</td>
                  <td className="px-6 py-4">
                    {formatPrice(event.metrics.totalRevenue)}
                  </td>
                  <td className="px-6 py-4">
                    <a
                      href={`/admin/events/${event.id}`}
                      className="text-blue-600 hover:underline text-sm"
                    >
                      View
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};
