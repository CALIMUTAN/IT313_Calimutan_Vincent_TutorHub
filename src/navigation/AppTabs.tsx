import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import SessionsScreen from '../screens/SessionsScreen';
import MyBookingsScreen from '../screens/MyBookingsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { useBookings } from '@/hooks/useBookings';
import { AppTabParamList } from './types';

const Tab = createBottomTabNavigator<AppTabParamList>();

export default function AppTabs() {

    const { data: bookings = [] } = useBookings();

    const bookingCount = bookings.length;

    return (
        <Tab.Navigator
            screenOptions={{
                tabBarActiveTintColor: '#172554',
                headerStyle: {
                    backgroundColor: '#172554',
                },
                headerTintColor: '#fff',
            }}
        >
            <Tab.Screen
                name="Sessions"
                component={SessionsScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="book-outline"
                            color={color}
                            size={size}
                        />
                    ),
                }}
            />

            <Tab.Screen
                name="MyBookings"
                component={MyBookingsScreen}
                options={{
                    title: 'My Bookings',

                    tabBarBadge:
                        bookingCount > 0
                            ? bookingCount
                            : undefined,

                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="calendar-outline"
                            color={color}
                            size={size}
                        />
                    ),
                }}
            />

            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="person-outline"
                            color={color}
                            size={size}
                        />
                    ),
                }}
            />
        </Tab.Navigator>
    );
}