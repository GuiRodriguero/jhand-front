import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { JHandCard } from '@/components/ui/card/JHandCard';
import { JHandLineChart } from '@/components/ui/line-chart/JHandLineChart';
import { JHandStatTile } from '@/components/ui/stat-tile/JHandStatTile';
import { JHandErrorMessage } from '@/components/ui/status/JHandErrorMessage';
import { JHandLoading } from '@/components/ui/status/JHandLoading';
import { cn } from '@/lib/cn';
import { sessionDetailPath } from '@/lib/routes';
import type { TournamentResults } from '../types/tournamentResults.types';
import { formatMoney, formatPercentage } from '../utils/resultsFormat';

interface TournamentResultsCardProps {
  readonly results?: TournamentResults;
  readonly isError: boolean;
  readonly isRefreshing: boolean;
}

export function TournamentResultsCard({ results, isError, isRefreshing }: TournamentResultsCardProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const renderContent = () => {
    if (isError) return <JHandErrorMessage message={t('default.errorResult')} />;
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
        <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]">
          <JHandStatTile label={t('results.tournaments.tournaments')} value={String(results.tournaments)} />
          <JHandStatTile label={t('results.tournaments.totalBuyIn')} value={formatMoney(results.totalBuyIn)} />
          <JHandStatTile label={t('results.tournaments.totalPrize')} value={formatMoney(results.totalPrize)} />
          <JHandStatTile
            label={t('results.tournaments.netProfit')}
            value={formatMoney(results.netProfit, true)}
            signedValue={results.netProfit}
          />
          <JHandStatTile
            label={t('results.tournaments.roi')}
            value={formatPercentage(results.roi)}
            signedValue={results.roi}
          />
          <JHandStatTile label={t('results.tournaments.itm')} value={formatPercentage(results.itmPercentage)} />
          <JHandStatTile label={t('results.tournaments.wins')} value={String(results.wins)} />
          <JHandStatTile
            label={t('results.tournaments.averageNetProfit')}
            value={formatMoney(results.averageNetProfit, true)}
            signedValue={results.averageNetProfit}
          />
        </div>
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
