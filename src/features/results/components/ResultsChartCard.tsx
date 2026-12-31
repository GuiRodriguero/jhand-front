import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { PokerTerm } from '@/components/poker-term/PokerTerm';
import { PokerTermHint } from '@/components/poker-term/PokerTermHint';
import type { PokerTermId } from '@/components/poker-term/pokerTerm.types';
import { JHandCard } from '@/components/ui/card/JHandCard';
import { JHandFigure } from '@/components/ui/figure/JHandFigure';
import { JHandMultiLineChart } from '@/components/ui/line-chart/JHandMultiLineChart';
import { cn } from '@/lib/cn';
import { formatDateTime, formatNumber } from '@/lib/format';
import { handReplayPath } from '@/lib/routes';
import { signedTextClass } from '@/lib/signedTextClass';
import type { ResultsReport } from '../types/results.types';
import { formatBb } from '../utils/resultsFormat';

type SeriesKey = 'winLossInBb' | 'allInEvInBb' | 'wonWithShowdownInBb' | 'wonWithoutShowdownInBb';

interface SeriesDefinition {
  readonly key: SeriesKey;
  readonly color: string;
  readonly term: PokerTermId;
  readonly emphasis?: boolean;
}

const SERIES: readonly SeriesDefinition[] = [
  { key: 'winLossInBb', color: 'var(--color-chart-win-loss)', term: 'metric.bigBlinds', emphasis: true },
  { key: 'allInEvInBb', color: 'var(--color-chart-all-in-ev)', term: 'metric.allInEv' },
  { key: 'wonWithShowdownInBb', color: 'var(--color-chart-showdown)', term: 'metric.withShowdown' },
  { key: 'wonWithoutShowdownInBb', color: 'var(--color-chart-non-showdown)', term: 'metric.withoutShowdown' },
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
      handNumber: formatNumber(points[index].handNumber),
      date: formatDateTime(points[index].time),
    });

  return (
    <JHandCard>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <ul className="flex flex-wrap gap-2" aria-label={t('results.chart.legend')}>
          {SERIES.map(({ key, color, term, emphasis }) => {
            const isVisible = !hiddenSeries.includes(key);
            return (
              <li key={key}>
                <PokerTermHint term={term} className="h-full">
                  {(hintId) => (
                    <button
                      type="button"
                      aria-describedby={hintId}
                      aria-pressed={isVisible}
                      onClick={() => toggleSeries(key)}
                      className={cn(
                        'flex h-full flex-col items-start justify-between gap-0.5 rounded-lg bg-surface-light px-3 py-2 text-left transition-opacity cursor-pointer',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-ring',
                        !isVisible && 'opacity-40',
                      )}
                    >
                      <span className="flex items-center gap-2 text-sm text-foreground-muted">
                        <span
                          aria-hidden="true"
                          className="h-0.5 w-4 rounded-full"
                          style={{ backgroundColor: color }}
                        />
                        {t(`results.chart.series.${key}`)}
                      </span>
                      <span
                        className={cn(
                          'font-bold tabular-nums text-foreground-strong',
                          emphasis ? cn('text-2xl', signedTextClass(report[key])) : 'text-lg',
                        )}
                      >
                        {formatBb(report[key])}
                      </span>
                    </button>
                  )}
                </PokerTermHint>
              </li>
            );
          })}
        </ul>
        <dl className="flex gap-6">
          <JHandFigure label={t('results.chart.hands')} value={formatNumber(report.hands)} size="sm" />
          <JHandFigure
            label={<PokerTerm term="metric.bbPer100">{t('results.metrics.bbPer100')}</PokerTerm>}
            value={formatBb(report.bbPer100)}
            signedValue={report.bbPer100}
            size="sm"
          />
          <JHandFigure
            label={<PokerTerm term="metric.evBbPer100">{t('results.metrics.evBbPer100')}</PokerTerm>}
            value={formatBb(report.evBbPer100)}
            size="sm"
          />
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
