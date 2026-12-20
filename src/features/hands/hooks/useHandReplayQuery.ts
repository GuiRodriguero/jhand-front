import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib/queryKeys';
import { handsApi } from '../services/handsApi';

export function useHandReplayQuery(handId: string) {
  return useQuery({
    queryKey: queryKeys.hands.replay(handId),
    queryFn: ({ signal }) => handsApi.findReplay(handId, signal),
  });
}
