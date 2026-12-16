import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import CtaBanner from '../components/CtaBanner';
import { TECH_RESEARCH_TRACKS } from '../data/educationAndLab';

export default function TechnologyResearchPage() {
  return (
    <>
      <Seo
        title="Technology Research — AI, SaaS, Automation & Emerging Tech"
        description="Hands-on technology research domains inside Grexotix Innovation Lab covering AI, SaaS, RPA automation, IoT, robotics, data science, cybersecurity, cloud, and green technology."
        path="/technology-research"
      />
      <PageHero
        eyebrow="Innovation Lab · Technology R&D"
        title="Where Technology Meets Innovation:"
        highlight="AI, SaaS & Automation"
        description="Practical research domains empowering students, educators, and innovators to experiment, prototype, and solve real-world problems."
        breadcrumbs={[
          { label: 'Innovation Lab', to: '/innovation-lab' },
          { label: 'Technology Research' },
        ]}
      />

      <section className="gx-section-alt py-12 sm:py-14">
        <div className="gx-container grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TECH_RESEARCH_TRACKS.map((track, idx) => (
            <article
              key={track.title}
              className="flex flex-col rounded-xl border border-border-subtle bg-[#120636] p-6 shadow-[var(--shadow-card)] gx-card-hover transition-all hover:-translate-y-0.5 hover:border-cyan/60 hover:shadow-[var(--shadow-card-hover)]"
            >
              <span className="font-heading text-xs font-extrabold tracking-widest text-cyan-dark">
                DOMAIN {String(idx + 1).padStart(2, '0')}
              </span>
              <h2 className="mt-2 text-lg font-extrabold text-white">{track.title}</h2>
              <p className="mt-1 text-xs font-semibold text-brand-blue">{track.tagline}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-body-muted">{track.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Build Applied Prototypes With Our Lab"
        description="Partner on research sprints, capstone mentoring, automation experiments, or custom SaaS R&D."
      />
    </>
  );
}
