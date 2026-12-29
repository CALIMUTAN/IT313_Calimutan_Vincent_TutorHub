import { sessions } from '@/data/sessions';
import { TutorSession } from '@/types/tutoring';

export function getSessions(): TutorSession[] {
    return sessions;
}

export function getSessionById(
    id: number
): TutorSession | undefined {
    return sessions.find((item) => item.id === id);
}