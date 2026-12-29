import { describe, expect, it } from 'vitest';
import type { HandReplayAction, HandReplayHeroSummary, HandReplaySeat } from '../types/handReplay.types';
import { formatEquity, heroDecisions, heroFolded, heroNetProfit } from './handReplaySummaryUtils';

const SUMMARY: HandReplayHeroSummary = {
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
};

const HERO: HandReplaySeat = {
  seat: 1,
  playerName: 'hero',
  position: 'BB',
  startingStack: 1000,
  startingStackInBb: 50,
  cards: 'As Kh',
  hero: true,
  dealtIn: true,
};

function foldOf(playerName: string) {
  const fold: HandReplayAction = {
    playerName,
    position: null,
    type: 'ACTION_FOLD',
    amount: null,
    amountInBb: null,
    allIn: false,
    potAfter: 30,
    stackAfter: 980,
  };
  return [{ street: 'PRE_FLOP' as const, newCards: null, board: null, potAtStart: 0, actions: [fold] }];
}

describe('heroDecisions', () => {
  it('lists only what the hero did', () => {
    expect(heroDecisions(SUMMARY)).toEqual(['vpip', 'wentToShowdown']);
  });
});

describe('heroFolded', () => {
  it('is true when the hero folded', () => {
    expect(heroFolded({ seats: [HERO], streets: foldOf('hero') })).toBe(true);
  });

  it('ignores the folds of the other players', () => {
    expect(heroFolded({ seats: [HERO], streets: foldOf('villain') })).toBe(false);
  });
});

describe('heroNetProfit', () => {
  const result = { position: null, collected: 0, netProfitInBb: -3.5, cards: null };

  it('reads the result of the hero', () => {
    const results = [
      { ...result, playerName: 'villain', netProfit: 70 },
      { ...result, playerName: 'hero', netProfit: -70 },
    ];
    expect(heroNetProfit({ seats: [HERO], results })).toBe(-70);
  });

  it('is null when the hero has no result', () => {
    expect(heroNetProfit({ seats: [HERO], results: [] })).toBeNull();
  });
});

describe('formatEquity', () => {
  it('formats the 0..1 share as a percentage', () => {
    expect(formatEquity(0.8123)).toBe('81.2%');
  });
});
