import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { JHandButton } from '@/components/ui/button/JHandButton';
import { JHandInput } from '@/components/ui/text-input/JHandInput';
import type { LoginCredentials } from '../types/auth.types';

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
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <JHandInput
        type="email"
        name="email"
        label={t('auth.login.email')}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        autoComplete="username"
        required
      />
      <JHandInput
        type="password"
        name="password"
        label={t('auth.login.password')}
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        autoComplete="current-password"
        required
      />

      {errorMessage && (
        <p role="alert" className="text-sm text-error-content">
          {errorMessage}
        </p>
      )}

      <JHandButton type="submit" disabled={isSubmitting} className="mt-2 w-full">
        {isSubmitting ? t('auth.login.submitting') : t('auth.login.submit')}
      </JHandButton>
    </form>
  );
}
