export const POSITIONS = ['BTN', 'SB', 'BB', 'CO', 'MP', 'UTG'] as const;

export type Position = (typeof POSITIONS)[number];

export function isPosition(value: string): value is Position {
  return (POSITIONS as readonly string[]).includes(value);
}
