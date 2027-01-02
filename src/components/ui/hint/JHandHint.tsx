import { useEffect, useId, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/cn';
import { HINT_WIDTH, hintPosition, type HintPosition } from './hintPosition';

interface JHandHintProps {
  readonly title: string;
  readonly content: ReactNode;
  readonly className?: string;
  readonly children: (hintId: string | undefined) => ReactNode;
}

interface OpenHint {
  readonly trigger: HTMLElement;
  readonly position: HintPosition;
}

function openHintAt(trigger: HTMLElement): OpenHint {
  const viewport = { width: window.innerWidth, height: window.innerHeight };
  return { trigger, position: hintPosition(trigger.getBoundingClientRect(), viewport) };
}

export function JHandHint({ title, content, className, children }: JHandHintProps) {
  const id = useId();
  const [hint, setHint] = useState<OpenHint | null>(null);
  const trigger = hint?.trigger;

  useEffect(() => {
    if (!trigger) return;
    const reposition = () => setHint((current) => current && openHintAt(current.trigger));
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setHint(null);
    };
    window.addEventListener('scroll', reposition, true);
    window.addEventListener('resize', reposition);
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      window.removeEventListener('scroll', reposition, true);
      window.removeEventListener('resize', reposition);
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [trigger]);

  return (
    <span
      className={cn('inline-block', className)}
      onMouseEnter={(event) => setHint(openHintAt(event.currentTarget))}
      onMouseLeave={() => setHint(null)}
      onFocus={(event) => {
        if (event.target.matches(':focus-visible')) setHint(openHintAt(event.currentTarget));
      }}
      onBlur={() => setHint(null)}
    >
      {children(hint ? id : undefined)}
      {hint &&
        createPortal(
          <div
            id={id}
            role="tooltip"
            className={cn(
              'pointer-events-none fixed z-50 flex flex-col gap-2 rounded-lg border border-border-strong bg-surface-lighter p-4',
              'text-left text-sm text-foreground shadow-lg transition-opacity delay-150 duration-150 starting:opacity-0',
            )}
            style={{ width: HINT_WIDTH, ...hint.position }}
          >
            <p className="font-semibold text-foreground-strong">{title}</p>
            {content}
          </div>,
          document.body,
        )}
    </span>
  );
}
