import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PokerTerm } from '@/components/poker-term/PokerTerm';
import { JHandCard } from '@/components/ui/card/JHandCard';
import { JHandSegmentedControl } from '@/components/ui/segmented-control/JHandSegmentedControl';
import { cn } from '@/lib/cn';
import type { HeatmapCell } from '../types/results.types';
import { formatBb, heatmapIntensity, heatmapRows, heatmapValue, type HeatmapMetric } from '../utils/resultsFormat';

interface ResultsHeatmapCardProps {
  readonly cells: readonly HeatmapCell[];
}

function cellBackground(value: number | null, intensity: number) {
  if (value == null || value === 0) return 'var(--color-surface-dark)';
  const color = value > 0 ? 'var(--color-success)' : 'var(--color-error)';
  return `color-mix(in oklab, ${color} ${Math.round(15 + intensity * 45)}%, var(--color-surface-dark))`;
}

export function ResultsHeatmapCard({ cells }: ResultsHeatmapCardProps) {
  const { t } = useTranslation();
  const [metric, setMetric] = useState<HeatmapMetric>('WIN_LOSS');

  const metricOptions = [
    {
      value: 'WIN_LOSS',
      label: (
        <PokerTerm term="metric.bigBlinds" insideControl>
          {t('results.heatmap.metrics.WIN_LOSS')}
        </PokerTerm>
      ),
    },
    {
      value: 'ALL_IN_EV',
      label: (
        <PokerTerm term="metric.allInEv" insideControl>
          {t('results.heatmap.metrics.ALL_IN_EV')}
        </PokerTerm>
      ),
    },
    {
      value: 'BB_PER_100',
      label: (
        <PokerTerm term="metric.bbPer100" insideControl>
          {t('results.heatmap.metrics.BB_PER_100')}
        </PokerTerm>
      ),
    },
  ] as const;

  const maxAbsolute = Math.max(0, ...cells.map((cell) => Math.abs(heatmapValue(cell, metric) ?? 0)));

  const describeCell = (cell: HeatmapCell) =>
    t('results.heatmap.cellLabel', {
      hand: cell.hand,
      hands: String(cell.hands),
      winLoss: formatBb(cell.winLossInBb),
      bbPer100: formatBb(cell.bbPer100),
    });

  return (
    <JHandCard className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-foreground-strong">{t('results.heatmap.title')}</h2>
        <JHandSegmentedControl
          ariaLabel={t('results.heatmap.metricLabel')}
          options={metricOptions}
          value={metric}
          onChange={setMetric}
        />
      </div>
      <table className="w-full table-fixed border-separate border-spacing-0.5">
        <caption className="sr-only">{t('results.heatmap.title')}</caption>
        <tbody>
          {heatmapRows(cells).map((row) => (
            <tr key={row[0].hand}>
              {row.map((cell) => {
                const value = heatmapValue(cell, metric);
                return (
                  <td
                    key={cell.hand}
                    title={describeCell(cell)}
                    aria-label={describeCell(cell)}
                    className="h-11 rounded-sm px-0.5 align-top leading-tight"
                    style={{ backgroundColor: cellBackground(value, heatmapIntensity(value, maxAbsolute)) }}
                  >
                    <span
                      className={cn(
                        'block truncate text-xs font-semibold',
                        value == null ? 'text-foreground-muted' : 'text-foreground-strong',
                      )}
                    >
                      {cell.hand}
                    </span>
                    {value != null && (
                      <span className="block truncate text-xs tabular-nums text-foreground-strong">
                        {formatBb(value, 0)}
                      </span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </JHandCard>
  );
}
