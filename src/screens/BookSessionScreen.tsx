
import { useState } from 'react';

import {
    Text,
    Button,
    Alert,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

import FormField from '@/components/FormField';
import StatusView from '@/components/StatusView';
import { RootStackParamList } from '@/navigation/types';
import { useSession, useSessions } from '@/hooks/useSessions';
import { useBookSession } from '@/hooks/useBookSession';
import { useBookings } from '@/hooks/useBookings';
import { hasConflict } from '@/utils/hasConflict';

type Props = NativeStackScreenProps<
    RootStackParamList,
    'BookSession'
>;

export default function BookSessionScreen({
    route,
    navigation,
}: Props) {
    const [studentId, setStudentId] = useState('');
    const [topic, setTopic] = useState('');

    const [studentError, setStudentError] = useState('');
    const [topicError, setTopicError] = useState('');

    const {
        data: session,
        isPending,
        isError,
        refetch,
    } = useSession(route.params.sessionId);

    const booking = useBookSession();

    const {
        data: bookings = [],
        isPending: bookingsPending,
        isError: bookingsError,
        refetch: refetchBookings,
    } = useBookings();

    const {
        data: sessions = [],
        isPending: sessionsPending,
        isError: sessionsError,
        refetch: refetchSessions,
    } = useSessions();

    const bookedSessions = sessions.filter(
        (item) =>
            bookings.some(
                (record) => record.session_id === item.id
            )
    );

    function handleBooking() {
        if (booking.isPending || !session) return;

        const validStudentId = /^\d{10}$/.test(studentId);
        const validTopic = topic.trim().length >= 5;

        setStudentError(
            validStudentId
                ? ''
                : 'Student ID must contain exactly 10 digits.'
        );

        setTopicError(
            validTopic
                ? ''
                : 'Topic must contain at least 5 characters.'
        );

        if (!validStudentId || !validTopic) return;

        // START RECORDING

        const conflict = hasConflict(
            session,
            bookedSessions
        );

        if (conflict) {
            Alert.alert(
                'Schedule Conflict',
                `This session overlaps with ${conflict.subject} ` +
                `on ${conflict.day}, ` +
                `${conflict.start_time} - ${conflict.end_time}.`,
                [
                    {
                        text: 'Cancel',
                        style: 'cancel',
                    },
                    {
                        text: 'Book Anyway',
                        onPress: submitBooking,
                    },
                ]
            );

            return;
        }

        submitBooking();

        // STOP RECORDING
    }

    function submitBooking() {
        if (booking.isPending) return;

        booking.mutate(
            {
                sessionId: route.params.sessionId,
                studentId,
                topic: topic.trim(),
            },
            {
                onSuccess: () => {
                    Alert.alert(
                        'Booking Confirmed',
                        'Your session has been booked.',
                        [
                            {
                                text: 'OK',
                                onPress: () => navigation.goBack(),
                            },
                        ]
                    );
                },

                onError: (error) => {
                    Alert.alert(
                        'Booking Failed',
                        'code' in error && error.code === '23505'
                            ? 'You have already booked this session.'
                            : error.message
                    );
                },
            }
        );
    }

    if (isPending || bookingsPending || sessionsPending) {
        return <StatusView loading />;
    }

    if (isError || bookingsError || sessionsError) {
        return (
            <StatusView
                message="Unable to load session."
                onRetry={() => {
                    refetch();
                    refetchBookings();
                    refetchSessions();
                }}
            />
        );
    }

    if (!session) {
        return <Text>Session not found.</Text>;
    }

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView keyboardShouldPersistTaps="handled">
                <Text style={styles.title}>
                    {session.subject}
                </Text>

                <FormField
                    label="Student ID"
                    value={studentId}
                    onChangeText={setStudentId}
                    keyboardType="number-pad"
                    maxLength={10}
                    error={studentError}
                    placeholder="Enter student ID"
                />

                <FormField
                    label="Topic"
                    value={topic}
                    onChangeText={setTopic}
                    error={topicError}
                    placeholder="Enter your topic"
                    multiline
                />

                <Button
                    title={
                        booking.isPending
                            ? 'Booking...'
                            : 'Confirm Booking'
                    }
                    onPress={handleBooking}
                    disabled={booking.isPending}
                />
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
    },
});
