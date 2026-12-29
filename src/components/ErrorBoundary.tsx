import { Component, ReactNode, ErrorInfo } from 'react';
import {
    View,
    Text,
    Pressable,
    StyleSheet,
} from 'react-native';

type Props = {
    children: ReactNode;
};

type State = {
    hasError: boolean;
};

export default class ErrorBoundary extends Component<Props, State> {
    state: State = {
        hasError: false,
    };

    static getDerivedStateFromError(): State {
        return {
            hasError: true,
        };
    }

    componentDidCatch(error: Error, info: ErrorInfo) {
        console.error('Application error:', error, info);
    }

    handleRetry = () => {
        this.setState({
            hasError: false,
        });
    };

    render() {
        if (this.state.hasError) {
            return (
                <View style={styles.container}>
                    <Text style={styles.title}>
                        Something went wrong.
                    </Text>

                    <Text style={styles.message}>
                        Please try again.
                    </Text>

                    <Pressable
                        style={styles.button}
                        onPress={this.handleRetry}
                    >
                        <Text style={styles.buttonText}>
                            Try Again
                        </Text>
                    </Pressable>
                </View>
            );
        }

        return this.props.children;
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#f1f5f9',
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#172554',
        marginBottom: 10,
    },
    message: {
        fontSize: 15,
        color: '#64748b',
        marginBottom: 20,
    },
    button: {
        backgroundColor: '#172554',
        padding: 14,
        borderRadius: 8,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
});