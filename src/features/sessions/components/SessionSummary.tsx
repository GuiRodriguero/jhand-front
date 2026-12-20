import { useTranslation } from 'react-i18next';
import { JHandStatTile } from '@/components/ui/stat-tile/JHandStatTile';
import type { SessionHandStats } from '../types/sessionHandStats.types';
import type { PokerSession } from '../types/session.types';
import { formatBigBlinds, formatPercentage } from '../utils/sessionDetailUtils';
import { formatPlacement, formatSessionMoney, formatSessionProfit } from '../utils/sessionTableUtils';
import { TournamentOutcomeIcon } from './TournamentOutcomeIcon';

interface SessionSummaryProps {
  readonly session: PokerSession;
  readonly stats?: SessionHandStats;
}

const GRID_CLASS_NAME = 'grid gap-4 grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]';

function percentagePair(first: number | null, second: number | null) {
  return `${formatPercentage(first)} / ${formatPercentage(second)}`;
}

export function SessionSummary({ session, stats }: SessionSummaryProps) {
  const { t, i18n } = useTranslation();

  return (
    <div className="flex flex-col gap-4">
      <div className={GRID_CLASS_NAME}>
        {session.type === 'TOURNAMENT' ? (
          <>
            <JHandStatTile
              label={t('sessions.detail.stats.finishPosition')}
              value={formatPlacement(session.finishPosition, i18n.language)}
              icon={<TournamentOutcomeIcon outcome={session.outcome} size={22} />}
            />
            <JHandStatTile
              label={t('sessions.detail.stats.buyIn')}
              value={formatSessionMoney(session.buyIn, session)}
            />
            <JHandStatTile
              label={t('sessions.detail.stats.prize')}
              value={formatSessionMoney(session.prize, session)}
            />
            <JHandStatTile
              label={t('sessions.detail.stats.netProfit')}
              value={formatSessionProfit(session.netProfit, session)}
              signedValue={session.netProfit}
            />
          </>
        ) : (
          <>
            <JHandStatTile
              label={t('sessions.detail.stats.netProfit')}
              value={formatSessionProfit(session.netProfit, session)}
              signedValue={session.netProfit}
            />
            <JHandStatTile
              label={t('sessions.detail.stats.netProfitInBb')}
              value={stats ? formatBigBlinds(stats.points.at(-1)?.cumulativeNetProfitInBb ?? 0, true) : '-'}
              signedValue={stats?.points.at(-1)?.cumulativeNetProfitInBb}
            />
            <JHandStatTile
              label={t('sessions.detail.stats.bbPer100')}
              value={stats ? formatBigBlinds(stats.bbPer100, true) : '-'}
              signedValue={stats?.bbPer100}
            />
          </>
        )}
      </div>

      <div className={GRID_CLASS_NAME}>
        <JHandStatTile
          label={t('sessions.detail.stats.vpipPfr')}
          value={stats ? percentagePair(stats.vpipPercentage, stats.pfrPercentage) : '-'}
        />
        <JHandStatTile
          label={t('sessions.detail.stats.threeBet')}
          value={stats ? percentagePair(stats.threeBetPercentage, stats.foldToThreeBetPercentage) : '-'}
        />
        <JHandStatTile
          label={t('sessions.detail.stats.steal')}
          value={stats ? percentagePair(stats.stealPercentage, stats.foldToStealPercentage) : '-'}
        />
        <JHandStatTile
          label={t('sessions.detail.stats.showdown')}
          value={stats ? percentagePair(stats.wentToShowdownPercentage, stats.wonAtShowdownPercentage) : '-'}
        />
        <JHandStatTile
          label={t('sessions.detail.stats.wonWhenSawFlop')}
          value={stats ? formatPercentage(stats.wonWhenSawFlopPercentage) : '-'}
        />
      </div>
    </div>
  );
}
