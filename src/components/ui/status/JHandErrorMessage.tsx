import { AlertCircle, RotateCw } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { JHandButton } from '@/components/ui/button/JHandButton';

interface JHandErrorMessageProps {
  readonly message: string;
  readonly onRetry?: () => void;
}

export function JHandErrorMessage({ message, onRetry }: JHandErrorMessageProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center gap-4 p-12 text-center">
      <p role="alert" className="flex items-center gap-2 text-error-content">
        <AlertCircle size={18} aria-hidden="true" className="shrink-0" />
        {message}
      </p>
      {onRetry && (
        <JHandButton variant="outline" onClick={onRetry}>
          <RotateCw size={16} aria-hidden="true" />
          {t('default.retry')}
        </JHandButton>
      )}
    </div>
  );
}
