import { useTranslation } from 'react-i18next';
import { FolderUploadCard } from '../components/FolderUploadCard';
import { PlayerAccountsCard } from '../components/PlayerAccountsCard';

export function SettingsView() {
  const { t } = useTranslation();

  return (
    <div className="p-8 w-full h-full flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground-strong">{t('settings.title')}</h1>
        <p className="text-foreground mt-1">{t('settings.description')}</p>
      </div>

      <FolderUploadCard />
      <PlayerAccountsCard />
    </div>
  );
}
