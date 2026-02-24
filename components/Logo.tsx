import React from 'react';

export const Logo = ({ className = "" }: { className?: string }) => (
  <div className={`relative flex items-center justify-center w-10 h-10 bg-black border border-white/20 shadow-sm ${className}`}>
    <span className="text-white font-bold text-xl font-sans tracking-tighter relative top-[-1px]">D</span>
    <span className="absolute top-1.5 right-2 text-white text-[8px] font-bold">°</span>
  </div>
);