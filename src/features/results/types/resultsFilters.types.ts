import type { Position } from '@/lib/position';
import type { SessionType } from '@/lib/sessionType';

export interface ResultsFilters {
  readonly sessionType: SessionType;
  readonly position: Position | '';
  readonly from: string;
  readonly to: string;
}
