import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '../ui/Button';
import {
  AiAgentsMonitor,
  GraphicDesignMonitor,
  MetaAdsMonitor,
  ProductMonitor,
  SeoMonitor,
  WebDevMonitor,
} from './StudioScenes';

const SCENES = [
  {
    id: 'web-dev',
    shortLabel: 'Web Dev',
    title: 'Website & Mobile Development',
    caption: 'Live HTML, CSS & React engineering paired with responsive web and mobile previews.',
    cam: { ry: -6, rx: 3, s: 1 },
    Component: WebDevMonitor,
  },
  {
    id: 'design',
    shortLabel: 'Design',
    title: 'Graphic Design & Creative Production',
    caption: 'Brand identity systems, typography grids, product advertisements, and social creatives.',
    cam: { ry: 6, rx: 2, s: 1 },
    Component: GraphicDesignMonitor,
  },
  {
    id: 'meta-ads',
    shortLabel: 'Meta Ads',
    title: 'Meta Ads & Digital Marketing',
    caption: 'Structured Facebook & Instagram campaigns, targeting workflows, and creative testing.',
    cam: { ry: -5, rx: 2.5, s: 1 },
    Component: MetaAdsMonitor,
  },
  {
    id: 'seo',
    shortLabel: 'SEO',
    title: 'SEO & Search Visibility',
    caption: 'Technical site audits, keyword intent mapping, Core Web Vitals, and organic growth structure.',
    cam: { ry: 5, rx: 2.5, s: 1 },
    Component: SeoMonitor,
  },
  {
    id: 'ai-agents',
    shortLabel: 'AI Agents',
    title: 'AI Agents & Automation',
    caption: 'Practical business workflows connecting triggers, AI assistants, databases, and responses.',
    cam: { ry: -4, rx: 2, s: 1 },
    Component: AiAgentsMonitor,
  },
  {
    id: 'product',
    shortLabel: 'Products',
    title: 'Digital Product Development',
    caption: 'Complete SaaS web applications, REST APIs, MySQL databases, and companion mobile interfaces.',
    cam: { ry: 4, rx: 2, s: 1 },
    Component: ProductMonitor,
  },
];

const HERO_STATS = [
  { value: '9', label: 'Serving in 9 Countries' },
  { value: '180+', label: 'Clients' },
  { value: '500+', label: 'Students' },
  { value: '16+ Years', label: 'Team Expertise' },
];

const SCENE_DURATION_MS = 5200;

export default function DigitalStudioHero() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  const count = SCENES.length;
  const current = SCENES[active];

  const goTo = useCallback((idx) => setActive((idx + count) % count), [count]);
  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);

  useEffect(() => {
    if (hovered) return undefined;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = window.setInterval(() => {
      setActive((c) => (c + 1) % count);
    }, SCENE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [hovered, count]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    touchEndX.current = null;
    setHovered(true);
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const delta = touchStartX.current - touchEndX.current;
      if (Math.abs(delta) > 45) {
        if (delta > 0) next();
        else prev();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
    setHovered(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Grexotix 3D Digital Studio showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative overflow-hidden bg-[#061124] text-white select-none focus:outline-none"
    >
      {/* Architectural 3D Perspective Studio Floor */}
      <div className="gx-studio-floor pointer-events-none absolute inset-x-0 bottom-0 h-[55%]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_68%_32%,rgba(0,201,232,0.16),transparent_52%),radial-gradient(ellipse_at_15%_20%,rgba(22,139,197,0.18),transparent_48%)]"
        aria-hidden="true"
      />

      <div className="gx-container relative py-10 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: Clean Brand Headline + Primary CTA */}
          <div className="relative z-20 lg:col-span-6">
            <p className="inline-flex rounded-md border border-cyan/30 bg-navy-deep/75 px-3 py-1.5 text-xs font-bold tracking-[0.14em] text-cyan uppercase backdrop-blur-sm">
              {current.title}
            </p>

            <h1 className="mt-4 font-heading text-[30px] leading-[1.14] font-extrabold tracking-tight text-white sm:text-[36px] lg:text-[44px] xl:text-[46px]">
              BUILDING DIGITAL EXPERIENCES.{' '}
              <span className="text-cyan">EMPOWERING BUSINESSES.</span>{' '}
              CREATING THE FUTURE.
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-200 sm:text-[17px] lg:text-[18px]">
              From web development and creative design to digital marketing, AI automation and product innovation,
              Grexotix transforms ideas into meaningful digital solutions.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <Button to="/services" variant="primary" size="md" className="px-6 py-3 text-[15px] sm:text-[16px]">
                Explore Our Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <p className="mt-4 text-sm text-slate-300">
              {current.caption}
            </p>
          </div>

          {/* RIGHT: 6-Scene 3D Virtual Drone Camera Stage */}
          <div className="relative z-10 lg:col-span-6">
            <div className="gx-studio-stage relative mx-auto h-[300px] w-full sm:h-[350px] lg:h-[390px]">
              <div
                className="h-full w-full transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `perspective(1400px) rotateY(${current.cam.ry}deg) rotateX(${current.cam.rx}deg) scale(${current.cam.s})`,
                  transformStyle: 'preserve-3d',
                }}
              >
                {SCENES.map((scene, idx) => {
                  const SceneComp = scene.Component;
                  const offset = idx - active;
                  const isCurr = idx === active;
                  return (
                    <div
                      key={scene.id}
                      aria-hidden={!isCurr}
                      className="absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        opacity: isCurr ? 1 : Math.abs(offset) === 1 ? 0.14 : 0,
                        transform: isCurr
                          ? 'translate3d(0, 0, 0) scale(1)'
                          : `translate3d(${offset * 46}%, 4%, -180px) scale(0.84)`,
                        filter: isCurr ? 'blur(0px)' : 'blur(2.5px)',
                        pointerEvents: isCurr ? 'auto' : 'none',
                      }}
                    >
                      <SceneComp active={isCurr} />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Clean Scene Navigation Indicators */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Studio scenes">
                {SCENES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    onClick={() => goTo(idx)}
                    aria-selected={idx === active}
                    className={`cursor-pointer rounded-md border px-2.5 py-1.5 text-xs font-semibold backdrop-blur-sm transition-colors ${
                      idx === active
                        ? 'border-cyan bg-cyan text-navy-deep'
                        : 'border-white/15 bg-white/6 text-slate-200 hover:border-cyan/60 hover:text-white'
                    }`}
                  >
                    {s.shortLabel}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous studio scene"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-white/20 bg-white/6 text-white backdrop-blur-sm hover:border-cyan hover:text-cyan"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next studio scene"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-white/20 bg-white/6 text-white backdrop-blur-sm hover:border-cyan hover:text-cyan"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Company Statistics Strip — Refined Glassmorphism */}
      <div className="relative border-t border-white/15 bg-navy/75 backdrop-blur-md">
        <div className="gx-container grid grid-cols-2 divide-x divide-y divide-white/10 py-3.5 text-center sm:grid-cols-4 sm:divide-y-0">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="px-3 py-2">
              <p className="font-heading text-2xl font-extrabold text-cyan sm:text-[28px]">{stat.value}</p>
              <p className="mt-0.5 text-xs font-semibold text-slate-100 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
