import {
    View,
    Text,
    ActivityIndicator,
    StyleSheet,
} from 'react-native';

export default function SplashScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>TutorHub</Text>

            <ActivityIndicator
                size="large"
                color="#172554"
            />

            <Text>Loading application...</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        gap: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#172554',
    },
});