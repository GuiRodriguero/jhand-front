import { ArrowLeft } from 'lucide-react';
import { useState, type KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { PokerTerm } from '@/components/poker-term/PokerTerm';
import { PlayingCard } from '@/components/ui/playing-card/PlayingCard';
import { parseCards } from '@/components/ui/playing-card/parseCards';
import { JHandSegmentedControl } from '@/components/ui/segmented-control/JHandSegmentedControl';
import { JHandErrorMessage } from '@/components/ui/status/JHandErrorMessage';
import { JHandLoading } from '@/components/ui/status/JHandLoading';
import { isNotFoundError } from '@/lib/axios';
import { cn } from '@/lib/cn';
import { formatDateTime } from '@/lib/format';
import { sessionHandsPath } from '@/lib/routes';
import { signedTextClass } from '@/lib/signedTextClass';
import { HandReplayActionText } from '../components/HandReplayActionText';
import { HandReplayControls } from '../components/HandReplayControls';
import { HandReplayHeroSummaryCard } from '../components/HandReplayHeroSummaryCard';
import { HandReplayStreetsSummary } from '../components/HandReplayStreetsSummary.tsx';
import { HandReplayTable } from '../components/HandReplayTable';
import { useHandReplayQuery } from '../hooks/useHandReplayQuery';
import { buildReplayFrames, formatReplayAmount, isVisibleAction, type HandReplayUnit } from '../utils/handReplayUtils';

const LINK_CLASS_NAME = cn(
  'inline-flex items-center gap-2 self-start rounded-lg text-sm text-foreground-muted transition-colors',
  'hover:text-foreground-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-ring',
);

const TABLE_FIT_CLASS_NAME = 'mx-auto flex w-full max-w-[max(40rem,calc((100dvh-23rem)*16/9))] flex-col gap-4';

export function HandReplayView() {
  const { t } = useTranslation();
  const { handId = '' } = useParams();
  const replayQuery = useHandReplayQuery(handId);
  const [frameIndex, setFrameIndex] = useState(0);
  const [unit, setUnit] = useState<HandReplayUnit>('BIG_BLINDS');
  const [prevHandId, setPrevHandId] = useState(handId);

  if (handId !== prevHandId) {
    setPrevHandId(handId);
    setFrameIndex(0);
  }

  if (replayQuery.isPending) return <JHandLoading />;

  if (replayQuery.isError) {
    return (
      <div className="flex flex-col gap-6 p-8">
        <Link to="/hand-result" className={LINK_CLASS_NAME}>
          <ArrowLeft size={16} aria-hidden="true" />
          {t('handReplay.back')}
        </Link>
        <JHandErrorMessage
          message={isNotFoundError(replayQuery.error) ? t('handReplay.notFound') : t('default.errorResult')}
          onRetry={isNotFoundError(replayQuery.error) ? undefined : () => void replayQuery.refetch()}
        />
      </div>
    );
  }

  const replay = replayQuery.data;
  const frames = buildReplayFrames(replay);
  const currentIndex = Math.min(frameIndex, frames.length - 1);
  const frame = frames[currentIndex];
  const street = replay.streets[frame.streetIndex];
  const action = frame.actionIndex == null ? null : street.actions[frame.actionIndex];
  const hero = replay.seats.find((seat) => seat.hero);
  const heroResult = replay.results.find((result) => result.playerName === hero?.playerName);
  const isCash = replay.sessionType === 'CASH_GAME';

  const formatAmount = (value: number, signed = false) =>
    formatReplayAmount(value, unit, replay.blindValue, replay.sessionType, signed);

  const unitOptions = [
    {
      value: 'BIG_BLINDS',
      label: (
        <PokerTerm term="metric.bigBlinds" insideControl>
          {t('handReplay.bigBlinds')}
        </PokerTerm>
      ),
    },
    { value: 'AMOUNT', label: isCash ? t('handReplay.dollars') : t('handReplay.chips') },
  ] as const;

  const selectFrame = (index: number) => setFrameIndex(Math.max(0, Math.min(index, frames.length - 1)));

  const keyTargets: Readonly<Record<string, number | undefined>> = {
    ArrowLeft: currentIndex - 1,
    ArrowRight: currentIndex + 1,
    Home: 0,
    End: frames.length - 1,
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const target = keyTargets[event.key];
    if (target == null) return;
    event.preventDefault();
    selectFrame(target);
  };

  const frameLabel = (() => {
    if (frame.kind === 'START') return t('handReplay.frame.START');
    if (frame.kind === 'RESULT') return t('handReplay.frame.RESULT');
    if (frame.kind === 'STREET') return t(`handReplay.streets.${street.street}`);
    if (action && isVisibleAction(action.type)) {
      return (
        <>
          {action.position ? (
            <PokerTerm term={`position.${action.position}`} insideControl>
              {action.position}
            </PokerTerm>
          ) : (
            action.playerName
          )}{' '}
          <HandReplayActionText action={{ ...action, type: action.type }} formatAmount={formatAmount} />
        </>
      );
    }
    return null;
  })();

  function displayHeader() {
    return (
      <header className="flex flex-col gap-3">
        <Link to={sessionHandsPath(replay.sessionType, replay.sessionExternalId)} className={LINK_CLASS_NAME}>
          <ArrowLeft size={16} aria-hidden="true" />
          {t('handReplay.back')}
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold text-foreground-strong">
            {t('handReplay.title', { handId: replay.handId })}
          </h1>
          <span className="rounded-md border border-border bg-surface-dark px-2 py-1 text-xs font-medium">
            {t(`sessionType.${replay.sessionType}`)}
          </span>
          <div className="flex gap-1">
            {parseCards(hero?.cards).map((card) => (
              <PlayingCard key={`${card.rank}${card.suit}`} rank={card.rank} suit={card.suit} size="sm" />
            ))}
          </div>
          {heroResult && (
            <span className={cn('text-lg font-bold tabular-nums', signedTextClass(heroResult.netProfit))}>
              {formatAmount(heroResult.netProfit, true)}
            </span>
          )}
          <JHandSegmentedControl
            className="ml-auto"
            options={unitOptions}
            value={unit}
            onChange={setUnit}
            ariaLabel={t('handReplay.unitLabel')}
          />
        </div>
        <p className="text-sm text-foreground-muted break-all">
          {formatDateTime(replay.time)} · {replay.sessionExternalId}
        </p>
      </header>
    );
  }

  return (
    <div className="flex flex-col gap-6 p-8 w-full">
      {displayHeader()}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="flex min-w-0 flex-col gap-6">
          <section
            aria-label={t('handReplay.controls.label')}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            className={cn(
              'flex flex-col gap-4 rounded-xl border border-border bg-surface p-5',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-ring',
            )}
          >
            <div className={TABLE_FIT_CLASS_NAME}>
              <HandReplayTable
                replay={replay}
                frame={frame}
                actingPlayer={action?.playerName ?? null}
                formatAmount={formatAmount}
              />
              <HandReplayControls
                frameIndex={currentIndex}
                frameCount={frames.length}
                label={frameLabel}
                onChange={selectFrame}
              />
            </div>
          </section>
          <HandReplayHeroSummaryCard replay={replay} formatAmount={formatAmount} />
        </div>

        <HandReplayStreetsSummary
          replay={replay}
          frames={frames}
          frameIndex={currentIndex}
          onSelectFrame={selectFrame}
          formatAmount={formatAmount}
        />
      </div>
    </div>
  );
}
