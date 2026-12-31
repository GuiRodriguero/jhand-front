import { useTranslation } from 'react-i18next';
import { ImportHandsLink } from '@/components/import-hands-link/ImportHandsLink';
import { JHandCard } from '@/components/ui/card/JHandCard';
import { JHandErrorMessage } from '@/components/ui/status/JHandErrorMessage';
import { JHandLoading } from '@/components/ui/status/JHandLoading';
import type { ActivityDay } from '../types/activity.types';
import { ActivityCalendar } from './ActivityCalendar';

interface ActivityCardProps {
  readonly days: readonly ActivityDay[];
  readonly isLoading: boolean;
  readonly isError: boolean;
  readonly onRetry: () => void;
}

export function ActivityCard({ days, isLoading, isError, onRetry }: ActivityCardProps) {
  const { t } = useTranslation();
  const total = days.reduce((sum, { count }) => sum + count, 0);
  const isReady = !isLoading && !isError;

  return (
    <JHandCard className="min-w-0">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 className="text-lg font-semibold text-foreground-strong">{t('dashboard.activity.title')}</h2>
        {isReady && (
          <p className="text-sm text-foreground-muted">
            {total === 0 ? t('dashboard.activity.empty') : t('dashboard.activity.total', { count: total })}
          </p>
        )}
        {isReady && total === 0 && <ImportHandsLink />}
      </div>
      {isLoading && <JHandLoading />}
      {isError && <JHandErrorMessage message={t('default.errorResult')} onRetry={onRetry} />}
      {isReady && <ActivityCalendar days={days} />}
    </JHandCard>
  );
}
