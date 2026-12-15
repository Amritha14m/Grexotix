import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-orange-cta text-white hover:bg-orange-hover shadow-sm hover:shadow-md border border-transparent',
  cyan:
    'bg-cyan text-navy-deep hover:bg-[#19d6f2] shadow-sm hover:shadow-md border border-transparent',
  navy:
    'bg-navy text-white hover:bg-navy-deep shadow-sm border border-transparent',
  outline:
    'bg-transparent text-navy border border-navy/25 hover:border-navy hover:bg-navy/5',
  outlineLight:
    'bg-white/5 text-white border border-white/30 hover:bg-white/15 hover:border-white/60',
  ghost:
    'bg-transparent text-navy hover:bg-surface-muted border border-transparent',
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
    'inline-flex items-center justify-center gap-2 rounded-lg font-semibold leading-none whitespace-nowrap transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan',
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
