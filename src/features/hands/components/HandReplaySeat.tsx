import { useTranslation } from 'react-i18next';
import { PokerTerm } from '@/components/poker-term/PokerTerm';
import { PlayingCard } from '@/components/ui/playing-card/PlayingCard';
import { PlayingCardBack } from '@/components/ui/playing-card/PlayingCardBack';
import { parseCards } from '@/components/ui/playing-card/parseCards';
import { cn } from '@/lib/cn';
import type { HandReplaySeat as HandReplaySeatValue } from '../types/handReplay.types';
import type { SeatCoordinates } from '../utils/handReplayUtils';

interface HandReplaySeatProps {
  readonly seat: HandReplaySeatValue;
  readonly coordinates: SeatCoordinates;
  readonly stack: number | undefined;
  readonly folded: boolean;
  readonly acting: boolean;
  readonly revealCards: boolean;
  readonly winnings: number | null;
  readonly formatAmount: (value: number, signed?: boolean) => string;
}

export function HandReplaySeat({
  seat,
  coordinates,
  stack,
  folded,
  acting,
  revealCards,
  winnings,
  formatAmount,
}: HandReplaySeatProps) {
  const { t } = useTranslation();
  const cards = seat.hero || revealCards ? parseCards(seat.cards) : [];
  const showCardBacks = !seat.hero && seat.dealtIn && !folded && cards.length === 0;

  return (
    <div
      className={cn(
        'absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 transition-opacity',
        (folded || !seat.dealtIn) && 'opacity-40',
      )}
      style={{ left: `${coordinates.x}%`, top: `${coordinates.y}%` }}
    >
      <div className="flex gap-0.5 min-h-10" aria-label={showCardBacks ? t('handReplay.hiddenCards') : undefined}>
        {cards.map((card) => (
          <PlayingCard key={`${card.rank}${card.suit}`} rank={card.rank} suit={card.suit} size="sm" />
        ))}
        {showCardBacks && (
          <>
            <PlayingCardBack size="sm" />
            <PlayingCardBack size="sm" />
          </>
        )}
      </div>
      <div
        className={cn(
          'flex flex-col items-center justify-center w-20 rounded-xl border-2 bg-surface px-2 py-1 leading-tight',
          seat.hero ? 'border-hero' : 'border-border',
          acting && 'ring-2 ring-primary-ring',
          winnings != null && 'border-success',
        )}
      >
        <span className="text-xs font-semibold text-foreground-muted">
          {seat.position ? <PokerTerm term={`position.${seat.position}`}>{seat.position}</PokerTerm> : '-'}
        </span>
        <span className="text-sm font-bold tabular-nums text-foreground-strong">
          {seat.dealtIn && stack != null ? formatAmount(stack) : t('handReplay.sittingOut')}
        </span>
      </div>
      <span className="max-w-24 truncate text-xs text-foreground" title={seat.playerName}>
        {seat.playerName}
      </span>
      {winnings != null && (
        <span className="text-xs font-bold tabular-nums text-success-content">{formatAmount(winnings, true)}</span>
      )}
    </div>
  );
}
