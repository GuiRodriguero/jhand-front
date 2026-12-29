import type { HandRank } from '@/lib/handRank';
import type { Position } from '@/lib/position';

export interface HandResult {
  readonly handId: string;
  readonly sessionId: string;
  readonly sessionExternalId: string;
  readonly position: Position | null;
  readonly heroCards: string;
  readonly board: string | null;
  readonly handRank: HandRank | null;
  readonly netProfit: number;
  readonly netProfitInBb: number | null;
  readonly totalPot: number | null;
  readonly date: string;
}

export interface HandResultFiltersValue {
  readonly handId: string;
  readonly sessionExternalId: string;
  readonly heroCards: string;
  readonly handRank: HandRank | '';
  readonly position: Position | '';
}

export const EMPTY_HAND_RESULT_FILTERS: HandResultFiltersValue = {
  handId: '',
  sessionExternalId: '',
  heroCards: '',
  handRank: '',
  position: '',
};
