import { useState } from 'react';

import {
    Text,
    Button,
    StyleSheet,
    KeyboardAvoidingView,
    ScrollView,
    Platform,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

import FormField from '@/components/FormField';
import { signIn } from '@/services/authApi';
import { AuthStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<
    AuthStackParamList,
    'Login'
>;

export default function LoginScreen({ navigation }: Props) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [pending, setPending] = useState(false);

    async function handleLogin() {
        setError('');

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setError('Enter a valid email address.');
            return;
        }

        if (password.length < 6) {
            setError('Password must contain at least 6 characters.');
            return;
        }

        setPending(true);

        try {
            await signIn(email.trim(), password);
        } catch {
            setError('Unable to sign in. Check your email and password.');
        } finally {
            setPending(false);
        }
    }

    return (
        <KeyboardAvoidingView
            style={styles.keyboardContainer}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                <Text style={styles.title}>TutorHub</Text>
                <Text style={styles.subtitle}>Student Login</Text>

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
                    autoCapitalize="none"
                    autoCorrect={false}
                />

                {!!error && (
                    <Text style={styles.error}>{error}</Text>
                )}

                <Button
                    title={pending ? 'Signing in...' : 'Login'}
                    onPress={handleLogin}
                    disabled={pending}
                />

                <Button
                    title="Create an Account"
                    onPress={() => navigation.navigate('Register')}
                    disabled={pending}
                />
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    keyboardContainer: {
        flex: 1,
        backgroundColor: '#fff',
    },
    container: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 24,
        backgroundColor: '#fff',
        gap: 12,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#172554',
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 18,
        textAlign: 'center',
        marginBottom: 20,
    },
    error: {
        color: 'red',
    },
});