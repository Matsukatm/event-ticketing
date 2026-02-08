import { useQuery, useMutation } from '@tanstack/react-query';
import { eventApi } from '../api/endpoints';
import { useEventConfigStore } from '../store/eventConfigStore';

export const useEvent = (slug: string) => {
  const { setEventConfig, setIsLoading, setError } = useEventConfigStore();

  const query = useQuery({
    queryKey: ['event', slug],
    queryFn: async () => {
      setIsLoading(true);
      try {
        const response = await eventApi.getBySlug(slug);
        const config = response.data;
        setEventConfig(config);
        setError(undefined);
        return config;
      } catch (error) {
        setError(error instanceof Error ? error.message : 'Failed to load event');
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    enabled: !!slug,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  return query;
};

export const useEvents = (page = 1, limit = 10) => {
  const query = useQuery({
    queryKey: ['events', page, limit],
    queryFn: () => eventApi.getAll(page, limit).then((res) => res.data),
    staleTime: 5 * 60 * 1000,
  });

  return {
    ...query,
    data: query.data?.data || [],
    total: query.data?.total || 0,
  };
};

export const useCreateEvent = () => {
  return useMutation({
    mutationFn: (data: Parameters<typeof eventApi.create>[0]) =>
      eventApi.create(data).then((res) => res.data),
  });
};

export const useUpdateEvent = (id: string) => {
  return useMutation({
    mutationFn: (data: Parameters<typeof eventApi.update>[1]) =>
      eventApi.update(id, data).then((res) => res.data),
  });
};

export const useDeleteEvent = () => {
  return useMutation({
    mutationFn: (id: string) => eventApi.delete(id),
  });
};
