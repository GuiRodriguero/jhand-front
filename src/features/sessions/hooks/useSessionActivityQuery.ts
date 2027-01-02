import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib/queryKeys';
import { sessionsApi } from '../services/sessionsApi';

export function useSessionActivityQuery(from: Date) {
  return useQuery({
    queryKey: queryKeys.sessions.activity(from.toISOString()),
    queryFn: ({ signal }) => sessionsApi.findStartedSince(from, signal),
  });
}
