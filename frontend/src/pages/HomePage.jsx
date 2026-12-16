import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronRight,
  Database,
  Globe,
  Smartphone,
  Star,
  TrendingUp,
} from 'lucide-react';
import Seo from '../components/Seo';
import DigitalStudioHero from '../components/studio/DigitalStudioHero';
import ClientLogoCarousel from '../components/ClientLogoCarousel';
import DynamicIcon from '../components/DynamicIcon';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';
import CtaBanner from '../components/CtaBanner';
import { CLIENTS, GOOGLE_REVIEWS_SUMMARY, SITE, TESTIMONIALS } from '../data/site';
import { SERVICES_LIST } from '../data/services';
import { C2C_CATEGORIES } from '../data/campusToCorporate';
import { assetUrl } from '../utils/assetUrl';

const CORE_SERVICES = [
  'web-development',
  'mobile-apps',
  'digital-marketing',
  'branding',
  'saas-development',
  'software-development',
  'ui-ux-designing',
  'e-commerce-development',
].map((slug) => SERVICES_LIST.find((s) => s.slug === slug)).filter(Boolean);

const PLATFORM_CAPABILITIES = [
  { icon: Globe, label: 'Web, WordPress & E-Commerce' },
  { icon: Smartphone, label: 'Android, iOS & Cross-Platform Apps' },
  { icon: Database, label: 'SaaS, REST APIs & MySQL Systems' },
  { icon: TrendingUp, label: 'SEO, Meta Ads & AI Automation' },
];

const WHY_CHOOSE = [
  {
    title: 'Proven Multi-Domain Experience',
    desc: 'Founded in 2024 on 16+ years of combined leadership expertise across web engineering, digital marketing, education, and consulting.',
  },
  {
    title: 'Conversion & Outcome Focus',
    desc: 'Websites, campaigns, and software engineered to generate genuine enquiries — not decorative brochures.',
  },
  {
    title: 'Industry-Aligned Training',
    desc: 'Practical workshops, mock drives, and live project mentoring across schools, colleges, and corporate teams.',
  },
  {
    title: 'End-to-End Partnership',
    desc: 'From ideation and architecture through launch, SEO, upskilling, and long-term maintenance under one roof.',
  },
];

const ORG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Grexotix Edutech LLP',
  url: 'https://grexotix.com',
  logo: 'https://grexotix.com/images/brand/grexotix-logo-alt.png',
  email: 'info@grexotix.com',
  telephone: '+91-9345389135',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Vivekananda Nagar, Thamizhagam Road',
    addressLocality: 'Udhagamandalam',
    addressRegion: 'Tamil Nadu',
    postalCode: '643001',
    addressCountry: 'IN',
  },
};

