import { isUnauthorizedError } from '@/lib/axios';

export interface LoginLocationState {
  readonly from: string;
}

export function redirectPathFromState(state: unknown) {
  if (typeof state === 'object' && state !== null && 'from' in state && typeof state.from === 'string') {
    return state.from;
  }
  return '/';
}

export function loginErrorKey(error: unknown) {
  return isUnauthorizedError(error) ? 'auth.login.invalidCredentials' : 'auth.login.unexpectedError';
}
