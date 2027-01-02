import { useTranslation } from 'react-i18next';
import { HeroStatsCard } from '@/components/hero-stats/HeroStatsCard';
import { JHandStatTile } from '@/components/ui/stat-tile/JHandStatTile';
import type { SessionHandStats } from '../types/sessionHandStats.types';
import type { PokerSession } from '../types/session.types';
import { formatBigBlinds } from '../utils/sessionDetailUtils';
import { formatPlacement, formatSessionMoney, formatSessionProfit } from '../utils/sessionTableUtils';
import { TournamentOutcomeIcon } from './TournamentOutcomeIcon';

interface SessionSummaryProps {
  readonly session: PokerSession;
  readonly stats?: SessionHandStats;
}

export function SessionSummary({ session, stats }: SessionSummaryProps) {
  const { t, i18n } = useTranslation();
  const netProfitInBb = stats ? (stats.points.at(-1)?.cumulativeNetProfitInBb ?? 0) : null;

  return (
    <div className="flex flex-col gap-4">
      <dl className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]">
        <JHandStatTile
          label={t('sessions.detail.stats.netProfit')}
          value={formatSessionProfit(session.netProfit, session)}
          signedValue={session.netProfit}
          size="lg"
        />
        {session.type === 'TOURNAMENT' ? (
          <>
            <JHandStatTile
              label={t('sessions.detail.stats.finishPosition')}
              value={formatPlacement(session.finishPosition, i18n.language)}
              icon={<TournamentOutcomeIcon outcome={session.outcome} size={20} />}
            />
            <JHandStatTile
              label={t('sessions.detail.stats.prize')}
              value={formatSessionMoney(session.prize, session)}
            />
            <JHandStatTile
              label={t('sessions.detail.stats.buyIn')}
              value={formatSessionMoney(session.buyIn, session)}
            />
          </>
        ) : (
          <>
            <JHandStatTile
              label={t('sessions.detail.stats.netProfitInBb')}
              value={netProfitInBb == null ? '-' : formatBigBlinds(netProfitInBb, true)}
              signedValue={netProfitInBb}
            />
            <JHandStatTile
              label={t('sessions.detail.stats.bbPer100')}
              value={stats ? formatBigBlinds(stats.bbPer100, true) : '-'}
              signedValue={stats?.bbPer100}
            />
          </>
        )}
      </dl>

      <HeroStatsCard stats={stats?.stats} />
    </div>
  );
}
