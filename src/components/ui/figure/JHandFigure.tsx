import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { signedTextClass } from '@/lib/signedTextClass';

export type JHandFigureSize = 'sm' | 'md' | 'lg';

export interface JHandFigureProps {
  readonly label: ReactNode;
  readonly value: string;
  readonly signedValue?: number | null;
  readonly icon?: ReactNode;
  readonly size?: JHandFigureSize;
  readonly className?: string;
}

const VALUE_SIZE: Readonly<Record<JHandFigureSize, string>> = {
  sm: 'text-lg',
  md: 'text-xl',
  lg: 'text-3xl',
};

export function JHandFigure({ label, value, signedValue, icon, size = 'md', className }: JHandFigureProps) {
  return (
    <div className={cn('flex flex-col justify-between gap-1', className)}>
      <dt className="text-sm text-foreground-muted">{label}</dt>
      <dd
        className={cn(
          'inline-flex items-center gap-2 font-bold tabular-nums text-foreground-strong',
          VALUE_SIZE[size],
          signedTextClass(signedValue),
        )}
      >
        {icon}
        {value}
      </dd>
    </div>
  );
}
