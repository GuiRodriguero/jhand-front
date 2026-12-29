import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { JHandButton } from '@/components/ui/button/JHandButton';
import { JHandInput, type JHandInputProps } from '@/components/ui/text-input/JHandInput';
import { cn } from '@/lib/cn';
import { AUTH_INPUT_STYLES } from '../utils/authStyles';

type PasswordInputProps = Omit<JHandInputProps, 'type'>;

export function PasswordInput({ className, ...props }: PasswordInputProps) {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);
  const Icon = isVisible ? EyeOff : Eye;

  return (
    <div className="relative">
      <JHandInput
        type={isVisible ? 'text' : 'password'}
        className={cn(AUTH_INPUT_STYLES, 'pr-12', className)}
        {...props}
      />
      <JHandButton
        variant="ghost"
        aria-label={isVisible ? t('auth.password.hide') : t('auth.password.show')}
        onClick={() => setIsVisible(!isVisible)}
        className="absolute bottom-0 right-0 size-12 p-0"
      >
        <Icon size={18} aria-hidden="true" />
      </JHandButton>
    </div>
  );
}
