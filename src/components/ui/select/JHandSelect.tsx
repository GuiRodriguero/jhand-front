import { useId, type SelectHTMLAttributes } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface JHandSelectOption {
  readonly value: string;
  readonly label: string;
}

export interface JHandSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  readonly label?: string;
  readonly options: readonly JHandSelectOption[];
}

export function JHandSelect({ className, label, id, options, ...props }: JHandSelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label htmlFor={selectId} className="text-sm font-medium text-foreground ml-1">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={selectId}
          className={cn(
            'appearance-none bg-background border border-border-strong rounded-lg pl-3 pr-9 py-2 text-sm text-foreground-strong focus:border-primary-ring focus:ring-1 focus:ring-primary-ring outline-none transition-colors w-full cursor-pointer',
            className,
          )}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-foreground-muted"
        />
      </div>
    </div>
  );
}
