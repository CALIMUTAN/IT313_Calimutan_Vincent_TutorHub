import { memo } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Platform,
} from 'react-native';

import { TutorSession } from '../types/tutoring';

type Props = {
  session: TutorSession;
  booked: boolean;
  onPress: () => void;
};

function SessionCard({
  session,
  booked,
  onPress,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { opacity: pressed ? 0.7 : 1 },
      ]}
    >
      <View style={styles.row}>

        <View
          style={[
            styles.circle,
            { backgroundColor: session.color },
          ]}
        >
          <Text style={styles.initial}>
            {session.subject.charAt(0)}
          </Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.subject}>
            {session.subject}
          </Text>

          <Text style={styles.category}>
            {session.category}
          </Text>

          <Text style={styles.schedule}>
            {session.day} · {session.start_time} - {session.end_time}
          </Text>

          {booked && (
            <Text style={styles.booked}>Booked</Text>
          )}

          <Text
            style={styles.description}
            numberOfLines={2}
          >
            {session.description}
          </Text>
        </View>

      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,

    ...Platform.select({
      android: {
        elevation: 3,
      },
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
      },
    }),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  circle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  initial: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  subject: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#172554',
  },
  category: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 3,
  },
  schedule: {
    fontSize: 13,
    color: '#475569',
    marginTop: 4,
  },
  description: {
    fontSize: 14,
    color: '#475569',
    marginTop: 8,
  },
  booked: {
    color: '#15803d',
    backgroundColor: '#dcfce7',
    fontWeight: 'bold',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginTop: 5,
  },
});

export default memo(SessionCard);