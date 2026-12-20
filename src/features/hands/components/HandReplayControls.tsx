import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { JHandButton } from '@/components/ui/button/JHandButton';

interface HandReplayControlsProps {
  readonly frameIndex: number;
  readonly frameCount: number;
  readonly label: ReactNode;
  readonly onChange: (frameIndex: number) => void;
}

export function HandReplayControls({ frameIndex, frameCount, label, onChange }: HandReplayControlsProps) {
  const { t } = useTranslation();
  const lastIndex = frameCount - 1;

  return (
    <div className="flex items-center gap-2">
      <JHandButton
        variant="outline"
        aria-label={t('handReplay.controls.first')}
        disabled={frameIndex === 0}
        onClick={() => onChange(0)}
      >
        <ChevronsLeft size={18} aria-hidden="true" />
      </JHandButton>
      <JHandButton
        variant="outline"
        aria-label={t('handReplay.controls.previous')}
        disabled={frameIndex === 0}
        onClick={() => onChange(frameIndex - 1)}
      >
        <ChevronLeft size={18} aria-hidden="true" />
      </JHandButton>

      <div className="flex flex-1 flex-col items-center gap-0.5 rounded-lg bg-surface-dark px-4 py-2 text-center">
        <span aria-live="polite" className="text-sm font-semibold text-foreground-strong">
          {label}
        </span>
        <span className="text-xs text-foreground-muted tabular-nums">
          {t('handReplay.controls.step', { current: String(frameIndex + 1), total: String(frameCount) })}
        </span>
      </div>

      <JHandButton
        variant="outline"
        aria-label={t('handReplay.controls.next')}
        disabled={frameIndex === lastIndex}
        onClick={() => onChange(frameIndex + 1)}
      >
        <ChevronRight size={18} aria-hidden="true" />
      </JHandButton>
      <JHandButton
        variant="outline"
        aria-label={t('handReplay.controls.last')}
        disabled={frameIndex === lastIndex}
        onClick={() => onChange(lastIndex)}
      >
        <ChevronsRight size={18} aria-hidden="true" />
      </JHandButton>
    </div>
  );
}
