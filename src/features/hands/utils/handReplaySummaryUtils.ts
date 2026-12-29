import { formatPercentage } from '@/lib/format';
import type { HandReplay, HandReplayHeroSummary } from '../types/handReplay.types';

const HERO_DECISIONS = [
  'vpip',
  'pfr',
  'threeBet',
  'foldedToThreeBet',
  'stealAttempt',
  'foldedToSteal',
  'wentToShowdown',
] as const satisfies readonly (keyof HandReplayHeroSummary)[];

export type HeroDecision = (typeof HERO_DECISIONS)[number];

export function heroDecisions(summary: HandReplayHeroSummary): readonly HeroDecision[] {
  return HERO_DECISIONS.filter((decision) => summary[decision]);
}

export function heroFolded({ seats, streets }: Pick<HandReplay, 'seats' | 'streets'>) {
  const hero = seats.find((seat) => seat.hero)?.playerName;
  return streets.some((street) =>
    street.actions.some((action) => action.playerName === hero && action.type === 'ACTION_FOLD'),
  );
}

export function heroNetProfit({ seats, results }: Pick<HandReplay, 'seats' | 'results'>) {
  const hero = seats.find((seat) => seat.hero)?.playerName;
  return results.find((result) => result.playerName === hero)?.netProfit ?? null;
}

export function formatEquity(equity: number) {
  return formatPercentage(equity * 100);
}
