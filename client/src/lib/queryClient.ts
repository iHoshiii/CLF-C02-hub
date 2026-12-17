import { QueryClient } from '@tanstack/react-query';

// Shared TanStack Query client caching API responses for 5 minutes across tab switches.
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 15 * 60 * 1000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});
