import { cn } from '@/lib/cn';
import { CARD_SIZE_STYLES, type PlayingCardSize } from './cardStyles';

interface PlayingCardBackProps {
  readonly size?: PlayingCardSize;
  readonly className?: string;
}

export function PlayingCardBack({ size = 'sm', className }: PlayingCardBackProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'inline-block border-2 border-card-face bg-primary shadow-sm',
        'bg-[repeating-linear-gradient(45deg,transparent_0_4px,color-mix(in_srgb,var(--color-card-face)_15%,transparent)_4px_8px)]',
        CARD_SIZE_STYLES[size].container,
        className,
      )}
    />
  );
}
