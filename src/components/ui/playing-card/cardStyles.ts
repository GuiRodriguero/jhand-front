import type { Suit } from './card.types';

export type PlayingCardSize = 'sm' | 'md' | 'lg' | 'xl';

export const SUIT_SYMBOL: Readonly<Record<Suit, string>> = {
  s: '♠',
  h: '♥',
  c: '♣',
  d: '♦',
};

export const SUIT_COLOR: Readonly<Record<Suit, string>> = {
  s: 'text-card-black',
  c: 'text-card-black',
  h: 'text-card-red',
  d: 'text-card-red',
};

export const CARD_SIZE_STYLES: Readonly<Record<PlayingCardSize, { container: string; text: string }>> = {
  sm: {
    container: 'w-7 h-10 rounded-md',
    text: 'text-sm',
  },
  md: {
    container: 'w-10 h-14 rounded-md',
    text: 'text-lg',
  },
  lg: {
    container: 'w-16 h-24 rounded-lg',
    text: 'text-2xl',
  },
  xl: {
    container: 'w-36 h-52 rounded-2xl',
    text: 'text-7xl',
  },
};
