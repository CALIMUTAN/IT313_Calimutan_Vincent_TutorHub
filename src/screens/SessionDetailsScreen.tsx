import { useLayoutEffect } from 'react';

import {
    View,
    Text,
    Button,
    StyleSheet,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '@/navigation/types';
import { useSession } from '@/hooks/useSessions';
import StatusView from '@/components/StatusView';

type Props = NativeStackScreenProps<
    RootStackParamList,
    'SessionDetails'
>;

export default function SessionDetailsScreen({
    route,
    navigation,
}: Props) {
    const { sessionId } = route.params;

    const {
        data: session,
        isPending,
        isError,
        refetch,
    } = useSession(sessionId);

    useLayoutEffect(() => {
        if (session) {
            navigation.setOptions({
                title: session.subject,
            });
        }
    }, [navigation, session]);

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
        <View style={styles.container}>
            <Text style={styles.title}>
                {session.subject}
            </Text>

            <Text>Tutor: {session.tutor}</Text>
            <Text>Category: {session.category}</Text>
            <Text>Day: {session.day}</Text>

            <Text>
                Time: {session.start_time} - {session.end_time}
            </Text>

            <Text>Room: {session.room}</Text>
            <Text>Available seats: {session.seats}</Text>

            <Text style={styles.description}>
                {session.description}
            </Text>

            <Button
                title="Book Session"
                onPress={() =>
                    navigation.navigate('BookSession', {
                        sessionId: session.id,
                    })
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        gap: 10,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    description: {
        marginVertical: 15,
        fontSize: 16,
    },
});