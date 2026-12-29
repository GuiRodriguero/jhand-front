import { useMutation, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/lib/queryKeys';
import { importApi } from '../services/importApi';

export function useImportBatchMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (files: File[]) => importApi.importBatch(files),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.accounts.all }),
        queryClient.invalidateQueries({ queryKey: queryKeys.hands.all }),
        queryClient.invalidateQueries({ queryKey: queryKeys.sessions.all }),
        queryClient.invalidateQueries({ queryKey: queryKeys.results.all }),
      ]),
  });
}
