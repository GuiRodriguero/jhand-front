export const POT_TYPES = ['WALK', 'LIMPED', 'SINGLE_RAISED', 'THREE_BET', 'FOUR_BET_PLUS'] as const;

export type PotType = (typeof POT_TYPES)[number];
