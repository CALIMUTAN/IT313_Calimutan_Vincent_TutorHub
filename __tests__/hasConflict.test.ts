import { hasConflict } from '@/utils/hasConflict';
import { TutorSession } from '@/types/tutoring';

const session: TutorSession = {
    id: 1,
    subject: 'Data Structures',
    tutor: 'Ana Cruz',
    category: 'Programming',
    description: 'Learn data structures',
    day: 'Mon',
    start_time: '15:00',
    end_time: '16:30',
    room: 'Lab 2',
    lat: 8.4542,
    lng: 124.6319,
    seats: 5,
    color: '#2563EB',
};

// START RECORDING

describe('hasConflict', () => {
    test('detects overlapping sessions', () => {
        const candidate: TutorSession = {
            ...session,
            id: 2,
            start_time: '15:30',
            end_time: '17:00',
        };

        expect(hasConflict(candidate, [session]))
            .toEqual(session);
    });

    test('allows sessions with touching times', () => {
        const candidate: TutorSession = {
            ...session,
            id: 2,
            start_time: '16:30',
            end_time: '17:30',
        };

        expect(hasConflict(candidate, [session]))
            .toBeNull();
    });

    test('allows sessions on different days', () => {
        const candidate: TutorSession = {
            ...session,
            id: 2,
            day: 'Tue',
        };

        expect(hasConflict(candidate, [session]))
            .toBeNull();
    });

    test('returns null when there are no bookings', () => {
        expect(hasConflict(session, []))
            .toBeNull();
    });
});

// STOP RECORDING