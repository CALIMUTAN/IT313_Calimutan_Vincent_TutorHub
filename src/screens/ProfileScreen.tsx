import {
    View,
    Text,
    Button,
    StyleSheet,
    Alert,
    Image,
    Linking,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';

import { useAuth } from '@/context/AuthContext';
import { signOut } from '@/services/authApi';
import { useProfileStore } from '@/store/useProfileStore';

export default function ProfileScreen() {
    const { session } = useAuth();

    const photoUri = useProfileStore((state) => state.photoUri);
    const setPhotoUri = useProfileStore((state) => state.setPhotoUri);

    async function selectPhoto(camera: boolean) {
        try {
            const permission = camera
                ? await ImagePicker.requestCameraPermissionsAsync()
                : await ImagePicker.requestMediaLibraryPermissionsAsync();

            if (!permission.granted) {
                Alert.alert(
                    'Permission Required',
                    camera
                        ? 'Camera permission is required.'
                        : 'Gallery permission is required.',
                    permission.canAskAgain
                        ? [{ text: 'OK' }]
                        : [
                            { text: 'Cancel', style: 'cancel' },
                            {
                                text: 'Open Settings',
                                onPress: () => Linking.openSettings(),
                            },
                        ]
                );

                return;
            }

            const options: ImagePicker.ImagePickerOptions = {
                mediaTypes: ['images'],
                allowsEditing: true,
                aspect: [1, 1],
                quality: 0.8,
            };

            const result = camera
                ? await ImagePicker.launchCameraAsync(options)
                : await ImagePicker.launchImageLibraryAsync(options);

            if (result.canceled) return;

            setPhotoUri(result.assets[0].uri);

        } catch {
            Alert.alert('Error', 'Unable to select photo.');
        }
    }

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

            <View style={styles.photoContainer}>
                {photoUri ? (
                    <Image
                        source={{ uri: photoUri }}
                        style={styles.photo}
                    />
                ) : (
                    <View style={styles.placeholder}>
                        <Text style={styles.placeholderText}>
                            No Photo
                        </Text>
                    </View>
                )}
            </View>

            <Text>Email: {session?.user.email}</Text>

            <Button
                title="Take Photo"
                onPress={() => selectPhoto(true)}
            />

            <Button
                title="Choose from Gallery"
                onPress={() => selectPhoto(false)}
            />

            <Button
                title="Remove Photo"
                color="#64748b"
                onPress={() => setPhotoUri(null)}
            />

            <Button
                title="Logout"
                color="#dc2626"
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
    photoContainer: {
        alignItems: 'center',
        marginVertical: 15,
    },
    photo: {
        width: 130,
        height: 130,
        borderRadius: 65,
    },
    placeholder: {
        width: 130,
        height: 130,
        borderRadius: 65,
        backgroundColor: '#e2e8f0',
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderText: {
        color: '#64748b',
    },
});