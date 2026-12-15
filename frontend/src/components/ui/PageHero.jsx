import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  breadcrumbs = [],
  actions = null,
}) {
  return (
    <section className="gx-hero-surface relative overflow-hidden text-white">
      <div className="gx-grid-dots pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="gx-container relative py-14 sm:py-16 lg:py-20">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-300">
            <Link to="/" className="transition-colors hover:text-cyan">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {crumb.to && idx < breadcrumbs.length - 1 ? (
                  <Link to={crumb.to} className="transition-colors hover:text-cyan">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-cyan">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="max-w-3xl">
          {eyebrow && (
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-cyan uppercase">
              <span className="h-0.5 w-6 bg-cyan" aria-hidden="true" />
              {eyebrow}
            </p>
          )}
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
            {highlight && <span className="text-cyan"> {highlight}</span>}
          </h1>
          {description && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {description}
            </p>
          )}
          {actions && <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
