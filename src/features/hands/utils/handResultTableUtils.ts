import { formatDollars, formatNumber, signOf } from '@/lib/format';
import type { SessionType } from '@/lib/sessionType';

export function formatBigBlinds(value: number | null) {
  if (value == null) return '-';
  return `${signOf(value)}${formatNumber(Math.abs(value), 2)} BB`;
}

export function formatPot(value: number | null, sessionType: SessionType) {
  if (value == null) return '-';
  return sessionType === 'CASH_GAME' ? formatDollars(value) : formatNumber(value);
}
