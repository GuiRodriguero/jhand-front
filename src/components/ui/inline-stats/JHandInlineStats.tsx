import { cn } from '@/lib/cn';
import { signedTextClass } from '@/lib/signedTextClass';

export interface JHandInlineStat {
  readonly label: string;
  readonly value: string;
  readonly signedValue?: number | null;
}

interface JHandInlineStatsProps {
  readonly items: readonly JHandInlineStat[];
}

export function JHandInlineStats({ items }: JHandInlineStatsProps) {
  return (
    <dl className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
      {items.map(({ label, value, signedValue }) => (
        <div key={label} className="flex gap-2">
          <dt className="text-foreground-muted">{label}</dt>
          <dd className={cn('font-medium tabular-nums text-foreground-strong', signedTextClass(signedValue))}>
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
