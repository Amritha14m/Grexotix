import { Link } from 'react-router-dom';

/**
 * Compact inner-page header matching the dark theme:
 *   PAGE TITLE
 *   Home / Current Page
 */
export default function PageHero({
  title,
  highlight,
  breadcrumbs = [],
  actions = null,
}) {
  const currentLabel = breadcrumbs.length > 0 ? breadcrumbs[breadcrumbs.length - 1].label : title;

  return (
    <section className="gx-hero-lavender border-b border-primary/12 text-charcoal">
      <div className="gx-container flex flex-col gap-3 py-7 sm:flex-row sm:items-end sm:justify-between sm:py-9">
        <div>
          <h1 className="text-[30px] leading-[1.15] font-extrabold tracking-tight text-charcoal sm:text-[36px] lg:text-[42px]">
            {title}
            {highlight && <span className="text-primary"> {highlight}</span>}
          </h1>

          {currentLabel && (
            <nav
              aria-label="Breadcrumb"
              className="mt-2 flex flex-wrap items-center gap-2 text-[12.5px] font-medium text-charcoal-muted sm:text-[13.5px]"
            >
              <Link to="/" className="text-charcoal-muted transition-colors hover:text-primary">
                Home
              </Link>
              <span aria-hidden="true" className="text-charcoal/35">
                /
              </span>
              <span className="font-semibold text-primary" aria-current="page">
                {currentLabel}
              </span>
            </nav>
          )}
        </div>

        {actions && <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>}
      </div>
    </section>
  );
}
