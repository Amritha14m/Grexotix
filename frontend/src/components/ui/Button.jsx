import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-orange-cta text-white hover:bg-orange-hover shadow-sm border border-transparent',
  cyan:
    'bg-cyan text-navy-deep hover:bg-[#19d6f2] shadow-sm border border-transparent',
  navy:
    'bg-navy text-white hover:bg-navy-deep shadow-sm border border-transparent',
  white:
    'bg-white text-navy hover:bg-surface-light shadow-sm border border-transparent',
  outline:
    'bg-transparent text-navy border border-navy/30 hover:border-navy hover:bg-surface-light',
  outlineLight:
    'bg-transparent text-white border border-white/40 hover:bg-white/12 hover:border-white',
  ghost:
    'bg-transparent text-navy hover:bg-surface-light border border-transparent',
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
    'inline-flex items-center justify-center gap-2 rounded-lg font-heading font-semibold leading-none whitespace-nowrap transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan',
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
