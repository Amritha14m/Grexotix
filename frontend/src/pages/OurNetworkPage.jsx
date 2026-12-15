import { ArrowRight, ExternalLink, Handshake } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import CtaBanner from '../components/CtaBanner';
import { ASSOCIATE_PARTNERS, CLIENTS } from '../data/site';

export default function OurNetworkPage() {
  return (
    <>
      <Seo
        title="Our Network — Global Collaboration & Trusted Partners"
        description="Explore verified client brands and associate technology and media partners collaborating with Grexotix Edutech LLP."
        path="/our-network"
      />

      <PageHero
        eyebrow="Our Network"
        title="Global Collaboration &"
        highlight="Trusted Partners"
        description="Serving businesses, institutions, and learners across India and international markets alongside dedicated technology and media partners."
        breadcrumbs={[{ label: 'Our Network' }]}
        actions={
          <Button to="/contact-us?type=Partnership" variant="primary" size="lg">
            Partner With Us
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        }
      />

      {/* Verified Associate Partners */}
      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="gx-container">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-border-subtle pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-sm font-bold tracking-[0.14em] text-brand-blue uppercase">
                <Handshake className="h-4 w-4" aria-hidden="true" />
                Verified Collaborations
              </p>
              <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-navy sm:text-[32px] lg:text-[38px]">
                Our Associate Partners
              </h2>
              <p className="mt-2 text-[15.5px] text-body-muted sm:text-[17px]">
                Dedicated hosting, payment, technology, IT, and digital media organizations partnered with Grexotix.
              </p>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ASSOCIATE_PARTNERS.map((partner) => (
              <a
                key={partner.name}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-border-subtle bg-surface-light p-5 transition-all hover:-translate-y-0.5 hover:border-cyan/70 hover:bg-white hover:shadow-[var(--shadow-card)]"
              >
                <div>
                  <span className="text-xs font-bold tracking-wider text-brand-blue uppercase">
                    {partner.category}
                  </span>
                  <h3 className="mt-2 text-[19px] font-extrabold text-navy group-hover:text-brand-blue">
                    {partner.name}
                  </h3>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-body-muted group-hover:text-navy">
                  {partner.domain}
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Clients */}
      <section className="border-t border-border-subtle bg-surface-light py-12 sm:py-14 lg:py-16">
        <div className="gx-container">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-[0.14em] text-brand-blue uppercase">Brands We Work With</p>
            <h2 className="mt-2 text-[26px] leading-tight font-extrabold text-navy sm:text-[32px] lg:text-[38px]">
              Our Prestigious Clients
            </h2>
            <p className="mt-2 text-[15.5px] text-body-muted sm:text-[17px]">
              Organizations, startups, educational institutes, and hospitality brands that trust Grexotix.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {CLIENTS.map((client) => (
              <div
                key={client.name}
                className="flex flex-col items-center justify-center rounded-xl border border-border-subtle bg-white p-4 text-center transition-all hover:border-cyan/60 hover:shadow-sm"
              >
                <div className="flex h-16 items-center justify-center">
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
        title="Interested in Partnering With Grexotix?"
        description="We welcome collaborations with technology firms, academic institutions, training academies, and digital media teams."
        primaryLabel="Start a Partnership Enquiry"
        primaryTo="/contact-us?type=Partnership"
        secondaryLabel="Explore Our Services"
        secondaryTo="/services"
      />
    </>
  );
}
