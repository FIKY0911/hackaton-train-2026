import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export function Input({ error, className = '', ...props }: InputProps) {
  let baseStyles = 'w-full text-body-md rounded-[var(--radius-lg)] px-[var(--spacing-md)] h-[44px] outline-none transition-colors';
  
  if (error) {
    baseStyles += ' bg-[var(--color-canvas)] text-[var(--color-ink)] border border-[var(--color-critical-strong)]';
  } else {
    baseStyles += ' bg-[var(--color-canvas)] text-[var(--color-ink)] border border-[var(--color-hairline)] focus:border-[var(--color-primary)]';
  }

  return (
    <div className="flex flex-col gap-1 w-full">
      <input className={`${baseStyles} ${className}`} {...props} />
      {error && <span className="text-body-sm text-[var(--color-critical-strong)]">{error}</span>}
    </div>
  );
}
