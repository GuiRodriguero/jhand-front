import { useMutation } from '@tanstack/react-query';
import { authApi } from '../services/authApi';

export function useRegisterMutation() {
  return useMutation({ mutationFn: authApi.register });
}
