import { useTranslation } from 'react-i18next';
import { JHandCard } from '@/components/ui/card/JHandCard';
import { cn } from '@/lib/cn';
import type { HandReplay } from '../types/handReplay.types';
import { formatEquity, heroDecisions, heroFolded } from '../utils/handReplaySummaryUtils';

interface HandReplayHeroSummaryCardProps {
  readonly replay: HandReplay;
  readonly formatAmount: (value: number, signed?: boolean) => string;
}

interface SummaryItemProps {
  readonly label: string;
  readonly value: string;
  readonly signedValue?: number;
}

function SummaryItem({ label, value, signedValue = 0 }: SummaryItemProps) {
  return (
    <div className="flex flex-col gap-1 rounded-lg bg-surface-dark p-3">
      <dt className="text-xs text-foreground-muted">{label}</dt>
      <dd
        className={cn(
          'text-sm font-semibold tabular-nums text-foreground-strong',
          signedValue > 0 && 'text-success-content',
          signedValue < 0 && 'text-error-content',
        )}
      >
        {value}
      </dd>
    </div>
  );
}

export function HandReplayHeroSummaryCard({ replay, formatAmount }: HandReplayHeroSummaryCardProps) {
  const { t } = useTranslation();
  const { heroSummary: summary } = replay;
  const decisions = heroDecisions(summary);
  const hasBoard = replay.streets.some((street) => street.board);
  const blind =
    replay.sessionType === 'CASH_GAME' ? `$${replay.blindValue.toFixed(2)}` : replay.blindValue.toLocaleString('en-US');

  return (
    <JHandCard>
      <h2 className="text-lg font-semibold text-foreground-strong">{t('handReplay.summary.title')}</h2>

      <dl className="grid gap-2 grid-cols-[repeat(auto-fit,minmax(8.5rem,1fr))]">
        <SummaryItem label={t('handReplay.summary.potType')} value={t(`potType.${summary.potType}`)} />
        <SummaryItem label={t('handReplay.summary.totalPot')} value={formatAmount(summary.totalPot)} />
        <SummaryItem label={t('handReplay.summary.bigBlind')} value={blind} />
        <SummaryItem label={t('handReplay.summary.startingStack')} value={formatAmount(summary.startingStack)} />
        <SummaryItem label={t('handReplay.summary.totalInvested')} value={formatAmount(summary.totalInvested)} />
        {hasBoard && summary.handRank && (
          <SummaryItem
            label={t(heroFolded(replay) ? 'handReplay.summary.handRankIfNotFolded' : 'handReplay.summary.handRank')}
            value={t(`handRank.${summary.handRank}`)}
          />
        )}
        {summary.allInEquity != null && (
          <>
            <SummaryItem label={t('handReplay.summary.allInEquity')} value={formatEquity(summary.allInEquity)} />
            <SummaryItem
              label={t('handReplay.summary.allInEv')}
              value={formatAmount(summary.allInEvNetProfit, true)}
              signedValue={summary.allInEvNetProfit}
            />
          </>
        )}
      </dl>

      {decisions.length > 0 && (
        <ul aria-label={t('handReplay.summary.decisionsLabel')} className="flex flex-wrap gap-2">
          {decisions.map((decision) => (
            <li
              key={decision}
              className="rounded-md bg-surface-lighter px-2 py-1 text-xs font-semibold text-foreground-strong"
            >
              {t(`handReplay.summary.decisions.${decision}`)}
            </li>
          ))}
        </ul>
      )}
    </JHandCard>
  );
}
