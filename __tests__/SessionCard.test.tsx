import { render, screen } from '@testing-library/react-native';
import SessionCard from '@/components/SessionCard';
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

describe('SessionCard', () => {
    test('displays session information', async () => {
        await render(
            <SessionCard
                session={session}
                booked={false}
                onPress={jest.fn()}
            />
        );

        expect(screen.getByText('Data Structures')).toBeTruthy();
        expect(screen.getByText('Programming')).toBeTruthy();
    });

    test('displays Booked badge for booked sessions', async () => {
        await render(
            <SessionCard
                session={session}
                booked={true}
                onPress={jest.fn()}
            />
        );

        expect(screen.getByText('Booked')).toBeTruthy();
    });
});

// STOP RECORDING