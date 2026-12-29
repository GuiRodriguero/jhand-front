import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { JHandCard } from '@/components/ui/card/JHandCard';

interface AuthCardProps {
  readonly title: string;
  readonly description: string;
  readonly footer: ReactNode;
  readonly children: ReactNode;
}

export function AuthCard({ title, description, footer, children }: AuthCardProps) {
  const { t } = useTranslation();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-4">
      <p className="text-3xl font-bold text-foreground-strong tracking-wide">{t('app.name')}</p>

      <JHandCard className="w-full max-w-sm p-6 gap-6">
        <div>
          <h1 className="text-xl font-bold text-foreground-strong">{title}</h1>
          <p className="text-sm mt-1">{description}</p>
        </div>

        {children}

        <p className="text-sm text-center">{footer}</p>
      </JHandCard>
    </main>
  );
}
