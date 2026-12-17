import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-primary text-white hover:bg-primary-hover shadow-sm border border-transparent',
  purple:
    'bg-plum-dark text-white border border-transparent hover:bg-[#4E184E] shadow-sm',
  navy:
    'bg-charcoal text-white hover:bg-plum-dark shadow-sm border border-transparent',
  white:
    'bg-off-white text-primary hover:bg-white shadow-sm border border-transparent',
  outline:
    'bg-transparent text-primary border border-primary/40 hover:border-primary hover:bg-lavender',
  outlineLight:
    'bg-transparent text-white border border-white/45 hover:border-white hover:text-white hover:bg-white/12',
  ghost:
    'bg-transparent text-charcoal hover:bg-lavender border border-transparent',
};

const SIZES = {
  sm: 'px-4 py-2 text-[14.5px] sm:text-[15px]',
  md: 'px-5 py-3 text-[15px] sm:text-[16px]',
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
    'gx-btn-hover inline-flex items-center justify-center gap-2 rounded-lg font-heading font-semibold leading-none whitespace-nowrap cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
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
