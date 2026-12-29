import {
    View,
    Text,
    ActivityIndicator,
    Button,
    StyleSheet,
} from 'react-native';

type Props = {
    loading?: boolean;
    message?: string;
    onRetry?: () => void;
};

export default function StatusView({
    loading,
    message,
    onRetry,
}: Props) {
    return (
        <View style={styles.container}>
            {loading ? (
                <ActivityIndicator size="large" />
            ) : (
                <>
                    <Text style={styles.message}>
                        {message}
                    </Text>

                    {onRetry && (
                        <Button
                            title="Retry"
                            onPress={onRetry}
                        />
                    )}
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    message: {
        marginBottom: 15,
        textAlign: 'center',
    },
});