export default function HomePage() {
  const [showAllReviews, setShowAllReviews] = useState(false);
  const visibleTestimonials = showAllReviews ? TESTIMONIALS : TESTIMONIALS.slice(0, 3);

  return (
    <>
      <Seo
        title="Grexotix Edutech LLP — Web Development, Digital Marketing, AI & Education"
        description="Grexotix Edutech LLP delivers Web Development, Mobile App Development, Digital Marketing, Graphic Design, SEO Services, AI Development, Consulting, and Education & Training."
        path="/"
        schema={ORG_SCHEMA}
      />

      {/* 1. SERVICE SHOWCASE HERO SLIDER (8 slides) */}
      <DigitalStudioHero />

      {/* 2. COMPANY INTRODUCTION */}
      <section className="bg-brand-background py-12 sm:py-14 lg:py-16">
        <div className="gx-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-border-subtle bg-white">
              <img
                src={assetUrl('/images/photos/about-team.jpg')}
                alt="Grexotix Edutech LLP technology and consulting team reviewing a live web application"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal delay={60} className="lg:col-span-6">
            <p className="font-heading text-sm font-bold tracking-[0.12em] text-brand-teal-dark uppercase">
              Who We Are
            </p>
            <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-brand-dark sm:text-[32px] lg:text-[38px]">
              Technology, Training &amp; Consulting Built for Real Impact
            </h2>
            <p className="mt-3.5 text-[15.5px] leading-relaxed text-body sm:text-[17px]">
              Headquartered in Udhagamandalam (Ooty), The Nilgiris, <strong>{SITE.legalName}</strong> partners with
              businesses, startups, schools, colleges, and entrepreneurs across India and international markets —
              delivering Web Development, Mobile App Development, Graphic Design, Digital Marketing, SEO Services, AI
              Automation, and structured Education &amp; Training.
            </p>
            <p className="mt-3 text-[15.5px] leading-relaxed text-body-muted sm:text-[17px]">
              Built on 16+ years of combined team experience, we blend practical engineering with clear business
              strategy from ideation to execution.
            </p>
            <div className="mt-6">
              <Button to="/about-us" variant="primary">
                About Grexotix
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. OUR CORE SERVICES — 8 Square / Near-Square Blocks (4 × 2 desktop grid) */}
      <section className="border-y border-border-subtle bg-brand-lavender/60 py-12 sm:py-14 lg:py-16">
        <div className="gx-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-heading text-sm font-bold tracking-[0.12em] text-brand-teal-dark uppercase">
                Our Core Services
              </p>
              <h2 className="mt-1.5 text-[26px] leading-tight font-extrabold text-brand-dark sm:text-[32px] lg:text-[38px]">
                End-to-End Digital Capabilities
              </h2>
              <p className="mt-2.5 text-[15.5px] leading-relaxed text-body-muted sm:text-[17px]">
                Every engagement focuses on clarity, speed, security, and measurable business growth.
              </p>
            </div>
            <Button to="/services" variant="outline">
              View All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_SERVICES.map((svc) => (
              <Link
                key={svc.slug}
                to={`/services/${svc.slug}`}
                className="group flex min-h-[210px] flex-col justify-between rounded-xl border border-border-subtle bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary/50 hover:shadow-[var(--shadow-card-hover)]"
              >
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-lavender text-brand-primary transition-colors group-hover:bg-brand-primary group-hover:text-white">
                    <DynamicIcon name={svc.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-[19px] font-bold text-brand-dark group-hover:text-brand-primary sm:text-[20px]">
                    {svc.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-body-muted">{svc.shortDesc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 font-heading text-xs font-bold tracking-wide text-brand-teal-dark uppercase group-hover:text-brand-primary">
                  Learn More
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TECHNOLOGY & DEVELOPMENT SOLUTIONS */}
      <section className="gx-purple-gradient py-12 text-white sm:py-14 lg:py-16">
        <div className="gx-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <p className="font-heading text-sm font-bold tracking-[0.12em] text-brand-teal-light uppercase">
              Technology &amp; Development
            </p>
            <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-white sm:text-[32px] lg:text-[38px]">
              Engineered Platforms Ready to Scale
            </h2>
            <p className="mt-3.5 text-[15.5px] leading-relaxed text-brand-lavender sm:text-[17px]">
              We architect responsive corporate websites, WooCommerce &amp; Shopify stores, custom APIs, multi-tenant SaaS
              applications, Flutter/React Native mobile apps, and practical AI workflow integrations.
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-3.5 text-[15.5px] text-white sm:grid-cols-2">
              {PLATFORM_CAPABILITIES.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3 border-b border-white/12 pb-2.5">
                  <Icon className="h-5 w-5 shrink-0 text-brand-teal-light" aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/services/it-services" variant="white">
                Explore IT Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/contact-us?type=Technology+Services" variant="outlineLight">
                Discuss a Project
              </Button>
            </div>
          </Reveal>
          <Reveal delay={60} className="lg:col-span-6">
            <img
              src={assetUrl('/images/photos/hero-corporate.jpg')}
              alt="Grexotix engineering and consulting team reviewing software architecture"
              className="aspect-[16/10] w-full rounded-xl border border-white/15 object-cover"
              loading="lazy"
            />
          </Reveal>
        </div>
      </section>

      {/* 5. EDUCATION & TRAINING — School to Corporate Teams */}
      <section className="bg-brand-background py-12 sm:py-14 lg:py-16">
        <div className="gx-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="order-2 lg:order-1 lg:col-span-6">
            <p className="font-heading text-sm font-bold tracking-[0.12em] text-brand-teal-dark uppercase">
              Education &amp; Training
            </p>
            <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-brand-dark sm:text-[32px] lg:text-[38px]">
              Holistic Skill Development From School to Corporate Teams
            </h2>
            <p className="mt-3.5 text-[15.5px] leading-relaxed text-body-muted sm:text-[17px]">
              Grexotix equips schools, students, colleges, educators, and corporate teams with structured programs
              blending academics, coding, AI literacy, emotional intelligence, communication, and leadership.
            </p>
            <div className="mt-5 space-y-2.5 border-l-2 border-brand-teal pl-4 text-[15.5px] text-brand-dark">
              <p><strong>Schools &amp; Students:</strong> Grade-wise STEM, coding, life skills &amp; leadership development.</p>
              <p><strong>Faculty Empowerment (FDP):</strong> Digital classroom tools, NEP alignment &amp; modern pedagogy.</p>
              <p><strong>Colleges &amp; Corporate Teams:</strong> Placement readiness, upskilling workshops &amp; leadership tracks.</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/schools" variant="primary">
                Schools Curriculum
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/education" variant="outline">
                Education Overview
              </Button>
            </div>
          </Reveal>
          <Reveal delay={60} className="order-1 lg:order-2 lg:col-span-6">
            <img
              src={assetUrl('/images/photos/schools-holistic.jpg')}
              alt="Educator guiding school students in a modern classroom"
              className="aspect-[16/10] w-full rounded-xl border border-border-subtle object-cover"
              loading="lazy"
            />
          </Reveal>
        </div>
      </section>

      {/* 6. CAMPUS TO CORPORATE */}
      <section className="border-y border-border-subtle bg-brand-lavender/60 py-12 sm:py-14 lg:py-16">
        <div className="gx-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <img
              src={assetUrl('/images/photos/c2c-hero-mentor.jpg')}
              alt="Trainer mentoring college students during a Campus to Corporate workshop"
              className="aspect-[4/3] w-full rounded-xl border border-border-subtle object-cover"
              loading="lazy"
            />
          </Reveal>
          <Reveal delay={60} className="lg:col-span-7">
            <p className="font-heading text-sm font-bold tracking-[0.12em] text-brand-primary uppercase">
              Flagship Program
            </p>
            <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-brand-dark sm:text-[32px] lg:text-[38px]">
              Campus to Corporate (C2C)
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-body sm:text-[17px]">
              15 practical, industry-oriented training programs organized across five focused tracks — available
              on-campus, online, or hybrid for colleges, corporates, schools, and communities.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {C2C_CATEGORIES.map((cat) => (
                <span
                  key={cat.id}
                  className="rounded-md border border-brand-primary/25 bg-white px-3.5 py-1.5 font-heading text-xs font-semibold text-brand-dark sm:text-sm"
                >
                  {cat.title}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/campus-to-corporate" variant="primary" size="lg">
                Explore All 15 Programs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/campus-to-corporate#proposal-form" variant="outline" size="lg">
                Request Proposal
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. INNOVATION LAB */}
      <section className="bg-brand-background py-12 sm:py-14 lg:py-16">
        <div className="gx-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <p className="font-heading text-sm font-bold tracking-[0.12em] text-brand-teal-dark uppercase">
              Research &amp; Development
            </p>
            <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-brand-dark sm:text-[32px] lg:text-[38px]">
              Grexotix Innovation Lab
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-body-muted sm:text-[17px]">
              Where evidence-based pedagogy meets applied emerging technology research.
            </p>
            <div className="mt-5 divide-y divide-border-subtle border-y border-border-subtle">
              <Link to="/education-research" className="group flex items-center justify-between py-4">
                <div>
                  <h3 className="text-[19px] font-bold text-brand-dark group-hover:text-brand-primary">
                    Education Research
                  </h3>
                  <p className="text-[15px] text-body-muted">
                    Curriculum design, experiential pedagogy, assessment &amp; global benchmarks.
                  </p>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-body-muted group-hover:text-brand-primary" aria-hidden="true" />
              </Link>
              <Link to="/technology-research" className="group flex items-center justify-between py-4">
                <div>
                  <h3 className="text-[19px] font-bold text-brand-dark group-hover:text-brand-primary">
                    Technology Research
                  </h3>
                  <p className="text-[15px] text-body-muted">
                    AI, SaaS, RPA automation, IoT, robotics, data science &amp; cybersecurity.
                  </p>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-body-muted group-hover:text-brand-primary" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={60} className="lg:col-span-6">
            <img
              src={assetUrl('/images/photos/innovation-lab.jpg')}
              alt="Students and researchers prototyping in Grexotix Innovation Lab"
              className="aspect-[16/10] w-full rounded-xl border border-border-subtle object-cover"
              loading="lazy"
            />
          </Reveal>
        </div>
      </section>

      {/* 8. OUR PRODUCTS (Coming Soon Banner) */}
      <section className="gx-purple-gradient py-10 text-white sm:py-12">
        <div className="gx-container flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <p className="font-heading text-xs font-bold tracking-[0.14em] text-brand-teal-light uppercase">
              Our Products · Coming Soon
            </p>
            <h2 className="mt-1.5 text-[24px] font-extrabold sm:text-[30px]">
              Innovative Digital Products Under Development
            </h2>
            <p className="mt-2 text-[15.5px] text-brand-lavender sm:text-[17px]">
              We are building digital solutions to simplify business operations, improve productivity and create better
              digital experiences.
            </p>
          </div>
          <Button to="/our-products" variant="white" size="lg">
            View Our Products
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </section>

      {/* 9. SKILL HUB (Technical / Non-Technical / Management pills removed) */}
      <section className="border-b border-border-subtle bg-brand-lavender/60 py-12 sm:py-14">
        <div className="gx-container flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-heading text-sm font-bold tracking-[0.12em] text-brand-primary uppercase">
              Grexotix Skill Hub
            </p>
            <h2 className="mt-1.5 text-[26px] leading-tight font-extrabold text-brand-dark sm:text-[32px] lg:text-[38px]">
              Industry-Ready Career Courses
            </h2>
            <p className="mt-2.5 text-[15.5px] text-body-muted sm:text-[17px]">
              Practical mentoring in Python, Web Apps, Digital Marketing, AI, Communicative English, Design Thinking,
              Agile, and Leadership.
            </p>
          </div>
          <Button to="/skill-hub" variant="primary" size="lg">
            Browse Courses
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </section>

      {/* 10. WHY CHOOSE GREXOTIX (01–04 numbers removed) */}
      <section className="bg-brand-background py-12 sm:py-14 lg:py-16">
        <div className="gx-container">
          <div className="max-w-2xl">
            <p className="font-heading text-sm font-bold tracking-[0.12em] text-brand-teal-dark uppercase">
              Why Choose Grexotix
            </p>
            <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-brand-dark sm:text-[32px] lg:text-[38px]">
              Practical Execution Over Promises
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-6 border-t border-border-subtle pt-8 md:grid-cols-2">
            {WHY_CHOOSE.map((w) => (
              <div key={w.title} className="border-b border-border-subtle pb-6">
                <h3 className="text-[20px] font-bold text-brand-dark sm:text-[22px]">{w.title}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-body-muted sm:text-[16.5px]">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. PRESTIGIOUS CLIENTS — 3 Large Logos Per Desktop Frame Carousel */}
      <section className="border-y border-border-subtle bg-brand-lavender/60 py-12 sm:py-14 lg:py-16">
        <div className="gx-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-heading text-sm font-bold tracking-[0.12em] text-brand-teal-dark uppercase">
                Our Network
              </p>
              <h2 className="mt-1.5 text-[26px] leading-tight font-extrabold text-brand-dark sm:text-[32px] lg:text-[38px]">
                Brands That Trust Grexotix
              </h2>
            </div>
            <Button to="/our-network" variant="outline" size="md">
              View Full Network
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-8">
            <ClientLogoCarousel clients={CLIENTS} label="Brands that trust Grexotix" />
          </div>
        </div>
      </section>

      {/* 12. VERIFIED CLIENT TESTIMONIALS */}
      <section className="bg-brand-background py-12 sm:py-14 lg:py-16">
        <div className="gx-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-heading text-sm font-bold tracking-[0.12em] text-brand-teal-dark uppercase">
                Verified Reviews
              </p>
              <h2 className="mt-1.5 text-[26px] leading-tight font-extrabold text-brand-dark sm:text-[32px] lg:text-[38px]">
                Trusted by People
              </h2>
            </div>
            <div className="inline-flex items-center gap-3 rounded-lg border border-border-subtle bg-white px-4 py-2.5">
              <div className="flex items-center gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-500" aria-hidden="true" />
                ))}
              </div>
              <div className="text-sm">
                <p className="font-heading font-bold text-brand-dark">
                  {GOOGLE_REVIEWS_SUMMARY.score} / {GOOGLE_REVIEWS_SUMMARY.outOf} on Google
                </p>
                <p className="text-xs text-body-muted">{GOOGLE_REVIEWS_SUMMARY.totalReviews} verified reviews</p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {visibleTestimonials.map((item) => (
              <figure
                key={item.name}
                className="flex h-full flex-col rounded-xl border border-border-subtle bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-amber-500" aria-label="5 stars">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-500" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-body-muted">{item.source}</span>
                </div>
                <blockquote className="mt-4 flex-1 text-[15.5px] leading-relaxed text-body">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-4 border-t border-border-subtle pt-3.5">
                  <p className="font-heading text-[16px] font-bold text-brand-dark">{item.name}</p>
                  <p className="text-xs text-body-muted">{item.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button variant="outline" size="md" onClick={() => setShowAllReviews((prev) => !prev)}>
              {showAllReviews ? 'Show Fewer Reviews' : 'Read More Reviews'}
            </Button>
            <Button to="/client-testimonials" variant="primary" size="md">
              Client Testimonials Page
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* 13. FINAL ENQUIRY CTA */}
      <CtaBanner
        eyebrow="Start a Conversation"
        title="Ready to Build, Market, or Upskill With Grexotix?"
        description="Connect with our team for Web & App Development, Digital Marketing, AI Automation, Consulting, or Campus to Corporate training."
        primaryLabel="Contact Grexotix"
        primaryTo="/contact-us"
        secondaryLabel="Explore Our Services"
        secondaryTo="/services"
      />
    </>
  );
}
