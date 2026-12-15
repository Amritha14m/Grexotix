import { useSearchParams } from 'react-router-dom';
import { ArrowRight, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import EnquiryForm from '../components/EnquiryForm';
import Button from '../components/ui/Button';
import { SITE } from '../data/site';

const DEFAULT_MAP_EMBED =
  'https://maps.google.com/maps?q=Grexotix+Edutech,+Vivekananda+Nagar,+Thamizhagam+Road,+Udhagamandalam,+Tamil+Nadu+643001&t=&z=16&ie=UTF8&iwloc=&output=embed';
const MAPS_OPEN_URL =
  'https://www.google.com/maps/search/?api=1&query=Vivekananda+Nagar,+Thamizhagam+Road,+Udhagamandalam,+The+Nilgiri+District,+Tamil+Nadu+643001,+India';

export default function ContactPage() {
  const [params] = useSearchParams();
  const presetService = params.get('service') || '';
  const presetType =
    params.get('type') || (presetService === 'Skill Hub Course' ? 'Education & Training' : 'General Enquiry');
  const presetCourse = params.get('course') || '';
  const presetMessage = presetCourse
    ? `I would like to enquire about enrolling in the Skill Hub course: ${presetCourse}.`
    : '';

  const mapEmbedUrl = import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL || DEFAULT_MAP_EMBED;

  return (
    <>
      <Seo
        title="Contact Us — Reach Grexotix Edutech LLP"
        description="Get in touch with Grexotix Edutech LLP at Vivekananda Nagar, Thamizhagam Road, Udhagamandalam (Ooty), Tamil Nadu 643001 for technology, training, and consulting enquiries."
        path="/contact-us"
      />
      <PageHero
        eyebrow="Contact Us"
        title="Let's Build Something"
        highlight="Meaningful Together"
        description="Connect directly with our team for web & software development, digital marketing, Campus to Corporate training, consulting, or partnerships."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      {/* Main Split: Left Contact Info | Right Enquiry Form */}
      <section className="bg-surface-light py-12 sm:py-14 lg:py-16">
        <div className="gx-container grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          {/* LEFT: Contact Details */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-navy-soft bg-navy p-6 text-white shadow-[var(--shadow-card)] sm:p-8">
              <h2 className="text-[24px] font-extrabold sm:text-[28px]">Get in Touch</h2>
              <p className="mt-2 text-[15.5px] leading-relaxed text-slate-300">
                Direct channels to reach the {SITE.legalName} team.
              </p>

              <div className="mt-6 space-y-5 text-[15px]">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-cyan/15 text-cyan">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-cyan uppercase">Official Address</p>
                    <p className="mt-1 leading-relaxed text-slate-100">{SITE.address.full}</p>
                    <a
                      href={MAPS_OPEN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan hover:underline"
                    >
                      Get Directions
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-cyan/15 text-cyan">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-cyan uppercase">Phone &amp; WhatsApp</p>
                    <a href={SITE.phoneHref} className="mt-1 block text-[16px] font-semibold text-white hover:text-cyan">
                      {SITE.phoneDisplay}
                    </a>
                    <a
                      href={SITE.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan hover:underline"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-cyan/15 text-cyan">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-cyan uppercase">Email</p>
                    <a href={`mailto:${SITE.emailPrimary}`} className="mt-1 block font-medium text-white hover:text-cyan">
                      {SITE.emailPrimary}
                    </a>
                    <a href={`mailto:${SITE.emailSecondary}`} className="mt-0.5 block text-slate-300 hover:text-cyan">
                      {SITE.emailSecondary}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-7 border-t border-white/15 pt-5">
                <p className="text-xs font-bold tracking-wider text-slate-300 uppercase">Follow Us</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    ['Facebook', SITE.social.facebook],
                    ['LinkedIn', SITE.social.linkedin],
                    ['Instagram', SITE.social.instagram],
                    ['WhatsApp', SITE.social.whatsapp],
                  ].map(([label, href]) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-md border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-cyan hover:bg-cyan hover:text-navy-deep"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Professional Enquiry Form */}
          <div className="lg:col-span-7">
            <EnquiryForm
              compact
              defaultEnquiryType={presetType}
              defaultService={presetService}
              defaultMessage={presetMessage}
              sourcePage="/contact-us"
              title="Send Us an Enquiry"
              subtitle="All submissions are saved securely and routed directly to our team."
            />
          </div>
        </div>
      </section>

      {/* BELOW: Google Maps Location */}
      <section className="border-t border-border-subtle bg-white py-12 sm:py-14 lg:py-16">
        <div className="gx-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold tracking-[0.14em] text-brand-blue uppercase">Visit Our Office</p>
              <h2 className="mt-1.5 text-[26px] leading-tight font-extrabold text-navy sm:text-[32px] lg:text-[36px]">
                Find Grexotix on Google Maps
              </h2>
              <p className="mt-1.5 text-[15.5px] text-body-muted">{SITE.address.full}</p>
            </div>
            <Button
              href={MAPS_OPEN_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="navy"
              size="md"
            >
              Open in Google Maps
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-border-subtle bg-surface-light shadow-[var(--shadow-card)]">
            <iframe
              title="Grexotix Edutech LLP Location — Udhagamandalam, Tamil Nadu"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full border-0 sm:h-[420px]"
              allowFullScreen
            />
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-border-subtle bg-surface-light px-6 py-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-heading text-lg font-extrabold text-navy">Planning a Campus Workshop or Institutional Program?</p>
              <p className="text-[15px] text-body-muted">Use our dedicated Campus to Corporate training proposal form for batch sizing and formats.</p>
            </div>
            <Button to="/campus-to-corporate#proposal-form" variant="primary" size="md">
              Training Proposal
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
