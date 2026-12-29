import { useId, useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { JHandButton } from '@/components/ui/button/JHandButton';
import { JHandInput } from '@/components/ui/text-input/JHandInput';
import { cn } from '@/lib/cn';
import type { LoginCredentials } from '../types/auth.types';
import { AUTH_INPUT_STYLES } from '../utils/authStyles';
import { confirmationErrorKey, MIN_PASSWORD_LENGTH, passwordErrorKey } from '../utils/registerUtils';
import { AuthErrorMessage } from './AuthErrorMessage';
import { PasswordInput } from './PasswordInput';

interface RegisterFormProps {
  readonly isSubmitting: boolean;
  readonly errorMessage?: string;
  readonly onSubmit: (credentials: LoginCredentials) => void;
}

export function RegisterForm({ isSubmitting, errorMessage, onSubmit }: RegisterFormProps) {
  const { t } = useTranslation();
  const passwordHintId = useId();
  const confirmationErrorId = useId();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [isPasswordChecked, setIsPasswordChecked] = useState(false);
  const [isConfirmationChecked, setIsConfirmationChecked] = useState(false);

  const passwordError = passwordErrorKey(password);
  const confirmationError = confirmationErrorKey(password, confirmation);
  const visiblePasswordError = isPasswordChecked ? passwordError : null;
  const visibleConfirmationError = isConfirmationChecked ? confirmationError : null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsPasswordChecked(true);
    setIsConfirmationChecked(true);
    if (!passwordError && !confirmationError) onSubmit({ email: email.trim(), password });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <JHandInput
        className={AUTH_INPUT_STYLES}
        type="email"
        name="email"
        label={t('auth.register.email')}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        autoComplete="username"
        required
      />
      <div className="flex flex-col gap-1.5">
        <PasswordInput
          name="password"
          label={t('auth.register.password')}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          onBlur={() => setIsPasswordChecked(password !== '')}
          autoComplete="new-password"
          aria-invalid={visiblePasswordError !== null}
          aria-describedby={passwordHintId}
          required
        />
        <p
          id={passwordHintId}
          aria-live="polite"
          className={cn('text-sm ml-1', visiblePasswordError && 'text-error-content')}
        >
          {t(visiblePasswordError ?? 'auth.register.passwordHint', { count: MIN_PASSWORD_LENGTH })}
        </p>
      </div>
      <div className="flex flex-col gap-1.5">
        <PasswordInput
          name="passwordConfirmation"
          label={t('auth.register.confirmation')}
          value={confirmation}
          onChange={(event) => setConfirmation(event.target.value)}
          onBlur={() => setIsConfirmationChecked(confirmation !== '')}
          autoComplete="new-password"
          aria-invalid={visibleConfirmationError !== null}
          aria-describedby={confirmationErrorId}
          required
        />
        <p id={confirmationErrorId} aria-live="polite" className="min-h-lh text-sm text-error-content ml-1">
          {visibleConfirmationError && t(visibleConfirmationError)}
        </p>
      </div>

      {errorMessage && <AuthErrorMessage message={errorMessage} />}

      <JHandButton type="submit" disabled={isSubmitting} className="h-12 w-full text-base shadow-none">
        {isSubmitting ? t('auth.register.submitting') : t('auth.register.submit')}
      </JHandButton>
    </form>
  );
}
