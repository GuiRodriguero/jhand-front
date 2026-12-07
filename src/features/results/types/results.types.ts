import type { Position } from '@/lib/position';

export const POT_TYPES = ['WALK', 'LIMPED', 'SINGLE_RAISED', 'THREE_BET', 'FOUR_BET_PLUS'] as const;

export type PotType = (typeof POT_TYPES)[number];

export interface ResultsMetrics {
  readonly hands: number;
  readonly winLossInBb: number;
  readonly allInEvInBb: number;
  readonly bbPer100: number | null;
  readonly evBbPer100: number | null;
}

export interface ResultsPoint {
  readonly handNumber: number;
  readonly handId: string;
  readonly time: string;
  readonly winLossInBb: number;
  readonly allInEvInBb: number;
  readonly wonWithShowdownInBb: number;
  readonly wonWithoutShowdownInBb: number;
}

export interface PositionBreakdown extends ResultsMetrics {
  readonly position: Position;
}

export interface PotTypeBreakdown extends ResultsMetrics {
  readonly potType: PotType;
}

export interface MonthBreakdown extends ResultsMetrics {
  readonly month: string;
}

export interface HeatmapCell extends ResultsMetrics {
  readonly hand: string;
}

export interface ResultsReport extends ResultsMetrics {
  readonly wonWithShowdownInBb: number;
  readonly wonWithoutShowdownInBb: number;
  readonly points: readonly ResultsPoint[];
  readonly byPosition: readonly PositionBreakdown[];
  readonly byPotType: readonly PotTypeBreakdown[];
  readonly byMonth: readonly MonthBreakdown[];
  readonly heatmap: readonly HeatmapCell[];
}
