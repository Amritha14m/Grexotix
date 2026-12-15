import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import EnquiryForm from '../components/EnquiryForm';
import CtaBanner from '../components/CtaBanner';
import NotFoundPage from './NotFoundPage';
import { getServiceBySlug, SERVICES_LIST } from '../data/services';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) return <NotFoundPage />;

  const related = SERVICES_LIST.filter((s) => s.slug !== service.slug).slice(0, 6);

  return (
    <>
      <Seo
        title={`${service.title} — Technology Services`}
        description={service.overview}
        path={`/services/${service.slug}`}
      />
      <PageHero
        eyebrow={service.category}
        title={service.title}
        description={service.overview}
        breadcrumbs={[
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
        actions={
          <>
            <Button href="#service-enquiry" variant="primary" size="lg">
              Enquire Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to="/services" variant="outlineLight" size="lg">
              All Services
            </Button>
          </>
        }
      />

      <section className="bg-white py-12 sm:py-14">
        <div className="gx-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="text-2xl font-extrabold text-navy">What We Deliver</h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {service.highlights.map((h) => (
                <div key={h.title} className="rounded-xl border border-border-subtle bg-surface-light p-5">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-dark" aria-hidden="true" />
                    <div>
                      <h3 className="text-base font-bold text-navy">{h.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-body-muted">{h.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-border-subtle bg-navy p-6 text-white sm:p-8">
              <h3 className="text-lg font-bold">Core Technologies &amp; Capabilities</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-cyan/30 bg-cyan/10 px-3.5 py-1.5 text-xs font-semibold text-cyan"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <div className="rounded-xl border border-border-subtle bg-surface-light p-6">
              <h3 className="text-sm font-bold tracking-wider text-navy uppercase">Other Services</h3>
              <ul className="mt-4 space-y-2">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      to={`/services/${r.slug}`}
                      className="block rounded-lg border border-transparent bg-white px-3.5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-cyan/60 hover:text-brand-blue"
                    >
                      {r.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section id="service-enquiry" className="scroll-mt-20 border-t border-border-subtle bg-surface-light py-16">
        <div className="gx-container max-w-3xl">
          <EnquiryForm
            defaultEnquiryType="Technology Services"
            defaultService={service.title}
            sourcePage={`/services/${service.slug}`}
            title={`Enquire About ${service.title}`}
            subtitle="Tell us about your project goals, timeline, and scope to receive a tailored proposal."
          />
        </div>
      </section>

      <CtaBanner
        title="Let's Talk About What We Can Build Together"
        description="End-to-end engineering, transparent timelines, and ongoing support across India and global time zones."
      />
    </>
  );
}
