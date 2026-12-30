import React from 'react';
import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-winnys-red text-white hover:bg-winnys-red-dark shadow-subtle hover:shadow-card focus-visible:ring-winnys-red',
  secondary:
    'bg-winnys-yellow text-winnys-charcoal hover:bg-winnys-yellow-dark shadow-subtle hover:shadow-card focus-visible:ring-winnys-yellow',
  dark:
    'bg-winnys-charcoal text-white hover:bg-black shadow-subtle focus-visible:ring-winnys-charcoal',
  outline:
    'border border-winnys-border bg-white text-winnys-charcoal hover:border-winnys-charcoal/40 hover:bg-winnys-ivory/60 focus-visible:ring-winnys-charcoal',
  'outline-light':
    'border border-white/50 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-winnys-charcoal focus-visible:ring-white',
  ghost:
    'text-winnys-charcoal hover:bg-winnys-ivory focus-visible:ring-winnys-charcoal',
};

const SIZES = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-sm sm:text-base',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  disabled = false,
  type = 'button',
  onClick,
  ...rest
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${
    VARIANTS[variant] || VARIANTS.primary
  } ${SIZES[size] || SIZES.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} disabled={disabled} onClick={onClick} className={classes} {...rest}>
      {children}
    </button>
  );
}
