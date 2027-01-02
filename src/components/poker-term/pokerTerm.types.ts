import type { HeroStat } from '@/lib/heroStats';
import type { Position } from '@/lib/position';
import type { PotType } from '@/lib/potType';

type MetricTerm =
  | 'bigBlinds'
  | 'allInEv'
  | 'bbPer100'
  | 'evBbPer100'
  | 'withShowdown'
  | 'withoutShowdown'
  | 'allInEquity'
  | 'roi'
  | 'itm'
  | 'dealer';

export type PokerTermId =
  | `heroStats.${HeroStat}`
  | `potType.${PotType}`
  | `position.${Position}`
  | `metric.${MetricTerm}`;
