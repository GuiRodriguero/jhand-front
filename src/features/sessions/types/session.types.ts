interface BasePokerSession {
  readonly sessionId: string;
  readonly externalId: string;
  readonly site: 'POKERSTARS';
  readonly heroName: string;
  readonly handCount: number | null;
  readonly startTime: string | null;
  readonly endTime: string | null;
  readonly netProfit: number | null;
}

export interface CashSession extends BasePokerSession {
  readonly type: 'CASH_GAME';
  readonly bigBlind: number | null;
}

export type TournamentOutcome = 'WINNER' | 'IN_THE_MONEY' | 'OUT_OF_THE_MONEY' | 'RUNNING';

export interface TournamentSession extends BasePokerSession {
  readonly type: 'TOURNAMENT';
  readonly buyIn: number | null;
  readonly prize: number | null;
  readonly finishPosition: number | null;
  readonly realMoney: boolean | null;
  readonly outcome: TournamentOutcome;
}

export interface SessionStart {
  readonly startTime: string;
  readonly type: PokerSession['type'];
}

export type PokerSession = CashSession | TournamentSession;
