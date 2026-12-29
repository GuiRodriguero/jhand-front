import { useId, useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { JHandButton } from '@/components/ui/button/JHandButton';
import { JHandInput } from '@/components/ui/text-input/JHandInput';
import type { LoginCredentials } from '../types/auth.types';
import { AUTH_INPUT_STYLES } from '../utils/authStyles';
import { MIN_PASSWORD_LENGTH, passwordErrorKey } from '../utils/registerUtils';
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
          autoComplete="new-password"
          aria-describedby={passwordHintId}
          required
        />
        <p id={passwordHintId} className="text-sm ml-1">
          {t('auth.register.passwordHint', { count: MIN_PASSWORD_LENGTH })}
        </p>
      </div>
      <PasswordInput
        name="passwordConfirmation"
        label={t('auth.register.confirmation')}
        value={confirmation}
        onChange={(event) => setConfirmation(event.target.value)}
        autoComplete="new-password"
        required
      />

      {message && <AuthErrorMessage message={message} />}

      <JHandButton type="submit" disabled={isSubmitting} className="h-12 w-full text-base shadow-none">
        {isSubmitting ? t('auth.register.submitting') : t('auth.register.submit')}
      </JHandButton>
    </form>
  );
}
