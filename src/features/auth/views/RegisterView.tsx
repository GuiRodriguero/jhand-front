import { useTranslation } from 'react-i18next';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { JHandLoading } from '@/components/ui/status/JHandLoading';
import { useToast } from '@/components/ui/toast/useToast';
import { LOGIN_PATH } from '@/lib/routes';
import { AuthLayout } from '../components/AuthLayout';
import { AuthLink } from '../components/AuthLink';
import { RegisterForm } from '../components/RegisterForm';
import { useCurrentUserQuery } from '../hooks/useCurrentUserQuery';
import { useLoginMutation } from '../hooks/useLoginMutation';
import { useRegisterMutation } from '../hooks/useRegisterMutation';
import type { LoginCredentials } from '../types/auth.types';
import { redirectPathFromState } from '../utils/loginUtils';
import { registerErrorKey } from '../utils/registerUtils';

export function RegisterView() {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const { data: user, isPending } = useCurrentUserQuery();
  const register = useRegisterMutation();
  const login = useLoginMutation();

  const handleSubmit = (credentials: LoginCredentials) => {
    register.mutate(credentials, {
      onSuccess: () =>
        login.mutate(credentials, {
          onError: () => {
            showToast(t('auth.register.createdToast'), 'info');
            void navigate(LOGIN_PATH, { replace: true, state: location.state as unknown });
          },
        }),
    });
  };

  if (isPending) return <JHandLoading />;
  if (user) return <Navigate to={redirectPathFromState(location.state)} replace />;

  return (
    <AuthLayout
      title={t('auth.register.title')}
      description={t('auth.register.description')}
      footer={
        <>
          {t('auth.register.hasAccount')} <AuthLink to={LOGIN_PATH} label={t('auth.register.loginLink')} />
        </>
      }
    >
      <RegisterForm
        isSubmitting={register.isPending || login.isPending}
        errorMessage={register.isError ? t(registerErrorKey(register.error)) : undefined}
        onSubmit={handleSubmit}
      />
    </AuthLayout>
  );
}
