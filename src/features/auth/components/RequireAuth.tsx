import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Navigate, useLocation } from 'react-router-dom';
import { JHandErrorMessage } from '@/components/ui/status/JHandErrorMessage';
import { JHandLoading } from '@/components/ui/status/JHandLoading';
import { LOGIN_PATH } from '@/lib/routes';
import { useCurrentUserQuery } from '../hooks/useCurrentUserQuery';
import type { LoginLocationState } from '../utils/loginUtils';

interface RequireAuthProps {
  readonly children: ReactNode;
}

export function RequireAuth({ children }: RequireAuthProps) {
  const { t } = useTranslation();
  const { pathname, search } = useLocation();
  const { data: user, isPending, refetch } = useCurrentUserQuery();

  if (isPending) return <JHandLoading />;
  if (user === undefined) {
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center">
        <p className="text-2xl font-bold text-foreground-strong">{t('app.name')}</p>
        <JHandErrorMessage message={t('default.connectionError')} onRetry={() => void refetch()} />
      </main>
    );
  }
  if (user === null) {
    const state: LoginLocationState = { from: `${pathname}${search}` };
    return <Navigate to={LOGIN_PATH} replace state={state} />;
  }

  return children;
}
