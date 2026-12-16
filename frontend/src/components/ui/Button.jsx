import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-orange-cta text-white hover:bg-orange-hover shadow-sm border border-transparent',
  cyan:
    'bg-cyan text-navy-deep hover:bg-[#19d6f2] shadow-sm border border-transparent',
  navy:
    'bg-[#1C1248] text-white hover:bg-[#2A1C66] shadow-sm border border-white/18',
  white:
    'bg-white text-[#101F3D] hover:bg-slate-100 shadow-sm border border-transparent',
  outline:
    'bg-transparent text-white border border-white/35 hover:border-cyan hover:text-cyan hover:bg-white/6',
  outlineLight:
    'bg-transparent text-white border border-white/35 hover:border-cyan hover:text-cyan hover:bg-white/8',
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
    'gx-btn-hover inline-flex items-center justify-center gap-2 rounded-lg font-heading font-semibold leading-none whitespace-nowrap cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan',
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
