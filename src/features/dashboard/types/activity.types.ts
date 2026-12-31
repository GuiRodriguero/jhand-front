import type { SessionType } from '@/lib/sessionType';

export type ActivityLevel = 0 | 1 | 2 | 3 | 4;

export interface ActivityDay {
  readonly date: Date;
  readonly count: number;
  readonly level: ActivityLevel;
  readonly mainType: SessionType;
}

export interface MonthLabel {
  readonly date: Date;
  readonly week: number;
}
