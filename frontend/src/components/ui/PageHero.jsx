import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  breadcrumbs = [],
  actions = null,
  surface = 'default',
}) {
  const surfaceClass =
    surface === 'transparent'
      ? 'bg-transparent'
      : surface === 'purple'
        ? 'gx-purple-gradient'
        : 'gx-hero-surface';

  return (
    <section className={`${surfaceClass} relative overflow-hidden text-white`}>
      <div className="gx-container relative py-10 sm:py-12 lg:py-14">
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-[13.5px] font-medium text-slate-200 sm:mb-6 sm:gap-2.5 sm:text-[15px]"
          >
            <Link to="/" className="text-slate-100 underline-offset-4 transition-colors hover:text-cyan hover:underline">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <span key={crumb.label} className="inline-flex items-center gap-2 sm:gap-2.5">
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  {crumb.to && !isLast ? (
                    <Link
                      to={crumb.to}
                      className="text-slate-100 underline-offset-4 transition-colors hover:text-cyan hover:underline"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="font-semibold text-cyan" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </span>
              );
            })}
          </nav>
        )}

        <div className="max-w-4xl">
          {eyebrow && (
            <p className="mb-2.5 text-[13px] font-bold tracking-[0.14em] text-cyan uppercase sm:text-sm">
              {eyebrow}
            </p>
          )}
          <h1 className="text-[32px] leading-[1.12] font-extrabold tracking-tight text-white sm:text-[42px] lg:text-[52px]">
            {title}
            {highlight && <span className="text-cyan"> {highlight}</span>}
          </h1>
          {description && (
            <p className="mt-3.5 max-w-3xl text-[15.5px] leading-relaxed text-slate-200 sm:text-[18px]">
              {description}
            </p>
          )}
          {actions && <div className="mt-6 flex flex-wrap items-center gap-3">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
