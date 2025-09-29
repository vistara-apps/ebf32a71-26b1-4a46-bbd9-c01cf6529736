import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ButtonGroupProps {
  children: ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  orientation?: 'horizontal' | 'vertical';
}

export function ButtonGroup({
  children,
  className,
  variant = 'primary',
  size = 'md',
  orientation = 'horizontal'
}: ButtonGroupProps) {
  return (
    <div
      className={cn(
        'inline-flex',
        {
          'flex-col': orientation === 'vertical',
          'rounded-md shadow-sm': orientation === 'horizontal',
        },
        className
      )}
      role="group"
    >
      {children}
    </div>
  );
}

interface ButtonGroupItemProps {
  children: ReactNode;
  className?: string;
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export function ButtonGroupItem({
  children,
  className,
  active = false,
  disabled = false,
  onClick
}: ButtonGroupItemProps) {
  return (
    <button
      className={cn(
        'relative inline-flex items-center justify-center border border-input bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:z-10 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
        'first:rounded-l-md last:rounded-r-md',
        'border-r-0 last:border-r',
        {
          'bg-accent text-accent-foreground': active,
          'hover:bg-accent/50': active,
        },
        className
      )}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

