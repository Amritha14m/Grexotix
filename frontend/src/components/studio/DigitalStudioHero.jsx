import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import Button from '../ui/Button';
import { SITE } from '../../data/site';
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
    num: '01',
    shortLabel: 'Web Dev',
    title: 'Website & Mobile Development',
    caption: 'Live HTML, CSS & React engineering paired with responsive web and mobile previews.',
    cam: { x: 0, y: 0, ry: -6, rx: 3, s: 1 },
    Component: WebDevMonitor,
  },
  {
    id: 'design',
    num: '02',
    shortLabel: 'Design',
    title: 'Graphic Design & Creative Production',
    caption: 'Brand identity systems, typography grids, product advertisements, and social creatives.',
    cam: { x: 0, y: 0, ry: 6, rx: 2, s: 1 },
    Component: GraphicDesignMonitor,
  },
  {
    id: 'meta-ads',
    num: '03',
    shortLabel: 'Meta Ads',
    title: 'Meta Ads & Digital Marketing',
    caption: 'Structured Facebook & Instagram campaigns, targeting workflows, and creative testing.',
    cam: { x: 0, y: 0, ry: -5, rx: 2.5, s: 1 },
    Component: MetaAdsMonitor,
  },
  {
    id: 'seo',
    num: '04',
    shortLabel: 'SEO',
    title: 'SEO & Search Visibility',
    caption: 'Technical site audits, keyword intent mapping, Core Web Vitals, and organic growth structure.',
    cam: { x: 0, y: 0, ry: 5, rx: 2.5, s: 1 },
    Component: SeoMonitor,
  },
  {
    id: 'ai-agents',
    num: '05',
    shortLabel: 'AI Agents',
    title: 'AI Agents & Automation',
    caption: 'Practical business workflows connecting triggers, AI assistants, databases, and responses.',
    cam: { x: 0, y: 0, ry: -4, rx: 2, s: 1 },
    Component: AiAgentsMonitor,
  },
  {
    id: 'product',
    num: '06',
    shortLabel: 'Products',
    title: 'Digital Product Development',
    caption: 'Complete SaaS web applications, REST APIs, MySQL databases, and companion mobile interfaces.',
    cam: { x: 0, y: 0, ry: 4, rx: 2, s: 1 },
    Component: ProductMonitor,
  },
  {
    id: 'brand',
    num: '07',
    shortLabel: 'Grexotix',
    title: 'Connected Digital Studio',
    caption: 'All six disciplines united under one roof — turning ideas into meaningful digital solutions.',
    cam: { x: 0, y: 0, ry: 0, rx: 8, s: 0.92 },
    Component: null,
  },
];

const SCENE_DURATION_MS = 5200;

