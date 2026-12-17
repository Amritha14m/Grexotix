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
    <div className="bg-off-white text-charcoal">
      <Seo
        title="Contact Us — Reach Grexotix Edutech LLP"
        description="Get in touch with Grexotix Edutech LLP at Vivekananda Nagar, Thamizhagam Road, Udhagamandalam (Ooty), Tamil Nadu 643001 for technology, training, and consulting enquiries."
        path="/contact-us"
      />
      <PageHero
        title="Contact Us"
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      {/* Main Split: Left Contact Info | Right Enquiry Form */}
      <section className="bg-off-white py-12 sm:py-16">
        <div className="gx-container grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* LEFT: Contact Details */}
          <div className="lg:col-span-5">
            <div className="gx-surface-card rounded-2xl p-6 sm:p-8">
              <h2 className="text-[24px] font-extrabold text-charcoal sm:text-[28px]">Get in Touch</h2>
              <p className="mt-2 text-[16px] leading-relaxed text-charcoal-muted">
                Direct channels to reach the {SITE.legalName} team.
              </p>

              <div className="mt-7 space-y-6 text-[16px]">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-lavender text-primary">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-xs font-bold tracking-wider text-teal-text uppercase">
                      Official Address
                    </p>
                    <p className="mt-1 leading-relaxed text-charcoal">{SITE.address.full}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-lavender text-primary">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-xs font-bold tracking-wider text-teal-text uppercase">
                      Phone
                    </p>
                    <a
                      href={SITE.phoneHref}
                      className="mt-1 block text-[17px] font-semibold text-charcoal transition-colors hover:text-primary"
                    >
                      {SITE.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-lavender text-primary">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-xs font-bold tracking-wider text-teal-text uppercase">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE.emailPrimary}`}
                      className="mt-1 block font-medium text-charcoal transition-colors hover:text-primary"
                    >
                      {SITE.emailPrimary}
                    </a>
                    <a
                      href={`mailto:${SITE.emailSecondary}`}
                      className="mt-0.5 block text-charcoal-muted transition-colors hover:text-primary"
                    >
                      {SITE.emailSecondary}
                    </a>
                  </div>
                </div>
              </div>

              {/* Follow Us: Facebook, LinkedIn, Instagram & YouTube (unlinked) */}
              <div className="mt-7 border-t border-charcoal/10 pt-5">
                <p className="font-heading text-xs font-bold tracking-wider text-teal-text uppercase">
                  Follow Us
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3" aria-label="Follow us on social media">
                  <a
                    href={SITE.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    title="Facebook"
                    className="gx-btn-hover inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 bg-lavender text-primary hover:border-primary hover:bg-primary hover:text-white"
                  >
                    <FacebookIcon className="h-4.5 w-4.5" />
                  </a>
                  <a
                    href={SITE.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                    className="gx-btn-hover inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 bg-lavender text-primary hover:border-primary hover:bg-primary hover:text-white"
                  >
                    <LinkedInIcon className="h-4.5 w-4.5" />
                  </a>
                  <a
                    href={SITE.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    title="Instagram"
                    className="gx-btn-hover inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 bg-lavender text-primary hover:border-primary hover:bg-primary hover:text-white"
                  >
                    <InstagramIcon className="h-4.5 w-4.5" />
                  </a>
                  <span
                    role="img"
                    aria-label="YouTube (channel coming soon)"
                    title="YouTube — coming soon"
                    className="inline-flex h-10 w-10 cursor-default items-center justify-center rounded-full border border-charcoal/15 bg-off-white text-charcoal-muted"
                  >
                    <YouTubeIcon className="h-4.5 w-4.5" />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Enquiry Form */}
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
      <section className="gx-section-lavender py-12 sm:py-16">
        <div className="gx-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-heading text-sm font-bold tracking-[0.14em] text-teal-text uppercase">
                Visit Our Office
              </p>
              <h2 className="mt-1.5 text-[26px] leading-tight font-extrabold text-charcoal sm:text-[32px]">
                Find Grexotix on Google Maps
              </h2>
              <p className="mt-1.5 text-[16px] text-charcoal-muted">{SITE.address.full}</p>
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

          <div className="mt-6 overflow-hidden rounded-2xl border border-charcoal/12 bg-white shadow-[var(--shadow-card)]">
            <iframe
              title="Grexotix Edutech LLP Location — Udhagamandalam, Tamil Nadu"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full border-0 sm:h-[420px]"
              allowFullScreen
            />
          </div>

          <div className="gx-surface-card mt-8 flex flex-col items-start justify-between gap-4 rounded-xl px-6 py-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-heading text-[19px] font-extrabold text-charcoal">
                Planning a Campus Workshop or Institutional Program?
              </p>
              <p className="mt-1 text-[16px] text-charcoal-muted">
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
    </div>
  );
}
