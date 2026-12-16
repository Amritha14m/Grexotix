import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, GraduationCap, Server } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import CtaBanner from '../components/CtaBanner';

const SERVICE_CATEGORIES = [
  {
    title: 'IT Services',
    desc: 'Comprehensive web, WordPress, e-commerce, mobile apps, SaaS, UI/UX design, branding, digital marketing, and software engineering solutions.',
    icon: Server,
    to: '/services/it-services',
  },
  {
    title: 'Education & Training',
    desc: 'Structured school skill development, Campus to Corporate (C2C) placement programs, faculty empowerment, and Skill Hub career courses.',
    icon: GraduationCap,
    to: '/education',
  },
  {
    title: 'Consulting',
    desc: 'Strategic business, educational, corporate, and technology consulting turning growth objectives into practical execution roadmaps.',
    icon: Briefcase,
    to: '/consulting',
  },
];

export default function ServicesPage() {
  return (
    <>
      <Seo
        title="Services — IT Services, Education & Training & Consulting"
        description="Explore Grexotix primary service pillars: IT Services, Education & Training, and Strategic Consulting."
        path="/services"
      />
      <PageHero
        eyebrow="Our Services"
        title="Three Core Pillars of"
        highlight="Impact & Growth"
        description="Technology delivery, structured education & training, and strategic consulting tailored for businesses, institutions, and learners."
        breadcrumbs={[{ label: 'Services' }]}
        actions={
          <Button to="/contact-us" variant="primary" size="lg">
            Discuss Your Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        }
      />

      {/* Primary 3 Service Category Cards */}
      <section className="bg-brand-background py-12 sm:py-16 lg:py-20">
        <div className="gx-container grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {SERVICE_CATEGORIES.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-brand-lavender/70 p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary/50 hover:bg-white hover:shadow-[var(--shadow-card-hover)]"
              >
                <div>
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-brand-primary text-white">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h2 className="mt-6 text-[24px] font-extrabold text-brand-dark sm:text-[26px]">
                    {category.title}
                  </h2>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-body-muted">
                    {category.desc}
                  </p>
                </div>

                <div className="mt-8">
                  <Link
                    to={category.to}
                    className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-5 py-2.5 font-heading text-sm font-bold text-white transition-colors hover:bg-brand-primary-hover"
                  >
                    Explore More
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBanner
        title="Not Sure Which Service Fits Your Goal?"
        description="Share your objective with our team — we'll recommend the right architecture, training track, or roadmap."
      />
    </>
  );
}
