import { useSearchParams } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import EnquiryForm from '../components/EnquiryForm';
import { SITE } from '../data/site';

export default function ContactPage() {
  const [params] = useSearchParams();
  const presetService = params.get('service') || '';
  const presetType = params.get('type') || (presetService === 'Skill Hub Course' ? 'Education & Training' : 'General Enquiry');
  const presetCourse = params.get('course') || '';
  const presetMessage = presetCourse
    ? `I would like to enquire about enrolling in the Skill Hub course: ${presetCourse}.`
    : '';

  return (
    <>
      <Seo
        title="Contact Us — Reach Grexotix Edutech LLP"
        description="Get in touch with Grexotix Edutech LLP in Udhagamandalam (Ooty), Tamil Nadu for technology services, Campus to Corporate training, consulting, or partnerships."
        path="/contact-us"
      />
      <PageHero
        eyebrow="Contact Us"
        title="Let's Start a"
        highlight="Conversation"
        description="Reach our team for project quotes, campus training proposals, Skill Hub admissions, or strategic partnerships."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="bg-surface-light py-16 sm:py-20">
        <div className="gx-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-border-subtle bg-navy p-7 text-white sm:p-8">
              <h2 className="text-xl font-extrabold">Get in Touch With Us</h2>
              <p className="mt-2 text-sm text-slate-300">
                Direct channels to reach the Grexotix Edutech LLP team.
              </p>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan/15 text-cyan">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-cyan uppercase">Email</p>
                    <a href={`mailto:${SITE.emailPrimary}`} className="mt-0.5 block font-medium text-white hover:text-cyan">
                      {SITE.emailPrimary}
                    </a>
                    <a href={`mailto:${SITE.emailSecondary}`} className="block text-slate-300 hover:text-cyan">
                      {SITE.emailSecondary}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan/15 text-cyan">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-cyan uppercase">Phone</p>
                    <a href={SITE.phoneHref} className="mt-0.5 block font-medium text-white hover:text-cyan">
                      {SITE.phoneDisplay}
                    </a>
                    <a
                      href={SITE.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan hover:underline"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan/15 text-cyan">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-cyan uppercase">Registered Office</p>
                    <p className="mt-0.5 leading-relaxed text-slate-200">{SITE.address.full}</p>
                  </div>
                </div>
              </div>

              <div className="mt-7 border-t border-white/15 pt-5">
                <p className="text-xs font-semibold tracking-wider text-slate-300 uppercase">Follow Us</p>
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
                      className="rounded-md border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-cyan hover:bg-cyan hover:text-navy-deep"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-white p-6">
              <h3 className="text-sm font-bold text-navy uppercase tracking-wider">Serving India &amp; Global Clients</h3>
              <p className="mt-2 text-sm leading-relaxed text-body-muted">
                Headquartered in Ooty, The Nilgiris — partnering remotely and on-site across India, UK, USA, New
                Zealand, Australia, Rwanda, Sri Lanka, Oman, and Dubai.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              mode="contact"
              defaultEnquiryType={presetType}
              defaultService={presetService}
              defaultMessage={presetMessage}
              sourcePage="/contact-us"
              title="Send Us a Message"
              subtitle="All enquiries are securely logged and routed directly to the Grexotix team."
            />
          </div>
        </div>
      </section>
    </>
  );
}
