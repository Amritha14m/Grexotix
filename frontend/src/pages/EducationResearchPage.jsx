import { CheckCircle2 } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import CtaBanner from '../components/CtaBanner';
import { EDUCATION_RESEARCH_TRACKS } from '../data/educationAndLab';

export default function EducationResearchPage() {
  return (
    <>
      <Seo
        title="Education Research — Grexotix Innovation Lab"
        description="Six research tracks exploring curriculum innovation, experiential pedagogy, competency-based assessment, EdTech AI, socio-emotional learning, and global benchmarks."
        path="/education-research"
      />
      <PageHero
        eyebrow="Innovation Lab · Education R&D"
        title="Redefining Learning: Researching the"
        highlight="Future of Education"
        description="Evidence-based, globally inspired teaching and learning frameworks designed to evaluate and implement modern strategies across Pre-KG to Grade 12."
        breadcrumbs={[
          { label: 'Innovation Lab', to: '/innovation-lab' },
          { label: 'Education Research' },
        ]}
      />

      <section className="bg-surface-light py-16 sm:py-20">
        <div className="gx-container grid grid-cols-1 gap-6 lg:grid-cols-2">
          {EDUCATION_RESEARCH_TRACKS.map((track, idx) => (
            <article key={track.title} className="rounded-2xl border border-border-subtle bg-white p-7 shadow-[var(--shadow-card)]">
              <span className="font-heading text-xs font-extrabold tracking-widest text-brand-blue">
                TRACK {String(idx + 1).padStart(2, '0')}
              </span>
              <h2 className="mt-1.5 text-xl font-extrabold text-navy">{track.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-body">{track.objective}</p>

              <h3 className="mt-5 text-xs font-bold tracking-wider text-navy uppercase">Research Focus</h3>
              <ul className="mt-2 space-y-1.5 text-sm text-body-muted">
                {track.focus.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-dark" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-5 text-xs font-bold tracking-wider text-navy uppercase">Key Outputs</h3>
              <ul className="mt-2 space-y-1.5 text-sm text-navy">
                {track.outputs.map((o) => (
                  <li key={o} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-cta" aria-hidden="true" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Interested in Piloting Research-Backed Pedagogy?"
        description="Connect with our education research team to explore collaborations for your school or institution."
      />
    </>
  );
}
