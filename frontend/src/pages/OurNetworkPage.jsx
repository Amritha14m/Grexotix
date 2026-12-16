import { ArrowRight, ExternalLink, Handshake, Layers } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import CtaBanner from '../components/CtaBanner';
import { TechBrandLogo } from '../components/BrandIcons';
import { CLIENTS, OUR_ASSOCIATES, TECH_ECOSYSTEM } from '../data/site';

export default function OurNetworkPage() {
  return (
    <>
      <Seo
        title="Our Network — Our Associates, Clients & Technology Ecosystem"
        description="Explore verified client brands including Tally Globe and Omni Books, Our Associates, and the cloud and e-commerce platforms Grexotix builds with."
        path="/our-network"
      />

      <PageHero
        eyebrow="Our Network"
        title="Global Collaboration &"
        highlight="Trusted Network"
        description="Serving businesses, institutions, and learners across India and 9 countries alongside verified associates and modern technology platforms."
        breadcrumbs={[{ label: 'Our Network' }]}
        actions={
          <Button to="/contact-us?type=Partnership" variant="primary" size="lg">
            Collaborate With Us
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        }
      />

      {/* Our Associates */}
      <section id="our-associates" className="scroll-mt-24 bg-white py-12 sm:py-14 lg:py-16">
        <div className="gx-container">
          <div className="max-w-2xl border-b border-border-subtle pb-6">
            <p className="inline-flex items-center gap-2 text-sm font-bold tracking-[0.14em] text-brand-blue uppercase">
              <Handshake className="h-4 w-4" aria-hidden="true" />
              Verified Collaborations
            </p>
            <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-navy sm:text-[32px] lg:text-[38px]">
              Our Associates
            </h2>
            <p className="mt-2 text-[15.5px] text-body-muted sm:text-[17px]">
              Dedicated hosting, digital payment, and digital media organizations associated with Grexotix.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {OUR_ASSOCIATES.map((associate) => (
              <a
                key={associate.name}
                href={associate.url}
                target="_blank"
                rel="noopener noreferrer"
                className="gx-glass-light group flex flex-col justify-between rounded-xl p-6 transition-all hover:-translate-y-0.5 hover:border-cyan/70 hover:bg-white hover:shadow-[var(--shadow-card-hover)]"
              >
                <div>
                  <span className="text-xs font-bold tracking-wider text-brand-blue uppercase">
                    {associate.category}
                  </span>
                  <h3 className="mt-2 text-[20px] font-extrabold text-navy group-hover:text-brand-blue">
                    {associate.name}
                  </h3>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-body-muted group-hover:text-navy">
                  {associate.domain}
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>

          {/* Technology Ecosystem — accurate non-misleading labels */}
          <div className="mt-12 border-t border-border-subtle pt-10">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-sm font-bold tracking-[0.14em] text-brand-blue uppercase">
                <Layers className="h-4 w-4" aria-hidden="true" />
                Technology Ecosystem
              </p>
              <h3 className="mt-2 text-[22px] font-extrabold text-navy sm:text-[28px]">
                Platforms &amp; Cloud Stacks We Build With
              </h3>
              <p className="mt-1.5 text-[15px] text-body-muted">
                Industry platforms our engineering team uses to architect, deploy, and scale client applications.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {TECH_ECOSYSTEM.map((tech) => (
                <div
                  key={tech.name}
                  className="gx-glass-light flex flex-col items-center justify-center rounded-xl p-5 text-center transition-all hover:shadow-[var(--shadow-card-hover)]"
                >
                  <div className="flex h-12 items-center justify-center">
                    <TechBrandLogo brand={tech.name} />
                  </div>
                  <p className="mt-2.5 text-xs leading-snug font-medium text-body-muted">
                    {tech.relationship}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-body-muted">
              All product names and trademarks belong to their respective owners. Shown strictly to represent
              platforms supported in Grexotix deliverables, without implying official endorsement or certified
              partnership status.
            </p>
          </div>
        </div>
      </section>

      {/* Verified Clients — All 24 including Tally Globe & Omni Books */}
      <section className="border-t border-border-subtle bg-surface-light py-12 sm:py-14 lg:py-16">
        <div className="gx-container">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-[0.14em] text-brand-blue uppercase">Brands We Work With</p>
            <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-navy sm:text-[32px] lg:text-[38px]">
              Our Prestigious Clients
            </h2>
            <p className="mt-2 text-[15.5px] text-body-muted sm:text-[17px]">
              Organizations, ERP platforms, startups, educational institutes, and hospitality brands that trust Grexotix.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {CLIENTS.map((client) => (
              <div
                key={client.name}
                className="flex flex-col items-center justify-center rounded-xl border border-border-subtle bg-white p-4 text-center transition-all hover:border-cyan/60 hover:shadow-sm"
              >
                <div className="flex h-16 w-full items-center justify-center">
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="max-h-14 max-w-full object-contain"
                    loading="lazy"
                  />
                </div>
                <p className="mt-2 text-xs font-semibold text-body-muted">{client.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Collaborate With Us"
        title="Interested in Working With Grexotix?"
        description="We welcome collaborations with technology firms, academic institutions, training academies, and digital media teams."
        primaryLabel="Start a Partnership Enquiry"
        primaryTo="/contact-us?type=Partnership"
        secondaryLabel="Explore Our Services"
        secondaryTo="/services"
      />
    </>
  );
}
