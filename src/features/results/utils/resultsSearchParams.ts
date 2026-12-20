import { isPosition } from '@/lib/position';
import { SESSION_TYPE_PARAM, sessionTypeFromSearchParams } from '@/lib/sessionType';
import type { ResultsFilters } from '../types/resultsFilters.types';

const POSITION_PARAM = 'position';
const FROM_PARAM = 'from';
const TO_PARAM = 'to';

const DAY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

function parseDay(value: string) {
  const match = DAY_PATTERN.exec(value);
  if (!match) return null;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(year, month - 1, day);
  return date.getMonth() === month - 1 && date.getDate() === day ? { year, month, day } : null;
}

function dayFromSearchParams(searchParams: URLSearchParams, key: string) {
  const value = searchParams.get(key) ?? '';
  return parseDay(value) ? value : '';
}

export function filtersFromSearchParams(searchParams: URLSearchParams): ResultsFilters {
  const position = searchParams.get(POSITION_PARAM) ?? '';
  return {
    sessionType: sessionTypeFromSearchParams(searchParams),
    position: isPosition(position) ? position : '',
    from: dayFromSearchParams(searchParams, FROM_PARAM),
    to: dayFromSearchParams(searchParams, TO_PARAM),
  };
}

export function toSearchParams(filters: ResultsFilters): URLSearchParams {
  const searchParams = new URLSearchParams();
  searchParams.set(SESSION_TYPE_PARAM, filters.sessionType);
  if (filters.position) searchParams.set(POSITION_PARAM, filters.position);
  if (filters.from) searchParams.set(FROM_PARAM, filters.from);
  if (filters.to) searchParams.set(TO_PARAM, filters.to);
  return searchParams;
}

function dayToInstant(value: string, dayOffset: number) {
  const day = parseDay(value);
  if (!day) return undefined;
  return new Date(day.year, day.month - 1, day.day + dayOffset).toISOString();
}

function dateRangeParams(filters: ResultsFilters) {
  const params: Record<string, string> = {};
  const from = dayToInstant(filters.from, 0);
  const to = dayToInstant(filters.to, 1);
  if (from) params.from = from;
  if (to) params.to = to;
  return params;
}

export function reportRequestParams(filters: ResultsFilters, zone: string): Record<string, string> {
  return {
    sessionType: filters.sessionType,
    ...(filters.position && { position: filters.position }),
    ...dateRangeParams(filters),
    zone,
  };
}

export function tournamentRequestParams(filters: ResultsFilters): Record<string, string> {
  return { realMoney: 'true', ...dateRangeParams(filters) };
}
