import { JHandFigure, type JHandFigureProps } from '@/components/ui/figure/JHandFigure';
import { cn } from '@/lib/cn';

export function JHandStatTile({ className, ...props }: JHandFigureProps) {
  return <JHandFigure className={cn('bg-surface border border-border rounded-xl px-5 py-4', className)} {...props} />;
}
