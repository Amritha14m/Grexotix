import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Layers,
  MessageSquareQuote,
  Star,
} from 'lucide-react';
import Seo from '../components/Seo';
import DigitalStudioHero from '../components/studio/DigitalStudioHero';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';
import CtaBanner from '../components/CtaBanner';
import { TechBrandLogo } from '../components/BrandIcons';
import { CLIENTS, GOOGLE_REVIEWS_SUMMARY, OUR_ASSOCIATES, SITE, TECH_ECOSYSTEM, TESTIMONIALS } from '../data/site';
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

const WHY_CHOOSE = [
  {
    num: '01',
    title: 'Proven Multi-Domain Experience',
    desc: 'Founded in 2024 on 16+ years of combined leadership expertise across web engineering, digital marketing, education, and consulting.',
  },
  {
    num: '02',
    title: 'Conversion & Outcome Focus',
    desc: 'Websites, campaigns, and software engineered to generate genuine enquiries — not decorative brochures.',
  },
  {
    num: '03',
    title: 'Industry-Aligned Training',
    desc: 'Practical workshops, mock drives, and live project mentoring across schools, colleges, and corporate teams.',
  },
  {
    num: '04',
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

      {/* 1. 3D CINEMATIC DIGITAL STUDIO HERO */}
      <DigitalStudioHero />

      {/* 2. COMPANY INTRODUCTION */}
      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="gx-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-border-subtle">
              <img
                src={assetUrl('/images/photos/about-team.jpg')}
                alt="Grexotix Edutech LLP technology and consulting team reviewing a live web application"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal delay={60} className="lg:col-span-6">
            <p className="text-sm font-bold tracking-[0.14em] text-brand-blue uppercase">Who We Are</p>
            <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-navy sm:text-[32px] lg:text-[38px]">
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
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/about-us" variant="navy">
                About Grexotix
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/consulting" variant="outline">
                Consulting Practice
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. OUR CORE SERVICES — Editorial Split Index */}
      <section className="border-y border-border-subtle bg-surface-light py-12 sm:py-14 lg:py-16">
        <div className="gx-container grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-bold tracking-[0.14em] text-brand-blue uppercase">Our Core Services</p>
            <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-navy sm:text-[32px] lg:text-[38px]">
              End-to-End Digital Capabilities
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-body-muted sm:text-[17px]">
              Every engagement focuses on clarity, speed, security, and measurable business growth — never bloated
              templates.
            </p>
            <div className="mt-6">
              <Button to="/services" variant="primary">
                View All Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="gx-glass-light divide-y divide-border-subtle overflow-hidden rounded-2xl lg:col-span-8">
            {CORE_SERVICES.map((svc, idx) => (
              <Link
                key={svc.slug}
                to={`/services/${svc.slug}`}
                className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-surface-light sm:px-6"
              >
                <div className="flex items-start gap-4 sm:items-center">
                  <span className="font-mono text-sm font-bold text-cyan-dark">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-[19px] font-bold text-navy group-hover:text-brand-blue sm:text-[21px]">
                      {svc.title}
                    </h3>
                    <p className="mt-0.5 text-[15px] text-body-muted">{svc.shortDesc}</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-blue"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TECHNOLOGY & DEVELOPMENT SOLUTIONS */}
      <section className="gx-purple-gradient py-12 text-white sm:py-14 lg:py-16">
        <div className="gx-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <p className="text-sm font-bold tracking-[0.14em] text-cyan uppercase">Technology &amp; Development</p>
            <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-white sm:text-[32px] lg:text-[38px]">
              Engineered Platforms Ready to Scale
            </h2>
            <p className="mt-3.5 text-[15.5px] leading-relaxed text-slate-200 sm:text-[17px]">
              We architect responsive corporate websites, WooCommerce &amp; Shopify stores, custom APIs, multi-tenant SaaS
              applications, Flutter/React Native mobile apps, and practical AI workflow integrations.
            </p>
            <ul className="mt-5 grid grid-cols-1 gap-2.5 text-[15.5px] text-slate-100 sm:grid-cols-2">
              {[
                'Web, WordPress & E-Commerce',
                'Android, iOS & Cross-Platform Apps',
                'SaaS, REST APIs & MySQL Systems',
                'SEO, Meta Ads & AI Automation',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/services/it-services" variant="cyan">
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
              className="aspect-[16/10] w-full rounded-2xl border border-white/15 object-cover"
              loading="lazy"
            />
          </Reveal>
        </div>
      </section>

      {/* 5. EDUCATION & TRAINING */}
      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="gx-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="order-2 lg:order-1 lg:col-span-6">
            <p className="text-sm font-bold tracking-[0.14em] text-brand-blue uppercase">Education &amp; Training</p>
            <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-navy sm:text-[32px] lg:text-[38px]">
              Holistic Skill Development From Pre-KG to Corporate Teams
            </h2>
            <p className="mt-3.5 text-[15.5px] leading-relaxed text-body-muted sm:text-[17px]">
              Grexotix equips schools, colleges, educators, and working teams with structured programs blending academics,
              coding, AI literacy, emotional intelligence, communication, and leadership.
            </p>
            <div className="mt-5 space-y-2.5 border-l-2 border-cyan pl-4 text-[15.5px] text-navy">
              <p><strong>Schools (Pre-KG to Grade 12):</strong> Grade-wise STEM, coding, life skills &amp; leadership.</p>
              <p><strong>Faculty Empowerment (FDP):</strong> Digital classroom tools, NEP alignment &amp; pedagogy.</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/schools" variant="navy">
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
              alt="Educator guiding young school students in a modern classroom"
              className="aspect-[16/10] w-full rounded-2xl border border-border-subtle object-cover"
              loading="lazy"
            />
          </Reveal>
        </div>
      </section>

      {/* 6. CAMPUS TO CORPORATE */}
      <section className="border-y border-border-subtle bg-surface-light py-12 sm:py-14 lg:py-16">
        <div className="gx-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <img
              src={assetUrl('/images/photos/c2c-hero-mentor.jpg')}
              alt="Trainer mentoring college students during a Campus to Corporate workshop"
              className="aspect-[4/3] w-full rounded-2xl border border-border-subtle object-cover"
              loading="lazy"
            />
          </Reveal>
          <Reveal delay={60} className="lg:col-span-7">
            <p className="text-sm font-bold tracking-[0.14em] text-orange-cta uppercase">Flagship Program</p>
            <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-navy sm:text-[32px] lg:text-[38px]">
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
                  className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold ${cat.badgeClass}`}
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
      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="gx-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <p className="text-sm font-bold tracking-[0.14em] text-brand-blue uppercase">Research &amp; Development</p>
            <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-navy sm:text-[32px] lg:text-[38px]">
              Grexotix Innovation Lab
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-body-muted sm:text-[17px]">
              Where evidence-based pedagogy meets applied emerging technology research.
            </p>
            <div className="mt-5 divide-y divide-border-subtle border-y border-border-subtle">
              <Link to="/education-research" className="group flex items-center justify-between py-4">
                <div>
                  <h3 className="text-[19px] font-bold text-navy group-hover:text-brand-blue">Education Research</h3>
                  <p className="text-[15px] text-body-muted">Curriculum design, experiential pedagogy, assessment &amp; global benchmarks.</p>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-slate-400 group-hover:text-brand-blue" aria-hidden="true" />
              </Link>
              <Link to="/technology-research" className="group flex items-center justify-between py-4">
                <div>
                  <h3 className="text-[19px] font-bold text-navy group-hover:text-brand-blue">Technology Research</h3>
                  <p className="text-[15px] text-body-muted">AI, SaaS, RPA automation, IoT, robotics, data science, cybersecurity &amp; AR/VR.</p>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-slate-400 group-hover:text-brand-blue" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={60} className="lg:col-span-6">
            <img
              src={assetUrl('/images/photos/innovation-lab.jpg')}
              alt="Students and researchers prototyping in Grexotix Innovation Lab"
              className="aspect-[16/10] w-full rounded-2xl border border-border-subtle object-cover"
              loading="lazy"
            />
          </Reveal>
        </div>
      </section>

      {/* 8. OUR PRODUCTS (Coming Soon Banner — NO invented products) */}
      <section className="gx-purple-gradient py-10 text-white sm:py-12">
        <div className="gx-container flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.16em] text-cyan uppercase">Our Products · Coming Soon</p>
            <h2 className="mt-1.5 text-[24px] font-extrabold sm:text-[30px]">
              Innovative Digital Products Under Development
            </h2>
            <p className="mt-2 text-[15.5px] text-slate-200 sm:text-[17px]">
              We are building digital solutions to simplify business operations, improve productivity and create better
              digital experiences.
            </p>
          </div>
          <Button to="/our-products" variant="cyan" size="lg">
            View Our Products
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </section>

      {/* 9. SKILL HUB */}
      <section className="bg-surface-light py-12 sm:py-14">
        <div className="gx-container flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-[0.14em] text-orange-cta uppercase">Grexotix Skill Hub</p>
            <h2 className="mt-1.5 text-[26px] leading-tight font-extrabold text-navy sm:text-[32px] lg:text-[38px]">
              Industry-Ready Career Courses
            </h2>
            <p className="mt-2.5 text-[15.5px] text-body-muted sm:text-[17px]">
              Practical mentoring in Python, Web Apps, Digital Marketing, AI, Communicative English, Design Thinking,
              Agile, and Leadership.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            {['Technical', 'Non-Technical', 'Management'].map((label) => (
              <span key={label} className="gx-glass-light rounded-xl px-4 py-2.5 text-sm font-bold text-navy">
                {label}
              </span>
            ))}
            <Button to="/skill-hub" variant="primary" size="lg">
              Browse Courses
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* 9B. ACHIEVEMENT, VSR & TESTIMONIALS QUICK ACCESS */}
      <section className="border-t border-border-subtle bg-white py-10 sm:py-12">
        <div className="gx-container grid grid-cols-1 gap-4 md:grid-cols-3">
          <Link
            to="/our-achievement"
            className="gx-glass-light group flex items-start gap-4 rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:border-cyan/60 hover:shadow-[var(--shadow-card-hover)]"
          >
            <span className="gx-purple-gradient inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-cyan">
              <Award className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-lg font-extrabold text-navy group-hover:text-brand-blue">Our Achievement</h3>
              <p className="mt-1 text-sm text-body-muted">Milestones &amp; Media Innovator Awards 2026 showcase.</p>
            </div>
          </Link>
          <Link
            to="/vsr"
            className="gx-glass-light group flex items-start gap-4 rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:border-cyan/60 hover:shadow-[var(--shadow-card-hover)]"
          >
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan/15 text-navy">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-lg font-extrabold text-navy group-hover:text-brand-blue">VSR</h3>
              <p className="mt-1 text-sm text-body-muted">Dedicated VSR information and updates section.</p>
            </div>
          </Link>
          <Link
            to="/client-testimonials"
            className="gx-glass-light group flex items-start gap-4 rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:border-cyan/60 hover:shadow-[var(--shadow-card-hover)]"
          >
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-cta/12 text-orange-cta">
              <MessageSquareQuote className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-lg font-extrabold text-navy group-hover:text-brand-blue">Client Testimonials</h3>
              <p className="mt-1 text-sm text-body-muted">Read verified reviews from learners &amp; clients.</p>
            </div>
          </Link>
        </div>
      </section>

      {/* 10. WHY CHOOSE GREXOTIX — Clean Numbered Editorial Rows */}
      <section className="border-t border-border-subtle bg-white py-12 sm:py-14 lg:py-16">
        <div className="gx-container">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-[0.14em] text-brand-blue uppercase">Why Choose Grexotix</p>
            <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-navy sm:text-[32px] lg:text-[38px]">
              Practical Execution Over Promises
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-6 border-t border-border-subtle pt-8 md:grid-cols-2">
            {WHY_CHOOSE.map((w) => (
              <div key={w.num} className="flex items-start gap-4 border-b border-slate-100 pb-6">
                <span className="font-heading text-2xl font-extrabold text-cyan-dark sm:text-3xl">{w.num}</span>
                <div>
                  <h3 className="text-[20px] font-bold text-navy sm:text-[22px]">{w.title}</h3>
                  <p className="mt-1.5 text-[15.5px] leading-relaxed text-body-muted sm:text-[16.5px]">{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. OUR NETWORK */}
      <section className="border-t border-border-subtle bg-surface-light py-12 sm:py-14 lg:py-16">
        <div className="gx-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold tracking-[0.14em] text-brand-blue uppercase">Our Network</p>
              <h2 className="mt-1.5 text-[26px] leading-tight font-extrabold text-navy sm:text-[32px] lg:text-[38px]">
                Brands &amp; Our Associates
              </h2>
            </div>
            <Button to="/our-network" variant="outline" size="md">
              View Full Network
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6">
            {CLIENTS.map((client) => (
              <div
                key={client.name}
                title={client.name}
                className="flex h-20 items-center justify-center rounded-xl border border-border-subtle bg-white p-3 transition-shadow hover:shadow-sm"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className="max-h-12 max-w-full object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border-subtle pt-5 text-sm">
            <span className="text-xs font-bold tracking-wider text-navy uppercase">Our Associates:</span>
            {OUR_ASSOCIATES.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-body-muted transition-colors hover:text-brand-blue"
              >
                {p.name}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-border-subtle pt-5">
            <span className="text-xs font-bold tracking-wider text-navy uppercase">Platforms We Build With:</span>
            {TECH_ECOSYSTEM.map((tech) => (
              <div key={tech.name} title={tech.relationship} className="opacity-90 transition-opacity hover:opacity-100">
                <TechBrandLogo brand={tech.name} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. VERIFIED CLIENT TESTIMONIALS */}
      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="gx-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold tracking-[0.14em] text-brand-blue uppercase">Verified Reviews</p>
              <h2 className="mt-1.5 text-[26px] leading-tight font-extrabold text-navy sm:text-[32px] lg:text-[38px]">
                Trusted by People
              </h2>
            </div>
            <div className="inline-flex items-center gap-3 rounded-xl border border-border-subtle bg-surface-light px-4 py-2.5">
              <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400" aria-hidden="true" />
                ))}
              </div>
              <div className="text-sm">
                <p className="font-bold text-navy">{GOOGLE_REVIEWS_SUMMARY.score} / {GOOGLE_REVIEWS_SUMMARY.outOf} on Google</p>
                <p className="text-xs text-body-muted">{GOOGLE_REVIEWS_SUMMARY.totalReviews} verified reviews</p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {visibleTestimonials.map((item) => (
              <figure
                key={item.name}
                className="flex h-full flex-col rounded-xl border border-border-subtle bg-surface-light/60 p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 stars">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-body-muted">{item.source}</span>
                </div>
                <blockquote className="mt-4 flex-1 text-[15.5px] leading-relaxed text-body">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-4 border-t border-border-subtle pt-3.5">
                  <p className="text-[16px] font-bold text-navy">{item.name}</p>
                  <p className="text-xs text-body-muted">{item.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button variant="outline" size="md" onClick={() => setShowAllReviews((prev) => !prev)}>
              {showAllReviews ? 'Show Fewer Reviews' : 'Read More Reviews'}
            </Button>
            <Button to="/client-testimonials" variant="navy" size="md">
              Client Testimonials Page
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* 13. FINAL ENQUIRY CTA */}
      <CtaBanner
        surface="purple"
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
