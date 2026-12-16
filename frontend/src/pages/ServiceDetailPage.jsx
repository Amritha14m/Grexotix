import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import DynamicIcon from '../components/DynamicIcon';
import EnquiryForm from '../components/EnquiryForm';
import CtaBanner from '../components/CtaBanner';
import NotFoundPage from './NotFoundPage';
import { getServiceBySlug, SERVICES_LIST } from '../data/services';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) return <NotFoundPage />;

  const isItOverview = service.slug === 'it-services';
  const subServices = SERVICES_LIST.filter((s) => s.slug !== 'it-services');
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
        breadcrumbs={
          isItOverview
            ? [{ label: 'Services', to: '/services' }, { label: 'IT Services' }]
            : [
                { label: 'Services', to: '/services' },
                { label: 'IT Services', to: '/services/it-services' },
                { label: service.title },
              ]
        }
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

      <section className="bg-brand-background py-12 sm:py-14">
        <div className="gx-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="text-[26px] font-extrabold text-brand-dark sm:text-[32px]">What We Deliver</h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {service.highlights.map((h) => (
                <div
                  key={h.title}
                  className="rounded-xl border border-border-subtle border-l-4 border-l-brand-teal bg-white p-5"
                >
                  <h3 className="text-base font-bold text-brand-dark">{h.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-body-muted">{h.desc}</p>
                </div>
              ))}
            </div>

            <div className="gx-purple-gradient mt-9 rounded-2xl p-6 text-white sm:p-8">
              <h3 className="text-lg font-bold">Core Technologies &amp; Capabilities</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/25 bg-white/10 px-3.5 py-1.5 font-heading text-xs font-semibold text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <div className="rounded-xl border border-border-subtle bg-brand-lavender/70 p-6">
              <h3 className="font-heading text-sm font-bold tracking-wider text-brand-dark uppercase">
                Other Services
              </h3>
              <ul className="mt-4 space-y-2">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      to={`/services/${r.slug}`}
                      className="block rounded-lg border border-border-subtle bg-white px-3.5 py-2.5 text-sm font-semibold text-brand-dark transition-colors hover:border-brand-primary hover:text-brand-primary"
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

      {/* Complete IT Services Directory shown on /services/it-services */}
      {isItOverview && (
        <section className="border-t border-border-subtle bg-brand-lavender/60 py-12 sm:py-14">
          <div className="gx-container">
            <div className="max-w-2xl">
              <p className="font-heading text-sm font-bold tracking-[0.12em] text-brand-teal-dark uppercase">
                Technology &amp; Digital Capabilities
              </p>
              <h2 className="mt-1.5 text-[26px] font-extrabold text-brand-dark sm:text-[34px]">
                Our Technology &amp; Digital Services
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {subServices.map((svc) => (
                <Link
                  key={svc.slug}
                  to={`/services/${svc.slug}`}
                  className="group flex flex-col justify-between rounded-xl border border-border-subtle bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-brand-primary/50 hover:shadow-[var(--shadow-card-hover)]"
                >
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-lavender text-brand-primary group-hover:bg-brand-primary group-hover:text-white">
                      <DynamicIcon name={svc.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-[18px] font-bold text-brand-dark group-hover:text-brand-primary">
                      {svc.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-body-muted">{svc.shortDesc}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 font-heading text-xs font-bold text-brand-teal-dark uppercase group-hover:text-brand-primary">
                    Explore
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="service-enquiry" className="scroll-mt-20 border-t border-border-subtle bg-white py-14 sm:py-16">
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
