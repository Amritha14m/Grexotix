import { ArrowRight, CheckCircle2, Eye, Target } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';
import CtaBanner from '../components/CtaBanner';
import { SITE } from '../data/site';
import { assetUrl } from '../utils/assetUrl';

const WHAT_WE_DO = [
  { title: 'Website Designing & Development', desc: 'Professional, responsive, and scalable websites tailored for businesses of all sizes.' },
  { title: 'Corporate & Campus Training', desc: 'Placement-oriented, employability-focused programs for students and working professionals.' },
  { title: 'Professional Training & Workshops', desc: 'Hands-on learning in web design, digital marketing, AI literacy, and industry-relevant skills.' },
  { title: 'Digital Marketing & Social Media', desc: 'ROI-driven campaigns that build brands, generate qualified leads, and engage audiences.' },
  { title: 'K-12 Skill Development', desc: 'Introducing technical, creative, life, and leadership skills to learners from Pre-KG to Grade 12.' },
  { title: 'Innovation & Research', desc: 'Exploring AI, SaaS, automation, and modern pedagogy to design future-ready solutions.' },
];

const WHY_CHOOSE = [
  { num: '01', title: 'Proven Experience', desc: 'A strong foundation built over 16+ years of combined team expertise in training, education, and IT services.' },
  { num: '02', title: 'Industry-Ready Training', desc: 'Practical, project-driven courses that prepare students and professionals for real-world challenges.' },
  { num: '03', title: 'Creative & Custom Solutions', desc: 'Every business and institution is unique — so are our digital strategies and training roadmaps.' },
  { num: '04', title: 'Trusted Partner', desc: 'From schools to corporates and startups to global enterprises, partners choose us for measurable results.' },
];

export default function AboutPage() {
  return (
    <>
      <Seo
        title="About Us — Who We Are & What We Do"
        description="Founded in 2024 on 16+ years of combined expertise, Grexotix Edutech LLP blends technology, education, consulting, and research to empower businesses and learners."
        path="/about-us"
      />
      <PageHero
        eyebrow="About Grexotix"
        title="Empowering Growth Through"
        highlight="Technology & Education"
        description="At Grexotix, we don't just follow trends — we build practical solutions that help businesses grow, students succeed, and organizations lead."
        breadcrumbs={[{ label: 'About Us' }]}
        actions={
          <>
            <Button to="/contact-us" variant="primary" size="lg">Contact Us</Button>
            <Button to="/services" variant="outlineLight" size="lg">Explore Services</Button>
          </>
        }
      />

      <section className="bg-white py-12 sm:py-14">
        <div className="gx-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <img
              src={assetUrl('/images/photos/about-team.jpg')}
              alt="Grexotix Edutech LLP technology and consulting team reviewing a live web application"
              className="aspect-[16/10] w-full rounded-2xl border border-border-subtle object-cover shadow-[var(--shadow-card)]"
            />
          </Reveal>
          <Reveal delay={70} className="lg:col-span-6">
            <h2 className="text-[26px] leading-tight font-extrabold text-navy sm:text-[34px]">Who We Are</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-body">
              Founded in {SITE.foundedYear} in Udhagamandalam (Ooty), The Nilgiris, <strong>{SITE.legalName}</strong>{' '}
              was built on one powerful idea: to empower people and organizations through technology and training. Our
              team brings over <strong>{SITE.combinedExperienceYears} years</strong> of combined expertise in website
              design, software development, digital marketing, training, and consulting.
            </p>
            <p className="mt-3 text-[16px] leading-relaxed text-body-muted">
              From humble beginnings to becoming a recognized Edutech LLP, Grexotix serves businesses, colleges,
              schools, and professionals across India and 9 countries — including the UK, USA, New Zealand, Australia,
              Rwanda, Sri Lanka, Oman, and Dubai.
            </p>
            <p className="mt-4 rounded-lg border-l-4 border-cyan bg-surface-light px-4 py-3 text-sm font-semibold text-navy">
              At Grexotix, growth is not an option. It’s a Promise.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border-subtle bg-surface-light py-12 sm:py-14">
        <div className="gx-container grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border-subtle bg-white p-7 shadow-[var(--shadow-card)] sm:p-8">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-cyan">
              <Target className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-2xl font-extrabold text-navy">Our Mission</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-body-muted">
              To empower education, businesses, and individuals through the seamless fusion of technology, training, and
              strategic consulting — transforming learning into an innovative, practical, and future-focused experience
              that prepares learners and organizations to lead in a digital-first world.
            </p>
          </div>
          <div className="rounded-2xl border border-border-subtle bg-white p-7 shadow-[var(--shadow-card)] sm:p-8">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cyan/15 text-navy">
              <Eye className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-2xl font-extrabold text-navy">Our Vision</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-body-muted">
              To build a globally recognized ecosystem of innovation where education, technology, and consultation
              converge to shape a smarter, more sustainable future.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-navy">
              {[
                'Next-generation education beyond textbooks',
                'Technology-driven business transformation',
                'Growth consulting for institutions, corporates & startups',
                'Futuristic research creating meaningful real-world impact',
              ].map((v) => (
                <li key={v} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-dark" aria-hidden="true" />
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-14">
        <div className="gx-container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-[26px] leading-tight font-extrabold text-navy sm:text-[34px]">What We Do</h2>
            <p className="mt-2.5 text-[15px] text-body-muted">More than a service provider — your long-term partners in progress.</p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHAT_WE_DO.map((item) => (
              <div key={item.title} className="rounded-xl border border-border-subtle bg-surface-light/70 p-6">
                <h3 className="text-base font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border-subtle bg-surface-light py-12 sm:py-14">
        <div className="gx-container">
          <div className="text-center">
            <h2 className="text-[26px] leading-tight font-extrabold text-navy sm:text-[34px]">Why Choose Grexotix?</h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE.map((w) => (
              <div key={w.num} className="rounded-xl border border-border-subtle bg-white p-6 shadow-[var(--shadow-card)]">
                <span className="font-heading text-2xl font-extrabold text-cyan-dark">{w.num}</span>
                <h3 className="mt-3 text-base font-bold text-navy">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body-muted">{w.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button to="/contact-us" variant="navy">
              Speak With Our Team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Partner With Grexotix for Your Next Initiative"
        description="Whether it is a digital product, a campus training drive, or strategic consulting, we bring clarity and execution."
      />
    </>
  );
}
