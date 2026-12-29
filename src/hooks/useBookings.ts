import { useQuery } from '@tanstack/react-query';
import { getBookings } from '@/services/bookingsApi';
import { supabase } from '@/services/supabase';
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