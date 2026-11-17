export const HAND_RANKS = [
  'HIGH_CARD',
  'PAIR',
  'TWO_PAIR',
  'THREE_OF_A_KIND',
  'STRAIGHT',
  'FLUSH',
  'FULL_HOUSE',
  'FOUR_OF_A_KIND',
  'STRAIGHT_FLUSH',
  'ROYAL_FLUSH',
] as const;

export type HandRank = (typeof HAND_RANKS)[number];

export function isHandRank(value: string): value is HandRank {
  return (HAND_RANKS as readonly string[]).includes(value);
}
