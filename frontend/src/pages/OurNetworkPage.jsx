import { ArrowRight, ExternalLink, Globe, Handshake } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import CtaBanner from '../components/CtaBanner';
import { TechBrandLogo } from '../components/BrandIcons';
import { CLIENTS, OUR_ASSOCIATES, TECH_ECOSYSTEM } from '../data/site';

export default function OurNetworkPage() {
  return (
    <div className="gx-purple-page text-white">
      <Seo
        title="Our Network - Global Collaboration, Our Associates & Prestigious Clients"
        description="Explore Grexotix global collaboration, approved associate organizations, and prestigious client brands including Tally Globe and Omni Books."
        path="/our-network"
      />

      <PageHero
        title="Our Network"
        breadcrumbs={[{ label: 'Our Network' }]}
        actions={
          <Button to="/contact-us?type=Partnership" variant="primary" size="md">
            Collaborate With Us
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        }
      />

      {/* SECTION 1: OUR GLOBAL COLLABORATION */}
      <section id="global-collaboration" className="py-14 sm:py-16">
        <div className="gx-container">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 font-heading text-sm font-bold tracking-[0.14em] text-accent-yellow uppercase">
              <Globe className="h-4 w-4" aria-hidden="true" />
              International Reach &amp; Technology Platforms
            </p>
            <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-white sm:text-[32px] lg:text-[36px]">
              Our Global Collaboration
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-body-muted sm:text-[18px]">
              Delivering web engineering, digital marketing, software systems, and training across India and 10
              countries, built on industry-leading cloud, AI, productivity, and commerce platforms.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {TECH_ECOSYSTEM.map((tech) => (
              <div
                key={tech.name}
                className="gx-logo-tile flex flex-col items-center justify-center rounded-xl border border-white/20 bg-white p-6 text-center"
              >
                <div className="flex h-14 items-center justify-center">
                  <TechBrandLogo brand={tech.name} />
                </div>
                <p className="mt-3 text-[13px] leading-snug font-medium text-navy-midnight/80">
                  {tech.relationship}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: OUR ASSOCIATES */}
      <section id="our-associates" className="gx-section-alt scroll-mt-24 py-14 sm:py-16">
        <div className="gx-container">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-heading text-sm font-bold tracking-[0.14em] text-accent-yellow uppercase">
              <Handshake className="h-4 w-4" aria-hidden="true" />
              Associate Organizations
            </p>
            <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-white sm:text-[32px] lg:text-[36px]">
              Our Associates
            </h2>
            <p className="mt-2.5 text-[16px] text-body-muted sm:text-[17.5px]">
              Dedicated hosting, digital payment, and digital media organizations associated with Grexotix.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {OUR_ASSOCIATES.map((associate) => (
              <a
                key={associate.name}
                href={associate.url}
                target="_blank"
                rel="noopener noreferrer"
                className="gx-purple-card gx-card-hover group flex flex-col justify-between rounded-xl p-7"
              >
                <div>
                  <span className="font-heading text-xs font-bold tracking-wider text-accent-yellow uppercase">
                    {associate.category}
                  </span>
                  <h3 className="mt-2 text-[22px] font-extrabold text-white transition-colors group-hover:text-accent-yellow">
                    {associate.name}
                  </h3>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-medium text-body-muted transition-colors group-hover:text-white">
                  {associate.domain}
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: PRESTIGIOUS CLIENTS - Static Responsive Grid */}
      <section id="prestigious-clients" className="py-14 sm:py-16">
        <div className="gx-container">
          <div className="max-w-2xl">
            <p className="font-heading text-sm font-bold tracking-[0.14em] text-accent-yellow uppercase">
              Brands We Work With
            </p>
            <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-white sm:text-[32px] lg:text-[36px]">
              Prestigious Clients
            </h2>
            <p className="mt-2.5 text-[16px] text-body-muted sm:text-[17.5px]">
              Organizations, ERP platforms, startups, educational institutes, and hospitality brands that trust Grexotix.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {CLIENTS.map((client) => (
              <div
                key={client.name}
                className="gx-logo-tile flex h-36 flex-col items-center justify-center rounded-xl border border-white/20 bg-white px-4 py-5 text-center sm:h-40 sm:px-6"
              >
                <div className="flex h-20 w-full items-center justify-center sm:h-22">
                  <img
                    src={client.logo}
                    alt={client.name}
                    width={client.width || 160}
                    height={client.height || 80}
                    className={`h-auto w-auto max-h-18 max-w-full object-contain sm:max-h-20 ${
                      client.darkTile ? 'rounded-lg' : ''
                    }`}
                    loading="lazy"
                  />
                </div>
                <p className="mt-2.5 font-heading text-[13px] font-semibold text-navy-midnight">
                  {client.name}
                </p>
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
    </div>
  );
}
