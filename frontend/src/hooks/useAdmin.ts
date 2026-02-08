import { useQuery } from '@tanstack/react-query';
import { adminApi } from '../api/endpoints';

export const useAdminMetrics = () => {
  return useQuery({
    queryKey: ['admin-metrics'],
    queryFn: () => adminApi.getMetrics().then((res) => res.data),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useAdminEvents = (page = 1, limit = 10) => {
  const query = useQuery({
    queryKey: ['admin-events', page, limit],
    queryFn: () => adminApi.getEvents(page, limit).then((res) => res.data),
    staleTime: 5 * 60 * 1000,
  });

  return {
    ...query,
    data: query.data?.data || [],
    total: query.data?.total || 0,
  };
};

export const useAdminOrders = (
  eventId?: string,
  status?: string,
  page = 1,
  limit = 10
) => {
  const query = useQuery({
    queryKey: ['admin-orders', eventId, status, page, limit],
    queryFn: () => adminApi.getOrders(eventId, status, page, limit).then((res) => res.data),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });

  return {
    ...query,
    data: query.data?.data || [],
    total: query.data?.total || 0,
  };
};
