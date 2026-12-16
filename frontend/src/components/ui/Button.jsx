import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-orange-cta text-white hover:bg-orange-hover shadow-sm border border-transparent',
  purple:
    'bg-[#200142] text-white border border-white/25 hover:bg-[#2C0657] hover:border-white/45 shadow-sm',
  navy:
    'bg-[#200142] text-white hover:bg-[#2C0657] shadow-sm border border-white/20',
  white:
    'bg-white text-[#200142] hover:bg-[#F3EFF7] shadow-sm border border-transparent',
  outline:
    'bg-transparent text-white border border-white/30 hover:border-white hover:text-white hover:bg-white/10',
  outlineLight:
    'bg-transparent text-white border border-white/30 hover:border-white hover:text-white hover:bg-white/10',
  ghost:
    'bg-transparent text-white hover:bg-white/8 border border-transparent',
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
    'gx-btn-hover inline-flex items-center justify-center gap-2 rounded-lg font-heading font-semibold leading-none whitespace-nowrap cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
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
