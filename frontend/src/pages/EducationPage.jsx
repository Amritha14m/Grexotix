import { Link } from 'react-router-dom';
import { BookOpen, ChevronRight, FlaskConical, GraduationCap, School } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import CtaBanner from '../components/CtaBanner';

const TRACKS = [
  {
    title: 'Campus to Corporate (C2C)',
    desc: '15 structured training programs bridging academic learning and industry expectations for colleges, corporates, educators, and communities.',
    badge: 'Flagship · 15 Programs',
    icon: GraduationCap,
    to: '/campus-to-corporate',
  },
  {
    title: 'Schools Program (Pre-KG to Grade 12)',
    desc: 'A holistic School Revolution Curriculum blending academics, coding, AI fundamentals, emotional intelligence, fitness, and leadership.',
    badge: '6 Grade Bands',
    icon: School,
    to: '/schools',
  },
  {
    title: 'Grexotix Skill Hub',
    desc: '45 practical career courses across Technical, Non-Technical, and Management tracks delivered with real-world project mentoring.',
    badge: '45 Courses',
    icon: BookOpen,
    to: '/skill-hub',
  },
  {
    title: 'Innovation Lab — Education Research',
    desc: 'Evidence-based research exploring curriculum design, modern pedagogy, competency assessment, and global school benchmarks.',
    badge: '6 R&D Tracks',
    icon: FlaskConical,
    to: '/education-research',
  },
];

export default function EducationPage() {
  return (
    <>
      <Seo
        title="Education & Training — Schools, C2C & Skill Hub"
        description="Discover Grexotix Education & Training programs spanning Pre-KG to Grade 12 Schools, 15 Campus to Corporate programs, and 45 Skill Hub courses."
        path="/education"
      />
      <PageHero
        eyebrow="Education & Training"
        title="Practical Learning for"
        highlight="Every Stage of Life"
        description="From foundational school learning to campus placement readiness, faculty empowerment, and corporate upskilling — we prepare learners for a digital-first world."
        breadcrumbs={[{ label: 'Education & Training' }]}
      />

      <section className="bg-white py-12 sm:py-14">
        <div className="gx-container grid grid-cols-1 gap-6 md:grid-cols-2">
          {TRACKS.map((track) => {
            const Icon = track.icon;
            return (
              <Link
                key={track.title}
                to={track.to}
                className="group flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface-light/70 p-7 transition-all hover:-translate-y-1 hover:border-cyan/60 hover:bg-white hover:shadow-[var(--shadow-card-hover)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-cyan group-hover:bg-cyan group-hover:text-navy-deep">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-cyan/15 px-3 py-1 text-xs font-bold text-navy">
                      {track.badge}
                    </span>
                  </div>
                  <h2 className="mt-5 text-xl font-extrabold text-navy group-hover:text-brand-blue">{track.title}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-body-muted">{track.desc}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue">
                  Explore Track
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <CtaBanner
        title="Bring Grexotix Training to Your Institution"
        description="Customised on-campus, online, and hybrid learning models for schools, colleges, universities, and NGOs."
        primaryLabel="Request a Training Proposal"
        primaryTo="/campus-to-corporate#proposal-form"
      />
    </>
  );
}
