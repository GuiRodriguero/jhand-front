import { describe, expect, it } from 'vitest';
import type { HeatmapCell } from '../types/results.types';
import {
  formatBb,
  formatMoney,
  formatMonth,
  formatPercentage,
  heatmapIntensity,
  heatmapRows,
  heatmapValue,
} from './resultsFormat';

const CELL: HeatmapCell = {
  hand: 'AKs',
  hands: 12,
  winLossInBb: 26.4,
  allInEvInBb: 18,
  bbPer100: 220,
  evBbPer100: 150,
};

describe('formatBb', () => {
  it('returns a dash without value', () => {
    expect(formatBb(null)).toBe('-');
  });

  it('signs and groups the value', () => {
    expect(formatBb(-1686.04, 1)).toBe('-1,686.0');
  });
});

describe('formatMoney', () => {
  it('returns a dash without value', () => {
    expect(formatMoney(null)).toBe('-');
  });

  it('signs a result in dollars', () => {
    expect(formatMoney(12.5, true)).toBe('+$12.50');
  });

  it('only shows the minus sign when unsigned', () => {
    expect(formatMoney(-1500)).toBe('-$1,500.00');
  });
});

describe('formatPercentage', () => {
  it('returns a dash without value', () => {
    expect(formatPercentage(null)).toBe('-');
  });

  it('keeps one decimal', () => {
    expect(formatPercentage(18.25)).toBe('18.3%');
  });
});

describe('formatMonth', () => {
  it('names the month of a year-month key', () => {
    expect(formatMonth('2026-11', 'en-US')).toBe('Nov 2026');
  });
});

describe('heatmapValue', () => {
  it('returns null for a hand never played', () => {
    expect(heatmapValue({ ...CELL, hands: 0 }, 'WIN_LOSS')).toBeNull();
  });

  it.each([
    ['WIN_LOSS', 26.4],
    ['ALL_IN_EV', 18],
    ['BB_PER_100', 220],
  ] as const)('reads the %s metric', (metric, expected) => {
    expect(heatmapValue(CELL, metric)).toBe(expected);
  });
});

describe('heatmapIntensity', () => {
  it('is zero without value', () => {
    expect(heatmapIntensity(null, 10)).toBe(0);
  });

  it('is zero when every cell is zero', () => {
    expect(heatmapIntensity(0, 0)).toBe(0);
  });

  it('scales the absolute value to the largest one', () => {
    expect(heatmapIntensity(-5, 20)).toBe(0.25);
  });
});

describe('heatmapRows', () => {
  it('splits the 169 cells into 13 rows of 13', () => {
    const cells = Array.from({ length: 169 }, (_, index) => ({ ...CELL, hand: String(index) }));
    const rows = heatmapRows(cells);
    expect(rows).toHaveLength(13);
    expect(rows[1][0].hand).toBe('13');
  });
});
