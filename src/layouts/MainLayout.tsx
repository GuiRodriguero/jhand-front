import type { ReactNode } from 'react';
import { Sidebar } from '@/components/ui/sidebar/Sidebar';
import { LogoutButton } from '@/features/auth/components/LogoutButton';

interface MainLayoutProps {
  readonly children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex h-screen w-screen">
      <Sidebar footer={<LogoutButton />} />
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}
