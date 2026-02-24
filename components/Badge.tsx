import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'neutral' | 'brand';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'neutral', className = '' }) => {
  const variants = {
    success: 'bg-green-900/30 text-green-400 border border-green-800',
    warning: 'bg-amber-900/30 text-amber-400 border border-amber-800',
    neutral: 'bg-white/5 text-neutral-300 border border-white/10',
    brand: 'bg-white text-black border border-white',
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 text-[10px] uppercase tracking-widest font-bold ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};