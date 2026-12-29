import { CircleAlert } from 'lucide-react';

interface AuthErrorMessageProps {
  readonly message: string;
}

export function AuthErrorMessage({ message }: AuthErrorMessageProps) {
  return (
    <p
      role="alert"
      className="flex items-start gap-2 rounded-lg bg-error/10 px-3 py-2.5 text-sm font-medium text-error-content"
    >
      <CircleAlert size={18} aria-hidden="true" className="mt-px shrink-0" />
      {message}
    </p>
  );
}
