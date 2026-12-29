import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib/queryKeys';
import { authApi } from '../services/authApi';

export function useCurrentUserQuery() {
  return useQuery({
    queryKey: queryKeys.auth.me,
    queryFn: ({ signal }) => authApi.findCurrentUser(signal),
  });
}
