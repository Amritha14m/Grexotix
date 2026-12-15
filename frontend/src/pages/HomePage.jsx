import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Cpu,
  FlaskConical,
  GraduationCap,
  Layers,
  Star,
} from 'lucide-react';
import Seo from '../components/Seo';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';
import DynamicIcon from '../components/DynamicIcon';
import CtaBanner from '../components/CtaBanner';
import { CLIENTS, GOOGLE_REVIEWS_SUMMARY, SITE, TESTIMONIALS } from '../data/site';
import { SERVICES_LIST } from '../data/services';
import { BLOG_POSTS } from '../data/blog';
import { assetUrl } from '../utils/assetUrl';

const EXPERTISE = [
  {
    num: '01',
    title: 'Technology',
    description: 'Web platforms, custom software, SaaS, mobile apps, e-commerce, UI/UX, and digital marketing built for leads and scale.',
    icon: 'Code2',
    to: '/services/it-services',
  },
  {
    num: '02',
    title: 'Education',
    description: 'Holistic school curricula (Pre-KG to Grade 12), 15 Campus to Corporate programs, and 45 Skill Hub courses.',
    icon: 'GraduationCap',
    to: '/education',
  },
  {
    num: '03',
    title: 'Consulting',
    description: 'Actionable business, educational, corporate, and technology consulting turning strategy into measurable growth.',
    icon: 'Briefcase',
    to: '/consulting',
  },
  {
    num: '04',
    title: 'Research',
    description: 'Evidence-based pedagogy and emerging tech R&D across AI, SaaS, automation, IoT, robotics, and EdTech.',
    icon: 'Cpu',
    to: '/innovation-lab',
  },
];

