import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { isUnauthorizedError } from './axios';
import { queryKeys } from './queryKeys';

function endSessionWhenUnauthorized(error: unknown) {
  if (isUnauthorizedError(error)) queryClient.setQueryData(queryKeys.auth.me, null);
}

export const queryClient: QueryClient = new QueryClient({
  queryCache: new QueryCache({ onError: endSessionWhenUnauthorized }),
  mutationCache: new MutationCache({ onError: endSessionWhenUnauthorized }),
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: (failureCount, error) => failureCount < 1 && !isUnauthorizedError(error),
      refetchOnWindowFocus: false,
    },
  },
});
