import type { ReactNode } from 'react';
import { Sidebar } from '@/components/ui/sidebar/Sidebar';
import { LogoutButton } from '@/features/auth/components/LogoutButton';

interface MainLayoutProps {
  readonly children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex h-dvh w-full">
      <Sidebar footer={<LogoutButton />} />
      <main className="min-w-0 flex-1 overflow-y-auto custom-scrollbar">{children}</main>
    </div>
  );
}
