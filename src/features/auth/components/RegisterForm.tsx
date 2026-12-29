import { useId, useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { JHandButton } from '@/components/ui/button/JHandButton';
import { JHandInput } from '@/components/ui/text-input/JHandInput';
import type { LoginCredentials } from '../types/auth.types';
import { MIN_PASSWORD_LENGTH, passwordErrorKey } from '../utils/registerUtils';

interface RegisterFormProps {
  readonly isSubmitting: boolean;
  readonly errorMessage?: string;
  readonly onSubmit: (credentials: LoginCredentials) => void;
}

export function RegisterForm({ isSubmitting, errorMessage, onSubmit }: RegisterFormProps) {
  const { t } = useTranslation();
  const passwordHintId = useId();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [passwordError, setPasswordError] = useState<ReturnType<typeof passwordErrorKey>>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const error = passwordErrorKey(password, confirmation);
    setPasswordError(error);
    if (!error) onSubmit({ email: email.trim(), password });
  };

  const message = passwordError ? t(passwordError, { count: MIN_PASSWORD_LENGTH }) : errorMessage;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <JHandInput
        type="email"
        name="email"
        label={t('auth.register.email')}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        autoComplete="username"
        required
      />
      <div className="flex flex-col gap-1.5">
        <JHandInput
          type="password"
          name="password"
          label={t('auth.register.password')}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="new-password"
          aria-describedby={passwordHintId}
          required
        />
        <p id={passwordHintId} className="text-xs text-foreground-muted ml-1">
          {t('auth.register.passwordHint', { count: MIN_PASSWORD_LENGTH })}
        </p>
      </div>
      <JHandInput
        type="password"
        name="passwordConfirmation"
        label={t('auth.register.confirmation')}
        value={confirmation}
        onChange={(event) => setConfirmation(event.target.value)}
        autoComplete="new-password"
        required
      />

      {message && (
        <p role="alert" className="text-sm text-error-content">
          {message}
        </p>
      )}

      <JHandButton type="submit" disabled={isSubmitting} className="mt-2 w-full">
        {isSubmitting ? t('auth.register.submitting') : t('auth.register.submit')}
      </JHandButton>
    </form>
  );
}
