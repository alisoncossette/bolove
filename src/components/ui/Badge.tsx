import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'verified' | 'pending' | 'default';
  className?: string;
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const baseStyles = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium';

  const variants = {
    verified: 'bg-[#14b8a6]/20 text-[#14b8a6] border border-[#14b8a6]/30',
    pending: 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30',
    default: 'glass text-[#f0f0f0]/80',
  };

  return <span className={`${baseStyles} ${variants[variant]} ${className}`}>{children}</span>;
}
