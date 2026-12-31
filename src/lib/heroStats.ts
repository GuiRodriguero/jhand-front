export const HERO_STATS = [
  'vpip',
  'pfr',
  'threeBet',
  'foldToThreeBet',
  'flatCall',
  'steal',
  'foldToSteal',
  'wentToShowdown',
  'wonAtShowdown',
  'wonWhenSawFlop',
  'cbet',
  'foldToCbet',
  'riverCall',
  'riverCallWon',
] as const;

export type HeroStat = (typeof HERO_STATS)[number];

export type HeroStats = Readonly<Record<`${HeroStat}Percentage`, number | null>>;
