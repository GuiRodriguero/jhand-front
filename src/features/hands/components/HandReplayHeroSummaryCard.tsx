import { useTranslation } from 'react-i18next';
import { PokerTerm } from '@/components/poker-term/PokerTerm';
import type { PokerTermId } from '@/components/poker-term/pokerTerm.types';
import { JHandCard } from '@/components/ui/card/JHandCard';
import { JHandFigure } from '@/components/ui/figure/JHandFigure';
import { JHandInlineStats } from '@/components/ui/inline-stats/JHandInlineStats';
import { formatDollars, formatNumber } from '@/lib/format';
import type { HandReplay } from '../types/handReplay.types';
import {
  formatEquity,
  heroDecisions,
  heroFolded,
  heroNetProfit,
  type HeroDecision,
} from '../utils/handReplaySummaryUtils';

const DECISION_TERM: Record<HeroDecision, PokerTermId> = {
  vpip: 'heroStats.vpip',
  pfr: 'heroStats.pfr',
  threeBet: 'heroStats.threeBet',
  foldedToThreeBet: 'heroStats.foldToThreeBet',
  stealAttempt: 'heroStats.steal',
  foldedToSteal: 'heroStats.foldToSteal',
  wentToShowdown: 'heroStats.wentToShowdown',
};

interface HandReplayHeroSummaryCardProps {
  readonly replay: HandReplay;
  readonly formatAmount: (value: number, signed?: boolean) => string;
}

export function HandReplayHeroSummaryCard({ replay, formatAmount }: HandReplayHeroSummaryCardProps) {
  const { t } = useTranslation();
  const { heroSummary: summary } = replay;
  const netProfit = heroNetProfit(replay);
  const hasBoard = replay.streets.some((street) => street.board);
  const blind = replay.sessionType === 'CASH_GAME' ? formatDollars(replay.blindValue) : formatNumber(replay.blindValue);

  const details = [
    { label: t('handReplay.summary.startingStack'), value: formatAmount(summary.startingStack) },
    { label: t('handReplay.summary.bigBlind'), value: blind },
    ...(hasBoard && summary.handRank
      ? [
          {
            label: t(heroFolded(replay) ? 'handReplay.summary.handRankIfNotFolded' : 'handReplay.summary.handRank'),
            value: t(`handRank.${summary.handRank}`),
          },
        ]
      : []),
  ];

  return (
    <JHandCard className="gap-5">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h2 className="text-lg font-semibold text-foreground-strong">{t('handReplay.summary.title')}</h2>
        <ul aria-label={t('handReplay.summary.tagsLabel')} className="flex flex-wrap gap-2 text-xs font-semibold">
          <li className="rounded-md border border-border-strong px-2 py-1 text-foreground-strong">
            <PokerTerm term={`potType.${summary.potType}`}>{t(`potType.${summary.potType}`)}</PokerTerm>
          </li>
          {heroDecisions(summary).map((decision) => (
            <li key={decision} className="rounded-md bg-surface-lighter px-2 py-1 text-foreground-strong">
              <PokerTerm term={DECISION_TERM[decision]}>{t(`handReplay.summary.decisions.${decision}`)}</PokerTerm>
            </li>
          ))}
        </ul>
      </div>

      <dl className="flex flex-wrap items-stretch gap-x-10 gap-y-4">
        {netProfit != null && (
          <JHandFigure
            label={t('handReplay.result')}
            value={formatAmount(netProfit, true)}
            signedValue={netProfit}
            size="lg"
          />
        )}
        <JHandFigure label={t('handReplay.summary.totalPot')} value={formatAmount(summary.totalPot)} />
        <JHandFigure label={t('handReplay.summary.totalInvested')} value={formatAmount(summary.totalInvested)} />
        {summary.allInEquity != null && (
          <>
            <JHandFigure
              label={<PokerTerm term="metric.allInEquity">{t('handReplay.summary.allInEquity')}</PokerTerm>}
              value={formatEquity(summary.allInEquity)}
            />
            <JHandFigure
              label={<PokerTerm term="metric.allInEv">{t('handReplay.summary.allInEv')}</PokerTerm>}
              value={formatAmount(summary.allInEvNetProfit, true)}
              signedValue={summary.allInEvNetProfit}
            />
          </>
        )}
      </dl>

      <JHandInlineStats items={details} />
    </JHandCard>
  );
}
