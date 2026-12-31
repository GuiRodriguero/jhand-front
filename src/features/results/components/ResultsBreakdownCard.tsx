import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PokerTerm } from '@/components/poker-term/PokerTerm';
import type { PokerTermId } from '@/components/poker-term/pokerTerm.types';
import { JHandCard } from '@/components/ui/card/JHandCard';
import { JHandSegmentedControl } from '@/components/ui/segmented-control/JHandSegmentedControl';
import { JHandErrorMessage } from '@/components/ui/status/JHandErrorMessage';
import { JHandLoading } from '@/components/ui/status/JHandLoading';
import type { ResultsReport, VsRaiseDecision } from '../types/results.types';
import type { TournamentResults } from '../types/tournamentResults.types';
import { formatMonth } from '../utils/resultsFormat';
import { BuyInResultsTable } from './BuyInResultsTable';
import { ResultsBreakdownTable, type ResultsBreakdownRow } from './ResultsBreakdownTable';

type BreakdownTab = 'POSITION' | 'POT_TYPE' | 'MONTH' | 'STACK_DEPTH' | 'VS_RAISE' | 'BUY_IN';

const DECISION_TERM: Partial<Record<VsRaiseDecision, PokerTermId>> = {
  FLAT: 'heroStats.flatCall',
  THREE_BET: 'heroStats.threeBet',
};

interface ResultsBreakdownCardProps {
  readonly report: ResultsReport;
  readonly tournamentResults?: TournamentResults;
  readonly isTournamentResultsError: boolean;
  readonly showBuyIn: boolean;
  readonly onRetryTournamentResults: () => void;
}

export function ResultsBreakdownCard({
  report,
  tournamentResults,
  isTournamentResultsError,
  showBuyIn,
  onRetryTournamentResults,
}: ResultsBreakdownCardProps) {
  const { t, i18n } = useTranslation();
  const [tab, setTab] = useState<BreakdownTab>('POSITION');
  const activeTab = tab === 'BUY_IN' && !showBuyIn ? 'POSITION' : tab;

  const tabOptions = [
    { value: 'POSITION', label: t('results.breakdown.tabs.POSITION') },
    { value: 'POT_TYPE', label: t('results.breakdown.tabs.POT_TYPE') },
    { value: 'MONTH', label: t('results.breakdown.tabs.MONTH') },
    { value: 'STACK_DEPTH', label: t('results.breakdown.tabs.STACK_DEPTH') },
    { value: 'VS_RAISE', label: t('results.breakdown.tabs.VS_RAISE') },
    ...(showBuyIn ? [{ value: 'BUY_IN', label: t('results.breakdown.tabs.BUY_IN') } as const] : []),
  ] as const;

  const breakdownRows: Record<Exclude<BreakdownTab, 'BUY_IN'>, readonly ResultsBreakdownRow[]> = {
    POSITION: report.byPosition.map((row) => ({
      ...row,
      key: row.position,
      label: <PokerTerm term={`position.${row.position}`}>{row.position}</PokerTerm>,
    })),
    POT_TYPE: report.byPotType.map((row) => ({
      ...row,
      key: row.potType,
      label: <PokerTerm term={`potType.${row.potType}`}>{t(`potType.${row.potType}`)}</PokerTerm>,
    })),
    MONTH: report.byMonth.map((row) => ({ ...row, key: row.month, label: formatMonth(row.month, i18n.language) })),
    STACK_DEPTH: report.byStackDepth.map((row) => ({
      ...row,
      key: row.stackDepth,
      label: t(`results.breakdown.stackDepth.${row.stackDepth}`),
    })),
    VS_RAISE: report.vsRaise.map((row) => {
      const stackDepth = t(`results.breakdown.stackDepth.${row.stackDepth}`);
      const decision = t(`results.breakdown.vsRaiseDecision.${row.decision}`);
      const term = DECISION_TERM[row.decision];
      const label = (
        <>
          {stackDepth} · {term ? <PokerTerm term={term}>{decision}</PokerTerm> : decision}
        </>
      );
      return { ...row, key: `${row.stackDepth}-${row.decision}`, label };
    }),
  };

  const renderBuyIn = () => {
    if (isTournamentResultsError) {
      return <JHandErrorMessage message={t('default.errorResult')} onRetry={onRetryTournamentResults} />;
    }
    if (!tournamentResults) return <JHandLoading />;
    return <BuyInResultsTable rows={tournamentResults.byBuyIn} />;
  };

  return (
    <JHandCard className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-foreground-strong">{t('results.breakdown.title')}</h2>
        <JHandSegmentedControl
          ariaLabel={t('results.breakdown.title')}
          options={tabOptions}
          value={activeTab}
          onChange={setTab}
        />
      </div>
      {activeTab === 'BUY_IN' ? (
        renderBuyIn()
      ) : (
        <ResultsBreakdownTable
          keyHeader={t(`results.breakdown.tabs.${activeTab}`)}
          rows={breakdownRows[activeTab]}
          total={report}
        />
      )}
    </JHandCard>
  );
}
