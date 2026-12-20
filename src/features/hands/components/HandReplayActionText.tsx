import { useTranslation } from 'react-i18next';
import type { HandReplayVisibleAction } from '../types/handReplay.types';

interface HandReplayActionTextProps {
  readonly action: HandReplayVisibleAction;
  readonly formatAmount: (value: number) => string;
}

export function HandReplayActionText({ action, formatAmount }: HandReplayActionTextProps) {
  const { t } = useTranslation();

  return (
    <>
      {t(`handReplay.actions.${action.type}`)}
      {action.amount != null && action.amount > 0 && ` ${formatAmount(action.amount)}`}
      {action.allIn && ` · ${t('handReplay.actions.allIn')}`}
    </>
  );
}
