import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { JHandHint } from '@/components/ui/hint/JHandHint';
import type { PokerTermId } from './pokerTerm.types';

interface PokerTermHintProps {
  readonly term: PokerTermId;
  readonly className?: string;
  readonly children: (hintId: string | undefined) => ReactNode;
}

export function PokerTermHint({ term, className, children }: PokerTermHintProps) {
  const { t } = useTranslation();

  return (
    <JHandHint
      title={t(`glossary.${term}.name`)}
      className={className}
      content={
        <>
          <p>{t(`glossary.${term}.meaning`)}</p>
          <p className="border-t border-border pt-2">
            <span className="font-medium text-foreground-strong">{t('glossary.insightLabel')}</span>{' '}
            {t(`glossary.${term}.insight`)}
          </p>
        </>
      }
    >
      {children}
    </JHandHint>
  );
}
