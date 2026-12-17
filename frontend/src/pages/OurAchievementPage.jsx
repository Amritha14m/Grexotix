import { ArrowRight, Award, ExternalLink } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import CtaBanner from '../components/CtaBanner';
import { SITE } from '../data/site';

const AWARD_URL = 'https://www.corporatevision-news.com/winners/grexotix-edutech-llp-2/';

export default function OurAchievementPage() {
  return (
    <div className="bg-off-white text-charcoal">
      <Seo
        title="Our Achievement — Media Innovator Awards 2026 & Milestones"
        description="Explore verified milestones and the Media Innovator Awards 2026 recognition listing for Grexotix Edutech LLP on Corporate Vision News."
        path="/our-achievement"
      />

      <PageHero
        title="Our Achievement"
        breadcrumbs={[{ label: 'Our Achievement' }]}
      />

      {/* Verified Company Milestones */}
      <section className="bg-off-white py-12 sm:py-16">
        <div className="gx-container">
          <div className="max-w-2xl">
            <h2 className="text-[26px] leading-tight font-extrabold text-charcoal sm:text-[34px]">
              Verified Milestones
            </h2>
            <p className="mt-2.5 text-[16px] text-charcoal-muted sm:text-[18px]">
              Built steadily since 2024 on combined team expertise in software, marketing, and education.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SITE.stats.map((stat) => (
              <div key={stat.label} className="gx-surface-card gx-card-hover rounded-2xl p-6">
                <p className="font-heading text-3xl font-extrabold text-primary sm:text-4xl">{stat.value}</p>
                <p className="mt-2 font-heading text-[17px] font-bold text-charcoal">{stat.label}</p>
                <p className="mt-1.5 text-[15px] text-charcoal-muted">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Innovator Awards 2026 Recognition */}
      <section id="media-innovator-awards-2026" className="gx-section-lavender py-12 sm:py-16">
        <div className="gx-container">
          <div className="gx-surface-card rounded-2xl p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="gx-plum-banner flex flex-col items-center justify-center rounded-xl p-8 text-center text-white">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-xl bg-white/15 text-white">
                    <Award className="h-9 w-9" aria-hidden="true" />
                  </span>
                  <p className="mt-4 font-heading text-xs font-bold tracking-[0.14em] text-lavender uppercase">
                    Corporate Vision News
                  </p>
                  <p className="mt-1.5 font-heading text-xl font-extrabold text-white">
                    Media Innovator Awards 2026
                  </p>
                  <p className="mt-1 text-xs text-lavender">Grexotix Edutech LLP</p>
                </div>
              </div>

              <div className="lg:col-span-8">
                <p className="font-heading text-sm font-bold tracking-[0.14em] text-teal-text uppercase">
                  Award Recognition
                </p>
                <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-charcoal sm:text-[34px]">
                  <a
                    href={AWARD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-wrap items-center gap-2.5 text-charcoal underline-offset-4 transition-colors hover:text-primary hover:underline"
                  >
                    <span>Media Innovator Awards 2026</span>
                    <ExternalLink className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
                  </a>
                </h2>
                <p className="mt-4 text-[16.5px] leading-relaxed text-charcoal-muted sm:text-[18px]">
                  <strong className="text-charcoal">Grexotix Edutech LLP</strong> is listed under the{' '}
                  <strong className="text-charcoal">Media Innovator Awards 2026</strong> winners directory published by{' '}
                  <strong className="text-charcoal">Corporate Vision News</strong>. View the official winner listing for
                  complete published details.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  <a
                    href={AWARD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gx-btn-hover inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-heading text-[15px] font-bold text-white hover:bg-primary-hover"
                  >
                    View Official Listing
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Button to="/contact-us?type=General+Enquiry" variant="outline">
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
    </div>
  );
}
