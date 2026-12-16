import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronRight, Mail, MapPin, Phone } from 'lucide-react';
import { SITE } from '../data/site';
import { api } from '../services/api';
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppGlyphIcon } from './BrandIcons';

const FOOTER_LINKS = [
  ['Home', '/'],
  ['About Us', '/about-us'],
  ['Services', '/services'],
  ['Education & Training', '/education'],
  ['Innovation Lab', '/innovation-lab'],
  ['Opportunities', '/opportunities'],
  ['Our Network', '/our-network'],
];

const FOOTER_SUPPORT = [
  ['Terms & Conditions', '/terms-conditions'],
  ['Privacy Policy', '/privacy-policy'],
  ['FAQ', '/faqs'],
  ['Blog', '/blog'],
  ['Contact Us', '/contact-us'],
];

const SOCIAL_LINKS = [
  { label: 'Facebook', href: SITE.social.facebook, Icon: FacebookIcon },
  { label: 'LinkedIn', href: SITE.social.linkedin, Icon: LinkedInIcon },
  { label: 'Instagram', href: SITE.social.instagram, Icon: InstagramIcon },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus({ state: 'loading', message: '' });
    try {
      const res = await api.submitNewsletter({ email: email.trim(), source: 'footer', website: honeypot });
      setStatus({ state: 'success', message: res.message || 'Subscribed successfully!' });
      setEmail('');
    } catch (err) {
      setStatus({ state: 'error', message: err.message });
    }
  };

  return (
    <footer className="gx-purple-gradient text-white">
      <div className="gx-container grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:py-14">
        {/* Col 1: Brand + Official Contact + Follow Us */}
        <div className="lg:col-span-4">
          <Link
            to="/"
            className="inline-flex items-center rounded-md bg-white px-3 py-1.5"
            aria-label="Grexotix Home"
          >
            <img
              src={SITE.logo}
              alt="Grexotix — Enhancing Innovation"
              className="h-8 w-auto object-contain"
              width="128"
              height="46"
            />
          </Link>

          <ul className="mt-5 space-y-3 text-[14.5px] leading-relaxed text-white/90">
            <li>
              <a href={SITE.phoneHref} className="inline-flex items-center gap-2.5 transition-colors hover:text-brand-teal-light">
                <Phone className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                <span>{SITE.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.emailPrimary}`} className="inline-flex items-center gap-2.5 transition-colors hover:text-brand-teal-light">
                <Mail className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                <span>{SITE.emailPrimary}</span>
              </a>
            </li>
            <li>
              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-[#7AE99B] transition-colors hover:underline"
              >
                <WhatsAppGlyphIcon className="h-4 w-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-white" aria-hidden="true" />
              <span>
                {SITE.address.line1} {SITE.address.line2} {SITE.address.line3}
              </span>
            </li>
          </ul>

          <div className="mt-6">
            <p className="font-heading text-sm font-bold text-white">Follow us:</p>
            <div className="mt-3 flex items-center gap-2.5" aria-label="Social media links">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy transition-colors hover:bg-cyan hover:text-navy-deep"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div className="lg:col-span-2">
          <h3 className="font-heading text-[16px] font-bold tracking-wider text-white uppercase">
            Quick Links
          </h3>
          <ul className="mt-5 space-y-3 text-[14.5px]">
            {FOOTER_LINKS.map(([label, to]) => (
              <li key={to}>
                <Link
                  to={to}
                  className="inline-flex items-center gap-2 text-white/85 transition-colors hover:text-brand-teal-light"
                >
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-brand-teal-light" aria-hidden="true" />
                  <span>{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: SUPPORT */}
        <div className="lg:col-span-3">
          <h3 className="font-heading text-[16px] font-bold tracking-wider text-white uppercase">
            Support
          </h3>
          <ul className="mt-5 space-y-3 text-[14.5px]">
            {FOOTER_SUPPORT.map(([label, to]) => (
              <li key={to}>
                <Link
                  to={to}
                  className="inline-flex items-center gap-2 text-white/85 transition-colors hover:text-brand-teal-light"
                >
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-brand-teal-light" aria-hidden="true" />
                  <span>{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4: Newsletter + Refrens Badge */}
        <div className="lg:col-span-3">
          <h3 className="font-heading text-[16px] font-bold tracking-wider text-white uppercase">
            Subscribe to our newsletter!
          </h3>
          <p className="mt-3 text-[14.5px] text-white/85">
            Get the latest update of our company
          </p>

          <form onSubmit={handleSubscribe} className="mt-4 space-y-3" noValidate>
            <div>
              <label htmlFor="footer-newsletter" className="block text-sm font-semibold text-white">
                Email
              </label>
              <input
                id="footer-newsletter"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="mt-1.5 w-full rounded-md border border-white/25 bg-white px-3.5 py-2.5 text-sm text-brand-charcoal placeholder:text-slate-500 focus:border-brand-teal focus:outline-none"
              />
            </div>
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />
            <button
              type="submit"
              disabled={status.state === 'loading'}
              className="inline-flex cursor-pointer items-center justify-center rounded-md bg-white px-6 py-2.5 font-heading text-sm font-bold text-brand-primary transition-colors hover:bg-brand-lavender disabled:opacity-60"
            >
              {status.state === 'loading' ? 'Submitting...' : 'Submit'}
            </button>

            {status.state === 'success' && (
              <p role="status" className="flex items-center gap-1.5 text-xs text-emerald-200">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {status.message}
              </p>
            )}
            {status.state === 'error' && (
              <p role="alert" className="text-xs text-amber-200">
                {status.message}
              </p>
            )}
          </form>

          <a
            href={SITE.refrensUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block overflow-hidden rounded-lg transition-opacity hover:opacity-90"
            aria-label="Accounting Powered by Refrens.com"
          >
            <img
              src={SITE.refrensBadge}
              alt="Accounting Powered by Refrens.com"
              className="h-auto w-[210px] object-contain"
              width="210"
              height="68"
              loading="lazy"
            />
          </a>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="border-t border-white/15 bg-black/15">
        <div className="gx-container flex flex-col items-center justify-between gap-2 py-4 pr-16 text-center text-[13.5px] text-white/85 sm:flex-row sm:pr-20 sm:text-left">
          <p>© {new Date().getFullYear()} Grexotix Edutech. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/our-achievement" className="transition-colors hover:text-brand-teal-light">
              Our Achievement
            </Link>
            <Link to="/campus-to-corporate" className="transition-colors hover:text-brand-teal-light">
              Campus to Corporate
            </Link>
            <Link to="/our-products" className="transition-colors hover:text-brand-teal-light">
              Our Products
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
