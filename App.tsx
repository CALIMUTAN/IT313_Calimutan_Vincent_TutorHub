import { View, Alert, StyleSheet } from 'react-native';
import SessionCard from './src/components/SessionCard';
import { sessions } from './src/data/sessions';

export default function App() {
  return (
    <View style={styles.container}>
      <SessionCard
        session={sessions[0]}
        booked={false}
        onPress={() => Alert.alert('Session selected')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 70,
    backgroundColor: '#f1f5f9',
  },
});