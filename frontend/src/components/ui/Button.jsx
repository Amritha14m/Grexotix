import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-brand-primary text-white hover:bg-brand-primary-hover shadow-sm border border-transparent',
  cyan:
    'bg-brand-teal text-white hover:bg-brand-teal-dark shadow-sm border border-transparent',
  navy:
    'bg-brand-dark text-white hover:bg-brand-charcoal shadow-sm border border-transparent',
  white:
    'bg-white text-brand-primary hover:bg-brand-lavender shadow-sm border border-transparent',
  outline:
    'bg-transparent text-brand-primary border border-brand-primary/40 hover:border-brand-primary hover:bg-brand-lavender/60',
  outlineLight:
    'bg-transparent text-white border border-white/45 hover:bg-white/12 hover:border-white',
  ghost:
    'bg-transparent text-brand-dark hover:bg-brand-lavender/70 border border-transparent',
};

const SIZES = {
  sm: 'px-4 py-2 text-[14px] sm:text-[15px]',
  md: 'px-5 py-2.5 text-[15px] sm:text-[16px]',
  lg: 'px-6 py-3.5 text-[15.5px] sm:text-[17px]',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  children,
  type = 'button',
  ...props
}) {
  const classes = [
    'inline-flex items-center justify-center gap-2 rounded-lg font-heading font-semibold leading-none whitespace-nowrap transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal',
    VARIANTS[variant] || VARIANTS.primary,
    SIZES[size] || SIZES.md,
    className,
  ].join(' ');

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
