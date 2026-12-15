import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronRight,
  FileText,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Workflow,
} from 'lucide-react';
import Seo from '../components/Seo';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';
import DynamicIcon from '../components/DynamicIcon';
import ProgramQuickModal from '../components/ProgramQuickModal';
import TrainingEnquiryForm from '../components/TrainingEnquiryForm';
import CtaBanner from '../components/CtaBanner';
import { assetUrl } from '../utils/assetUrl';
import {
  C2C_AUDIENCES,
  C2C_BENEFITS,
  C2C_CATEGORIES,
  C2C_FORMATS,
  C2C_PROCESS_STEPS,
  C2C_PROGRAMS,
  getC2CCategoryById,
} from '../data/campusToCorporate';

const AUDIENCE_STYLES = {
  blue: 'bg-blue-50 text-[#168BC5] border-blue-100',
  cyan: 'bg-cyan-50 text-[#0099B3] border-cyan-100',
  emerald: 'bg-emerald-50 text-[#0E9F6E] border-emerald-100',
  orange: 'bg-orange-50 text-[#F47721] border-orange-100',
};

const PLACEMENT_CHECKLIST = [
  { title: 'Aptitude & Logical Reasoning', desc: 'Quantitative, analytical, and verbal mastery with timed practice sets.' },
  { title: 'Group Discussions', desc: 'Structured participation, leadership cues, and evaluated mock GD panels.' },
  { title: 'Interview Preparation', desc: 'Behavioral HR answers, technical fundamentals, and real mock panels.' },
  { title: 'Resume Building', desc: 'ATS-friendly CV structuring tailored for campus and off-campus drives.' },
  { title: 'Soft Skills & Presence', desc: 'Communication clarity, grooming, body language, and workplace etiquette.' },
];

const CAREER_READINESS_PILLARS = [
  {
    icon: MessageSquare,
    title: 'Communication & Soft Skills',
    desc: 'Confident spoken English, active listening, teamwork, and clear presentation delivery.',
  },
  {
    icon: UserCheck,
    title: 'Aptitude & Interview Prep',
    desc: 'Timed aptitude drills, GD simulations, and mock HR & technical interviews with feedback.',
  },
  {
    icon: FileText,
    title: 'Resume & Professional Profile',
    desc: 'Impactful ATS-ready resumes, LinkedIn positioning, and personal brand clarity.',
  },
  {
    icon: CheckCircle2,
    title: 'Workplace Readiness',
    desc: 'Corporate etiquette, accountability, collaboration tools, and day-one adaptability.',
  },
];

const AI_PILLARS = [
  {
    icon: Sparkles,
    title: 'Generative AI',
    desc: 'Plain-language understanding of modern AI assistants, prompting habits, and creative workflows.',
  },
  {
    icon: Workflow,
    title: 'Digital Productivity',
    desc: 'Applying smart tools to write clearer reports, plan tasks, analyze data, and collaborate faster.',
  },
  {
    icon: Bot,
    title: 'Automation Awareness',
    desc: 'Recognizing repetitive tasks suited for automation across business, finance, HR, and classrooms.',
  },
  {
    icon: ShieldCheck,
    title: 'Responsible AI',
    desc: 'Navigating data privacy, bias, misinformation, deepfakes, and transparent ethical usage.',
  },
];

