import { render, screen } from '@testing-library/react-native';
import SessionsScreen from '@/screens/SessionsScreen';
import { TutorSession } from '@/types/tutoring';

const mockUseSessions = jest.fn();

jest.mock('@/hooks/useSessions', () => ({
    useSessions: () => mockUseSessions(),
}));

jest.mock('@/hooks/useBookings', () => ({
    useBookings: () => ({
        data: [],
    }),
}));

jest.mock('@react-navigation/native', () => ({
    useNavigation: () => ({
        navigate: jest.fn(),
    }),
}));

jest.mock('@/store/useFilterStore', () => ({
    useFilterStore: (
        selector: (state: {
            query: string;
            category: string;
            setQuery: () => void;
            setCategory: () => void;
            clear: () => void;
        }) => unknown
    ) =>
        selector({
            query: '',
            category: 'All',
            setQuery: jest.fn(),
            setCategory: jest.fn(),
            clear: jest.fn(),
        }),
}));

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

describe('SessionsScreen', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('displays sessions from mocked data', async () => {
        mockUseSessions.mockReturnValue({
            data: [session],
            isPending: false,
            isError: false,
            isRefetching: false,
            refetch: jest.fn(),
        });

        await render(<SessionsScreen />);

        expect(screen.getByText('Data Structures')).toBeTruthy();
        expect(screen.getByText('Monday')).toBeTruthy();
    });

    test('displays error message when request fails', async () => {
        mockUseSessions.mockReturnValue({
            data: [],
            isPending: false,
            isError: true,
            isRefetching: false,
            refetch: jest.fn(),
        });

        await render(<SessionsScreen />);

        expect(
            screen.getByText('Unable to load sessions.')
        ).toBeTruthy();
    });
});