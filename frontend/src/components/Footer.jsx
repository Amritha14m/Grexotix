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
    <footer className="border-t border-white/12 bg-[#060024] text-white">
      <div className="gx-container grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:py-14">
        {/* Col 1: Prominent Grexotix Logo + Contact Details + Follow Us */}
        <div className="lg:col-span-4">
          <Link
            to="/"
            className="inline-flex items-center rounded-lg bg-white px-4 py-2.5 transition-transform duration-200 hover:scale-[1.02]"
            aria-label="Grexotix Home"
          >
            <img
              src={SITE.logo}
              alt="Grexotix — Enhancing Innovation"
              className="h-12 w-auto object-contain sm:h-14"
              width="220"
              height="80"
            />
          </Link>

          <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-slate-200">
            <li>
              <a
                href={SITE.phoneHref}
                className="gx-footer-link inline-flex items-center gap-2.5"
              >
                <Phone className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                <span>{SITE.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SITE.emailPrimary}`}
                className="gx-footer-link inline-flex items-center gap-2.5"
              >
                <Mail className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                <span>{SITE.emailPrimary}</span>
              </a>
            </li>
            <li>
              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="gx-footer-link inline-flex items-center gap-2.5 text-[#5CE888]"
              >
                <WhatsAppGlyphIcon className="h-4 w-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
              <span>
                {SITE.address.line1} {SITE.address.line2} {SITE.address.line3}
              </span>
            </li>
          </ul>

          <div className="mt-6">
            <p className="font-heading text-[14.5px] font-bold text-white">Follow us:</p>
            <div className="mt-3 flex items-center gap-3" aria-label="Social media links">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="gx-btn-hover inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#101F3D] hover:bg-cyan hover:text-navy-deep"
                >
                  <Icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Col 2: Quick Links (exact 7 approved links) */}
        <div className="lg:col-span-2">
          <h3 className="font-heading text-[17px] font-bold tracking-wider text-white uppercase">
            Quick Links
          </h3>
          <ul className="mt-5 space-y-3 text-[15px]">
            {FOOTER_LINKS.map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="gx-footer-link inline-flex items-center gap-2 text-slate-200">
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-cyan" aria-hidden="true" />
                  <span>{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Support */}
        <div className="lg:col-span-3">
          <h3 className="font-heading text-[17px] font-bold tracking-wider text-white uppercase">
            Support
          </h3>
          <ul className="mt-5 space-y-3 text-[15px]">
            {FOOTER_SUPPORT.map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="gx-footer-link inline-flex items-center gap-2 text-slate-200">
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-cyan" aria-hidden="true" />
                  <span>{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4: Newsletter + Reduced Secondary Refrens Logo */}
        <div className="lg:col-span-3">
          <h3 className="font-heading text-[17px] font-bold tracking-wider text-white uppercase">
            Subscribe to our newsletter!
          </h3>
          <p className="mt-3 text-[15px] text-slate-300">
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
                className="gx-input mt-1.5 text-[15px]"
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
              className="gx-btn-hover inline-flex cursor-pointer items-center justify-center rounded-lg bg-orange-cta px-6 py-2.5 font-heading text-[15px] font-bold text-white hover:bg-orange-hover disabled:opacity-60"
            >
              {status.state === 'loading' ? 'Submitting...' : 'Submit'}
            </button>

            {status.state === 'success' && (
              <p role="status" className="flex items-center gap-1.5 text-sm text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                {status.message}
              </p>
            )}
            {status.state === 'error' && (
              <p role="alert" className="text-sm text-amber-300">
                {status.message}
              </p>
            )}
          </form>

          {/* Secondary Reference Badge — deliberately compact */}
          <a
            href={SITE.refrensUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block overflow-hidden rounded-md opacity-80 transition-opacity duration-200 hover:opacity-100"
            aria-label="Accounting Powered by Refrens.com"
          >
            <img
              src={SITE.refrensBadge}
              alt="Accounting Powered by Refrens.com"
              className="h-auto w-[128px] object-contain"
              width="128"
              height="42"
              loading="lazy"
            />
          </a>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="border-t border-white/10 bg-black/25">
        <div className="gx-container py-4 text-center text-[14px] text-slate-300">
          <p>© {new Date().getFullYear()} Grexotix Edutech. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
