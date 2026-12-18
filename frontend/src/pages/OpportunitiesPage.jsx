import { Link } from 'react-router-dom';
import { Briefcase, ChevronRight, GraduationCap } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import CtaBanner from '../components/CtaBanner';

export default function OpportunitiesPage() {
  return (
    <>
      <Seo
        title="Careers & Internships - Opportunities at Grexotix"
        description="Join Grexotix Edutech LLP as a full-time professional or kickstart your career with our 15-day to 6-month structured internship tracks."
        path="/opportunities"
      />
      <PageHero
        eyebrow="Careers & Internships"
        title="Grow Your Career With"
        highlight="Grexotix"
        description="Whether you are an experienced builder or a student eager for real-world project exposure, explore open roles and structured internship pathways."
        breadcrumbs={[{ label: 'Careers & Internships' }]}
      />

      <section className="bg-transparent py-12 sm:py-14">
        <div className="gx-container grid grid-cols-1 gap-6 md:grid-cols-2">
          <Link
            to="/careers"
            className="gx-purple-card gx-card-hover group flex flex-col rounded-2xl p-8"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-deep text-accent-yellow">
              <Briefcase className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-2xl font-extrabold text-white group-hover:text-accent-yellow">Full-Time Careers</h2>
            <p className="mt-2.5 flex-1 text-sm leading-relaxed text-body-muted">
              Browse active openings including Full Stack Developer and Graphic Designer. Build products and digital
              campaigns that impact learners and global clients.
            </p>
            <span className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-accent-yellow">
              View Open Positions <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>

          <Link
            to="/internship"
            className="gx-purple-card gx-card-hover group flex flex-col rounded-2xl p-8"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[image:var(--btn-bg)] text-white">
              <GraduationCap className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-2xl font-extrabold text-white group-hover:text-accent-yellow">Internship Programs</h2>
            <p className="mt-2.5 flex-1 text-sm leading-relaxed text-body-muted">
              15-day to 6-month structured internships (with or without training) in Web Design, Software, Mobile Apps,
              Graphic Design, and Digital Marketing.
            </p>
            <span className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-accent-yellow">
              Apply for Internship <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      <CtaBanner
        title="Questions About Hiring or Campus Internships?"
        description="Reach our HR & academic coordination team directly at hr@grexotix.com or send a message."
        primaryLabel="Contact Us"
        primaryTo="/contact-us"
      />
    </>
  );
}
