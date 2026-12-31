import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { PokerTerm } from '@/components/poker-term/PokerTerm';
import { JHandCard } from '@/components/ui/card/JHandCard';
import { JHandFigure } from '@/components/ui/figure/JHandFigure';
import { JHandInlineStats } from '@/components/ui/inline-stats/JHandInlineStats';
import { JHandLineChart } from '@/components/ui/line-chart/JHandLineChart';
import { JHandErrorMessage } from '@/components/ui/status/JHandErrorMessage';
import { JHandLoading } from '@/components/ui/status/JHandLoading';
import { cn } from '@/lib/cn';
import { formatNumber, formatPercentage } from '@/lib/format';
import { sessionDetailPath } from '@/lib/routes';
import type { TournamentResults } from '../types/tournamentResults.types';
import { formatMoney } from '../utils/resultsFormat';

interface TournamentResultsCardProps {
  readonly results?: TournamentResults;
  readonly isError: boolean;
  readonly isRefreshing: boolean;
  readonly onRetry: () => void;
}

export function TournamentResultsCard({ results, isError, isRefreshing, onRetry }: TournamentResultsCardProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const renderContent = () => {
    if (isError) return <JHandErrorMessage message={t('default.errorResult')} onRetry={onRetry} />;
    if (!results) return <JHandLoading />;
    if (results.tournaments === 0) {
      return <p className="p-8 text-center text-foreground-muted">{t('default.emptyResult')}</p>;
    }

    const { points } = results;
    const describePoint = (index: number) =>
      t('results.tournaments.pointLabel', {
        number: String(points[index].tournamentNumber),
        sessionExternalId: points[index].sessionExternalId,
        result: formatMoney(points[index].netProfit, true),
      });

    return (
      <div className={cn('flex flex-col gap-4 transition-opacity', isRefreshing && 'opacity-50')}>
        <dl className="flex flex-wrap items-stretch gap-x-12 gap-y-4">
          <JHandFigure
            label={t('results.tournaments.netProfit')}
            value={formatMoney(results.netProfit, true)}
            signedValue={results.netProfit}
            size="lg"
          />
          <JHandFigure
            label={<PokerTerm term="metric.roi">{t('results.tournaments.roi')}</PokerTerm>}
            value={formatPercentage(results.roi)}
            signedValue={results.roi}
            size="lg"
          />
          <JHandFigure
            label={<PokerTerm term="metric.itm">{t('results.tournaments.itm')}</PokerTerm>}
            value={formatPercentage(results.itmPercentage)}
            size="lg"
          />
        </dl>
        <JHandInlineStats
          items={[
            { label: t('results.tournaments.tournaments'), value: formatNumber(results.tournaments) },
            { label: t('results.tournaments.wins'), value: formatNumber(results.wins) },
            { label: t('results.tournaments.totalBuyIn'), value: formatMoney(results.totalBuyIn) },
            { label: t('results.tournaments.totalPrize'), value: formatMoney(results.totalPrize) },
            {
              label: t('results.tournaments.averageNetProfit'),
              value: formatMoney(results.averageNetProfit, true),
              signedValue: results.averageNetProfit,
            },
          ]}
        />
        <JHandLineChart
          values={points.map((point) => point.cumulativeNetProfit)}
          ariaLabel={t('results.tournaments.chartLabel', { count: results.tournaments })}
          formatValue={(value) => formatMoney(value)}
          describePoint={describePoint}
          onPointClick={(index) => void navigate(sessionDetailPath(points[index].sessionId))}
        />
      </div>
    );
  };

  return (
    <JHandCard>
      <h2 className="text-lg font-semibold text-foreground-strong">{t('results.tournaments.title')}</h2>
      {renderContent()}
    </JHandCard>
  );
}
