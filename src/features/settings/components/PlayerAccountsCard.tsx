import { useId } from 'react';
import { UserRound } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { usePlayerAccountsQuery } from '@/features/accounts/hooks/usePlayerAccountsQuery';

export function PlayerAccountsCard() {
  const { t } = useTranslation();
  const titleId = useId();
  const { data: accounts, isPending, isError } = usePlayerAccountsQuery();

  return (
    <section
      aria-labelledby={titleId}
      className="bg-surface rounded-xl border border-border p-6 w-full max-w-2xl shadow-lg"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-info/10 rounded-lg">
          <UserRound className="text-info-content" size={20} aria-hidden="true" />
        </div>
        <h2 id={titleId} className="text-lg font-semibold text-foreground-strong">
          {t('settings.accounts.title')}
        </h2>
      </div>

      <p className="text-sm text-foreground mb-4 leading-relaxed">{t('settings.accounts.description')}</p>

      {isPending && <p className="text-sm text-foreground-muted">{t('default.loading')}</p>}
      {isError && <p className="text-sm text-error-content">{t('default.errorResult')}</p>}
      {accounts?.length === 0 && <p className="text-sm text-foreground-muted">{t('settings.accounts.empty')}</p>}
      {accounts && accounts.length > 0 && (
        <ul className="flex flex-col divide-y divide-border-subtle">
          {accounts.map((account) => (
            <li key={`${account.site}-${account.heroName}`} className="flex items-center justify-between gap-4 py-3">
              <div>
                <p className="text-sm font-medium text-foreground-strong">{account.heroName}</p>
                <p className="text-xs text-foreground-muted">{t(`pokerSite.${account.site}`)}</p>
              </div>
              <p className="text-sm text-foreground-strong text-right">
                {t('settings.accounts.sessions', { count: account.sessions })} ·{' '}
                {t('settings.accounts.hands', { count: account.hands })}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
