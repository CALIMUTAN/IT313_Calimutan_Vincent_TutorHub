import {
    useQuery,
    useMutation,
    useQueryClient,
} from '@tanstack/react-query';

import {
    getBookings,
    checkInBooking,
} from '@/services/bookingsApi';

import { useAuth } from '@/context/AuthContext';

export function useBookings() {
    const { session } = useAuth();

    return useQuery({
        queryKey: ['bookings', session?.user.id],
        queryFn: getBookings,
        enabled: !!session?.user.id,
        staleTime: 30000,
    });
}

export function useCheckInBooking() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: checkInBooking,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['bookings'],
            });
        },
    });
}