import { useMutation, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/lib/queryKeys';
import { authApi } from '../services/authApi';
import type { LoginCredentials } from '../types/auth.types';

export function useLoginMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      await authApi.login(credentials);
      const user = await authApi.findCurrentUser();
      if (!user) throw new Error('Login succeeded but the session was not established');
      return user;
    },
    onSuccess: (user) => {
      queryClient.removeQueries({ predicate: ({ queryKey }) => queryKey[0] !== queryKeys.auth.all[0] });
      queryClient.setQueryData(queryKeys.auth.me, user);
    },
  });
}