export default function DigitalStudioHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  const count = SCENES.length;
  const current = SCENES[active];
  const isFinal = active === count - 1;

  const goTo = useCallback((idx) => setActive((idx + count) % count), [count]);
  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);

  useEffect(() => {
    if (paused || userPaused) return undefined;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = window.setInterval(() => {
      setActive((c) => (c + 1) % count);
    }, SCENE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [paused, userPaused, count]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    touchEndX.current = null;
    setPaused(true);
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
    setPaused(false);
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
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative overflow-hidden bg-[#061124] text-white select-none focus:outline-none"
    >
      {/* Architectural 3D Perspective Studio Floor Grid */}
      <div className="gx-studio-floor pointer-events-none absolute inset-x-0 bottom-0 h-[55%]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_68%_32%,rgba(0,201,232,0.16),transparent_52%),radial-gradient(ellipse_at_15%_20%,rgba(22,139,197,0.18),transparent_48%)]"
        aria-hidden="true"
      />

      <div className="gx-container relative py-10 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: Always-Readable Brand Headline + CTAs */}
          <div className="relative z-20 lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 rounded-md border border-cyan/35 bg-navy-deep/80 px-3 py-1.5 text-xs font-bold tracking-[0.14em] text-cyan uppercase">
              <span>{current.num} / 07</span>
              <span className="h-3 w-px bg-cyan/40" aria-hidden="true" />
              <span>{current.title}</span>
            </div>

            <h1 className="mt-4 font-heading text-[32px] leading-[1.09] font-extrabold tracking-tight text-white sm:text-[42px] lg:text-[46px] xl:text-[52px]">
              BUILDING DIGITAL EXPERIENCES.{' '}
              <span className="text-cyan">EMPOWERING BUSINESSES.</span>{' '}
              CREATING THE FUTURE.
            </h1>

            <p className="mt-4 text-[15.5px] leading-relaxed text-slate-200 sm:text-[17px]">
              From web development and creative design to digital marketing, AI automation and product innovation,
              Grexotix transforms ideas into meaningful digital solutions.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <Button to="/services" variant="primary" size="lg">
                Explore Our Services
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Button>
              <Button to="/contact-us" variant="outlineLight" size="lg">
                Contact Grexotix
              </Button>
            </div>

            <p className="mt-5 text-sm text-slate-300">
              <span className="font-semibold text-white">Now Viewing:</span> {current.caption}
            </p>
          </div>

          {/* RIGHT: 3D Virtual Drone Camera Stage */}
          <div className="relative z-10 lg:col-span-7">
            <div className="gx-studio-stage relative mx-auto h-[310px] w-full sm:h-[360px] lg:h-[400px]">
              {!isFinal ? (
                <div
                  className="h-full w-full transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transform: `perspective(1400px) rotateY(${current.cam.ry}deg) rotateX(${current.cam.rx}deg) scale(${current.cam.s})`,
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {SCENES.slice(0, 6).map((scene, idx) => {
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
              ) : (
                /* Scene 7: Pullback panoramic view revealing all 6 connected studio workstations + official Grexotix logo */
                <div className="relative flex h-full w-full flex-col items-center justify-center rounded-2xl border border-cyan/30 bg-[#0A162B]/92 p-6 shadow-2xl">
                  <div className="pointer-events-none absolute inset-4 grid grid-cols-3 grid-rows-2 gap-3 opacity-35" aria-hidden="true">
                    {SCENES.slice(0, 6).map((s) => (
                      <div
                        key={s.id}
                        className="flex flex-col items-center justify-center rounded-lg border border-cyan/40 bg-[#0F2347] p-2 text-center"
                      >
                        <span className="font-mono text-[10px] font-bold text-cyan">{s.num}</span>
                        <span className="text-[11px] font-semibold text-white">{s.shortLabel}</span>
                      </div>
                    ))}
                  </div>
                  <div className="relative z-10 flex flex-col items-center rounded-2xl border border-white/15 bg-white px-7 py-5 shadow-2xl">
                    <img
                      src={SITE.logo}
                      alt="Grexotix — Enhancing Innovation"
                      className="h-12 w-auto object-contain sm:h-14"
                    />
                    <p className="mt-2 text-xs font-bold tracking-[0.16em] text-navy uppercase">
                      Complete Digital Production Studio
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Studio Chapter Bar & Controls */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {SCENES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`View scene ${s.num}: ${s.title}`}
                    aria-current={idx === active ? 'true' : undefined}
                    className={`cursor-pointer rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      idx === active
                        ? 'border-cyan bg-cyan text-navy-deep'
                        : 'border-white/15 bg-white/5 text-slate-200 hover:border-cyan/60 hover:text-white'
                    }`}
                  >
                    <span className="font-mono">{s.num}</span>{' '}
                    <span className="hidden sm:inline">{s.shortLabel}</span>
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous studio scene"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-white/20 bg-white/5 text-white hover:border-cyan hover:text-cyan"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setUserPaused((p) => !p)}
                  aria-label={userPaused ? 'Resume animation' : 'Pause animation'}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-white/20 bg-white/5 text-white hover:border-cyan hover:text-cyan"
                >
                  {userPaused ? (
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ) : (
                    <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next studio scene"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-white/20 bg-white/5 text-white hover:border-cyan hover:text-cyan"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Verified Metrics Strip */}
      <div className="relative border-t border-white/10 bg-navy/95">
        <div className="gx-container grid grid-cols-2 divide-y divide-white/10 py-3.5 text-center sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {[
            ['180+', 'Projects Delivered'],
            ['500+', 'Students Trained'],
            ['16+ Yrs', 'Team Expertise'],
            ['5.0 / 5', 'Google Rating (29 Reviews)'],
          ].map(([val, lbl]) => (
            <div key={lbl} className="px-3 py-1.5">
              <p className="font-heading text-xl font-extrabold text-cyan sm:text-2xl">{val}</p>
              <p className="text-xs font-medium text-slate-200 sm:text-sm">{lbl}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
