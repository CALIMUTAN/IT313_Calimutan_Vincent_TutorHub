import { useEffect, useState } from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AppTabs from '@/navigation/AppTabs';
import AuthStack from '@/navigation/AuthStack';

import SessionDetailsScreen from '@/screens/SessionDetailsScreen';
import BookSessionScreen from '@/screens/BookSessionScreen';
import SplashScreen from '@/screens/SplashScreen';

import { RootStackParamList } from '@/navigation/types';
import { useAuth } from '@/context/AuthContext';
import { useFilterStore } from '@/store/useFilterStore';

const Stack =
    createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
    const { session, loading } = useAuth();

    const [hydrated, setHydrated] = useState(
        useFilterStore.persist.hasHydrated()
    );

    useEffect(() => {
        const unsubscribe =
            useFilterStore.persist.onFinishHydration(() => {
                setHydrated(true);
            });

        setHydrated(useFilterStore.persist.hasHydrated());

        return unsubscribe;
    }, []);

    if (loading || !hydrated) {
        return <SplashScreen />;
    }

    return (
        <NavigationContainer>
            {!session ? (
                <AuthStack />
            ) : (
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
                        options={{ title: 'Session Details' }}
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
            )}
        </NavigationContainer>
    );
}