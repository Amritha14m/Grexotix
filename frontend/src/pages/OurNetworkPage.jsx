import { ExternalLink, Globe2, Handshake } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import CtaBanner from '../components/CtaBanner';
import { ASSOCIATE_PARTNERS, CLIENTS, SITE } from '../data/site';

export default function OurNetworkPage() {
  return (
    <>
      <Seo
        title="Our Network — Global Collaboration, Clients & Associate Partners"
        description="Discover Grexotix's global presence across 8+ countries, 23 trusted client brands, and 5 strategic associate partners."
        path="/our-network"
      />
      <PageHero
        eyebrow="Our Network"
        title="Global Collaboration &"
        highlight="Trusted Partners"
        description="Serving businesses, institutions, and learners across India and international markets alongside dedicated technology and media partners."
        breadcrumbs={[{ label: 'Our Network' }]}
      />

      {/* Global Reach */}
      <section className="bg-white py-14 sm:py-18">
        <div className="gx-container grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-border-subtle bg-navy p-7 text-white sm:p-8">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cyan/15 text-cyan">
              <Globe2 className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-2xl font-extrabold">Global Presence</h2>
            <p className="mt-2 text-sm text-slate-300">
              Delivering remote technology, consulting, and digital growth services across international time zones.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {SITE.countriesServed.map((c) => (
                <span key={c} className="rounded-full border border-cyan/30 bg-white/8 px-3.5 py-1.5 text-xs font-semibold text-cyan">
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border-subtle bg-surface-light p-7 sm:p-8">
            <h2 className="text-2xl font-extrabold text-navy">Regional Presence Across India</h2>
            <p className="mt-2 text-sm text-body-muted">
              On-campus workshops, institutional training, and business services delivered across key hubs.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {SITE.indianRegions.map((city) => (
                <span key={city} className="rounded-full border border-border-subtle bg-white px-3 py-1 text-xs font-medium text-navy">
                  {city}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All 23 Clients */}
      <section className="border-y border-border-subtle bg-surface-light py-16 sm:py-20">
        <div className="gx-container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">Our Prestigious Clients</h2>
            <p className="mt-2 text-sm text-body-muted">Brands and organizations that trust Grexotix for digital and training excellence.</p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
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
                <p className="mt-2 text-[11px] font-semibold text-body-muted">{client.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Associate Partners */}
      <section className="bg-white py-16 sm:py-20">
        <div className="gx-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cyan/15 text-navy">
              <Handshake className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-navy sm:text-3xl">Our Associate Partners</h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {ASSOCIATE_PARTNERS.map((partner) => (
              <a
                key={partner.name}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-border-subtle bg-surface-light p-5 transition-all hover:-translate-y-0.5 hover:border-cyan/60 hover:bg-white hover:shadow-sm"
              >
                <div>
                  <span className="text-[11px] font-semibold tracking-wider text-brand-blue uppercase">
                    {partner.category}
                  </span>
                  <h3 className="mt-2 text-base font-extrabold text-navy group-hover:text-brand-blue">{partner.name}</h3>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-body-muted group-hover:text-navy">
                  {partner.domain}
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Interested in Partnering With Grexotix?"
        description="We collaborate with technology firms, hosting partners, colleges, CSR foundations, and media agencies."
        primaryLabel="Become a Partner"
        primaryTo="/contact-us?type=Partnership"
      />
    </>
  );
}
