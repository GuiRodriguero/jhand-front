import type { PlayingCardSize } from '@/components/ui/playing-card/cardStyles';
import { parseCards } from '@/components/ui/playing-card/parseCards';
import { PlayingCard } from '@/components/ui/playing-card/PlayingCard';
import { cn } from '@/lib/cn';

const HERO_CARDS = parseCards('Jh Th');

interface AuthHeroHandProps {
  readonly size: PlayingCardSize;
  readonly className?: string;
}

export function AuthHeroHand({ size, className }: AuthHeroHandProps) {
  return (
    <div aria-hidden="true" className={cn('flex', className)}>
      {HERO_CARDS.map((card, index) => (
        <PlayingCard
          key={`${card.rank}${card.suit}`}
          rank={card.rank}
          suit={card.suit}
          size={size}
          className={index === 0 ? '-rotate-6' : 'translate-y-1 rotate-6'}
        />
      ))}
    </div>
  );
}
