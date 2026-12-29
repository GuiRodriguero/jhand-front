import { formatDollars, formatNumber } from '@/lib/format';
import type { Position } from '@/lib/position';
import type { SessionType } from '@/lib/sessionType';
import {
  VISIBLE_ACTION_TYPES,
  type HandReplay,
  type HandReplayAction,
  type HandReplayVisibleAction,
  type HandReplayVisibleActionType,
} from '../types/handReplay.types';

export type HandReplayUnit = 'AMOUNT' | 'BIG_BLINDS';

export type HandReplayFrameKind = 'START' | 'STREET' | 'ACTION' | 'RESULT';

export interface HandReplayFrame {
  readonly kind: HandReplayFrameKind;
  readonly streetIndex: number;
  readonly actionIndex: number | null;
  readonly board: string | null;
  readonly pot: number;
  readonly stacks: Readonly<Record<string, number>>;
  readonly bets: Readonly<Record<string, number>>;
  readonly folded: readonly string[];
}

export type HandReplayStreetItem =
  | {
      readonly kind: 'FOLDS';
      readonly positions: readonly (Position | null)[];
      readonly frameIndexes: readonly number[];
    }
  | { readonly kind: 'ACTION'; readonly action: HandReplayVisibleAction; readonly frameIndex: number };

export interface SeatCoordinates {
  readonly x: number;
  readonly y: number;
}

function roundChips(value: number) {
  return Math.round(value * 100) / 100;
}

export function isVisibleAction(type: string): type is HandReplayVisibleActionType {
  return (VISIBLE_ACTION_TYPES as readonly string[]).includes(type);
}

export function buildReplayFrames(replay: HandReplay): HandReplayFrame[] {
  const frames: HandReplayFrame[] = [];
  let stacks: Record<string, number> = Object.fromEntries(
    replay.seats.filter((seat) => seat.dealtIn).map((seat) => [seat.playerName, seat.startingStack]),
  );
  let folded: string[] = [];

  replay.streets.forEach((street, streetIndex) => {
    let bets: Record<string, number> = {};
    frames.push({
      kind: streetIndex === 0 ? 'START' : 'STREET',
      streetIndex,
      actionIndex: null,
      board: street.board,
      pot: street.potAtStart,
      stacks,
      bets,
      folded,
    });

    street.actions.forEach((action, actionIndex) => {
      const cost = (stacks[action.playerName] ?? action.stackAfter) - action.stackAfter;
      stacks = { ...stacks, [action.playerName]: action.stackAfter };
      if (action.type !== 'POST_ANTE') {
        bets = { ...bets, [action.playerName]: roundChips((bets[action.playerName] ?? 0) + cost) };
      }
      if (action.type === 'ACTION_FOLD') folded = [...folded, action.playerName];

      const frame: HandReplayFrame = {
        kind: 'ACTION',
        streetIndex,
        actionIndex,
        board: street.board,
        pot: action.potAfter,
        stacks,
        bets,
        folded,
      };

      if (isVisibleAction(action.type)) {
        frames.push(frame);
      } else {
        const previous = frames[frames.length - 1];
        frames[frames.length - 1] = { ...frame, kind: previous.kind, actionIndex: previous.actionIndex };
      }
    });
  });

  const finalStacks = { ...stacks };
  for (const result of replay.results) {
    finalStacks[result.playerName] = roundChips((stacks[result.playerName] ?? 0) + result.collected);
  }
  const lastStreetIndex = replay.streets.length - 1;
  frames.push({
    kind: 'RESULT',
    streetIndex: lastStreetIndex,
    actionIndex: null,
    board: replay.streets[lastStreetIndex]?.board ?? null,
    pot: 0,
    stacks: finalStacks,
    bets: {},
    folded,
  });

  return frames;
}

export function groupStreetActions(
  frames: readonly HandReplayFrame[],
  streetIndex: number,
  actions: readonly HandReplayAction[],
): HandReplayStreetItem[] {
  const items: HandReplayStreetItem[] = [];

  actions.forEach((action, actionIndex) => {
    if (!isVisibleAction(action.type)) return;

    const frameIndex = frames.findIndex(
      (frame) => frame.kind === 'ACTION' && frame.streetIndex === streetIndex && frame.actionIndex === actionIndex,
    );
    const last = items[items.length - 1];

    if (action.type === 'ACTION_FOLD' && last?.kind === 'FOLDS') {
      items[items.length - 1] = {
        kind: 'FOLDS',
        positions: [...last.positions, action.position],
        frameIndexes: [...last.frameIndexes, frameIndex],
      };
    } else if (action.type === 'ACTION_FOLD') {
      items.push({ kind: 'FOLDS', positions: [action.position], frameIndexes: [frameIndex] });
    } else {
      items.push({ kind: 'ACTION', action: { ...action, type: action.type }, frameIndex });
    }
  });

  return items;
}

export function seatCoordinates(
  seat: number,
  heroSeat: number,
  maxSeats: number,
  radiusX: number,
  radiusY: number,
): SeatCoordinates {
  const offset = (seat - heroSeat + maxSeats) % maxSeats;
  const angle = ((90 + (offset * 360) / maxSeats) * Math.PI) / 180;
  return {
    x: Math.round((50 + radiusX * Math.cos(angle)) * 100) / 100,
    y: Math.round((50 + radiusY * Math.sin(angle)) * 100) / 100,
  };
}

export function formatReplayAmount(
  value: number,
  unit: HandReplayUnit,
  blindValue: number,
  sessionType: SessionType,
  signed = false,
) {
  const sign = signed && value > 0 ? '+' : value < 0 ? '-' : '';
  const absolute = Math.abs(value);

  if (unit === 'BIG_BLINDS') return `${sign}${formatNumber(absolute / blindValue, 0, 2)} BB`;
  if (sessionType === 'CASH_GAME') return `${sign}${formatDollars(absolute)}`;
  return `${sign}${formatNumber(absolute)}`;
}
