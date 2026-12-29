import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AppTabs from '@/navigation/AppTabs';
import SessionDetailsScreen from '@/screens/SessionDetailsScreen';
import BookSessionScreen from '@/screens/BookSessionScreen';

import { RootStackParamList } from '@/navigation/types';
import { getSessionById } from '@/services/sessionsApi';

const Stack =
  createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#172554',
          },
          headerTintColor: '#fff',
        }}
      >
        <Stack.Screen
          name="AppTabs"
          component={AppTabs}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="SessionDetails"
          component={SessionDetailsScreen}
          options={({ route }) => ({
            title:
              getSessionById(route.params.sessionId)?.subject
              ?? 'Session Details',
          })}
        />

        <Stack.Screen
          name="BookSession"
          component={BookSessionScreen}
          options={{
            title: 'Book Session',
            presentation: 'modal',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}