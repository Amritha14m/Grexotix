import { Link } from 'react-router-dom';
import { scrollToHashTarget } from '../../utils/scrollToHashTarget';

const VARIANTS = {
  primary:
    'gx-btn-primary border border-transparent',
  purple:
    'bg-navy-card text-white border border-white/25 hover:bg-navy-card-hover hover:border-accent-yellow/50 shadow-sm',
  navy:
    'bg-navy-card text-white hover:bg-navy-card-hover shadow-sm border border-white/20',
  white:
    'bg-white text-navy-midnight hover:bg-body-muted shadow-sm border border-transparent',
  outline:
    'gx-btn-secondary',
  outlineLight:
    'gx-btn-secondary',
  ghost:
    'bg-transparent text-white hover:bg-white/10 border border-transparent',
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
    'gx-btn-hover inline-flex items-center justify-center gap-2 rounded-lg font-heading font-semibold leading-none whitespace-nowrap cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--btn-focus-ring)]',
    VARIANTS[variant] || VARIANTS.primary,
    SIZES[size] || SIZES.md,
    className,
  ].join(' ');

  const handleHashClick = (targetHash) => (e) => {
    if (typeof props.onClick === 'function') props.onClick(e);
    if (e.defaultPrevented) return;
    if (targetHash && targetHash.startsWith('#')) {
      e.preventDefault();
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${targetHash}`);
      }
      scrollToHashTarget(targetHash);
    }
  };

  if (to) {
    if (typeof to === 'string' && to.startsWith('#')) {
      return (
        <a href={to} className={classes} {...props} onClick={handleHashClick(to)}>
          {children}
        </a>
      );
    }
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...props}
        onClick={typeof href === 'string' && href.startsWith('#') ? handleHashClick(href) : props.onClick}
      >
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
