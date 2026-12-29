import {
    QueryClient,
    QueryClientProvider,
} from '@tanstack/react-query';

import RootNavigator from '@/navigation/RootNavigator';
import { AuthProvider } from '@/context/AuthContext';
import ErrorBoundary from '@/components/ErrorBoundary';

const queryClient = new QueryClient();

export default function App() {
    return (
        <ErrorBoundary>
            <QueryClientProvider client={queryClient}>
                <AuthProvider>
                    <RootNavigator />
                </AuthProvider>
            </QueryClientProvider>
        </ErrorBoundary>
    );
}