import { useState } from 'react';

import {
    View,
    Text,
    Button,
    StyleSheet,
    ScrollView,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

import FormField from '@/components/FormField';
import { signUp } from '@/services/authApi';
import { AuthStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<
    AuthStackParamList,
    'Register'
>;

export default function RegisterScreen({ navigation }: Props) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [pending, setPending] = useState(false);

    async function handleRegister() {
        setError('');
        setMessage('');

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setError('Enter a valid email address.');
            return;
        }

        if (password.length < 6) {
            setError('Password must contain at least 6 characters.');
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        setPending(true);

        try {
            const data = await signUp(email.trim(), password);

            if (!data.session) {
                setMessage('Check your email to confirm your account.');
            }
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'Unable to register.'
            );
        } finally {
            setPending(false);
        }
    }

    return (
        <ScrollView
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled"
        >
            <Text style={styles.title}>Create Account</Text>

            <FormField
                label="Email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />

            <FormField
                label="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />

            <FormField
                label="Confirm Password"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
            />

            {!!error && (
                <Text style={styles.error}>{error}</Text>
            )}

            {!!message && <Text>{message}</Text>}

            <Button
                title={pending ? 'Registering...' : 'Register'}
                onPress={handleRegister}
                disabled={pending}
            />

            <Button
                title="Back to Login"
                onPress={() => navigation.goBack()}
                disabled={pending}
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 24,
        backgroundColor: '#fff',
        gap: 12,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#172554',
        textAlign: 'center',
        marginBottom: 20,
    },
    error: {
        color: 'red',
    },
});