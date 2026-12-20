import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { JHandCard } from '@/components/ui/card/JHandCard';
import { JHandMultiLineChart } from '@/components/ui/line-chart/JHandMultiLineChart';
import { cn } from '@/lib/cn';
import { handReplayPath } from '@/lib/routes';
import type { ResultsReport } from '../types/results.types';
import { formatBb } from '../utils/resultsFormat';

type SeriesKey = 'winLossInBb' | 'allInEvInBb' | 'wonWithShowdownInBb' | 'wonWithoutShowdownInBb';

const SERIES: readonly { readonly key: SeriesKey; readonly color: string }[] = [
  { key: 'winLossInBb', color: 'var(--color-chart-win-loss)' },
  { key: 'allInEvInBb', color: 'var(--color-chart-all-in-ev)' },
  { key: 'wonWithShowdownInBb', color: 'var(--color-chart-showdown)' },
  { key: 'wonWithoutShowdownInBb', color: 'var(--color-chart-non-showdown)' },
];

interface ResultsChartCardProps {
  readonly report: ResultsReport;
}

export function ResultsChartCard({ report }: ResultsChartCardProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [hiddenSeries, setHiddenSeries] = useState<readonly SeriesKey[]>([]);
  const { points } = report;

  const toggleSeries = (key: SeriesKey) => {
    setHiddenSeries((hidden) => (hidden.includes(key) ? hidden.filter((item) => item !== key) : [...hidden, key]));
  };

  const visibleSeries = SERIES.filter(({ key }) => !hiddenSeries.includes(key)).map(({ key, color }) => ({
    key,
    color,
    label: t(`results.chart.series.${key}`),
    values: points.map((point) => point[key]),
  }));

  const describePoint = (index: number) =>
    t('results.chart.pointLabel', {
      handNumber: points[index].handNumber.toLocaleString(),
      date: new Date(points[index].time).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' }),
    });

  return (
    <JHandCard>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <ul className="flex flex-wrap gap-2" aria-label={t('results.chart.legend')}>
          {SERIES.map(({ key, color }) => {
            const isVisible = !hiddenSeries.includes(key);
            return (
              <li key={key}>
                <button
                  type="button"
                  aria-pressed={isVisible}
                  onClick={() => toggleSeries(key)}
                  className={cn(
                    'flex flex-col items-start gap-0.5 rounded-lg border-l-4 bg-surface-dark px-3 py-2 text-left transition-opacity cursor-pointer',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-ring',
                    !isVisible && 'opacity-40',
                  )}
                  style={{ borderLeftColor: color }}
                >
                  <span className="text-xs uppercase tracking-wider text-foreground-muted">
                    {t(`results.chart.series.${key}`)}
                  </span>
                  <span className="text-lg font-bold tabular-nums text-foreground-strong">{formatBb(report[key])}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <dl className="flex gap-6 text-right">
          <div>
            <dt className="text-xs uppercase tracking-wider text-foreground-muted">{t('results.chart.hands')}</dt>
            <dd className="text-lg font-bold tabular-nums text-foreground-strong">{report.hands.toLocaleString()}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-foreground-muted">{t('results.metrics.bbPer100')}</dt>
            <dd
              className={cn(
                'text-lg font-bold tabular-nums text-foreground-strong',
                (report.bbPer100 ?? 0) > 0 && 'text-success-content',
                (report.bbPer100 ?? 0) < 0 && 'text-error-content',
              )}
            >
              {formatBb(report.bbPer100)}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-foreground-muted">
              {t('results.metrics.evBbPer100')}
            </dt>
            <dd className="text-lg font-bold tabular-nums text-foreground-strong">{formatBb(report.evBbPer100)}</dd>
          </div>
        </dl>
      </div>

      <JHandMultiLineChart
        xValues={points.map((point) => point.handNumber)}
        series={visibleSeries}
        ariaLabel={t('results.chart.ariaLabel', { count: report.hands })}
        formatValue={(value) => formatBb(value, 1)}
        describePoint={describePoint}
        onPointClick={(index) => void navigate(handReplayPath(points[index].handId))}
        height={360}
      />
    </JHandCard>
  );
}
