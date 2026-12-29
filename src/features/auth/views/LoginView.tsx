import { useTranslation } from 'react-i18next';
import { Navigate, useLocation } from 'react-router-dom';
import { JHandLoading } from '@/components/ui/status/JHandLoading';
import { REGISTER_PATH } from '@/lib/routes';
import { AuthLayout } from '../components/AuthLayout';
import { AuthLink } from '../components/AuthLink';
import { LoginForm } from '../components/LoginForm';
import { useCurrentUserQuery } from '../hooks/useCurrentUserQuery';
import { useLoginMutation } from '../hooks/useLoginMutation';
import { loginErrorKey, redirectPathFromState } from '../utils/loginUtils';

export function LoginView() {
  const { t } = useTranslation();
  const location = useLocation();
  const { data: user, isPending } = useCurrentUserQuery();
  const login = useLoginMutation();

  if (isPending) return <JHandLoading />;
  if (user) return <Navigate to={redirectPathFromState(location.state)} replace />;

  return (
    <AuthLayout
      title={t('auth.login.title')}
      description={t('auth.login.description')}
      footer={
        <>
          {t('auth.login.noAccount')} <AuthLink to={REGISTER_PATH} label={t('auth.login.registerLink')} />
        </>
      }
    >
      <LoginForm
        isSubmitting={login.isPending}
        errorMessage={login.isError ? t(loginErrorKey(login.error)) : undefined}
        onSubmit={(credentials) => login.mutate(credentials)}
      />
    </AuthLayout>
  );
}
