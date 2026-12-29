import {
    getSessions,
    getSessionById,
} from '@/services/sessionsApi';

export function useSessions() {
    return getSessions();
}

export function useSession(id: number) {
    return getSessionById(id);
}