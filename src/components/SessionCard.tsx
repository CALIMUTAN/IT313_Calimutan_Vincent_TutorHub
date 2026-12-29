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

export default function SessionCard({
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
      <View>
      <Text style={{ color: session.color }}>
        {session.subject.charAt(0)}
      </Text>

      <Text>{session.subject}</Text>

      <Text>{session.category}</Text>

      <Text>
        {session.day} · {session.start_time} - {session.end_time}
      </Text>
    </View>
      {booked && <Text>Booked</Text>}

      <Text numberOfLines={2}>
        {session.description}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,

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
});