const FEATURED_SERVICES = [
  'web-development',
  'wordpress-development',
  'e-commerce-development',
  'mobile-apps',
  'saas-development',
  'digital-marketing',
].map((slug) => SERVICES_LIST.find((s) => s.slug === slug)).filter(Boolean);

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
  const visibleTestimonials = showAllReviews ? TESTIMONIALS : TESTIMONIALS.slice(0, 6);

  return (
    <>
      <Seo
        title="Grexotix — Empowering Your Business With Technology, Training & Consulting"
        description="Grexotix Edutech LLP delivers IT & Software Services, Digital Marketing, Campus to Corporate Training, Skill Hub courses, Consulting, and Innovation Lab R&D across India and 8+ countries."
        path="/"
        schema={ORG_SCHEMA}
      />

      {/* 1. HERO */}
      <section className="gx-hero-surface relative overflow-hidden text-white">
        <div className="gx-grid-dots pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="gx-container relative grid grid-cols-1 items-center gap-10 py-14 sm:py-18 lg:grid-cols-12 lg:gap-12 lg:py-22">
          <div className="lg:col-span-6">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-cyan uppercase">
              Technology · Education · Consulting · R&amp;D
            </p>
            <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[46px]">
              Empowering Your Business With{' '}
              <span className="text-cyan">Technology, Training &amp; Consulting</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-[17px]">
              Web Designing, SaaS, Mobile Apps, Digital Marketing, Campus to Corporate Training, Skill Development,
              and Innovation Research — helping organizations and learners thrive in a digital-first world.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button to="/get-a-quote" variant="primary" size="lg">
                Get a Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/services" variant="outlineLight" size="lg">
                Explore Our Services
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs font-medium text-slate-300 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                {GOOGLE_REVIEWS_SUMMARY.score}/5 Google Rating ({GOOGLE_REVIEWS_SUMMARY.totalReviews} Reviews)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-cyan" aria-hidden="true" />
                Serving 8+ Countries
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-navy-deep shadow-2xl">
                <img
                  src={assetUrl('/images/photos/hero-corporate.jpg')}
                  alt="Grexotix technology and consulting specialists collaborating around laptops in a modern office"
                  className="aspect-[16/10] w-full object-cover object-center"
                  loading="eager"
                />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3 sm:absolute sm:-bottom-5 sm:left-5 sm:right-5 sm:mt-0">
                {[
                  ['180+', 'Projects Delivered'],
                  ['500+', 'Students Trained'],
                  ['16+ Yrs', 'Team Expertise'],
                ].map(([val, lbl]) => (
                  <div
                    key={lbl}
                    className="rounded-xl border border-border-subtle bg-white px-3 py-2.5 text-center shadow-lg sm:px-4 sm:py-3"
                  >
                    <p className="font-heading text-lg font-extrabold text-navy sm:text-xl">{val}</p>
                    <p className="text-[11px] font-medium text-body-muted sm:text-xs">{lbl}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT GREXOTIX */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="gx-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-border-subtle shadow-[var(--shadow-card)]">
              <img
                src={assetUrl('/images/photos/about-team.jpg')}
                alt="Grexotix Edutech LLP multidisciplinary team collaborating around a project whiteboard"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.14em] text-brand-blue uppercase">About Grexotix</p>
            <h2 className="mt-2.5 text-2xl font-extrabold text-navy sm:text-3xl lg:text-4xl">
              Blending Technology, Creativity &amp; Education for Real Growth
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-body">
              Headquartered in Udhagamandalam (Ooty), The Nilgiris, Tamil Nadu, <strong>{SITE.legalName}</strong> is a
              modern IT and Edutech organization serving startups, SMEs, enterprises, schools, colleges, and individual
              learners across India and 8+ countries — including the UK, USA, New Zealand, Australia, Rwanda, Sri Lanka,
              Oman, and Dubai.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-body-muted">
              Founded in 2024 on over 16 years of combined leadership expertise in web engineering, digital marketing,
              training, cybersecurity, and consulting, we partner end-to-end — from ideation to execution and scale.
            </p>
            <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm font-medium text-navy sm:grid-cols-2">
              {[
                'Web, Mobile, SaaS & Software Systems',
                'Campus & Corporate Skill Development',
                'ROI-Driven Digital Marketing & SEO',
                'Business, Education & Tech Consulting',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-dark" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/about-us" variant="navy">
                More About Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/our-network" variant="outline">
                Our Global Network
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. OUR EXPERTISE */}
      <section className="border-y border-border-subtle bg-surface-light py-16 sm:py-20">
        <div className="gx-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.14em] text-brand-blue uppercase">Core Pillars</p>
            <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl lg:text-4xl">Our Expertise</h2>
            <p className="mt-3 text-[15px] text-body-muted">
              Four integrated practices engineered to move businesses, institutions, and learners forward.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EXPERTISE.map((pillar, idx) => (
              <Reveal key={pillar.num} delay={idx * 60}>
                <Link
                  to={pillar.to}
                  className="group flex h-full flex-col rounded-xl border border-border-subtle bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:border-cyan/60 hover:shadow-[var(--shadow-card-hover)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-cyan transition-colors group-hover:bg-cyan group-hover:text-navy-deep">
                      <DynamicIcon name={pillar.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-heading text-2xl font-extrabold text-slate-200 transition-colors group-hover:text-cyan/60">
                      {pillar.num}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-navy group-hover:text-brand-blue">{pillar.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-body-muted">{pillar.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue">
                    Know More
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR SERVICES */}
      <section className="bg-white py-16 sm:py-20">
        <div className="gx-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-bold tracking-[0.14em] text-brand-blue uppercase">Technology Services</p>
              <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl lg:text-4xl">
                Digital Solutions Built for Leads &amp; Scale
              </h2>
            </div>
            <Button to="/services" variant="outline" size="sm">
              View All 13 Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_SERVICES.map((svc, idx) => (
              <Reveal key={svc.slug} delay={idx * 45}>
                <Link
                  to={`/services/${svc.slug}`}
                  className="group flex h-full flex-col rounded-xl border border-border-subtle bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-[var(--shadow-card-hover)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-surface-muted text-brand-blue transition-colors group-hover:bg-navy group-hover:text-cyan">
                      <DynamicIcon name={svc.icon} className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-surface-light px-2.5 py-1 text-[11px] font-semibold text-body-muted">
                      {svc.category}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-navy group-hover:text-brand-blue">{svc.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-body-muted">{svc.shortDesc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue">
                    Explore Service
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EDUCATION & TRAINING + 6. CAMPUS TO CORPORATE INTRO */}
      <section className="gx-hero-surface relative overflow-hidden py-16 text-white sm:py-20">
        <div className="gx-grid-dots pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />
        <div className="gx-container relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.14em] text-cyan uppercase">
              Flagship Education &amp; Training Initiative
            </p>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Campus to <span className="text-cyan">Corporate</span> (C2C)
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-200">
              Bridging education, skills, and industry through 15 structured training programs across Career &amp;
              Employability, Corporate Upskilling, Digital &amp; AI Skills, Entrepreneurship, and Community Empowerment.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                ['15', 'Training Programs'],
                ['5', 'Focused Tracks'],
                ['3 Modes', 'Offline · Online · Hybrid'],
              ].map(([big, sub]) => (
                <div key={sub} className="rounded-xl border border-white/15 bg-white/5 p-3.5">
                  <p className="font-heading text-xl font-extrabold text-cyan">{big}</p>
                  <p className="mt-0.5 text-xs text-slate-300">{sub}</p>
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/campus-to-corporate" variant="cyan" size="lg">
                Explore Campus to Corporate
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/schools" variant="outlineLight" size="lg">
                Schools Curriculum (Pre-KG–12)
              </Button>
            </div>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
              <img
                src={assetUrl('/images/photos/c2c-hero-mentor.jpg')}
                alt="Corporate mentor guiding college students during a Campus to Corporate session"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. SKILL HUB & 8. INNOVATION LAB */}
      <section className="bg-surface-light py-16 sm:py-20">
        <div className="gx-container grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Skill Hub */}
          <Reveal className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-white p-7 shadow-[var(--shadow-card)] sm:p-9">
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-orange-50 text-orange-cta">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-4 text-xs font-bold tracking-[0.14em] text-orange-cta uppercase">Grexotix Skill Hub</p>
              <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">
                45 Industry-Ready Courses
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-body-muted sm:text-[15px]">
                Hands-on mentoring with real-life projects spanning web development, Python, AI &amp; automation,
                cybersecurity, digital marketing, communicative English, design thinking, and management.
              </p>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                {[
                  ['15', 'Technical'],
                  ['15', 'Non-Technical'],
                  ['15', 'Management'],
                ].map(([n, label]) => (
                  <div key={label} className="rounded-lg border border-border-subtle bg-surface-light py-3">
                    <p className="font-heading text-lg font-extrabold text-navy">{n}</p>
                    <p className="text-xs text-body-muted">{label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/skill-hub" variant="primary">
                Browse Skill Hub
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/internship" variant="outline">
                Internship Tracks
              </Button>
            </div>
          </Reveal>

          {/* Innovation Lab */}
          <Reveal delay={80} className="flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-[var(--shadow-card)]">
            <img
              src={assetUrl('/images/photos/innovation-lab.jpg')}
              alt="Students and researchers prototyping in the Grexotix Innovation Lab"
              className="aspect-[16/8.5] w-full object-cover"
              loading="lazy"
            />
            <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-brand-blue uppercase">
                  <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                  Grexotix Innovation Lab
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-navy">
                  Education &amp; Technology R&amp;D
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-body-muted sm:text-[15px]">
                  6 Education Research tracks redefining Pre-KG–12 learning plus 15 Technology Research domains covering
                  AI, SaaS, RPA automation, IoT, robotics, data science, cybersecurity, and AR/VR.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button to="/innovation-lab" variant="navy">
                  Explore Innovation Lab
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/technology-research" variant="outline">
                  Tech Research
                </Button>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Schools Highlight Strip */}
        <div className="gx-container mt-6">
          <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-border-subtle bg-navy px-6 py-5 text-white sm:flex-row sm:items-center sm:px-8">
            <div className="flex items-start gap-3.5 sm:items-center">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan/15 text-cyan">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-base font-bold sm:text-lg">Grexotix School Revolution Curriculum</p>
                <p className="text-xs text-slate-300 sm:text-sm">
                  Holistic learning from Pre-KG to Grade 12 blending academics, coding, AI basics, life skills &amp; leadership.
                </p>
              </div>
            </div>
            <Button to="/schools" variant="cyan" size="sm">
              Explore Schools
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* 9. OUR IMPACT (VERIFIED STATS ONLY) */}
      <section className="border-y border-border-subtle bg-white py-14 sm:py-16">
        <div className="gx-container">
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.14em] text-brand-blue uppercase">Verified Achievements</p>
            <h2 className="mt-1.5 text-2xl font-extrabold text-navy sm:text-3xl">Our Impact</h2>
          </div>
          <div className="mt-9 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {SITE.stats.map((stat, idx) => (
              <Reveal
                key={stat.label}
                delay={idx * 50}
                className="rounded-xl border border-border-subtle bg-surface-light p-6 text-center"
              >
                <p className="font-heading text-3xl font-extrabold text-navy sm:text-4xl">{stat.value}</p>
                <p className="mt-1.5 text-sm font-bold text-brand-blue">{stat.label}</p>
                <p className="mt-1 text-xs leading-snug text-body-muted">{stat.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. BRANDS THAT TRUST US */}
      <section className="bg-surface-light py-16 sm:py-20">
        <div className="gx-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.14em] text-brand-blue uppercase">Trusted Collaborations</p>
            <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">Brands That Trust Us</h2>
            <p className="mt-2.5 text-sm text-body-muted">
              Businesses, educational institutes, foundations, and hospitality brands partnering with Grexotix.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {CLIENTS.slice(0, 18).map((client) => (
              <div
                key={client.name}
                title={client.name}
                className="flex h-22 items-center justify-center rounded-xl border border-border-subtle bg-white p-3.5 transition-all hover:border-cyan/60 hover:shadow-sm"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className="max-h-14 max-w-full object-contain opacity-90 transition-opacity hover:opacity-100"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
          <div className="mt-7 text-center">
            <Button to="/our-network" variant="outline" size="sm">
              View All {CLIENTS.length} Clients &amp; Associate Partners
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* 11. GENUINE TESTIMONIALS */}
      <section className="bg-white py-16 sm:py-20">
        <div className="gx-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-brand-blue uppercase">Client &amp; Learner Voices</p>
              <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">Trusted by People</h2>
            </div>
            <div className="inline-flex items-center gap-3 rounded-xl border border-border-subtle bg-surface-light px-4 py-2.5">
              <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400" aria-hidden="true" />
                ))}
              </div>
              <div className="text-xs">
                <p className="font-bold text-navy">{GOOGLE_REVIEWS_SUMMARY.score} / {GOOGLE_REVIEWS_SUMMARY.outOf} on Google</p>
                <p className="text-body-muted">{GOOGLE_REVIEWS_SUMMARY.totalReviews} verified reviews</p>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleTestimonials.map((item) => (
              <figure
                key={item.name}
                className="flex h-full flex-col rounded-xl border border-border-subtle bg-white p-6 shadow-[var(--shadow-card)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 stars">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-body-muted">{item.source}</span>
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-body">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-cyan">
                    {item.name
                      .split(' ')
                      .slice(0, 2)
                      .map((w) => w[0])
                      .join('')}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-navy">{item.name}</p>
                    <p className="text-xs text-body-muted">{item.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Button variant="outline" size="sm" onClick={() => setShowAllReviews((prev) => !prev)}>
              {showAllReviews ? 'Show Fewer Reviews' : `Read All ${TESTIMONIALS.length} Featured Reviews`}
            </Button>
          </div>
        </div>
      </section>

      {/* 12. LATEST INSIGHTS */}
      <section className="border-t border-border-subtle bg-surface-light py-16 sm:py-20">
        <div className="gx-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-brand-blue uppercase">Insights &amp; Articles</p>
              <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">Latest from Our Blog</h2>
            </div>
            <Button to="/blog" variant="outline" size="sm">
              View All Articles
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-white shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-103"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-3 text-xs text-body-muted">
                    <span className="rounded bg-cyan/15 px-2 py-0.5 font-semibold text-navy">{post.category}</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {post.date}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-bold leading-snug text-navy group-hover:text-brand-blue">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-body-muted">{post.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue">
                    Read Article
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FINAL ENQUIRY CTA */}
      <CtaBanner
        eyebrow="Start a Conversation"
        title="Ready to Build, Upskill, or Scale With Grexotix?"
        description="Whether you need a high-converting digital platform, a Campus to Corporate training partner, or strategic consulting, our team is ready to prepare a tailored proposal."
        primaryLabel="Get a Quote"
        primaryTo="/get-a-quote"
        secondaryLabel="Contact Our Team"
        secondaryTo="/contact-us"
      />
    </>
  );
}
