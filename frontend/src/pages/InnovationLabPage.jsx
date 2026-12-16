import { Link } from 'react-router-dom';
import { ArrowRight, BookOpenCheck, Cpu } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import CtaBanner from '../components/CtaBanner';
import { assetUrl } from '../utils/assetUrl';

const LAB_WINGS = [
  {
    title: 'Innovation Lab for Education Research',
    desc: 'Evidence-based tracks modernizing curriculum design, experiential pedagogy, competency assessment, faculty empowerment, and global educational benchmarks.',
    icon: BookOpenCheck,
    to: '/education-research',
  },
  {
    title: 'Innovation Lab for Technology Research',
    desc: 'Applied research domains spanning AI, SaaS, RPA automation, IoT, robotics, data science, cybersecurity, cloud systems, and sustainable green technology.',
    icon: Cpu,
    to: '/technology-research',
  },
];

export default function InnovationLabPage() {
  return (
    <>
      <Seo
        title="Innovation Lab — Education & Technology Research"
        description="Grexotix Innovation Lab pioneers modern education research alongside hands-on technology R&D in AI, SaaS, automation, IoT, robotics, and EdTech."
        path="/innovation-lab"
        image="/images/photos/innovation-lab.jpg"
      />
      <PageHero
        eyebrow="Research & Development"
        title="Grexotix"
        highlight="Innovation Lab"
        description="A hub where research-based pedagogy meets applied technology exploration — turning bold ideas into practical, measurable solutions."
        breadcrumbs={[{ label: 'Innovation Lab' }]}
      />

      <section className="bg-brand-background py-12 sm:py-16">
        <div className="gx-container">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {LAB_WINGS.map((wing) => {
              const Icon = wing.icon;
              return (
                <div
                  key={wing.title}
                  className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-brand-lavender/70 p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary/50 hover:bg-white hover:shadow-[var(--shadow-card-hover)] sm:p-10"
                >
                  <div>
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-brand-primary text-white">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <h2 className="mt-6 text-[24px] leading-snug font-extrabold text-brand-dark sm:text-[28px]">
                      {wing.title}
                    </h2>
                    <p className="mt-3 text-[15.5px] leading-relaxed text-body-muted sm:text-[16.5px]">
                      {wing.desc}
                    </p>
                  </div>

                  <div className="mt-8">
                    <Link
                      to={wing.to}
                      className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-5 py-2.5 font-heading text-sm font-bold text-white transition-colors hover:bg-brand-primary-hover"
                    >
                      Explore More
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-border-subtle bg-white">
            <img
              src={assetUrl('/images/photos/innovation-lab.jpg')}
              alt="Students and researchers prototyping in the Grexotix Innovation Lab"
              className="aspect-[21/9] w-full object-cover"
              loading="lazy"
            />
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
