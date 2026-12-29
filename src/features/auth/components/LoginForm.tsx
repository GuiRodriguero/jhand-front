import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { JHandButton } from '@/components/ui/button/JHandButton';
import { JHandInput } from '@/components/ui/text-input/JHandInput';
import type { LoginCredentials } from '../types/auth.types';
import { AUTH_INPUT_STYLES } from '../utils/authStyles';
import { AuthErrorMessage } from './AuthErrorMessage';
import { PasswordInput } from './PasswordInput';

interface LoginFormProps {
  readonly isSubmitting: boolean;
  readonly errorMessage?: string;
  readonly onSubmit: (credentials: LoginCredentials) => void;
}

export function LoginForm({ isSubmitting, errorMessage, onSubmit }: LoginFormProps) {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    onSubmit({ email: email.trim(), password });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <JHandInput
        className={AUTH_INPUT_STYLES}
        type="email"
        name="email"
        label={t('auth.login.email')}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        autoComplete="username"
        required
      />
      <PasswordInput
        name="password"
        label={t('auth.login.password')}
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        autoComplete="current-password"
        required
      />

      {errorMessage && <AuthErrorMessage message={errorMessage} />}

      <JHandButton type="submit" disabled={isSubmitting} className="h-12 w-full text-base shadow-none">
        {isSubmitting ? t('auth.login.submitting') : t('auth.login.submit')}
      </JHandButton>
    </form>
  );
}
