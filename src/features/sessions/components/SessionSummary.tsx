import { useTranslation } from 'react-i18next';
import { JHandCard } from '@/components/ui/card/JHandCard';
import { JHandFigure } from '@/components/ui/figure/JHandFigure';
import { JHandStatTile } from '@/components/ui/stat-tile/JHandStatTile';
import { formatPercentage } from '@/lib/format';
import type { SessionHandStats } from '../types/sessionHandStats.types';
import type { PokerSession } from '../types/session.types';
import { formatBigBlinds } from '../utils/sessionDetailUtils';
import { formatPlacement, formatSessionMoney, formatSessionProfit } from '../utils/sessionTableUtils';
import { TournamentOutcomeIcon } from './TournamentOutcomeIcon';

interface SessionSummaryProps {
  readonly session: PokerSession;
  readonly stats?: SessionHandStats;
}

const PLAY_STATS = [
  { label: 'vpip', field: 'vpipPercentage' },
  { label: 'pfr', field: 'pfrPercentage' },
  { label: 'threeBet', field: 'threeBetPercentage' },
  { label: 'foldToThreeBet', field: 'foldToThreeBetPercentage' },
  { label: 'flatCall', field: 'flatCallPercentage' },
  { label: 'steal', field: 'stealPercentage' },
  { label: 'foldToSteal', field: 'foldToStealPercentage' },
  { label: 'wentToShowdown', field: 'wentToShowdownPercentage' },
  { label: 'wonAtShowdown', field: 'wonAtShowdownPercentage' },
  { label: 'wonWhenSawFlop', field: 'wonWhenSawFlopPercentage' },
] as const;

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

      <JHandCard>
        <dl className="grid grid-cols-3 gap-x-4 gap-y-5 xl:grid-cols-9">
          {PLAY_STATS.map(({ label, field }) => (
            <JHandFigure
              key={field}
              label={t(`sessions.detail.stats.${label}`)}
              value={formatPercentage(stats?.[field] ?? null)}
              size="sm"
            />
          ))}
        </dl>
      </JHandCard>
    </div>
  );
}
