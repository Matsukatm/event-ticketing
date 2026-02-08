import { useMutation, useQuery } from '@tanstack/react-query';
import { orderApi, paymentApi } from '../api/endpoints';
import { useCheckoutStore } from '../store/checkoutStore';
import type { CheckoutData } from '../types';

export const useCheckout = () => {
  const { setCheckoutData, setCurrentOrder, setPaymentPending, setPaymentError } =
    useCheckoutStore();

  const createOrderMutation = useMutation({
    mutationFn: async (checkoutData: CheckoutData) => {
      setCheckoutData(checkoutData);
      setPaymentPending(true);
      setPaymentError(undefined);

      try {
        const response = await orderApi.create(checkoutData);
        setCurrentOrder(response.data);
        return response.data;
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : 'Failed to create order';
        setPaymentError(errorMessage);
        throw error;
      } finally {
        setPaymentPending(false);
      }
    },
  });

  return createOrderMutation;
};

export const usePayment = (orderId?: string) => {
  const { setPaymentPending, setPaymentError } = useCheckoutStore();

  const initiatePaymentMutation = useMutation({
    mutationFn: async (data: Parameters<typeof paymentApi.initiate>[0]) => {
      setPaymentPending(true);
      setPaymentError(undefined);

      try {
        const response = await paymentApi.initiate(data);
        return response.data;
      } catch (error) {
        const errorMessage =
          error instanceof Error
            ? error.message
            : 'Failed to initiate payment';
        setPaymentError(errorMessage);
        throw error;
      } finally {
        setPaymentPending(false);
      }
    },
  });

  const getPaymentStatusQuery = useQuery({
    queryKey: ['payment-status', orderId],
    queryFn: () => paymentApi.getStatus(orderId!),
    enabled: !!orderId,
    staleTime: 0,
    refetchInterval: 3000, // Poll every 3 seconds
  });

  return {
    initiate: initiatePaymentMutation,
    status: getPaymentStatusQuery,
  };
};

export const useOrder = (orderId: string) => {
  return useQuery({
    queryKey: ['order', orderId],
    queryFn: () => orderApi.getById(orderId),
    enabled: !!orderId,
    staleTime: 60 * 1000, // 1 minute
  });
};
