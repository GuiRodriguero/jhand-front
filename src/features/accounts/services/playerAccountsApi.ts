import { api } from '@/lib/axios';
import type { PlayerAccount } from '../types/playerAccount.types';

export const playerAccountsApi = {
  findAll: async (signal?: AbortSignal): Promise<PlayerAccount[]> => {
    const { data } = await api.get<PlayerAccount[]>('/v1/player-accounts', { signal });
    return data;
  },
};
