import { ArrowRight, Info, Layers } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import CtaBanner from '../components/CtaBanner';
import { SITE } from '../data/site';

export default function VsrPage() {
  return (
    <>
      <Seo
        title="VSR — Grexotix Edutech LLP"
        description="Dedicated VSR information section for Grexotix Edutech LLP. Official details awaiting management publication."
        path="/vsr"
      />

      <PageHero
        eyebrow="Grexotix Initiative"
        title="VSR"
        description="Dedicated section for official VSR information, objectives, and updates from Grexotix Edutech LLP."
        breadcrumbs={[
          { label: 'About Us', to: '/about-us' },
          { label: 'VSR' },
        ]}
        actions={
          <Button to="/contact-us?type=General+Enquiry" variant="primary" size="lg">
            Enquire About VSR
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        }
      />

      <section className="bg-surface-light py-12 sm:py-16">
        <div className="gx-container max-w-4xl">
          <div className="gx-glass-light rounded-3xl p-7 sm:p-10">
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary text-white">
                <Layers className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold tracking-[0.14em] text-brand-blue uppercase">Dedicated Section</p>
                <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">VSR</h2>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-brand-blue/25 bg-white/80 p-5 text-[15.5px] leading-relaxed text-body">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
              <p>
                Verified official <strong>VSR</strong> content, full description, and supporting materials are currently
                awaiting approval and submission by Grexotix management. No unverified titles or claims are displayed
                here.
              </p>
            </div>

            <p className="mt-5 text-[15.5px] leading-relaxed text-body-muted">
              For enquiries regarding VSR, please reach out directly to{' '}
              <a href={`mailto:${SITE.emailPrimary}`} className="font-semibold text-brand-blue hover:underline">
                {SITE.emailPrimary}
              </a>{' '}
              or submit a message via our contact form.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/contact-us" variant="navy">
                Contact Our Team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/" variant="outline">
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Stay Connected"
        title="Have Questions About Our Initiatives?"
        description="Our team responds directly to business, institutional, and partnership enquiries."
      />
    </>
  );
}
