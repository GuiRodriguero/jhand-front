import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { HeroStatsCard } from '@/components/hero-stats/HeroStatsCard';
import { ImportHandsLink } from '@/components/import-hands-link/ImportHandsLink';
import { SessionTypeTabs } from '@/components/session-type-tabs/SessionTypeTabs';
import { JHandCard } from '@/components/ui/card/JHandCard';
import { JHandErrorMessage } from '@/components/ui/status/JHandErrorMessage';
import { JHandLoading } from '@/components/ui/status/JHandLoading';
import { cn } from '@/lib/cn';
import { ResultsBreakdownCard } from '../components/ResultsBreakdownCard';
import { ResultsChartCard } from '../components/ResultsChartCard';
import { ResultsFilterBar } from '../components/ResultsFilterBar';
import { ResultsHeatmapCard } from '../components/ResultsHeatmapCard';
import { TournamentResultsCard } from '../components/TournamentResultsCard';
import { useResultsReportQuery } from '../hooks/useResultsReportQuery';
import { useTournamentResultsQuery } from '../hooks/useTournamentResultsQuery';
import type { ResultsFilters } from '../types/resultsFilters.types';
import { filtersFromSearchParams, toSearchParams } from '../utils/resultsSearchParams';

export function ResultsView() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = filtersFromSearchParams(searchParams);
  const hasFilters = filters.position !== '' || filters.from !== '' || filters.to !== '';
  const isTournament = filters.sessionType === 'TOURNAMENT';

  const reportQuery = useResultsReportQuery(filters);
  const tournamentQuery = useTournamentResultsQuery(filters);

  const handleChange = (patch: Partial<ResultsFilters>) => {
    setSearchParams(toSearchParams({ ...filters, ...patch }));
  };

  const renderReport = () => {
    if (reportQuery.isPending) return <JHandLoading />;
    if (reportQuery.isError) {
      return <JHandErrorMessage message={t('default.errorResult')} onRetry={() => void reportQuery.refetch()} />;
    }

    const report = reportQuery.data;
    if (report.hands === 0) {
      return (
        <JHandCard>
          <div className="flex flex-col items-center gap-3 p-8 text-center text-foreground-muted">
            <p>{t('results.empty')}</p>
            {!hasFilters && <ImportHandsLink />}
          </div>
        </JHandCard>
      );
    }

    return (
      <div
        className={cn('flex flex-col gap-6 transition-opacity', reportQuery.isPlaceholderData && 'opacity-50')}
        aria-busy={reportQuery.isPlaceholderData}
      >
        <ResultsChartCard report={report} />
        <HeroStatsCard stats={report.stats} />
        <div className="grid gap-6 xl:grid-cols-2">
          <ResultsBreakdownCard
            report={report}
            tournamentResults={tournamentQuery.data}
            isTournamentResultsError={tournamentQuery.isError}
            showBuyIn={isTournament}
            onRetryTournamentResults={() => void tournamentQuery.refetch()}
          />
          <ResultsHeatmapCard cells={report.heatmap} />
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-6 p-8 w-full">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-foreground-strong">{t('results.title')}</h1>
          <SessionTypeTabs value={filters.sessionType} onChange={(sessionType) => handleChange({ sessionType })} />
        </div>
        <ResultsFilterBar value={filters} onChange={handleChange} />
      </header>

      {isTournament && (
        <TournamentResultsCard
          results={tournamentQuery.data}
          isError={tournamentQuery.isError}
          isRefreshing={tournamentQuery.isPlaceholderData}
          onRetry={() => void tournamentQuery.refetch()}
        />
      )}

      {renderReport()}
    </div>
  );
}
