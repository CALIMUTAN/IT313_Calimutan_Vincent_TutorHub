import { View, Text, Button, StyleSheet, Alert } from 'react-native';

import { useAuth } from '@/context/AuthContext';
import { signOut } from '@/services/authApi';

export default function ProfileScreen() {
    const { session } = useAuth();

    async function handleLogout() {
        try {
            await signOut();
        } catch {
            Alert.alert('Error', 'Unable to log out.');
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>My Profile</Text>

            <Text>Email: {session?.user.email}</Text>

            <Button
                title="Logout"
                onPress={handleLogout}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
        gap: 15,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
});