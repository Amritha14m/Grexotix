import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Cloud,
  Globe,
  Layout,
  Mail,
  MapPin,
  Phone,
  Server,
  ShoppingCart,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import { SITE } from '../data/site';
import { api } from '../services/api';
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppBusinessIcon } from './BrandIcons';

const CORE_SERVICE_LINKS = [
  { label: 'IT Services', to: '/services/it-services', Icon: Server, color: 'text-sky-400' },
  { label: 'Web Development', to: '/services/web-development', Icon: Globe, color: 'text-cyan' },
  { label: 'WordPress Sites', to: '/services/wordpress-development', Icon: Layout, color: 'text-indigo-400' },
  { label: 'E-Commerce', to: '/services/e-commerce-development', Icon: ShoppingCart, color: 'text-emerald-400' },
  { label: 'Mobile Apps', to: '/services/mobile-apps', Icon: Smartphone, color: 'text-violet-400' },
  { label: 'SaaS Development', to: '/services/saas-development', Icon: Cloud, color: 'text-blue-400' },
  { label: 'Digital Marketing', to: '/services/digital-marketing', Icon: TrendingUp, color: 'text-orange-400' },
  { label: 'Consulting', to: '/consulting', Icon: Briefcase, color: 'text-amber-400' },
];

const SOCIAL_LINKS = [
  {
    label: 'Facebook',
    href: SITE.social.facebook,
    Icon: FacebookIcon,
    hoverClass: 'hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white',
    colorClass: 'text-[#60A5FA]',
  },
  {
    label: 'LinkedIn',
    href: SITE.social.linkedin,
    Icon: LinkedInIcon,
    hoverClass: 'hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white',
    colorClass: 'text-[#38BDF8]',
  },
  {
    label: 'Instagram',
    href: SITE.social.instagram,
    Icon: InstagramIcon,
    hoverClass: 'hover:border-[#E1306C] hover:bg-[#E1306C] hover:text-white',
    colorClass: 'text-[#F472B6]',
  },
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
    <footer className="bg-navy-deep text-slate-300">
      <div className="border-b border-white/10">
        <div className="gx-container grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-center rounded-lg bg-white px-3 py-1.5"
              aria-label="Grexotix Home"
            >
              <img
                src={SITE.logo}
                alt="Grexotix — Enhancing Innovation"
                className="h-9 w-auto object-contain"
                width="148"
                height="54"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {SITE.legalName} blends technology, education, consulting, and R&amp;D innovation to help businesses grow,
              institutions excel, and learners become future-ready across India and 9 countries.
            </p>
            <p className="mt-3 text-xs font-semibold tracking-wide text-cyan uppercase">{SITE.tagline}</p>

            {/* Social Media Icons (WhatsApp shown separately under contact details) */}
            <div className="mt-5 flex items-center gap-2.5" aria-label="Social media links">
              {SOCIAL_LINKS.map(({ label, href, Icon, hoverClass, colorClass }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/6 backdrop-blur-sm transition-colors ${colorClass} ${hoverClass}`}
                >
                  <Icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                ['Home', '/'],
                ['About Us', '/about-us'],
                ['Our Achievement', '/our-achievement'],
                ['VSR', '/vsr'],
                ['Client Testimonials', '/client-testimonials'],
                ['Innovation Lab', '/innovation-lab'],
                ['Our Products', '/our-products'],
                ['Our Network', '/our-network'],
                ['Our Associates', '/our-network#our-associates'],
                ['Careers & Internships', '/opportunities'],
                ['Insights & Blog', '/blog'],
                ['FAQs', '/faqs'],
                ['Contact Us', '/contact-us'],
              ].map(([label, to]) => (
                <li key={to + label}>
                  <Link to={to} className="text-slate-300 transition-colors hover:text-cyan">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Core Services */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">Our Core Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CORE_SERVICE_LINKS.map(({ label, to, Icon, color }) => (
                <li key={to}>
                  <Link to={to} className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-cyan">
                    <Icon className={`h-4 w-4 shrink-0 ${color}`} aria-hidden="true" />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Education & Contact */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">Education &amp; Contact</h3>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {[
                ['Campus to Corporate', '/campus-to-corporate'],
                ['K-12 Skill Development', '/schools'],
                ['Skill Hub', '/skill-hub'],
                ['Register for Events', '/register-for-events'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="text-slate-300 transition-colors hover:text-cyan">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-2.5 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                <span>
                  {SITE.address.line1} {SITE.address.line2} {SITE.address.line3}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a href={SITE.phoneHref} className="inline-flex items-center gap-2 hover:text-cyan">
                  <Phone className="h-4 w-4 text-cyan" aria-hidden="true" />
                  {SITE.phoneDisplay}
                </a>
                <a href={`mailto:${SITE.emailPrimary}`} className="inline-flex items-center gap-2 hover:text-cyan">
                  <Mail className="h-4 w-4 text-cyan" aria-hidden="true" />
                  {SITE.emailPrimary}
                </a>
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#4ADE80] hover:underline"
                >
                  <WhatsAppBusinessIcon className="h-5 w-5" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Newsletter */}
            <form onSubmit={handleSubscribe} className="mt-6" noValidate>
              <label htmlFor="footer-newsletter" className="block text-xs font-semibold tracking-wider text-white uppercase">
                Subscribe for Updates
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="min-w-0 flex-1 rounded-lg border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-cyan focus:outline-none"
                />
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
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-cyan px-4 py-2.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-[#19d6f2] disabled:opacity-60"
                >
                  {status.state === 'loading' ? '...' : 'Subscribe'}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              {status.state === 'success' && (
                <p role="status" className="mt-2 flex items-center gap-1.5 text-xs text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {status.message}
                </p>
              )}
              {status.state === 'error' && (
                <p role="alert" className="mt-2 text-xs text-orange-300">
                  {status.message}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="gx-container flex flex-col items-center justify-between gap-3 py-5 pr-16 text-xs text-slate-400 sm:flex-row sm:pr-20">
        <p>© {new Date().getFullYear()} {SITE.legalName}. All Rights Reserved.</p>
        <div className="flex flex-wrap items-center gap-5">
          <Link to="/privacy-policy" className="transition-colors hover:text-cyan">
            Privacy Policy
          </Link>
          <Link to="/terms-conditions" className="transition-colors hover:text-cyan">
            Terms of Use
          </Link>
          <Link to="/contact-us" className="transition-colors hover:text-cyan">
            Contact Us
          </Link>
        </div>
      </div>
    </footer>
  );
}
