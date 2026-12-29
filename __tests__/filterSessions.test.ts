import { filterSessions } from '@/utils/filterSessions';
import { TutorSession } from '@/types/tutoring';

const sessions: TutorSession[] = [
    {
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
    },
    {
        id: 2,
        subject: 'Calculus 1',
        tutor: 'Miguel Santos',
        category: 'Math',
        description: 'Learn calculus',
        day: 'Mon',
        start_time: '15:30',
        end_time: '17:00',
        room: 'Room 201',
        lat: 8.4549,
        lng: 124.6325,
        seats: 8,
        color: '#7C3AED',
    },
];

describe('filterSessions', () => {
    test('returns all sessions without filters', () => {
        expect(filterSessions(sessions, '', 'All'))
            .toHaveLength(2);
    });

    test('searches subjects regardless of letter case', () => {
        expect(filterSessions(sessions, 'DATA', 'All'))
            .toEqual([sessions[0]]);
    });

    test('searches by tutor name', () => {
        expect(filterSessions(sessions, 'Miguel', 'All'))
            .toEqual([sessions[1]]);
    });

    test('filters by category', () => {
        expect(filterSessions(sessions, '', 'Math'))
            .toEqual([sessions[1]]);
    });

    test('combines search and category filters', () => {
        expect(filterSessions(sessions, 'Data', 'Math'))
            .toHaveLength(0);
    });

    test('returns empty results for unknown subjects', () => {
        expect(filterSessions(sessions, 'Unknown', 'All'))
            .toHaveLength(0);
    });
});