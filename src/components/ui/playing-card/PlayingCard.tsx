import { cn } from '@/lib/cn';
import type { Rank, Suit } from './card.types';
import { CARD_SIZE_STYLES, SUIT_COLOR, SUIT_SYMBOL, type PlayingCardSize } from './cardStyles';

interface PlayingCardProps {
  readonly rank: Rank;
  readonly suit: Suit;
  readonly size?: PlayingCardSize;
  readonly className?: string;
}

export function PlayingCard({ rank, suit, size = 'sm', className }: PlayingCardProps) {
  const sizeStyle = CARD_SIZE_STYLES[size];

  return (
    <div
      className={cn(
        'inline-flex flex-col items-center justify-center bg-card-face shadow-sm leading-none',
        sizeStyle.container,
        SUIT_COLOR[suit],
        className,
      )}
    >
      <span className={cn('font-bold', sizeStyle.text)}>{rank}</span>
      <span className={sizeStyle.text} aria-hidden="true">
        {SUIT_SYMBOL[suit]}
      </span>
    </div>
  );
}
