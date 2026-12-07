import type { HeatmapCell } from '../types/results.types';

export type HeatmapMetric = 'WIN_LOSS' | 'ALL_IN_EV' | 'BB_PER_100';

const HEATMAP_SIZE = 13;

function signOf(value: number) {
  return value > 0 ? '+' : value < 0 ? '-' : '';
}

function formatNumber(absolute: number, fractionDigits: number) {
  return absolute.toLocaleString('en-US', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  });
}

export function formatBb(value: number | null, fractionDigits = 2) {
  if (value == null) return '-';
  return `${signOf(value)}${formatNumber(Math.abs(value), fractionDigits)}`;
}

export function formatMoney(value: number | null, signed = false) {
  if (value == null) return '-';
  const sign = signed ? signOf(value) : value < 0 ? '-' : '';
  return `${sign}$${formatNumber(Math.abs(value), 2)}`;
}

export function formatPercentage(value: number | null) {
  if (value == null) return '-';
  return `${value.toFixed(1)}%`;
}

export function formatMonth(month: string, language: string) {
  const [year, monthNumber] = month.split('-').map(Number);
  return new Date(year, monthNumber - 1, 1).toLocaleDateString(language, { month: 'short', year: 'numeric' });
}

export function heatmapValue(cell: HeatmapCell, metric: HeatmapMetric) {
  if (cell.hands === 0) return null;
  if (metric === 'ALL_IN_EV') return cell.allInEvInBb;
  if (metric === 'BB_PER_100') return cell.bbPer100;
  return cell.winLossInBb;
}

export function heatmapIntensity(value: number | null, maxAbsolute: number) {
  if (value == null || maxAbsolute === 0) return 0;
  return Math.min(1, Math.abs(value) / maxAbsolute);
}

export function heatmapRows(cells: readonly HeatmapCell[]) {
  const rows: HeatmapCell[][] = [];
  for (let index = 0; index < cells.length; index += HEATMAP_SIZE) {
    rows.push(cells.slice(index, index + HEATMAP_SIZE));
  }
  return rows;
}
