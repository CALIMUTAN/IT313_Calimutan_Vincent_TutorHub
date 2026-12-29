import {
    View,
    Text,
    FlatList,
    Button,
    Alert,
    StyleSheet,
} from 'react-native';

import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import { useCancelBooking } from '@/hooks/useBookSession';
import StatusView from '@/components/StatusView';

export default function MyBookingsScreen() {
    const {
        data: bookings = [],
        isPending,
        isError,
        refetch,
        isRefetching,
    } = useBookings();

    const {
        data: sessions = [],
        isPending: sessionsPending,
        isError: sessionsError,
        refetch: refetchSessions,
    } = useSessions();

    const cancel = useCancelBooking();

    function handleCancel(id: number) {
        Alert.alert(
            'Cancel Booking',
            'Are you sure you want to cancel this booking?',
            [
                {
                    text: 'No',
                    style: 'cancel',
                },
                {
                    text: 'Yes',
                    style: 'destructive',
                    onPress: () => {
                        cancel.mutate(id, {
                            onSuccess: () => {
                                Alert.alert(
                                    'Success',
                                    'Booking cancelled.'
                                );
                            },
                            onError: (error) => {
                                Alert.alert(
                                    'Error',
                                    error.message
                                );
                            },
                        });
                    },
                },
            ]
        );
    }

    if (isPending || sessionsPending) {
        return <StatusView loading />;
    }

    if (isError || sessionsError) {
        return (
            <StatusView
                message="Unable to load bookings."
                onRetry={() => {
                    refetch();
                    refetchSessions();
                }}
            />
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                My Bookings
            </Text>

            <Text style={styles.count}>
                {bookings.length} bookings
            </Text>

            <FlatList
                data={bookings}
                keyExtractor={(item) => item.id.toString()}
                refreshing={isRefetching}
                onRefresh={() => {
                    refetch();
                }}
                ListEmptyComponent={
                    <Text style={styles.empty}>
                        No bookings yet.
                    </Text>
                }
                renderItem={({ item }) => {
                    const session = sessions.find(
                        (s) => s.id === item.session_id
                    );

                    return (
                        <View style={styles.card}>
                            <Text style={styles.subject}>
                                {session?.subject ?? 'Tutoring Session'}
                            </Text>

                            <Text>
                                Tutor: {session?.tutor}
                            </Text>

                            <Text>
                                Day: {session?.day}
                            </Text>

                            <Text>
                                Time: {session?.start_time}
                                {' - '}
                                {session?.end_time}
                            </Text>

                            <Text>
                                Room: {session?.room}
                            </Text>

                            <Text>
                                Topic: {item.topic}
                            </Text>

                            <Text style={styles.badge}>
                                {item.checked_in
                                    ? 'Checked In'
                                    : 'Booked'}
                            </Text>

                            <Button
                                title="Cancel Booking"
                                color="#dc2626"
                                disabled={cancel.isPending}
                                onPress={() => handleCancel(item.id)}
                            />
                        </View>
                    );
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#f1f5f9',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    count: {
        color: '#64748b',
        marginBottom: 15,
    },
    card: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 10,
        marginBottom: 12,
        gap: 8,
        elevation: 2,
    },
    subject: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#172554',
    },
    badge: {
        color: '#16a34a',
        fontWeight: 'bold',
        marginVertical: 5,
    },
    empty: {
        textAlign: 'center',
        color: '#64748b',
        marginTop: 20,
    },
});