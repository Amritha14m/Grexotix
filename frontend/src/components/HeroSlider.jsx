import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import Button from './ui/Button';
import { assetUrl } from '../utils/assetUrl';

const SLIDES = [
  {
    id: 'original-hero-wave',
    image: assetUrl('/images/slider/hero-bg-original.jpg'),
    alt: 'Grexotix futuristic blue, cyan, and magenta geometric wave banner',
    preTitle: 'Grexotix Edutech LLP',
    headingLine1: 'Empowering Your Business With',
    highlight: 'Technology · Training · Consulting',
    subtitle: 'Web Designing | Digital Marketing | Graphic Design | SAAS | App Development',
    primaryLabel: 'Get a Quote',
    primaryTo: '/get-a-quote',
    secondaryLabel: 'Register for Events',
    secondaryTo: '/register-for-events',
    overlayClass: 'bg-gradient-to-b from-[#08172F]/70 via-[#08172F]/55 to-[#08172F]/80',
  },
  {
    id: 'original-slide-1',
    image: assetUrl('/images/slider/slide1-1.jpg'),
    alt: 'Grexotix connected network constellation banner',
    preTitle: 'Grexotix',
    headingLine1: 'Empowering Your Business With',
    highlight: 'Technology · Training · Consulting',
    subtitle: 'Web Designing | Digital Marketing | Graphic Design | SAAS | App Development',
    primaryLabel: 'Get a Quote',
    primaryTo: '/get-a-quote',
    secondaryLabel: 'Explore Our Services',
    secondaryTo: '/services',
    overlayClass: 'bg-gradient-to-b from-[#08172F]/68 via-[#101F3D]/52 to-[#08172F]/80',
  },
  {
    id: 'original-slide-2',
    image: assetUrl('/images/slider/slide2.jpg'),
    alt: 'Grexotix flowing digital wave streams banner',
    preTitle: 'Grexotix',
    headingLine1: 'Empowering Your Business With',
    highlight: 'Technology · Training · Consulting',
    subtitle: 'Web Designing | Digital Marketing | Graphic Design | SAAS | App Development',
    primaryLabel: 'Register for Events & Workshops',
    primaryTo: '/register-for-events',
    secondaryLabel: 'Explore Campus to Corporate',
    secondaryTo: '/campus-to-corporate',
    overlayClass: 'bg-gradient-to-b from-[#08172F]/68 via-[#08172F]/52 to-[#08172F]/82',
  },
];

const AUTOPLAY_INTERVAL_MS = 5500;

export default function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  const count = SLIDES.length;

  const goTo = useCallback((idx) => {
    setActive((idx + count) % count);
  }, [count]);

  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);

  useEffect(() => {
    if (paused || userPaused) return undefined;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = window.setInterval(() => {
      setActive((curr) => (curr + 1) % count);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [paused, userPaused, count]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    }
  };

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

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Grexotix featured banner slider"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative w-full overflow-hidden bg-navy-deep text-white select-none focus:outline-none"
    >
      {/* Full-width slide track */}
      <div className="relative min-h-[470px] w-full sm:min-h-[540px] lg:min-h-[600px] xl:min-h-[650px]">
        {SLIDES.map((slide, idx) => {
          const isCurrent = idx === active;
          const HeadingTag = idx === 0 ? 'h1' : 'h2';
          return (
            <div
              key={slide.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isCurrent ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                className={`h-full w-full object-cover object-center ${
                  isCurrent ? 'gx-kenburns' : ''
                }`}
              />
              <div className={`absolute inset-0 ${slide.overlayClass}`} aria-hidden="true" />

              {/* Slide Content */}
              <div className="absolute inset-0 flex items-center">
                <div className="gx-container py-16 text-center sm:py-20">
                  <div className="mx-auto max-w-5xl">
                    <p className="inline-flex items-center gap-2 rounded-full border border-cyan/45 bg-navy-deep/55 px-4 py-1.5 text-xs font-bold tracking-[0.16em] text-cyan uppercase backdrop-blur-xs sm:text-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
                      {slide.preTitle}
                    </p>

                    <p className="mt-5 font-heading text-[22px] font-bold tracking-tight text-slate-100 drop-shadow sm:text-[28px] lg:text-[32px]">
                      {slide.headingLine1}
                    </p>

                    <HeadingTag className="mt-2 font-heading text-[34px] leading-[1.1] font-extrabold tracking-tight text-white drop-shadow-md sm:text-[44px] lg:text-[56px] xl:text-[64px]">
                      <span className="bg-gradient-to-r from-cyan via-white to-[#F47721] bg-clip-text text-transparent">
                        {slide.highlight}
                      </span>
                    </HeadingTag>

                    <p className="mx-auto mt-5 max-w-3xl text-[15px] font-medium leading-relaxed text-slate-100 drop-shadow sm:text-[18px] lg:text-[20px]">
                      {slide.subtitle}
                    </p>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:mt-10 sm:gap-4">
                      <Button
                        to={slide.primaryTo}
                        variant="primary"
                        size="lg"
                        tabIndex={isCurrent ? 0 : -1}
                      >
                        {slide.primaryLabel}
                        <ArrowRight className="h-5 w-5" aria-hidden="true" />
                      </Button>
                      <Button
                        to={slide.secondaryTo}
                        variant="outlineLight"
                        size="lg"
                        tabIndex={isCurrent ? 0 : -1}
                        className="backdrop-blur-xs"
                      >
                        {slide.secondaryLabel}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Left / Right Arrows */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="absolute top-1/2 left-3 z-20 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-navy-deep/55 text-white backdrop-blur-xs transition-all hover:border-cyan hover:bg-cyan hover:text-navy-deep sm:left-6 sm:h-12 sm:w-12"
        >
          <ChevronLeft className="h-6 w-6" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="absolute top-1/2 right-3 z-20 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-navy-deep/55 text-white backdrop-blur-xs transition-all hover:border-cyan hover:bg-cyan hover:text-navy-deep sm:right-6 sm:h-12 sm:w-12"
        >
          <ChevronRight className="h-6 w-6" aria-hidden="true" />
        </button>

        {/* Bottom Pagination + Play/Pause Control */}
        <div className="absolute right-0 bottom-5 left-0 z-20 flex items-center justify-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-navy-deep/60 px-3.5 py-2 backdrop-blur-xs">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                aria-current={idx === active ? 'true' : undefined}
                className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                  idx === active ? 'w-8 bg-cyan' : 'w-2.5 bg-white/50 hover:bg-white/85'
                }`}
              />
            ))}
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? 'Resume automatic slide rotation' : 'Pause automatic slide rotation'}
              className="ml-1 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-slate-200 transition-colors hover:text-cyan"
            >
              {userPaused ? (
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Clean verified highlight bar directly beneath slider (never crops banner imagery) */}
      <div className="border-t border-white/10 bg-navy/95">
        <div className="gx-container grid grid-cols-2 divide-y divide-white/10 py-4 text-center sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {[
            ['180+', 'Projects Delivered'],
            ['500+', 'Students Trained'],
            ['16+ Yrs', 'Team Expertise'],
            ['5.0 / 5', 'Google Rating (29 Reviews)'],
          ].map(([val, lbl]) => (
            <div key={lbl} className="px-3 py-2">
              <p className="font-heading text-xl font-extrabold text-cyan sm:text-2xl">{val}</p>
              <p className="mt-0.5 text-xs font-medium text-slate-200 sm:text-sm">{lbl}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
