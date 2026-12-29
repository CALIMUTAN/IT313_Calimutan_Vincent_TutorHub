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
import { useSession } from '@/hooks/useSessions';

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

    function handleBooking() {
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

        if (!validStudentId || !validTopic) {
            return;
        }

        Alert.alert(
            'Booking Confirmed',
            'Your booking form is valid.',
            [
                {
                    text: 'OK',
                    onPress: () => navigation.goBack(),
                },
            ]
        );
    }

    if (isPending) {
        return <StatusView loading />;
    }

    if (isError) {
        return (
            <StatusView
                message="Unable to load session."
                onRetry={() => {
                    refetch();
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
                    title="Confirm Booking"
                    onPress={handleBooking}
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