import React, { useState } from 'react';
import { AdminLayout } from '../layouts/AdminLayout';
import { useAdminOrders } from '../hooks/useAdmin';
import { formatPrice, formatDate } from '../utils/formatters';

export const AdminOrdersPage: React.FC = () => {
  const [status, setStatus] = useState<string>('');
  const [page, setPage] = useState(1);
  const { data: orders, total, isLoading } = useAdminOrders(undefined, status, page);

  if (isLoading) {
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
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-4">Orders</h1>

        <div className="flex gap-4 mb-6">
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            className="px-4 py-2 border rounded"
          >
            <option value="">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="COMPLETED">Completed</option>
            <option value="FAILED">Failed</option>
            <option value="REFUNDED">Refunded</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Order ID
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Customer
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Amount
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Status
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Date
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {(orders || []).map((order: any) => (
              <tr key={order.id} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4 font-mono text-sm">{order.id.substring(0, 8)}...</td>
                <td className="px-6 py-4">
                  <div>
                    <p className="font-semibold">{order.customerName}</p>
                    <p className="text-sm text-gray-600">{order.customerEmail}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  {formatPrice(order.totalAmount, order.currency)}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded text-white text-sm font-semibold ${
                      order.paymentStatus === 'COMPLETED'
                        ? 'bg-green-600'
                        : order.paymentStatus === 'PENDING'
                          ? 'bg-yellow-600'
                          : order.paymentStatus === 'FAILED'
                            ? 'bg-red-600'
                            : 'bg-gray-600'
                    }`}
                  >
                    {order.paymentStatus}
                  </span>
                </td>
                <td className="px-6 py-4">{formatDate(order.createdAt, 'short')}</td>
                <td className="px-6 py-4">
                  <a
                    href={`/my-ticket/${order.id}`}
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

      {/* Pagination */}
      <div className="flex justify-between items-center mt-6">
        <p className="text-gray-600">
          Showing {(page - 1) * 10 + 1} to {Math.min(page * 10, total)} of {total}
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="px-4 py-2 border rounded disabled:opacity-50"
          >
            Previous
          </button>
          <button
            onClick={() => setPage(page + 1)}
            disabled={page * 10 >= total}
            className="px-4 py-2 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </AdminLayout>
  );
};
