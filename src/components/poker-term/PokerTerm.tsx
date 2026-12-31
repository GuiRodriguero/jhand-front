import type { ReactNode } from 'react';
import { PokerTermHint } from './PokerTermHint';
import type { PokerTermId } from './pokerTerm.types';

interface PokerTermProps {
  readonly term: PokerTermId;
  readonly insideControl?: boolean;
  readonly children: ReactNode;
}

export function PokerTerm({ term, insideControl = false, children }: PokerTermProps) {
  return (
    <PokerTermHint term={term}>
      {(hintId) =>
        insideControl ? (
          children
        ) : (
          <button
            type="button"
            aria-describedby={hintId}
            className="cursor-help rounded-sm underline decoration-foreground-muted/60 decoration-dotted underline-offset-4 hover:decoration-foreground-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-ring"
          >
            {children}
          </button>
        )
      }
    </PokerTermHint>
  );
}
