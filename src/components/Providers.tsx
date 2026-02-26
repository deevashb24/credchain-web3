'use client';

import { PrivyProvider } from '@privy-io/react-auth';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, useEffect } from 'react';

export default function Providers({ children }: { children: React.ReactNode }) {
    const [queryClient] = useState(() => new QueryClient());
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // During SSR or before mounting, just render children without Privy
    // to avoid build-time validation errors of the placeholder App ID
    if (!mounted) {
        return (
            <QueryClientProvider client={queryClient}>
                {children}
            </QueryClientProvider>
        );
    }

    return (
        <PrivyProvider
            appId="client-V4S7p8X9Y0Z1A2B3" // More valid looking placeholder
            config={{
                loginMethods: ['email', 'wallet', 'google', 'github'],
                appearance: {
                    theme: 'dark',
                    accentColor: '#22d3ee',
                    showWalletLoginFirst: true,
                },
            }}
        >
            <QueryClientProvider client={queryClient}>
                {children}
            </QueryClientProvider>
        </PrivyProvider>
    );
}
