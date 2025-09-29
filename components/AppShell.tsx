'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface AppShellProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'glass';
}

export function AppShell({ children, className, variant = 'default' }: AppShellProps) {
  return (
    <div
      className={cn(
        'min-h-screen',
        variant === 'glass' && 'backdrop-blur-md bg-background/80',
        variant === 'default' && 'bg-background',
        className
      )}
    >
      {children}
    </div>
  );
}

interface AppShellHeaderProps {
  children: ReactNode;
  className?: string;
}

export function AppShellHeader({ children, className }: AppShellHeaderProps) {
  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60',
        className
      )}
    >
      <div className="container flex h-14 items-center">
        {children}
      </div>
    </header>
  );
}

interface AppShellMainProps {
  children: ReactNode;
  className?: string;
}

export function AppShellMain({ children, className }: AppShellMainProps) {
  return (
    <main className={cn('flex-1', className)}>
      <div className="container py-6">
        {children}
      </div>
    </main>
  );
}

interface AppShellSidebarProps {
  children: ReactNode;
  className?: string;
  isOpen?: boolean;
  onClose?: () => void;
}

export function AppShellSidebar({ children, className, isOpen, onClose }: AppShellSidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 z-50 h-full w-64 transform border-r bg-card transition-transform duration-200 ease-in-out md:relative md:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full',
          className
        )}
      >
        <div className="flex h-full flex-col">
          {children}
        </div>
      </aside>
    </>
  );
}

interface AppShellFooterProps {
  children: ReactNode;
  className?: string;
}

export function AppShellFooter({ children, className }: AppShellFooterProps) {
  return (
    <footer
      className={cn(
        'border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60',
        className
      )}
    >
      <div className="container flex h-14 items-center justify-between">
        {children}
      </div>
    </footer>
  );
}

