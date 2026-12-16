import { ArrowRight, Award, ExternalLink, Info } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import CtaBanner from '../components/CtaBanner';
import { SITE } from '../data/site';

export default function OurAchievementPage() {
  return (
    <>
      <Seo
        title="Our Achievement — Media Innovator Awards 2026 & Milestones"
        description="Explore verified milestones and award showcases of Grexotix Edutech LLP, including our dedicated Media Innovator Awards 2026 section."
        path="/our-achievement"
      />

      <PageHero
        eyebrow="Recognition & Milestones"
        title="Our"
        highlight="Achievement"
        description="Celebrating the impact of Grexotix Edutech LLP across digital engineering, education, training, and innovation."
        breadcrumbs={[
          { label: 'About Us', to: '/about-us' },
          { label: 'Our Achievement' },
        ]}
      />

      {/* Verified Company Milestones — Glassmorphism */}
      <section className="bg-surface-light py-11 sm:py-14">
        <div className="gx-container">
          <div className="max-w-2xl">
            <h2 className="text-[26px] leading-tight font-extrabold text-navy sm:text-[34px]">
              Verified Milestones
            </h2>
            <p className="mt-2 text-[15.5px] text-body-muted sm:text-[17px]">
              Built steadily since 2024 on combined team expertise in software, marketing, and education.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SITE.stats.map((stat) => (
              <div
                key={stat.label}
                className="gx-glass-light rounded-2xl p-6 transition-shadow hover:shadow-[var(--shadow-card-hover)]"
              >
                <p className="font-heading text-3xl font-extrabold text-brand-blue sm:text-4xl">{stat.value}</p>
                <p className="mt-1.5 text-[16px] font-bold text-navy">{stat.label}</p>
                <p className="mt-1 text-sm text-body-muted">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Innovator Awards 2026 Showcase */}
      <section id="media-innovator-awards-2026" className="border-t border-border-subtle bg-white py-12 sm:py-16">
        <div className="gx-container">
          <div className="gx-cta-gradient overflow-hidden rounded-3xl p-7 text-white shadow-[0_24px_54px_-18px_rgba(8,23,47,0.45)] sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="gx-glass-dark flex flex-col items-center justify-center rounded-2xl p-8 text-center">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan/15 text-cyan ring-1 ring-cyan/35">
                    <Award className="h-9 w-9" aria-hidden="true" />
                  </span>
                  <p className="mt-4 font-heading text-sm font-bold tracking-[0.14em] text-cyan uppercase">
                    Award Showcase
                  </p>
                  <p className="mt-1.5 font-heading text-xl font-extrabold text-white">
                    Media Innovator Awards 2026
                  </p>
                  <p className="mt-1 text-xs text-slate-300">Hosted by Corporate Vision Magazine</p>
                </div>
              </div>

              <div className="lg:col-span-8">
                <p className="text-xs font-bold tracking-[0.16em] text-cyan uppercase sm:text-sm">
                  Featured Program
                </p>
                <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-white sm:text-[34px] lg:text-[38px]">
                  Media Innovator Awards 2026
                </h2>
                <p className="mt-3 text-[15.5px] leading-relaxed text-slate-200 sm:text-[17px]">
                  The Media Innovator Awards, hosted annually by <strong>Corporate Vision Magazine</strong>, recognizes
                  organizations and teams shaping digital media, communications, and creative innovation worldwide.
                </p>

                <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-300/35 bg-amber-500/10 p-4 text-sm text-amber-100 backdrop-blur-sm">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
                  <p>
                    <strong>Recognition details pending management verification:</strong> Specific award category,
                    citation text, and official badge artwork will be published here once confirmed with official
                    supporting documentation from Grexotix management.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="https://www.corporatevision-news.com/awards/media-innovator-awards/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-cyan px-5 py-3 text-sm font-bold text-navy-deep transition-colors hover:bg-[#19d6f2]"
                  >
                    Official Award Program
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Button to="/contact-us?type=General+Enquiry" variant="outlineLight">
                    Media &amp; Press Enquiry
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Work With Us"
        title="Partner With Grexotix for Your Next Milestone"
        description="Connect with our team for technology delivery, branding, digital marketing, and institutional training."
      />
    </>
  );
}
