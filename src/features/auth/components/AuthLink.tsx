import { Link, useLocation } from 'react-router-dom';

interface AuthLinkProps {
  readonly to: string;
  readonly label: string;
}

export function AuthLink({ to, label }: AuthLinkProps) {
  const location = useLocation();

  return (
    <Link
      to={to}
      state={location.state as unknown}
      className="font-medium text-primary-content hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-ring"
    >
      {label}
    </Link>
  );
}
