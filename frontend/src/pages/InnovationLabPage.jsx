import { Link } from 'react-router-dom';
import { ArrowRight, BookOpenCheck, ChevronRight, Cpu } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import CtaBanner from '../components/CtaBanner';
import { assetUrl } from '../utils/assetUrl';

export default function InnovationLabPage() {
  return (
    <>
      <Seo
        title="Innovation Lab — Education & Technology Research"
        description="Grexotix Innovation Lab pioneers modern Pre-KG to Grade 12 education research alongside hands-on technology R&D in AI, SaaS, automation, IoT, robotics, and EdTech."
        path="/innovation-lab"
        image="/images/photos/innovation-lab.jpg"
      />
      <PageHero
        eyebrow="Research & Development"
        title="Grexotix"
        highlight="Innovation Lab"
        description="A hub where research-based pedagogy meets next-generation technology exploration — turning bold ideas into practical, measurable solutions."
        breadcrumbs={[{ label: 'Innovation Lab' }]}
      />

      <section className="bg-white py-11 sm:py-14">
        <div className="gx-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <img
              src={assetUrl('/images/photos/innovation-lab.jpg')}
              alt="Students and researchers prototyping in the Grexotix Innovation Lab"
              className="aspect-[16/10] w-full rounded-2xl border border-border-subtle object-cover shadow-[var(--shadow-card)]"
            />
          </div>
          <div className="lg:col-span-6">
            <h2 className="text-[26px] leading-tight font-extrabold text-navy sm:text-[34px]">Two Integrated Research Wings</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-body-muted">
              Grexotix Innovation Lab bridges classroom learning and real-world engineering. Researchers, educators, and
              students collaborate across two specialized modules to prototype future-ready models.
            </p>
            <div className="mt-6 space-y-4">
              <Link
                to="/education-research"
                className="group flex items-start gap-4 rounded-xl border border-border-subtle bg-surface-light p-5 transition-all hover:border-cyan/60 hover:bg-white hover:shadow-sm"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-cyan">
                  <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-navy group-hover:text-brand-blue">Education Research</h3>
                  <p className="mt-1 text-sm text-body-muted">
                    6 evidence-based tracks modernizing curriculum, pedagogy, competency assessment, and global benchmarking for Pre-KG to Grade 12.
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-brand-blue">
                    Explore 6 Tracks <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>

              <Link
                to="/technology-research"
                className="group flex items-start gap-4 rounded-xl border border-border-subtle bg-surface-light p-5 transition-all hover:border-cyan/60 hover:bg-white hover:shadow-sm"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan/20 text-navy">
                  <Cpu className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-navy group-hover:text-brand-blue">Technology Research</h3>
                  <p className="mt-1 text-sm text-body-muted">
                    15 hands-on domains spanning AI, SaaS, RPA automation, IoT, robotics, data science, cybersecurity, cloud, AR/VR, and green tech.
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-brand-blue">
                    Explore 15 Domains <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Collaborate With the Grexotix Innovation Lab"
        description="Partner on institutional research pilots, student prototyping labs, or applied AI and automation projects."
      />
    </>
  );
}
