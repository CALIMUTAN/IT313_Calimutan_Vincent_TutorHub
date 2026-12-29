import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import {
  bookSession,
  cancelBooking,
} from '@/services/bookingsApi';

export function useBookSession() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      sessionId,
      studentId,
      topic,
    }: {
      sessionId: number;
      studentId: string;
      topic: string;
    }) => bookSession(sessionId, studentId, topic),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['bookings'],
      });
    },
  });
}

export function useCancelBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelBooking,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['bookings'],
      });
    },
  });
}