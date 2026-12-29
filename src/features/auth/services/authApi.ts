import { api, isUnauthorizedError } from '@/lib/axios';
import type { AuthUser, LoginCredentials } from '../types/auth.types';

export const authApi = {
  register: async ({ email, password }: LoginCredentials): Promise<AuthUser> => {
    const { data } = await api.post<AuthUser>('/v1/auth/register', { email, password });
    return data;
  },

  login: async ({ email, password }: LoginCredentials): Promise<void> => {
    await api.post('/v1/auth/login', new URLSearchParams({ email, password }));
  },

  logout: async (): Promise<void> => {
    await api.post('/v1/auth/logout');
  },

  findCurrentUser: async (signal?: AbortSignal): Promise<AuthUser | null> => {
    try {
      const { data } = await api.get<AuthUser>('/v1/auth/me', { signal });
      return data;
    } catch (error) {
      if (isUnauthorizedError(error)) return null;
      throw error;
    }
  },
};
