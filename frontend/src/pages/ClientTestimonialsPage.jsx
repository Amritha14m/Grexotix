import { ArrowRight, Info, Star } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import CtaBanner from '../components/CtaBanner';
import { GOOGLE_REVIEWS_SUMMARY, TESTIMONIALS } from '../data/site';

export default function ClientTestimonialsPage() {
  return (
    <>
      <Seo
        title="Client Testimonials — Verified Reviews"
        description="Read verified Google reviews and feedback from learners, interns, and clients who have worked with Grexotix Edutech LLP."
        path="/client-testimonials"
      />

      <PageHero
        eyebrow="Client Testimonials"
        title="Verified Feedback From"
        highlight="Learners & Clients"
        description={`${GOOGLE_REVIEWS_SUMMARY.score} / ${GOOGLE_REVIEWS_SUMMARY.outOf} average across ${GOOGLE_REVIEWS_SUMMARY.totalReviews} verified reviews on ${GOOGLE_REVIEWS_SUMMARY.source}.`}
        breadcrumbs={[
          { label: 'About Us', to: '/about-us' },
          { label: 'Client Testimonials' },
        ]}
        actions={
          <Button to="/contact-us" variant="primary" size="lg">
            Start a Conversation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        }
      />

      <section className="bg-surface-light py-12 sm:py-16">
        <div className="gx-container">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.name}
                className="gx-glass-light flex h-full flex-col rounded-2xl p-6 transition-shadow hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-amber-400" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="rounded-full bg-surface-muted px-2.5 py-0.5 text-xs font-semibold text-navy">
                    {item.source}
                  </span>
                </div>
                <blockquote className="mt-4 flex-1 text-[15.5px] leading-relaxed text-body">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-5 border-t border-border-subtle pt-3.5">
                  <p className="text-[16px] font-bold text-navy">{item.name}</p>
                  <p className="text-xs text-body-muted">{item.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-border-subtle bg-white p-5 text-sm text-body-muted">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
            <p>
              <strong>Corporate client testimonials:</strong> Additional company-attributed quotes, client photographs,
              and brand endorsements will be added to this page once approved and authorized by management.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Work With Grexotix"
        title="Ready to Experience Practical Execution?"
        description="Connect with our team for websites, software, digital marketing, or Campus to Corporate training."
      />
    </>
  );
}
