import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { SETTINGS_PATH } from '@/lib/routes';

export function ImportHandsLink() {
  const { t } = useTranslation();

  return (
    <Link
      to={SETTINGS_PATH}
      className="rounded font-medium text-primary-content hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-ring"
    >
      {t('default.importHands')}
    </Link>
  );
}
