import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import CtaBanner from '../components/CtaBanner';
import { EDUCATION_RESEARCH_TRACKS } from '../data/educationAndLab';
import { assetUrl } from '../utils/assetUrl';

export default function EducationResearchPage() {
  return (
    <div className="gx-purple-page text-white">
      <Seo
        title="Education Research - Grexotix Innovation Lab"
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

      {/* Balanced Overview & Education Research Photograph */}
      <section className="py-12 sm:py-14">
        <div className="gx-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="font-heading text-sm font-bold tracking-[0.14em] text-accent-yellow uppercase">
              Innovation Lab · Education R&amp;D
            </p>
            <h2 className="mt-2.5 text-[26px] leading-tight font-extrabold text-white sm:text-[32px]">
              Collaborative Digital Learning &amp; Pedagogical Research
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-body-muted sm:text-[17.5px]">
              Our education researchers partner with faculty, schools, and academic leaders to evaluate modern teaching
              methodologies, digital learning environments, competency-based assessment, and socio-emotional frameworks
              built for measurable classroom outcomes.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {['Curriculum Innovation', 'Experiential Pedagogy', 'Competency Assessment', 'EdTech & AI Literacy'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/15 bg-navy-card px-3.5 py-1.5 font-heading text-[13px] font-semibold text-white"
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="gx-img-zoom-wrap rounded-2xl border border-white/15 bg-navy-card">
              <img
                src={assetUrl('/images/photos/format-hybrid.jpg')}
                alt="Educators and researchers collaborating with laptops and a remote mentor on digital learning frameworks and curriculum research"
                className="aspect-[16/9] w-full object-cover"
                width="1280"
                height="720"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="gx-section-alt py-12 sm:py-14">
        <div className="gx-container gx-track-grid">
          {EDUCATION_RESEARCH_TRACKS.map((track, idx) => (
            <article key={track.title} className="gx-glass-light gx-track-card rounded-2xl p-6 sm:p-7">
              <div>
                <span className="font-heading text-xs font-extrabold tracking-widest text-accent-yellow uppercase">
                  Track {String(idx + 1).padStart(2, '0')}
                </span>
                <h2 className="mt-1.5 text-xl font-extrabold text-white">{track.title}</h2>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-body">{track.objective}</p>

              <div className="mt-5 flex-1 rounded-xl border border-white/15 bg-navy-deep p-4">
                <h3 className="text-xs font-bold tracking-wider text-accent-yellow uppercase">Research Focus</h3>
                <ul className="gx-bullet-list mt-2.5 space-y-2 text-sm text-body">
                  {track.focus.map((f) => (
                    <li key={f} className="gx-bullet-item">
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex-1 rounded-xl border border-[var(--accent-on-dark-soft)]/30 bg-[var(--accent-on-dark)]/15 p-4">
                <h3 className="text-xs font-bold tracking-wider text-[var(--accent-on-dark-soft)] uppercase">Key Outputs</h3>
                <ul className="gx-bullet-list mt-2.5 space-y-2 text-sm font-medium text-white">
                  {track.outputs.map((o) => (
                    <li key={o} className="gx-bullet-item">
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Interested in Piloting Research-Backed Pedagogy?"
        description="Connect with our education research team to explore collaborations for your school or institution."
      />
    </div>
  );
}
