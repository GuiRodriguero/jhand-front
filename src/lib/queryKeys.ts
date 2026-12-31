export const queryKeys = {
  accounts: {
    all: ['accounts'] as const,
  },
  auth: {
    all: ['auth'] as const,
    me: ['auth', 'me'] as const,
  },
  hands: {
    all: ['hands'] as const,
    list: <T extends object>(params: T) => ['hands', 'list', params] as const,
    replay: (handId: string) => ['hands', 'replay', handId] as const,
  },
  sessions: {
    all: ['sessions'] as const,
    list: <T extends object>(params: T) => ['sessions', 'list', params] as const,
    activity: (from: string) => ['sessions', 'activity', from] as const,
    detail: (sessionId: string) => ['sessions', 'detail', sessionId] as const,
    handStats: (sessionId: string) => ['sessions', 'handStats', sessionId] as const,
  },
  results: {
    all: ['results'] as const,
    report: <T extends object>(params: T) => ['results', 'report', params] as const,
    tournaments: (params: object) => ['results', 'tournaments', params] as const,
  },
  equity: {
    calculate: (params: object) => ['equity', params] as const,
  },
};
