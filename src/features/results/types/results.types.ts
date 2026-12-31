import type { HeroStats } from '@/lib/heroStats';
import type { Position } from '@/lib/position';
import type { PotType } from '@/lib/potType';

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

export type StackDepth = 'UNDER_12_BB' | 'FROM_12_TO_25_BB' | 'FROM_25_TO_40_BB' | 'OVER_40_BB';

export interface StackDepthBreakdown extends ResultsMetrics {
  readonly stackDepth: StackDepth;
}

export type VsRaiseDecision = 'FOLD' | 'FLAT' | 'THREE_BET';

export interface VsRaiseBreakdown extends ResultsMetrics {
  readonly stackDepth: StackDepth;
  readonly decision: VsRaiseDecision;
}

export interface HeatmapCell extends ResultsMetrics {
  readonly hand: string;
}

export interface ResultsReport extends ResultsMetrics {
  readonly wonWithShowdownInBb: number;
  readonly wonWithoutShowdownInBb: number;
  readonly stats: HeroStats;
  readonly points: readonly ResultsPoint[];
  readonly byPosition: readonly PositionBreakdown[];
  readonly byPotType: readonly PotTypeBreakdown[];
  readonly byMonth: readonly MonthBreakdown[];
  readonly byStackDepth: readonly StackDepthBreakdown[];
  readonly vsRaise: readonly VsRaiseBreakdown[];
  readonly heatmap: readonly HeatmapCell[];
}
