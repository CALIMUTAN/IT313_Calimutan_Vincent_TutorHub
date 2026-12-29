import { useMemo, useCallback } from 'react';
import {
    View,
    Text,
    TextInput,
    SectionList,
    ScrollView,
    Pressable,
    StyleSheet,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import SessionCard from '@/components/SessionCard';
import FilterChip from '@/components/FilterChip';
import StatusView from '@/components/StatusView';

import { useSessions } from '@/hooks/useSessions';
import { useFilterStore } from '@/store/useFilterStore';
import { filterSessions } from '@/utils/filterSessions';
import { Category, Day, TutorSession } from '@/types/tutoring';
import { RootStackParamList } from '@/navigation/types';
import { useBookings } from '@/hooks/useBookings';

const categories: (Category | 'All')[] = [
    'All',
    'Programming',
    'Math',
    'Science',
    'Languages',
    'Business',
];

const weekdays: { day: Day; title: string }[] = [
    { day: 'Mon', title: 'Monday' },
    { day: 'Tue', title: 'Tuesday' },
    { day: 'Wed', title: 'Wednesday' },
    { day: 'Thu', title: 'Thursday' },
    { day: 'Fri', title: 'Friday' },
    { day: 'Sat', title: 'Saturday' },
];

const emptySessions: TutorSession[] = [];

export default function SessionsScreen() {
    
    const navigation =
        useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    const {
        data: sessions = emptySessions,
        isPending,
        isError,
        isRefetching,
        refetch,
    } = useSessions();

    const query = useFilterStore((state) => state.query);
    const category = useFilterStore((state) => state.category);
    const setQuery = useFilterStore((state) => state.setQuery);
    const setCategory = useFilterStore((state) => state.setCategory);
    const clear = useFilterStore((state) => state.clear);

    const { data: bookings } = useBookings();

    const filteredSessions = useMemo(
        () => filterSessions(sessions, query, category),
        [sessions, query, category]
    );

    const sections = useMemo(
        () =>
            weekdays
                .map((weekday) => ({
                    title: weekday.title,
                    data: filteredSessions
                        .filter(
                            (session) => session.day === weekday.day
                        )
                        .sort((a, b) =>
                            a.start_time.localeCompare(b.start_time)
                        ),
                }))
                .filter((section) => section.data.length > 0),
        [filteredSessions]
    );

    const handleRefresh = useCallback(() => {
        refetch();
    }, [refetch]);

    const bookedIds = useMemo(
        () =>
            new Set(
                (bookings ?? []).map(
                    (booking) => booking.session_id
                )
            ),
        [bookings]
    );

    const sessionPressHandlers = useMemo(() => {
        const handlers = new Map<number, () => void>();

        sessions.forEach((session) => {
            handlers.set(session.id, () =>
                navigation.navigate('SessionDetails', {
                    sessionId: session.id,
                })
            );
        });

        return handlers;
    }, [sessions, navigation]);

    const renderSession = useCallback(
        ({ item }: { item: TutorSession }) => (
            <SessionCard
                session={item}
                booked={bookedIds.has(item.id)}
                onPress={sessionPressHandlers.get(item.id)!}
            />
        ),
        [bookedIds, sessionPressHandlers]
    );

    if (isPending) {
        return <StatusView loading />;
    }

    if (isError) {
        return (
            <StatusView
                message="Unable to load sessions."
                onRetry={handleRefresh}
            />
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Tutoring Sessions
            </Text>

            <TextInput
                style={styles.search}
                placeholder="Search subject or tutor"
                value={query}
                onChangeText={setQuery}
            />

            <View style={styles.filters}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                >
                    {categories.map((item) => (
                        <FilterChip
                            key={item}
                            label={item}
                            selected={category === item}
                            onPress={() => setCategory(item)}
                        />
                    ))}
                </ScrollView>
            </View>

            <Pressable
                style={styles.clearButton}
                onPress={clear}
            >
                <Text style={styles.clearText}>
                    Clear Filters
                </Text>
            </Pressable>

            <SectionList
                sections={sections}
                keyExtractor={(item) => item.id.toString()}

                refreshing={isRefetching}
                onRefresh={handleRefresh}

                stickySectionHeadersEnabled={false}

                ListHeaderComponent={
                    <Text style={styles.count}>
                        {filteredSessions.length} sessions found
                    </Text>
                }

                renderSectionHeader={({ section }) => (
                    <Text style={styles.sectionHeader}>
                        {section.title}
                    </Text>
                )}

                renderItem={renderSession}

                ListEmptyComponent={
                    <Text style={styles.empty}>
                        No sessions match your search.
                    </Text>
                }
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
        marginBottom: 15,
    },
    search: {
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 8,
        marginBottom: 12,
    },
    filters: {
        marginBottom: 12,
    },
    count: {
        fontSize: 14,
        color: '#475569',
        marginBottom: 12,
    },
    empty: {
        textAlign: 'center',
        color: '#64748b',
        marginTop: 20,
    },
    clearButton: {
        alignSelf: 'flex-end',
        marginBottom: 12,
        padding: 8,
    },
    clearText: {
        color: '#172554',
        fontWeight: 'bold',
    },
    sectionHeader: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#172554',
        backgroundColor: '#e2e8f0',
        padding: 10,
        borderRadius: 6,
        marginBottom: 10,
        marginTop: 5,
    },
});