export default function CampusToCorporatePage() {
  const [searchParams] = useSearchParams();
  const initialProgram = searchParams.get('program') || 'Employability Skills Development Program';
  const [activeProgram, setActiveProgram] = useState(null);

  const programsByCategory = useMemo(() => {
    const map = {};
    for (const cat of C2C_CATEGORIES) {
      map[cat.id] = C2C_PROGRAMS.filter((p) => p.categoryId === cat.id);
    }
    return map;
  }, []);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOccupationalProgram',
    name: 'Grexotix Campus to Corporate (C2C) Training Programs',
    provider: { '@type': 'Organization', name: 'Grexotix Edutech LLP', url: 'https://grexotix.com' },
    description:
      '15 practical, industry-oriented training programs bridging education, employability skills, AI fluency, and corporate readiness.',
    educationalProgramMode: ['In-Person', 'Online', 'Blended'],
  };

  return (
    <>
      <Seo
        title="Campus to Corporate (C2C) — Bridging Education, Skills & Industry"
        description="Explore all 15 Grexotix Campus to Corporate training programs across Career & Employability, Corporate Upskilling, AI & Digital Skills, Entrepreneurship, and Community Empowerment."
        path="/campus-to-corporate"
        image="/images/photos/c2c-hero-mentor.jpg"
        schema={schema}
      />

      {/* SECTION A – HERO */}
      <section className="gx-hero-surface relative overflow-hidden text-white">
        <div className="gx-grid-dots pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="gx-container relative grid grid-cols-1 items-center gap-10 py-14 sm:py-18 lg:grid-cols-12 lg:gap-12 lg:py-22">
          <div className="lg:col-span-6">
            <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-cyan uppercase">
              <span className="h-0.5 w-7 bg-cyan" aria-hidden="true" />
              Grexotix | Training &amp; Development
            </p>
            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[54px]">
              CAMPUS TO <span className="text-cyan">CORPORATE</span>
            </h1>
            <p className="mt-3 font-heading text-lg font-bold text-slate-100 sm:text-xl">
              Bridging Education, Skills &amp; Industry
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-[17px]">
              Building confident graduates, capable professionals and future-ready organisations through practical,
              industry-oriented learning.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button href="#programs" variant="cyan" size="lg">
                Explore Programs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="#proposal-form" variant="primary" size="lg">
                Partner With Us
              </Button>
            </div>
            <div className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-white/15 pt-6 text-left">
              <div>
                <p className="font-heading text-2xl font-extrabold text-cyan">15</p>
                <p className="text-xs text-slate-300">Structured Programs</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-extrabold text-white">5</p>
                <p className="text-xs text-slate-300">Program Categories</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-extrabold text-white">3</p>
                <p className="text-xs text-slate-300">Delivery Formats</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-navy-deep shadow-2xl">
                <img
                  src={assetUrl('/images/photos/c2c-hero-mentor.jpg')}
                  alt="Experienced corporate mentor interacting with college students in a modern learning room"
                  className="aspect-[4/3] w-full object-cover object-center"
                  loading="eager"
                />
              </div>
              <div className="mt-4 inline-flex items-center gap-3 rounded-xl border border-white/15 bg-navy-deep/90 px-4 py-3 text-xs backdrop-blur sm:absolute sm:-bottom-5 sm:-left-5 sm:mt-0 sm:bg-white sm:text-navy sm:shadow-xl">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-cyan/20 text-cyan sm:text-cyan-dark">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-bold">500+ Learners &amp; Students Trained</p>
                  <p className="text-slate-300 sm:text-body-muted">Colleges · Corporates · Schools · Communities</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B – SKILLS FOR EVERY STAGE OF GROWTH */}
      <section className="bg-white py-16 sm:py-20">
        <div className="gx-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.14em] text-brand-blue uppercase">Who We Train</p>
            <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl lg:text-4xl">
              Skills for Every Stage of Growth
            </h2>
            <p className="mt-3 text-[15px] text-body-muted">
              Tailored learning journeys engineered for academic institutions, growing teams, educators, and communities.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {C2C_AUDIENCES.map((aud, idx) => (
              <Reveal key={aud.title} delay={idx * 55}>
                <div className="flex h-full flex-col rounded-xl border border-border-subtle bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:border-cyan/60 hover:shadow-[var(--shadow-card-hover)]">
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border ${AUDIENCE_STYLES[aud.accent]}`}
                  >
                    <DynamicIcon name={aud.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-navy">{aud.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body-muted">{aud.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION C – ALL 15 PROGRAMS GROUPED INTO 5 COLOR-CODED CATEGORIES */}
      <section id="programs" className="scroll-mt-20 border-y border-border-subtle bg-surface-light py-16 sm:py-20">
        <div className="gx-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold tracking-[0.14em] text-brand-blue uppercase">Complete Program Catalog</p>
            <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl lg:text-4xl">
              Training Programs That Make a Difference
            </h2>
            <p className="mt-3 text-[15px] text-body-muted">
              Explore all 15 Grexotix programs organized into five specialized tracks. Click any program to preview its
              objectives and modules, or open its dedicated page for the full breakdown.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {C2C_CATEGORIES.map((cat, idx) => {
              const items = programsByCategory[cat.id] || [];
              const spanFull = idx === C2C_CATEGORIES.length - 1 && C2C_CATEGORIES.length % 2 === 1;
              return (
                <Reveal
                  key={cat.id}
                  delay={idx * 45}
                  className={spanFull ? 'lg:col-span-2' : ''}
                >
                  <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-[var(--shadow-card)]">
                    <div className={`h-1.5 w-full ${cat.topBarClass}`} />
                    <div className="p-6 sm:p-7">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-start gap-3.5">
                          <span
                            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
                            style={{ backgroundColor: cat.accentHex }}
                          >
                            <DynamicIcon name={cat.icon} className="h-5 w-5" />
                          </span>
                          <div>
                            <h3 className="text-lg font-extrabold text-navy sm:text-xl">{cat.title}</h3>
                            <p className="mt-1 text-sm text-body-muted">{cat.shortDesc}</p>
                          </div>
                        </div>
                        <span className={`rounded-full border px-3 py-1 text-xs font-bold ${cat.badgeClass}`}>
                          {items.length} {items.length === 1 ? 'Program' : 'Programs'}
                        </span>
                      </div>

                      <div className={`mt-6 grid grid-cols-1 gap-3 ${spanFull ? 'md:grid-cols-3' : 'sm:grid-cols-2'}`}>
                        {items.map((prog) => (
                          <div
                            key={prog.slug}
                            className="group flex flex-col justify-between rounded-xl border border-border-subtle bg-surface-light/70 p-4 transition-all hover:border-cyan/60 hover:bg-white hover:shadow-sm"
                          >
                            <div>
                              <h4 className="text-[14.5px] font-bold leading-snug text-navy group-hover:text-brand-blue">
                                <Link to={`/campus-to-corporate/${prog.slug}`}>{prog.name}</Link>
                              </h4>
                              <p className="mt-1.5 text-xs leading-relaxed text-body-muted">{prog.shortDesc}</p>
                            </div>
                            <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-slate-200/70 pt-3">
                              <button
                                type="button"
                                onClick={() => setActiveProgram(prog)}
                                className="cursor-pointer text-xs font-semibold text-navy underline-offset-2 hover:text-brand-blue hover:underline"
                              >
                                Quick View
                              </button>
                              <Link
                                to={`/campus-to-corporate/${prog.slug}`}
                                className="inline-flex items-center gap-0.5 text-xs font-bold text-brand-blue hover:text-navy"
                              >
                                Full Details
                                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION D – CAMPUS PLACEMENT PREPARATION */}
      <section className="bg-white py-16 sm:py-20">
        <div className="gx-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-border-subtle shadow-[var(--shadow-card)]">
              <img
                src={assetUrl('/images/photos/c2c-placement.jpg')}
                alt="University students practicing mock interviews and group discussions in a placement training workshop"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal delay={70} className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.14em] text-orange-cta uppercase">Placement Readiness</p>
            <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl lg:text-4xl">
              Campus Placement Preparation That Converts Into Offers
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-body-muted">
              A focused, practical training track built to strengthen student confidence across every stage of campus and
              off-campus recruitment drives.
            </p>
            <ul className="mt-6 space-y-3">
              {PLACEMENT_CHECKLIST.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3 rounded-lg border border-border-subtle bg-surface-light/70 p-3.5"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-dark" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-navy">{item.title}</p>
                    <p className="text-xs text-body-muted">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* SECTION E – FROM CAMPUS LEARNING TO CAREER READINESS */}
      <section className="border-y border-border-subtle bg-navy py-16 text-white sm:py-20">
        <div className="gx-container">
          <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.14em] text-cyan uppercase">Career Readiness Pillars</p>
              <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
                From Campus Learning to Career Readiness
              </h2>
              <p className="mt-3 text-[15px] text-slate-300">
                We move learners beyond textbook theory into practical workplace habits, recruiter-ready profiles, and
                polished professional communication.
              </p>
            </div>
            <Button href="#proposal-form" variant="primary" size="md">
              Request Institutional Training
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CAREER_READINESS_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 50}>
                  <div className="h-full rounded-xl border border-white/15 bg-white/6 p-6 backdrop-blur-xs">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-cyan/15 text-cyan">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION F – AI & FUTURE TECHNOLOGY */}
      <section className="bg-white py-16 sm:py-20">
        <div className="gx-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="order-2 lg:order-1 lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.14em] text-brand-blue uppercase">AI &amp; Future Technology</p>
            <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl lg:text-4xl">
              Preparing Learners for an AI-Driven Workplace
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-body-muted">
              Every modern profession is evolving alongside artificial intelligence and digital automation. Our practical
              sessions demystify emerging tools without jargon or heavy coding — empowering students and professionals
              to work smarter and act responsibly.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {AI_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-xl border border-border-subtle bg-surface-light p-4">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-cyan">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="text-sm font-bold text-navy">{item.title}</h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-body-muted">{item.desc}</p>
                  </div>
                );
              })}
            </div>
            <div className="mt-6">
              <Button to="/campus-to-corporate/ai-awareness-future-technology-program" variant="navy" size="sm">
                Explore AI Awareness Program
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>

          <Reveal delay={70} className="order-1 lg:order-2 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-border-subtle shadow-[var(--shadow-card)]">
              <img
                src={assetUrl('/images/photos/c2c-ai-future.jpg')}
                alt="Young professionals analyzing data dashboards and modern digital productivity workflows"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION G – 5-STEP LEARNING DELIVERY PROCESS */}
      <section className="border-y border-border-subtle bg-surface-light py-16 sm:py-20">
        <div className="gx-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.14em] text-brand-blue uppercase">Our Methodology</p>
            <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl lg:text-4xl">
              Learning That Goes Beyond the Classroom
            </h2>
            <p className="mt-3 text-[15px] text-body-muted">
              A disciplined five-step training lifecycle ensuring measurable outcomes for every batch and institution.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-5">
            {C2C_PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 55} className="relative">
                <div className="flex h-full flex-col rounded-xl border border-border-subtle bg-white p-5 shadow-[var(--shadow-card)]">
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-xs font-extrabold tracking-widest text-cyan-dark">
                      STEP {step.number}
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-cyan">
                      <DynamicIcon name={step.icon} className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-navy">{step.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-body-muted">{step.description}</p>
                </div>
                {idx < C2C_PROCESS_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 -right-3 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-border-subtle bg-white text-brand-blue shadow-sm md:flex"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION H – FLEXIBLE TRAINING FORMATS */}
      <section className="bg-white py-16 sm:py-20">
        <div className="gx-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.14em] text-brand-blue uppercase">Delivery Modes</p>
            <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl lg:text-4xl">
              Flexible Training Formats
            </h2>
            <p className="mt-3 text-[15px] text-body-muted">
              Choose the delivery format that fits your academic calendar, team schedule, or distributed locations.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {C2C_FORMATS.map((fmt, idx) => (
              <Reveal key={fmt.title} delay={idx * 60}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-[var(--shadow-card)] transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
                  <div className="relative overflow-hidden">
                    <img
                      src={fmt.image}
                      alt={fmt.alt}
                      className="aspect-[16/10] w-full object-cover"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-navy-deep/85 px-3 py-1 text-[11px] font-semibold text-cyan backdrop-blur">
                      {fmt.tag}
                    </span>
                  </div>
                  <div className="flex-1 p-6">
                    <h3 className="text-lg font-extrabold text-navy">{fmt.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-body-muted">{fmt.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION I – MORE THAN TRAINING */}
      <section className="border-t border-border-subtle bg-surface-light py-16 sm:py-20">
        <div className="gx-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.14em] text-brand-blue uppercase">Why Grexotix</p>
            <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl lg:text-4xl">More Than Training</h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {C2C_BENEFITS.map((ben, idx) => (
              <Reveal key={ben.title} delay={idx * 50}>
                <div className="h-full rounded-xl border border-border-subtle bg-white p-6 shadow-[var(--shadow-card)]">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-cyan/15 text-navy">
                    <DynamicIcon name={ben.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-navy">{ben.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body-muted">{ben.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INLINE TRAINING PROPOSAL ENQUIRY FORM */}
      <section id="proposal-form" className="scroll-mt-20 border-t border-border-subtle bg-white py-16 sm:py-20">
        <div className="gx-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.14em] text-orange-cta uppercase">Institutional &amp; Corporate Partnerships</p>
            <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">
              Plan Your Next Campus or Team Program
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-body-muted">
              Tell us about your audience, preferred modules, and tentative schedule. Our training team will share a
              customized syllabus, trainer profile, and transparent proposal.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-navy">
              {[
                'Custom durations from 1-day seminars to 40-hour bootcamps',
                'Optional pre- and post-training assessments & scorecards',
                'Completion certificates & placement mock feedback',
                'Delivered across Tamil Nadu, India & virtual global cohorts',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-dark" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <TrainingEnquiryForm
              defaultProgram={initialProgram}
              sourcePage="/campus-to-corporate"
            />
          </div>
        </div>
      </section>

      {/* SECTION J – FINAL CTA */}
      <CtaBanner
        eyebrow="Grexotix Campus to Corporate"
        title="Let's Build a More Skilled, Future-Ready Generation."
        description="Partner with Grexotix to create meaningful learning and development opportunities for your institution or organisation."
        primaryLabel="Request a Training Proposal"
        primaryTo="#proposal-form"
        secondaryLabel="Contact Our Team"
        secondaryTo="/contact-us"
      />

      <ProgramQuickModal
        program={activeProgram}
        category={activeProgram ? getC2CCategoryById(activeProgram.categoryId) : null}
        onClose={() => setActiveProgram(null)}
      />
    </>
  );
}
