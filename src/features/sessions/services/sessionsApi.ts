import { api } from '@/lib/axios';
import type { Page } from '@/lib/page.types';
import type { SessionType } from '@/lib/sessionType';
import type { SessionHandStats } from '../types/sessionHandStats.types';
import type { PokerSession, SessionStart } from '../types/session.types';

export interface FindAllSessionsParams {
  readonly page: number;
  readonly size: number;
  readonly type: SessionType;
  readonly signal?: AbortSignal;
}

const ACTIVITY_PAGE_SIZE = 500;

function sessionPath(sessionId: string) {
  return `/v1/sessions/${encodeURIComponent(sessionId)}`;
}

export const sessionsApi = {
  findAll: async ({ page, size, type, signal }: FindAllSessionsParams): Promise<Page<PokerSession>> => {
    const { data } = await api.get<Page<PokerSession>>('/v1/sessions', { params: { page, size, type }, signal });
    return data;
  },

  findStartedSince: async (from: Date, signal?: AbortSignal): Promise<SessionStart[]> => {
    const starts: SessionStart[] = [];
    for (let page = 0; ; page++) {
      const { data } = await api.get<Page<PokerSession>>('/v1/sessions', {
        params: { page, size: ACTIVITY_PAGE_SIZE },
        signal,
      });
      let reachedOlderSession = false;
      for (const { startTime, type } of data.content) {
        if (!startTime) continue;
        if (new Date(startTime) < from) reachedOlderSession = true;
        else starts.push({ startTime, type });
      }
      if (data.last || reachedOlderSession) return starts;
    }
  },

  findById: async (sessionId: string, signal?: AbortSignal): Promise<PokerSession> => {
    const { data } = await api.get<PokerSession>(sessionPath(sessionId), { signal });
    return data;
  },

  findHandStats: async (sessionId: string, signal?: AbortSignal): Promise<SessionHandStats> => {
    const { data } = await api.get<SessionHandStats>(`${sessionPath(sessionId)}/hand-stats`, { signal });
    return data;
  },
};
