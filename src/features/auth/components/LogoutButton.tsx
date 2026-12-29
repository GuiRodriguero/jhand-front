import { LogOut } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { JHandButton } from '@/components/ui/button/JHandButton';
import { useToast } from '@/components/ui/toast/useToast';
import { isUnauthorizedError } from '@/lib/axios';
import { useLogoutMutation } from '../hooks/useLogoutMutation';

export function LogoutButton() {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const logout = useLogoutMutation();

  const handleLogout = () => {
    logout.mutate(undefined, {
      onError: (error) => {
        if (!isUnauthorizedError(error)) showToast(t('auth.logout.errorToast'), 'error');
      },
    });
  };

  return (
    <JHandButton
      variant="ghost"
      onClick={handleLogout}
      disabled={logout.isPending}
      className="w-full justify-start gap-4 px-3 py-3 font-medium hover:bg-surface/50"
    >
      <LogOut size={18} aria-hidden="true" />
      {t('auth.logout.button')}
    </JHandButton>
  );
}
