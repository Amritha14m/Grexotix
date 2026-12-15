import { ArrowLeft, Cpu, Layers, Mail, Sparkles } from 'lucide-react';
import Seo from '../components/Seo';
import Button from '../components/ui/Button';
import { SITE } from '../data/site';

export default function OurProductsPage() {
  return (
    <>
      <Seo
        title="Our Products — Coming Soon"
        description="Innovative digital products and solutions currently under development by Grexotix Edutech LLP."
        path="/our-products"
      />

      <section className="gx-hero-surface relative overflow-hidden py-20 text-white sm:py-24 lg:py-28">
        <div className="gx-grid-dots pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />

        <div className="gx-container relative">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-cyan/35 bg-cyan/10 px-4 py-1.5 text-xs font-bold tracking-[0.16em] text-cyan uppercase sm:text-sm">
                <span className="h-2 w-2 rounded-full bg-cyan gx-pulse-dot" aria-hidden="true" />
                Grexotix Edutech LLP
              </p>

              <h1 className="mt-5 text-[38px] leading-[1.08] font-extrabold tracking-tight text-white sm:text-[50px] lg:text-[60px]">
                OUR <span className="text-cyan">PRODUCTS</span>
              </h1>

              <p className="mt-4 font-heading text-lg font-bold text-slate-100 sm:text-2xl">
                Innovative Digital Products &amp; Solutions by Grexotix.
              </p>

              <div className="mt-8 rounded-2xl border border-cyan/30 bg-white/6 p-6 backdrop-blur-xs sm:p-8">
                <div className="inline-flex items-center gap-2 rounded-lg bg-orange-cta px-3.5 py-1.5 text-xs font-extrabold tracking-[0.14em] text-white uppercase sm:text-sm">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Coming Soon
                </div>

                <p className="mt-5 text-[16px] leading-relaxed text-slate-100 sm:text-[18px]">
                  We are working on innovative digital products designed to simplify business operations, improve
                  productivity and create better digital experiences.
                </p>
                <p className="mt-4 text-[16px] font-medium leading-relaxed text-cyan sm:text-[18px]">
                  Stay connected with Grexotix. Exciting solutions are coming soon!
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Button to="/" variant="outlineLight" size="lg">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back to Home
                </Button>
                <Button to="/contact-us?type=General+Enquiry" variant="primary" size="lg">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Enquire / Contact Us
                </Button>
              </div>

              <p className="mt-6 text-sm text-slate-300">
                Interested in early updates or custom product partnerships? Email{' '}
                <a href={`mailto:${SITE.emailPrimary}`} className="font-semibold text-cyan hover:underline">
                  {SITE.emailPrimary}
                </a>
                .
              </p>
            </div>

            {/* Right Subtle Animated Geometric Product Visual */}
            <div className="flex items-center justify-center lg:col-span-5">
              <div
                className="relative flex h-[280px] w-[280px] items-center justify-center sm:h-[340px] sm:w-[340px] lg:h-[380px] lg:w-[380px]"
                aria-hidden="true"
              >
                {/* Outer orbit ring */}
                <div className="gx-orbit absolute inset-0 rounded-full border border-dashed border-cyan/35">
                  <span className="absolute -top-2.5 left-1/2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full bg-cyan shadow-[0_0_20px_rgba(0,201,232,0.8)]" />
                </div>

                {/* Middle ring */}
                <div className="gx-orbit-reverse absolute inset-8 rounded-full border border-white/15 sm:inset-10">
                  <span className="absolute top-1/2 -right-2 flex h-4 w-4 -translate-y-1/2 items-center justify-center rounded-full bg-orange-cta shadow-[0_0_16px_rgba(244,119,33,0.75)]" />
                </div>

                {/* Inner glowing core card */}
                <div className="relative flex h-40 w-40 flex-col items-center justify-center rounded-3xl border border-cyan/40 bg-navy-deep/90 p-5 text-center shadow-[0_0_60px_-10px_rgba(0,201,232,0.4)] sm:h-48 sm:w-48">
                  <img
                    src={SITE.logoMark}
                    alt=""
                    className="h-14 w-14 rounded-xl bg-white p-1.5 object-contain sm:h-16 sm:w-16"
                  />
                  <span className="mt-3 font-heading text-xs font-extrabold tracking-[0.18em] text-cyan uppercase">
                    In Development
                  </span>
                  <div className="mt-2.5 flex items-center gap-2 text-slate-300">
                    <Cpu className="h-4 w-4" />
                    <Layers className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
