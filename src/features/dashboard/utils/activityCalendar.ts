import { DEFAULT_SESSION_TYPE, type SessionType } from '@/lib/sessionType';
import type { ActivityDay, ActivityLevel, MonthLabel } from '../types/activity.types';

export const DAYS_IN_WEEK = 7;

const FULL_WEEKS = 52;
const MIN_WEEKS_FOR_MONTH_LABEL = 2;

interface StartedSession {
  readonly startTime: string;
  readonly type: SessionType;
}

function addDays(date: Date, days: number) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

export function activityStart(today: Date) {
  return addDays(today, -today.getDay() - FULL_WEEKS * DAYS_IN_WEEK);
}

export function activityLevel(count: number, activeCounts: readonly number[]): ActivityLevel {
  if (count === 0) return 0;
  const sorted = [...activeCounts].sort((a, b) => a - b);
  const quartiles = [0.25, 0.5, 0.75].map((fraction) => sorted[Math.floor((sorted.length - 1) * fraction)]);
  return (1 + quartiles.filter((quartile) => count > quartile).length) as ActivityLevel;
}

export function buildActivityDays(sessions: readonly StartedSession[], today: Date): ActivityDay[] {
  const typesByDay = new Map<string, SessionType[]>();
  for (const { startTime, type } of sessions) {
    const day = new Date(startTime).toDateString();
    typesByDay.set(day, [...(typesByDay.get(day) ?? []), type]);
  }

  const start = activityStart(today);
  const days = Array.from({ length: FULL_WEEKS * DAYS_IN_WEEK + today.getDay() + 1 }, (_, index) => {
    const date = addDays(start, index);
    return { date, types: typesByDay.get(date.toDateString()) ?? [] };
  });
  const activeCounts = days.map(({ types }) => types.length).filter((count) => count > 0);

  return days.map(({ date, types }) => {
    const tournaments = types.filter((type) => type === 'TOURNAMENT').length;
    return {
      date,
      count: types.length,
      level: activityLevel(types.length, activeCounts),
      mainType: tournaments > types.length / 2 ? 'TOURNAMENT' : DEFAULT_SESSION_TYPE,
    };
  });
}

export function monthLabels(days: readonly ActivityDay[]): MonthLabel[] {
  const weekStarts = days.filter((_, index) => index % DAYS_IN_WEEK === 0);
  const labels = weekStarts
    .map(({ date }, week) => ({ date, week }))
    .filter(({ date, week }) => week === 0 || date.getMonth() !== weekStarts[week - 1].date.getMonth());

  return labels.filter(
    ({ week }, index) => (labels[index + 1]?.week ?? weekStarts.length) - week >= MIN_WEEKS_FOR_MONTH_LABEL,
  );
}

export function nextActivityIndex(key: string, index: number, total: number): number | null {
  const targets: Record<string, number> = {
    ArrowUp: index - 1,
    ArrowDown: index + 1,
    ArrowLeft: index - DAYS_IN_WEEK,
    ArrowRight: index + DAYS_IN_WEEK,
    Home: 0,
    End: total - 1,
  };
  const target = targets[key];
  return target >= 0 && target < total ? target : null;
}
