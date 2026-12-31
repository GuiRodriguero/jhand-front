import { useTranslation } from 'react-i18next';
import { PokerTerm } from '@/components/poker-term/PokerTerm';
import { PlayingCard } from '@/components/ui/playing-card/PlayingCard';
import { parseCards } from '@/components/ui/playing-card/parseCards';
import { PokerChips } from '@/components/ui/poker-chips/PokerChips';
import { cn } from '@/lib/cn';
import type { HandReplay } from '../types/handReplay.types';
import { seatCoordinates, type HandReplayFrame } from '../utils/handReplayUtils';
import { HandReplaySeat } from './HandReplaySeat';

const SEAT_RADIUS = { x: 43, y: 35 } as const;
const BET_RADIUS = { x: 25, y: 14 } as const;
const DEALER_RADIUS = { x: 30, y: 22 } as const;
const DEALER_SEAT_OFFSET = -0.35;

interface HandReplayTableProps {
  readonly replay: HandReplay;
  readonly frame: HandReplayFrame;
  readonly actingPlayer: string | null;
  readonly formatAmount: (value: number, signed?: boolean) => string;
}

export function HandReplayTable({ replay, frame, actingPlayer, formatAmount }: HandReplayTableProps) {
  const { t } = useTranslation();
  const heroSeat = replay.seats.find((seat) => seat.hero)?.seat ?? replay.seats[0]?.seat ?? 1;
  const maxSeats = replay.maxSeats ?? Math.max(...replay.seats.map((seat) => seat.seat));
  const isResult = frame.kind === 'RESULT';
  const coordinatesOf = (seat: number, radius: { readonly x: number; readonly y: number }) =>
    seatCoordinates(seat, heroSeat, maxSeats, radius.x, radius.y);

  return (
    <div role="group" aria-label={t('handReplay.tableLabel')} className="relative w-full aspect-[16/9] my-6">
      <div
        className={cn(
          'absolute inset-x-[7%] inset-y-[15%] rounded-[50%] border-4 border-border bg-felt',
          'bg-[radial-gradient(ellipse_at_center,var(--color-felt-center),var(--color-felt))]',
        )}
      />

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2">
        {frame.pot > 0 && (
          <div className="flex flex-col items-center gap-1">
            <PokerChips variant="pot" />
            <span className="text-sm font-semibold tabular-nums text-foreground-strong">
              {t('handReplay.pot')} {formatAmount(frame.pot)}
            </span>
          </div>
        )}
        <div className="flex gap-1 min-h-14">
          {parseCards(frame.board).map((card) => (
            <PlayingCard key={`${card.rank}${card.suit}`} rank={card.rank} suit={card.suit} size="md" />
          ))}
        </div>
      </div>

      {replay.buttonSeat != null && (
        <span
          aria-label={t('handReplay.dealer')}
          className="absolute -translate-x-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full bg-card-face text-xs font-bold text-card-black"
          style={{
            left: `${coordinatesOf(replay.buttonSeat + DEALER_SEAT_OFFSET, DEALER_RADIUS).x}%`,
            top: `${coordinatesOf(replay.buttonSeat + DEALER_SEAT_OFFSET, DEALER_RADIUS).y}%`,
          }}
        >
          <PokerTerm term="metric.dealer" insideControl>
            {t('handReplay.dealerSymbol')}
          </PokerTerm>
        </span>
      )}

      {replay.seats
        .filter((seat) => (frame.bets[seat.playerName] ?? 0) > 0)
        .map((seat) => {
          const betCoordinates = coordinatesOf(seat.seat, BET_RADIUS);
          return (
            <div
              key={`bet-${seat.seat}`}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1"
              style={{ left: `${betCoordinates.x}%`, top: `${betCoordinates.y}%` }}
            >
              <PokerChips variant="bet" />
              <span className="rounded-full border border-border bg-surface-light px-2 py-0.5 text-xs font-semibold tabular-nums text-foreground-strong">
                {formatAmount(frame.bets[seat.playerName])}
              </span>
            </div>
          );
        })}

      {replay.seats.map((seat) => {
        const result = replay.results.find((candidate) => candidate.playerName === seat.playerName);
        return (
          <HandReplaySeat
            key={seat.seat}
            seat={seat}
            coordinates={coordinatesOf(seat.seat, SEAT_RADIUS)}
            stack={frame.stacks[seat.playerName]}
            folded={frame.folded.includes(seat.playerName)}
            acting={seat.playerName === actingPlayer}
            revealCards={isResult}
            winnings={isResult && result && result.collected > 0 ? result.collected : null}
            formatAmount={formatAmount}
          />
        );
      })}
    </div>
  );
}
