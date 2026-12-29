import { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import SessionCard from '@/components/SessionCard';
import FilterChip from '@/components/FilterChip';

import { useSessions } from '@/hooks/useSessions';
import { useFilterStore } from '@/store/useFilterStore';
import { filterSessions } from '@/utils/filterSessions';
import { Category } from '@/types/tutoring';
import { RootStackParamList } from '@/navigation/types';

export default function SessionsScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const sessions = useSessions();

  // IMPORTANT RECORDING PART

  const query = useFilterStore((state) => state.query);

  const category = useFilterStore((state) => state.category);

  const setQuery = useFilterStore((state) => state.setQuery);

  const setCategory = useFilterStore(
    (state) => state.setCategory
  );

  const clear = useFilterStore((state) => state.clear);

  // STOP RECORDING

  const [refreshing, setRefreshing] = useState(false);

  const categories: (Category | 'All')[] = [
    'All',
    'Programming',
    'Math',
    'Science',
    'Languages',
    'Business',
  ];

  const filteredSessions = filterSessions(
    sessions,
    query,
    category
  );

  function handleRefresh() {
    setRefreshing(true);

    setTimeout(() => {
      setRefreshing(false);
    }, 500);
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

      <FlatList
        data={filteredSessions}
        keyExtractor={(item) => item.id.toString()}

        refreshing={refreshing}
        onRefresh={handleRefresh}

        ListHeaderComponent={
          <Text style={styles.count}>
            {filteredSessions.length} sessions found
          </Text>
        }

        renderItem={({ item }) => (
          <SessionCard
            session={item}
            booked={false}
            onPress={() =>
              navigation.navigate('SessionDetails', {
                sessionId: item.id,
              })
            }
          />
        )}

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
});