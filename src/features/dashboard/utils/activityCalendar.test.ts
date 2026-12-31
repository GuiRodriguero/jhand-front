import { describe, expect, it } from 'vitest';
import type { SessionType } from '@/lib/sessionType';
import { activityLevel, activityStart, buildActivityDays, monthLabels, nextActivityIndex } from './activityCalendar';

const THURSDAY = new Date(2026, 11, 31, 15);

function sessionAt(date: Date, type: SessionType = 'CASH_GAME') {
  return { startTime: date.toISOString(), type };
}

describe('activityStart', () => {
  it('is the Sunday 52 weeks before the current week', () => {
    expect(activityStart(THURSDAY)).toEqual(new Date(2025, 11, 28));
  });
});

describe('activityLevel', () => {
  it('is 0 without sessions', () => {
    expect(activityLevel(0, [1, 2])).toBe(0);
  });

  it('spreads the active days by quartile', () => {
    expect([1, 2, 3, 4].map((count) => activityLevel(count, [4, 3, 2, 1]))).toEqual([1, 2, 3, 4]);
  });

  it('is not flattened by a single very busy day', () => {
    expect(activityLevel(3, [1, 2, 3, 4, 40])).toBe(2);
  });
});

describe('buildActivityDays', () => {
  it('goes from the first Sunday to today', () => {
    const days = buildActivityDays([], THURSDAY);
    expect(days[0].date).toEqual(new Date(2025, 11, 28));
    expect(days.at(-1)?.date).toEqual(new Date(2026, 11, 31));
  });

  it('counts the sessions of the same local day', () => {
    const days = buildActivityDays(
      [sessionAt(new Date(2026, 11, 31, 0, 5)), sessionAt(new Date(2026, 11, 30, 23, 55))],
      THURSDAY,
    );
    expect(days.slice(-3).map(({ count }) => count)).toEqual([0, 1, 1]);
  });

  it('keeps the most played type of the day', () => {
    const days = buildActivityDays(
      [
        sessionAt(new Date(2026, 11, 31, 10), 'TOURNAMENT'),
        sessionAt(new Date(2026, 11, 31, 11), 'TOURNAMENT'),
        sessionAt(new Date(2026, 11, 31, 12)),
      ],
      THURSDAY,
    );
    expect(days.at(-1)?.mainType).toBe('TOURNAMENT');
  });
});

describe('monthLabels', () => {
  it('labels each month and skips one without room', () => {
    const labels = monthLabels(buildActivityDays([], THURSDAY));
    expect(labels.map(({ date }) => date.getMonth())).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  });
});

describe('nextActivityIndex', () => {
  it('moves one week sideways', () => {
    expect(nextActivityIndex('ArrowLeft', 10, 20)).toBe(3);
  });

  it('stays inside the calendar', () => {
    expect(nextActivityIndex('ArrowRight', 15, 20)).toBeNull();
  });

  it('ignores the other keys', () => {
    expect(nextActivityIndex('a', 10, 20)).toBeNull();
  });
});
