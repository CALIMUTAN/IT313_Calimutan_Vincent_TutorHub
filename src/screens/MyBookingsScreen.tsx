import { useState } from 'react';

import {
    View,
    Text,
    FlatList,
    Button,
    Alert,
    StyleSheet,
} from 'react-native';

import {
    useBookings,
    useCheckInBooking,
} from '@/hooks/useBookings';

import { useSessions } from '@/hooks/useSessions';
import { useCancelBooking } from '@/hooks/useBookSession';
import StatusView from '@/components/StatusView';

import {
    getCurrentLocation,
    toggleReminder,
    cancelReminder,
} from '@/services/device';

import { distanceM } from '@/utils/distance';
import { TutorSession } from '@/types/tutoring';
import { hasConflict } from '@/utils/hasConflict';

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
    const checkIn = useCheckInBooking();

    const bookedSessions = sessions.filter(
        (session) =>
            bookings.some(
                (booking) => booking.session_id === session.id
            )
    );

    const [checking, setChecking] = useState(false);
    const [reminding, setReminding] = useState(false);

    async function handleCheckIn(
        id: number,
        session: TutorSession
    ) {
        setChecking(true);

        try {
            const location = await getCurrentLocation();

            const distance = distanceM(
                location.latitude,
                location.longitude,
                session.lat,
                session.lng
            );

            if (distance > 200) {
                Alert.alert(
                    'Check-in Refused',
                    `You are ${Math.round(distance)} meters away. ` +
                    'You must be within 200 meters.'
                );

                return;
            }

            await checkIn.mutateAsync(id);

            Alert.alert(
                'Check-in Successful',
                'You have checked in to your tutoring session.'
            );
        } catch (error) {
            Alert.alert(
                'Check-in Failed',
                error instanceof Error
                    ? error.message
                    : 'Unable to check in.'
            );
        } finally {
            setChecking(false);
        }
    }

    async function handleReminder(
        id: number,
        session: TutorSession
    ) {
        setReminding(true);

        try {
            const scheduled = await toggleReminder(
                id,
                session.subject,
                session.room
            );

            Alert.alert(
                scheduled
                    ? 'Reminder Scheduled'
                    : 'Reminder Cancelled',

                scheduled
                    ? 'You will receive a reminder in 10 seconds.'
                    : 'Your reminder has been cancelled.'
            );
        } catch (error) {
            Alert.alert(
                'Reminder Failed',
                error instanceof Error
                    ? error.message
                    : 'Unable to manage reminder.'
            );
        } finally {
            setReminding(false);
        }
    }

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
                            onSuccess: async () => {
                                try {
                                    await cancelReminder(id);
                                    Alert.alert(
                                        'Success',
                                        'Booking cancelled.'
                                    );
                                } catch {
                                    Alert.alert(
                                        'Booking Cancelled',
                                        'Unable to remove the local reminder.'
                                    );
                                }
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

                    // NEW: Detect overlapping bookings
                    const conflict = session
                        ? hasConflict(session, bookedSessions)
                        : null;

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

                            {/* NEW: Display conflict label */}
                            {conflict && (
                                <Text style={styles.conflict}>
                                    Conflict: {conflict.subject}
                                </Text>
                            )}

                            <Button
                                title={
                                    item.checked_in
                                        ? 'Already Checked In'
                                        : checking
                                            ? 'Checking Location...'
                                            : 'Check In'
                                }
                                color="#16a34a"
                                disabled={
                                    item.checked_in ||
                                    checking ||
                                    cancel.isPending ||
                                    !session
                                }
                                onPress={() => {
                                    if (session) {
                                        handleCheckIn(
                                            item.id,
                                            session
                                        );
                                    }
                                }}
                            />

                            <Button
                                title="Set / Cancel Reminder"
                                disabled={
                                    reminding ||
                                    cancel.isPending ||
                                    !session
                                }
                                onPress={() => {
                                    if (session) {
                                        handleReminder(
                                            item.id,
                                            session
                                        );
                                    }
                                }}
                            />

                            <Button
                                title="Cancel Booking"
                                color="#dc2626"
                                disabled={
                                    cancel.isPending ||
                                    checking ||
                                    reminding
                                }
                                onPress={() =>
                                    handleCancel(item.id)
                                }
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

    // NEW: Conflict label styling
    conflict: {
        color: '#dc2626',
        fontWeight: 'bold',
        backgroundColor: '#fee2e2',
        padding: 8,
        borderRadius: 6,
    },

    empty: {
        textAlign: 'center',
        color: '#64748b',
        marginTop: 20,
    },
});