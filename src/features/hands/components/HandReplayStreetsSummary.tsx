import { useTranslation } from 'react-i18next';
import { PokerTerm } from '@/components/poker-term/PokerTerm';
import { JHandCard } from '@/components/ui/card/JHandCard';
import { PlayingCard } from '@/components/ui/playing-card/PlayingCard';
import { parseCards } from '@/components/ui/playing-card/parseCards';
import { cn } from '@/lib/cn';
import type { Position } from '@/lib/position';
import { signedTextClass } from '@/lib/signedTextClass';
import type { HandReplay } from '../types/handReplay.types';
import { groupStreetActions, type HandReplayFrame } from '../utils/handReplayUtils';
import { HandReplayActionText } from './HandReplayActionText';

interface HandReplayStreetsProps {
  readonly replay: HandReplay;
  readonly frames: readonly HandReplayFrame[];
  readonly frameIndex: number;
  readonly onSelectFrame: (frameIndex: number) => void;
  readonly formatAmount: (value: number, signed?: boolean) => string;
}

const CHIP_CLASS_NAME = cn(
  'inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm transition-colors cursor-pointer',
  'hover:bg-surface-light/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-ring',
);

const ACTION_COLOR = {
  ACTION_FOLD: 'border-border text-foreground-muted',
  ACTION_CHECK: 'border-action-call/60 text-foreground',
  ACTION_CALL: 'border-action-call/60 text-foreground',
  ACTION_BET: 'border-action-raise/60 text-foreground',
  ACTION_RAISE: 'border-action-raise/60 text-foreground',
} as const;

function PositionBadge({ position }: { readonly position: Position | null }) {
  return (
    <span className="rounded-md bg-surface-lighter px-1.5 py-0.5 text-xs font-semibold text-foreground-strong">
      {position ? (
        <PokerTerm term={`position.${position}`} insideControl>
          {position}
        </PokerTerm>
      ) : (
        '-'
      )}
    </span>
  );
}

export function HandReplayStreetsSummary({
  replay,
  frames,
  frameIndex,
  onSelectFrame,
  formatAmount,
}: HandReplayStreetsProps) {
  const { t } = useTranslation();
  const resultFrameIndex = frames.length - 1;

  return (
    <JHandCard>
      <h2 className="text-lg font-semibold text-foreground-strong">{t('handReplay.streets.title')}</h2>

      {replay.streets.map((street, streetIndex) => {
        const items = groupStreetActions(frames, streetIndex, street.actions);
        return (
          <section key={street.street} className="flex flex-col gap-2 border-t border-border pt-4">
            <header className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-foreground-strong">
                {t(`handReplay.streets.${street.street}`)}
              </h3>
              {parseCards(street.newCards).map((card) => (
                <PlayingCard key={`${card.rank}${card.suit}`} rank={card.rank} suit={card.suit} size="sm" />
              ))}
              {street.potAtStart > 0 && (
                <span className="ml-auto text-xs text-foreground-muted tabular-nums">
                  {t('handReplay.pot')} {formatAmount(street.potAtStart)}
                </span>
              )}
            </header>

            {items.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {items.map((item) =>
                  item.kind === 'FOLDS' ? (
                    <button
                      key={`folds-${item.frameIndexes[0]}`}
                      type="button"
                      onClick={() => onSelectFrame(item.frameIndexes[item.frameIndexes.length - 1])}
                      className={cn(
                        CHIP_CLASS_NAME,
                        ACTION_COLOR.ACTION_FOLD,
                        item.frameIndexes.includes(frameIndex) && 'border-primary-ring bg-surface-light',
                      )}
                    >
                      <span className="flex gap-1">
                        {item.positions.map((position, index) => (
                          <PositionBadge key={`${position}-${index}`} position={position} />
                        ))}
                      </span>
                      {t('handReplay.actions.ACTION_FOLD')}
                    </button>
                  ) : (
                    <button
                      key={`action-${item.frameIndex}`}
                      type="button"
                      onClick={() => onSelectFrame(item.frameIndex)}
                      className={cn(
                        CHIP_CLASS_NAME,
                        ACTION_COLOR[item.action.type],
                        item.frameIndex === frameIndex && 'border-primary-ring bg-surface-light',
                      )}
                    >
                      <PositionBadge position={item.action.position} />
                      <HandReplayActionText action={item.action} formatAmount={formatAmount} />
                    </button>
                  ),
                )}
              </div>
            )}
          </section>
        );
      })}

      <section className="flex flex-col gap-2 border-t border-border pt-4">
        <h3 className="text-sm font-semibold text-foreground-strong">
          <button
            type="button"
            onClick={() => onSelectFrame(resultFrameIndex)}
            className={cn(
              'rounded-sm cursor-pointer hover:text-primary-content',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-ring',
              frameIndex === resultFrameIndex && 'text-primary-content',
            )}
          >
            {t('handReplay.result')}
          </button>
        </h3>
        <div className="flex flex-wrap gap-2">
          {replay.results
            .filter((result) => result.netProfit !== 0)
            .toSorted((first, second) => second.netProfit - first.netProfit)
            .map((result) => (
              <div
                key={result.playerName}
                className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-sm"
              >
                <PositionBadge position={result.position} />
                <span className={cn('font-semibold tabular-nums', signedTextClass(result.netProfit))}>
                  {formatAmount(result.netProfit, true)}
                </span>
                {parseCards(result.cards).map((card) => (
                  <PlayingCard key={`${card.rank}${card.suit}`} rank={card.rank} suit={card.suit} size="sm" />
                ))}
              </div>
            ))}
        </div>
      </section>
    </JHandCard>
  );
}
