import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib/queryKeys';
import { playerAccountsApi } from '../services/playerAccountsApi';

export function usePlayerAccountsQuery() {
  return useQuery({
    queryKey: queryKeys.accounts.all,
    queryFn: ({ signal }) => playerAccountsApi.findAll(signal),
  });
}
