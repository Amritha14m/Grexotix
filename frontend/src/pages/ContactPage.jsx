import { useSearchParams } from 'react-router-dom';
import { ArrowRight, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import EnquiryForm from '../components/EnquiryForm';
import Button from '../components/ui/Button';
import { FacebookIcon, InstagramIcon, LinkedInIcon, YouTubeIcon } from '../components/BrandIcons';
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
      <section className="bg-brand-lavender/55 py-12 sm:py-14 lg:py-16">
        <div className="gx-container grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          {/* LEFT: Contact Details */}
          <div className="lg:col-span-5">
            <div className="gx-purple-gradient rounded-2xl p-6 text-white sm:p-8">
              <h2 className="text-[24px] font-extrabold sm:text-[28px]">Get in Touch</h2>
              <p className="mt-2 text-[15.5px] leading-relaxed text-brand-lavender">
                Direct channels to reach the {SITE.legalName} team.
              </p>

              <div className="mt-6 space-y-5 text-[15px]">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/12 text-brand-teal-light">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-xs font-bold tracking-wider text-brand-teal-light uppercase">
                      Official Address
                    </p>
                    <p className="mt-1 leading-relaxed text-white">{SITE.address.full}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/12 text-brand-teal-light">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-xs font-bold tracking-wider text-brand-teal-light uppercase">
                      Phone
                    </p>
                    <a
                      href={SITE.phoneHref}
                      className="mt-1 block text-[16px] font-semibold text-white transition-colors hover:text-brand-teal-light"
                    >
                      {SITE.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/12 text-brand-teal-light">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-xs font-bold tracking-wider text-brand-teal-light uppercase">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE.emailPrimary}`}
                      className="mt-1 block font-medium text-white transition-colors hover:text-brand-teal-light"
                    >
                      {SITE.emailPrimary}
                    </a>
                    <a
                      href={`mailto:${SITE.emailSecondary}`}
                      className="mt-0.5 block text-brand-lavender transition-colors hover:text-brand-teal-light"
                    >
                      {SITE.emailSecondary}
                    </a>
                  </div>
                </div>
              </div>

              {/* Follow Us: Facebook, LinkedIn, Instagram & YouTube (no link on YouTube yet; WhatsApp removed) */}
              <div className="mt-7 border-t border-white/15 pt-5">
                <p className="font-heading text-xs font-bold tracking-wider text-brand-lavender uppercase">
                  Follow Us
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3" aria-label="Follow us on social media">
                  <a
                    href={SITE.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    title="Facebook"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-primary transition-colors hover:bg-brand-teal hover:text-white"
                  >
                    <FacebookIcon className="h-4.5 w-4.5" />
                  </a>
                  <a
                    href={SITE.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-primary transition-colors hover:bg-brand-teal hover:text-white"
                  >
                    <LinkedInIcon className="h-4.5 w-4.5" />
                  </a>
                  <a
                    href={SITE.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    title="Instagram"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-primary transition-colors hover:bg-brand-teal hover:text-white"
                  >
                    <InstagramIcon className="h-4.5 w-4.5" />
                  </a>
                  <span
                    role="img"
                    aria-label="YouTube (channel coming soon)"
                    title="YouTube — coming soon"
                    className="inline-flex h-10 w-10 cursor-default items-center justify-center rounded-full border border-white/30 bg-white/15 text-white/80"
                  >
                    <YouTubeIcon className="h-4.5 w-4.5" />
                  </span>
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
      <section className="border-t border-border-subtle bg-brand-background py-12 sm:py-14 lg:py-16">
        <div className="gx-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-heading text-sm font-bold tracking-[0.12em] text-brand-teal-dark uppercase">
                Visit Our Office
              </p>
              <h2 className="mt-1.5 text-[26px] leading-tight font-extrabold text-brand-dark sm:text-[32px] lg:text-[36px]">
                Find Grexotix on Google Maps
              </h2>
              <p className="mt-1.5 text-[15.5px] text-body-muted">{SITE.address.full}</p>
            </div>
            <Button
              href={MAPS_OPEN_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="md"
            >
              Open in Google Maps
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-[var(--shadow-card)]">
            <iframe
              title="Grexotix Edutech LLP Location — Udhagamandalam, Tamil Nadu"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full border-0 sm:h-[420px]"
              allowFullScreen
            />
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-border-subtle bg-brand-lavender/65 px-6 py-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-heading text-lg font-extrabold text-brand-dark">
                Planning a Campus Workshop or Institutional Program?
              </p>
              <p className="text-[15px] text-body-muted">
                Use our dedicated Campus to Corporate training proposal form for batch sizing and formats.
              </p>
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
