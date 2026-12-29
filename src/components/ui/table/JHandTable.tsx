import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { JHandCard } from '@/components/ui/card/JHandCard';
import { JHandErrorMessage } from '@/components/ui/status/JHandErrorMessage';
import { JHandLoading } from '@/components/ui/status/JHandLoading';
import { cn } from '@/lib/cn';

interface JHandTableProps {
  readonly header: ReactNode;
  readonly children: ReactNode;
  readonly isLoading: boolean;
  readonly isRefreshing?: boolean;
  readonly isError: boolean;
  readonly isEmpty: boolean;
  readonly emptyAction?: ReactNode;
  readonly onRetry?: () => void;
}

export function JHandTable({
  header,
  children,
  isLoading,
  isRefreshing = false,
  isError,
  isEmpty,
  emptyAction,
  onRetry,
}: JHandTableProps) {
  const { t } = useTranslation();

  return (
    <JHandCard className="h-full overflow-hidden">
      <div className="overflow-auto flex-1 custom-scrollbar">
        <table
          className={cn('w-full text-left border-collapse transition-opacity', isRefreshing && 'opacity-50')}
          aria-busy={isLoading || isRefreshing}
        >
          <thead className="sticky top-0 bg-surface border-b border-border z-10">
            <tr className="text-sm whitespace-nowrap">{header}</tr>
          </thead>
          <tbody className="text-sm whitespace-nowrap">{children}</tbody>
        </table>

        {isLoading && <JHandLoading />}

        {!isLoading && isError && <JHandErrorMessage message={t('default.errorResult')} onRetry={onRetry} />}

        {!isLoading && !isError && isEmpty && (
          <div className="flex flex-col items-center gap-3 p-12 text-center text-foreground-muted">
            <p>{t('default.emptyResult')}</p>
            {emptyAction}
          </div>
        )}
      </div>
    </JHandCard>
  );
}
