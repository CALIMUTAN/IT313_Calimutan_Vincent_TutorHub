import { useQuery } from '@tanstack/react-query';
import { getSessions } from '@/services/sessionsApi';

export function useSessions() {
    return useQuery({
        queryKey: ['sessions'],
        queryFn: getSessions,
        staleTime: 60 * 1000,
        retry: false,
        networkMode: 'always',
    });
}

export function useSession(id: number) {
    const query = useSessions();

    return {
        ...query,
        data: query.data?.find((item) => item.id === id),
    };
}

