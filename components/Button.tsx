import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  fullWidth,
  className = '',
  type = 'button',
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center rounded-sm font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:pointer-events-none tracking-wide";
  
  const variants = {
    // Primary: White block, Black text -> Hover: Purple block, White text
    primary: "bg-white text-black hover:bg-purple-600 hover:text-white border border-transparent focus:ring-white",
    
    // Secondary: Black block, White border
    secondary: "bg-black text-white border border-neutral-700 hover:border-purple-500 hover:text-purple-500 focus:ring-neutral-700",
    
    // Outline: Transparent, White border -> Hover: Purple border/text
    outline: "bg-transparent border border-white/30 text-white hover:border-purple-500 hover:text-purple-500 focus:ring-purple-500",
    
    // Ghost: Text only
    ghost: "bg-transparent hover:bg-white/10 text-neutral-400 hover:text-purple-500 focus:ring-neutral-500",
  };

  const sizes = {
    sm: "h-8 px-4 text-[10px] uppercase font-bold tracking-widest",
    md: "h-11 px-6 text-xs uppercase font-bold tracking-widest",
    lg: "h-14 px-10 text-sm uppercase font-bold tracking-widest",
  };

  const widthStyles = fullWidth ? 'w-full' : '';
  
  const combinedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${widthStyles} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedClassName} {...props as unknown as React.AnchorHTMLAttributes<HTMLAnchorElement>}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={combinedClassName} {...props}>
      {children}
    </button>
  );
};