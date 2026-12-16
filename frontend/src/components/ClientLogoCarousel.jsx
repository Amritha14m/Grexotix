import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Homepage-exclusive horizontal client logo carousel:
 * 3 larger logos per desktop frame, 2 tablet, 1 mobile.
 * White plates keep dark-ink client logos 100% legible over the dark-purple theme.
 */
export default function ClientLogoCarousel({ clients = [], label = 'Prestigious client logos' }) {
  const [perView, setPerView] = useState(3);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setPerView(1);
      else if (window.innerWidth < 1024) setPerView(2);
      else setPerView(3);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const totalPages = Math.max(1, Math.ceil(clients.length / perView));

  useEffect(() => {
    if (index >= totalPages) setIndex(0);
  }, [index, totalPages]);

  const goPrev = () => setIndex((p) => (p - 1 + totalPages) % totalPages);
  const goNext = () => setIndex((p) => (p + 1) % totalPages);

  const pages = [];
  for (let i = 0; i < totalPages; i += 1) {
    pages.push(clients.slice(i * perView, i * perView + perView));
  }

  return (
    <div className="relative" aria-roledescription="carousel" aria-label={label}>
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {pages.map((pageClients, pageIdx) => (
            <div
              key={pageIdx}
              className={`grid w-full shrink-0 gap-5 sm:gap-6 ${
                perView === 1 ? 'grid-cols-1' : perView === 2 ? 'grid-cols-2' : 'grid-cols-3'
              }`}
              aria-hidden={pageIdx !== index}
            >
              {pageClients.map((client) => (
                <div
                  key={client.name}
                  className="gx-logo-tile flex h-40 flex-col items-center justify-center rounded-xl border border-white/20 bg-white px-6 py-5 sm:h-44"
                >
                  <div className="flex h-22 w-full items-center justify-center sm:h-24">
                    <img
                      src={client.logo}
                      alt={client.name}
                      className="max-h-20 max-w-full object-contain sm:max-h-24"
                      loading="eager"
                    />
                  </div>
                  <p className="mt-2.5 text-center font-heading text-[13.5px] font-semibold text-[#263449]">
                    {client.name}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="font-heading text-[14px] font-semibold text-slate-300">
            Showing {index * perView + 1}–{Math.min((index + 1) * perView, clients.length)} of {clients.length}
          </p>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous client logos"
              className="gx-btn-hover inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/25 bg-white/8 text-white hover:border-cyan hover:bg-cyan hover:text-navy-deep"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next client logos"
              className="gx-btn-hover inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/25 bg-white/8 text-white hover:border-cyan hover:bg-cyan hover:text-navy-deep"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
