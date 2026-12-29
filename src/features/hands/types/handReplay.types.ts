import type { HandRank } from '@/lib/handRank';
import type { Position } from '@/lib/position';
import type { PotType } from '@/lib/potType';
import type { SessionType } from '@/lib/sessionType';

export type HandReplayStreetName = 'PRE_FLOP' | 'FLOP' | 'TURN' | 'RIVER';

export const VISIBLE_ACTION_TYPES = [
  'ACTION_FOLD',
  'ACTION_CHECK',
  'ACTION_CALL',
  'ACTION_BET',
  'ACTION_RAISE',
] as const;

export type HandReplayVisibleActionType = (typeof VISIBLE_ACTION_TYPES)[number];

export type HandReplayActionType =
  | HandReplayVisibleActionType
  | 'POST_ANTE'
  | 'POST_SMALL_BLIND'
  | 'POST_BIG_BLIND'
  | 'UNCALLED_BET_RETURNED';

export interface HandReplaySeat {
  readonly seat: number;
  readonly playerName: string;
  readonly position: Position | null;
  readonly startingStack: number;
  readonly startingStackInBb: number;
  readonly cards: string | null;
  readonly hero: boolean;
  readonly dealtIn: boolean;
}

export interface HandReplayAction {
  readonly playerName: string;
  readonly position: Position | null;
  readonly type: HandReplayActionType;
  readonly amount: number | null;
  readonly amountInBb: number | null;
  readonly allIn: boolean;
  readonly potAfter: number;
  readonly stackAfter: number;
}

export type HandReplayVisibleAction = HandReplayAction & { readonly type: HandReplayVisibleActionType };

export interface HandReplayStreet {
  readonly street: HandReplayStreetName;
  readonly newCards: string | null;
  readonly board: string | null;
  readonly potAtStart: number;
  readonly actions: readonly HandReplayAction[];
}

export interface HandReplayResult {
  readonly playerName: string;
  readonly position: Position | null;
  readonly collected: number;
  readonly netProfit: number;
  readonly netProfitInBb: number;
  readonly cards: string | null;
}

export interface HandReplayHeroSummary {
  readonly potType: PotType;
  readonly totalPot: number;
  readonly startingStack: number;
  readonly totalInvested: number;
  readonly handRank: HandRank | null;
  readonly allInEquity: number | null;
  readonly allInEvNetProfit: number;
  readonly vpip: boolean;
  readonly pfr: boolean;
  readonly threeBet: boolean;
  readonly foldedToThreeBet: boolean;
  readonly stealAttempt: boolean;
  readonly foldedToSteal: boolean;
  readonly wentToShowdown: boolean;
}

export interface HandReplay {
  readonly handId: string;
  readonly sessionId: string;
  readonly sessionExternalId: string;
  readonly sessionType: SessionType;
  readonly time: string;
  readonly blindValue: number;
  readonly maxSeats: number | null;
  readonly buttonSeat: number | null;
  readonly seats: readonly HandReplaySeat[];
  readonly streets: readonly HandReplayStreet[];
  readonly results: readonly HandReplayResult[];
  readonly heroSummary: HandReplayHeroSummary;
}
