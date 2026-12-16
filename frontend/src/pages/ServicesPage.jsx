import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, ChevronRight, GraduationCap, Server } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import DynamicIcon from '../components/DynamicIcon';
import CtaBanner from '../components/CtaBanner';
import { SERVICES_LIST } from '../data/services';

const PILLARS = [
  {
    title: 'Our Technology & Digital Services',
    desc: 'Comprehensive web, mobile, SaaS, e-commerce, UI/UX, branding, digital marketing, and IT security solutions built for conversion and scale.',
    icon: Server,
    to: '/services/it-services',
  },
  {
    title: 'Education & Training',
    desc: 'Industry-leading K-12 Skill Development (Pre-KG–12), Campus to Corporate tracks, and Skill Hub courses built around practical outcomes.',
    icon: GraduationCap,
    to: '/education',
  },
  {
    title: 'Strategic Consulting',
    desc: 'Business, educational, corporate, and technology consulting turning complex growth challenges into measurable roadmaps.',
    icon: Briefcase,
    to: '/consulting',
  },
];

export default function ServicesPage() {
  return (
    <>
      <Seo
        title="Services — Technology, Digital Marketing, Education & Consulting"
        description="Explore Grexotix Technology & Digital Services alongside Education & Training and Strategic Consulting."
        path="/services"
      />
      <PageHero
        eyebrow="Our Core Services"
        title="Technology, Training &"
        highlight="Consulting Solutions"
        description="End-to-end digital systems and growth capabilities engineered for businesses, startups, schools, colleges, and enterprises."
        breadcrumbs={[{ label: 'Services' }]}
        actions={
          <Button to="/contact-us" variant="primary" size="lg">
            Discuss Your Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        }
      />

      <section className="bg-white py-11 sm:py-14">
        <div className="gx-container grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((p) => {
            const Icon = p.icon;
            return (
              <Link
                key={p.title}
                to={p.to}
                className="group rounded-2xl border border-border-subtle bg-surface-light p-7 transition-all hover:-translate-y-1 hover:border-cyan/60 hover:bg-white hover:shadow-[var(--shadow-card-hover)]"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-cyan group-hover:bg-cyan group-hover:text-navy-deep">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-xl font-extrabold text-navy group-hover:text-brand-blue">{p.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-body-muted">{p.desc}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue">
                  Explore
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="border-t border-border-subtle bg-surface-light py-12 sm:py-14">
        <div className="gx-container">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.14em] text-brand-blue uppercase">Full Technology Suite</p>
            <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-navy sm:text-[34px]">Our Technology &amp; Digital Services</h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES_LIST.map((svc) => (
              <Link
                key={svc.slug}
                to={`/services/${svc.slug}`}
                className="group flex flex-col rounded-xl border border-border-subtle bg-white p-6 shadow-[var(--shadow-card)] transition-all hover:-translate-y-0.5 hover:border-brand-blue/40 hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-surface-muted text-brand-blue group-hover:bg-navy group-hover:text-cyan">
                    <DynamicIcon name={svc.icon} className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-surface-light px-2.5 py-1 text-[11px] font-semibold text-body-muted">
                    {svc.category}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-navy group-hover:text-brand-blue">{svc.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-body-muted">{svc.shortDesc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue">
                  Learn More
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Not Sure Which Service Fits Your Goal?"
        description="Share your objective with our team — we'll recommend the right architecture, scope, and roadmap."
      />
    </>
  );
}
