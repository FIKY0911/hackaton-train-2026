import React from 'react';

type CardVariant = 'product-feature' | 'feature-photo' | 'icon-feature' | 'checkout-summary' | 'why-buy';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
}

export function Card({ variant = 'product-feature', className = '', children, ...props }: CardProps) {
  let baseStyles = 'overflow-hidden ';
  
  if (variant === 'product-feature') {
    baseStyles += 'bg-[var(--color-surface-soft)] rounded-[var(--radius-xxxl)] p-[var(--spacing-xxl)] border border-[var(--color-hairline-soft)]';
  } else if (variant === 'feature-photo') {
    baseStyles += 'bg-[var(--color-surface-soft)] rounded-[var(--radius-xxxl)] p-0 border-none relative';
  } else if (variant === 'icon-feature') {
    baseStyles += 'bg-[var(--color-surface-soft)] rounded-[var(--radius-xl)] p-[var(--spacing-xl)] border border-[var(--color-hairline-soft)]';
  } else if (variant === 'checkout-summary') {
    baseStyles += 'bg-[var(--color-surface-soft)] rounded-[var(--radius-xl)] p-[var(--spacing-xl)] border border-[var(--color-hairline-soft)] shadow-[rgba(0,0,0,0.5)_0px_4px_12px_0px]';
  } else if (variant === 'why-buy') {
    baseStyles += 'bg-[var(--color-surface-soft)] rounded-[var(--radius-xl)] py-[var(--spacing-xxl)] px-[var(--spacing-xl)] border border-[var(--color-hairline-soft)]';
  }

  return (
    <div className={`${baseStyles} ${className}`} {...props}>
      {children}
    </div>
  );
}
