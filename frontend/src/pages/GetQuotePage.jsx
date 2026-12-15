import { CheckCircle2 } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import EnquiryForm from '../components/EnquiryForm';

export default function GetQuotePage() {
  return (
    <>
      <Seo
        title="Get a Quote — Custom Project & Training Proposal"
        description="Request a free project quote or institutional training proposal from Grexotix Edutech LLP."
        path="/get-a-quote"
      />
      <PageHero
        eyebrow="Get a Quote"
        title="Request a Custom"
        highlight="Proposal"
        description="Share your project scope, digital goals, or training requirements for a transparent estimate and clear roadmap."
        breadcrumbs={[{ label: 'Get a Quote' }]}
      />

      <section className="bg-surface-light py-16 sm:py-20">
        <div className="gx-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            <div className="rounded-2xl border border-border-subtle bg-white p-6 shadow-[var(--shadow-card)]">
              <h2 className="text-lg font-extrabold text-navy">What Happens Next</h2>
              <ul className="mt-4 space-y-3.5 text-sm text-body">
                {[
                  ['1. Requirement Review', 'Our specialists review your objectives, timeline, and service scope.'],
                  ['2. Discovery Call', 'Quick alignment call to clarify technical, branding, or training outcomes.'],
                  ['3. Clear Proposal', 'Written scope, deliverables, milestones, and transparent investment plan.'],
                ].map(([title, desc]) => (
                  <li key={title} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-dark" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-navy">{title}</p>
                      <p className="text-xs text-body-muted">{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="lg:col-span-8">
            <EnquiryForm
              mode="quote"
              sourcePage="/get-a-quote"
              title="Project & Service Quote Request"
              subtitle="Fields marked with * are required."
            />
          </div>
        </div>
      </section>
    </>
  );
}
