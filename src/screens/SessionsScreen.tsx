import { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  ScrollView,
  StyleSheet,
} from 'react-native';

import SessionCard from '../components/SessionCard';
import FilterChip from '../components/FilterChip';
import { sessions } from '../data/sessions';
import { filterSessions } from '../utils/filterSessions';
import { Category } from '../types/tutoring';

export default function SessionsScreen() {
  const [query, setQuery] = useState('');

  const [category, setCategory] =
    useState<Category | 'All'>('All');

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

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Tutoring Sessions
      </Text>

      <TextInput
        placeholder="Search subject or tutor"
        value={query}
        onChangeText={setQuery}
        style={styles.search}
      />

      <View>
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

      <Text>
        {filteredSessions.length} sessions found
      </Text>

     <FlatList
  data={filteredSessions}
  keyExtractor={(item) => item.id.toString()}
  renderItem={({ item }) => (
    <SessionCard
      session={item}
      booked={false}
      onPress={() => console.log(item.subject)}
    />
  )}
  ListEmptyComponent={
    <Text>No sessions match your search.</Text>
  }
/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 50,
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
});