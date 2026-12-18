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
    <section className="border-b border-white/15 bg-transparent text-white">
      <div className="gx-container flex flex-col gap-3 py-7 sm:flex-row sm:items-end sm:justify-between sm:py-9">
        <div>
          <h1 className="text-[30px] leading-[1.15] font-extrabold tracking-tight text-white sm:text-[36px] lg:text-[42px]">
            {title}
            {highlight && <span className="text-accent-yellow"> {highlight}</span>}
          </h1>

          {currentLabel && (
            <nav
              aria-label="Breadcrumb"
              className="mt-2 flex flex-wrap items-center gap-2 text-[12.5px] font-medium text-body-muted sm:text-[13.5px]"
            >
              <Link to="/" className="text-body-muted transition-colors hover:text-accent-yellow">
                Home
              </Link>
              <span aria-hidden="true" className="text-white/45">
                /
              </span>
              <span className="font-semibold text-accent-yellow" aria-current="page">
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
