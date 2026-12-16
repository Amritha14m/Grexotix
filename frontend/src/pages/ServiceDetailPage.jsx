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
    <div className="gx-purple-page text-white">
      <Seo
        title={`${service.title} — Technology Services`}
        description={service.overview}
        path={`/services/${service.slug}`}
      />
      <PageHero
        title={service.title}
        breadcrumbs={[{ label: service.title }]}
        actions={
          <>
            <Button href="#service-enquiry" variant="primary" size="md">
              Enquire Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to="/services" variant="outlineLight" size="md">
              All Services
            </Button>
          </>
        }
      />

      <section className="py-12 sm:py-16">
        <div className="gx-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="mb-8 text-[17px] leading-relaxed text-slate-200 sm:text-[18.5px]">
              {service.overview}
            </p>
            <h2 className="text-[24px] font-extrabold text-white sm:text-[30px]">What We Deliver</h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {service.highlights.map((h) => (
                <div
                  key={h.title}
                  className="gx-purple-card gx-card-hover rounded-xl border-l-4 border-l-cyan p-5 sm:p-6"
                >
                  <h3 className="text-[19px] font-bold text-white sm:text-[21px]">{h.title}</h3>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-slate-300 sm:text-[16.5px]">{h.desc}</p>
                </div>
              ))}
            </div>

            <div className="gx-purple-card mt-9 rounded-2xl p-6 sm:p-8">
              <h3 className="text-[20px] font-bold text-white sm:text-[22px]">Core Technologies &amp; Capabilities</h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-cyan/35 bg-cyan/10 px-3.5 py-1.5 font-heading text-[13.5px] font-semibold text-cyan"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <div className="gx-purple-card rounded-xl p-6">
              <h3 className="font-heading text-[15px] font-bold tracking-wider text-cyan uppercase">
                Other Services
              </h3>
              <ul className="mt-4 space-y-2.5">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      to={`/services/${r.slug}`}
                      className="gx-card-hover block rounded-lg border border-white/12 bg-white/[0.04] px-4 py-3 text-[15.5px] font-semibold text-white hover:text-cyan"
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
        <section className="gx-section-alt py-14 sm:py-16">
          <div className="gx-container">
            <div className="max-w-2xl">
              <p className="font-heading text-sm font-bold tracking-[0.14em] text-cyan uppercase">
                Technology &amp; Digital Capabilities
              </p>
              <h2 className="mt-2 text-[26px] font-extrabold text-white sm:text-[34px]">
                Our Technology &amp; Digital Services
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {subServices.map((svc) => (
                <Link
                  key={svc.slug}
                  to={`/services/${svc.slug}`}
                  className="gx-purple-card gx-card-hover group flex flex-col justify-between rounded-xl p-6"
                >
                  <div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-cyan/15 text-cyan group-hover:bg-cyan group-hover:text-navy-deep">
                      <DynamicIcon name={svc.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-[19px] font-bold text-white group-hover:text-cyan sm:text-[20px]">
                      {svc.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{svc.shortDesc}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 font-heading text-[13.5px] font-bold text-cyan uppercase">
                    Explore
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="service-enquiry" className="scroll-mt-20 border-t border-white/10 py-14 sm:py-16">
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
    </div>
  );
}
