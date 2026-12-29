import { parseCards } from '@/components/ui/playing-card/parseCards';
import { PlayingCard } from '@/components/ui/playing-card/PlayingCard';
import { PokerChips } from '@/components/ui/poker-chips/PokerChips';
import { AuthHeroHand } from './AuthHeroHand';

const FLOP = parseCards('9h 8h 2c');
const STREETS_TO_COME = ['turn', 'river'] as const;

export function AuthTableScene() {
  return (
    <div
      aria-hidden="true"
      className="relative hidden overflow-hidden border-l border-border-subtle bg-surface-dark lg:block"
    >
      <div className="absolute -inset-x-[14%] -top-[24%] bottom-[20%] rounded-[50%] border-8 border-border bg-felt bg-[radial-gradient(ellipse_at_center,var(--color-felt-center),var(--color-felt))]" />

      <div className="absolute inset-x-0 top-[34%] flex -translate-y-1/2 flex-col items-center gap-6">
        <PokerChips variant="pot" className="h-auto w-28" />
        <div className="flex gap-3">
          {FLOP.map((card) => (
            <PlayingCard key={`${card.rank}${card.suit}`} rank={card.rank} suit={card.suit} size="lg" />
          ))}
          {STREETS_TO_COME.map((street) => (
            <div key={street} className="h-24 w-16 rounded-lg border-2 border-border" />
          ))}
        </div>
      </div>

      <AuthHeroHand size="xl" className="absolute inset-x-0 bottom-[10%] justify-center" />
    </div>
  );
}
