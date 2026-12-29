import { describe, expect, it } from 'vitest';
import type { Position } from '@/lib/position';
import type { HandReplay, HandReplayAction, HandReplayActionType, HandReplaySeat } from '../types/handReplay.types';
import { buildReplayFrames, formatReplayAmount, groupStreetActions, seatCoordinates } from './handReplayUtils';

function action(
  playerName: string,
  position: Position,
  type: HandReplayActionType,
  amount: number | null,
  potAfter: number,
  stackAfter: number,
): HandReplayAction {
  return { playerName, position, type, amount, amountInBb: null, allIn: false, potAfter, stackAfter };
}

function seat(seatNumber: number, playerName: string, position: Position, startingStack: number): HandReplaySeat {
  return {
    seat: seatNumber,
    playerName,
    position,
    startingStack,
    startingStackInBb: startingStack / 20,
    cards: null,
    hero: playerName === 'hero',
    dealtIn: true,
  };
}

const HEADS_UP: HandReplay = {
  heroSummary: {
    potType: 'SINGLE_RAISED',
    totalPot: 120,
    startingStack: 1000,
    totalInvested: 60,
    handRank: 'PAIR',
    allInEquity: null,
    allInEvNetProfit: 60,
    vpip: true,
    pfr: false,
    threeBet: false,
    foldedToThreeBet: false,
    stealAttempt: false,
    foldedToSteal: false,
    wentToShowdown: true,
  },
  handId: '1',
  sessionId: '01a2bf8e-2fd6-7949-8706-310dedfd029b',
  sessionExternalId: 'My Tournament',
  sessionType: 'TOURNAMENT',
  time: '2026-11-13T22:00:00Z',
  blindValue: 20,
  maxSeats: 2,
  buttonSeat: 2,
  seats: [seat(1, 'hero', 'BB', 1000), seat(2, 'villain', 'BTN', 1000)],
  streets: [
    {
      street: 'PRE_FLOP',
      newCards: null,
      board: null,
      potAtStart: 0,
      actions: [
        action('villain', 'BTN', 'POST_ANTE', 5, 5, 995),
        action('hero', 'BB', 'POST_ANTE', 5, 10, 995),
        action('villain', 'BTN', 'POST_SMALL_BLIND', 10, 20, 985),
        action('hero', 'BB', 'POST_BIG_BLIND', 20, 30, 975),
        action('villain', 'BTN', 'ACTION_RAISE', 60, 80, 935),
        action('hero', 'BB', 'ACTION_CALL', 40, 120, 935),
      ],
    },
    {
      street: 'FLOP',
      newCards: 'Ks 7d 2c',
      board: 'Ks 7d 2c',
      potAtStart: 120,
      actions: [
        action('hero', 'BB', 'ACTION_CHECK', null, 120, 935),
        action('villain', 'BTN', 'ACTION_BET', 60, 180, 875),
        action('hero', 'BB', 'ACTION_FOLD', null, 180, 935),
        action('villain', 'BTN', 'UNCALLED_BET_RETURNED', 60, 120, 935),
      ],
    },
  ],
  results: [
    { playerName: 'hero', position: 'BB', collected: 0, netProfit: -65, netProfitInBb: -3.25, cards: 'Ah 9c' },
    { playerName: 'villain', position: 'BTN', collected: 120, netProfit: 55, netProfitInBb: 2.75, cards: null },
  ],
};

describe('buildReplayFrames', () => {
  const frames = buildReplayFrames(HEADS_UP);

  it('starts with the antes and blinds posted, keeping the antes out of the bets', () => {
    expect(frames.map((frame) => frame.kind)).toEqual([
      'START',
      'ACTION',
      'ACTION',
      'STREET',
      'ACTION',
      'ACTION',
      'ACTION',
      'RESULT',
    ]);
    expect(frames[0]).toEqual({
      kind: 'START',
      streetIndex: 0,
      actionIndex: null,
      board: null,
      pot: 30,
      stacks: { hero: 975, villain: 985 },
      bets: { villain: 10, hero: 20 },
      folded: [],
    });
  });

  it('charges a raise as the difference to the stack and resets the bets on a new street', () => {
    expect(frames[1].bets).toEqual({ villain: 60, hero: 20 });
    expect(frames[3]).toMatchObject({ kind: 'STREET', board: 'Ks 7d 2c', pot: 120, bets: {} });
  });

  it('applies an uncalled bet to the frame of the action before it', () => {
    expect(frames[6]).toEqual({
      kind: 'ACTION',
      streetIndex: 1,
      actionIndex: 2,
      board: 'Ks 7d 2c',
      pot: 120,
      stacks: { hero: 935, villain: 935 },
      bets: { hero: 0, villain: 0 },
      folded: ['hero'],
    });
  });

  it('ends with the collected pots added to the stacks', () => {
    expect(frames[7]).toMatchObject({ kind: 'RESULT', pot: 0, stacks: { hero: 935, villain: 1055 }, bets: {} });
  });
});

describe('groupStreetActions', () => {
  it('groups consecutive folds and skips the blinds', () => {
    const actions = [
      action('sb', 'SB', 'POST_SMALL_BLIND', 10, 10, 990),
      action('bb', 'BB', 'POST_BIG_BLIND', 20, 30, 980),
      action('utg', 'UTG', 'ACTION_FOLD', null, 30, 1000),
      action('mp', 'MP', 'ACTION_FOLD', null, 30, 1000),
      action('co', 'CO', 'ACTION_RAISE', 60, 90, 940),
      action('btn', 'BTN', 'ACTION_FOLD', null, 90, 1000),
      action('sb', 'SB', 'ACTION_FOLD', null, 90, 990),
      action('bb', 'BB', 'ACTION_CALL', 40, 130, 940),
    ];
    const replay: HandReplay = {
      ...HEADS_UP,
      streets: [{ street: 'PRE_FLOP', newCards: null, board: null, potAtStart: 0, actions }],
    };

    expect(groupStreetActions(buildReplayFrames(replay), 0, actions)).toEqual([
      { kind: 'FOLDS', positions: ['UTG', 'MP'], frameIndexes: [1, 2] },
      { kind: 'ACTION', action: actions[4], frameIndex: 3 },
      { kind: 'FOLDS', positions: ['BTN', 'SB'], frameIndexes: [4, 5] },
      { kind: 'ACTION', action: actions[7], frameIndex: 6 },
    ]);
  });
});

describe('seatCoordinates', () => {
  it('places the hero at the bottom and the next seats clockwise', () => {
    expect(seatCoordinates(3, 3, 4, 44, 40)).toEqual({ x: 50, y: 90 });
    expect(seatCoordinates(4, 3, 4, 44, 40)).toEqual({ x: 6, y: 50 });
  });
});

describe('formatReplayAmount', () => {
  it('shows big blinds', () => {
    expect(formatReplayAmount(30, 'BIG_BLINDS', 20, 'TOURNAMENT', true)).toBe('+1.5 BB');
  });

  it('shows cash amounts in dollars', () => {
    expect(formatReplayAmount(-0.02, 'AMOUNT', 0.02, 'CASH_GAME', true)).toBe('-$0.02');
  });

  it('shows tournament amounts in chips', () => {
    expect(formatReplayAmount(1200, 'AMOUNT', 20, 'TOURNAMENT')).toBe('1,200');
  });
});
