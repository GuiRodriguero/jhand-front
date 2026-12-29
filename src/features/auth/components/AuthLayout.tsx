import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { AuthHeroHand } from './AuthHeroHand';
import { AuthTableScene } from './AuthTableScene';

interface AuthLayoutProps {
  readonly title: string;
  readonly description: string;
  readonly footer: ReactNode;
  readonly children: ReactNode;
}

export function AuthLayout({ title, description, footer, children }: AuthLayoutProps) {
  const { t } = useTranslation();

  return (
    <div className="min-h-dvh grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <main className="flex flex-col px-6 py-8 sm:px-10">
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col">
          <div className="flex min-h-14 items-center justify-between">
            <p className="text-2xl font-bold text-foreground-strong">{t('app.name')}</p>
            <AuthHeroHand size="md" className="lg:hidden" />
          </div>

          <div className="flex flex-1 flex-col justify-center gap-8 py-10">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-balance text-foreground-strong">{title}</h1>
              <p className="mt-3 text-base text-pretty">{description}</p>
            </div>

            {children}

            <p className="text-sm">{footer}</p>
          </div>
        </div>
      </main>

      <AuthTableScene />
    </div>
  );
}
