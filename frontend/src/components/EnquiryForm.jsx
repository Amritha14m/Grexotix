import { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { COUNTRIES, ENQUIRY_TYPES, INTERESTED_SERVICES } from '../data/site';
import { api, createIdempotencyKey } from '../services/api';
import Button from './ui/Button';

const INPUT_CLASS =
  'w-full rounded-lg border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-400 transition-colors focus:border-cyan-dark focus:ring-2 focus:ring-cyan/20 focus:outline-none';
const LABEL_CLASS = 'mb-1.5 block text-xs font-semibold tracking-wide text-navy uppercase';

export default function EnquiryForm({
  mode = 'contact',
  defaultEnquiryType = 'General Enquiry',
  defaultService = '',
  defaultMessage = '',
  sourcePage = '/contact-us',
  title = 'Send Us an Enquiry',
  subtitle = 'Share your requirements and our team will respond with a tailored plan.',
}) {
  const startedAtRef = useRef(Date.now());
  const idempotencyRef = useRef(createIdempotencyKey());
  const [form, setForm] = useState({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    country: 'India',
    enquiryType: defaultEnquiryType,
    interestedService: defaultService || (mode === 'quote' ? 'Web Development' : ''),
    budgetRange: '',
    timeline: '',
    message: defaultMessage,
    website: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [state, setState] = useState({ status: 'idle', message: '', referenceCode: '' });

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validateClient = () => {
    const errs = {};
    if (form.fullName.trim().length < 2) errs.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = 'Please enter a valid email address.';
    if (!/^[+]?[\d\s\-().]{7,25}$/.test(form.phone.trim())) errs.phone = 'Please enter a valid phone number.';
    if (mode === 'quote' && !form.interestedService.trim()) errs.interestedService = 'Please select a service.';
    if (form.message.trim().length < 10) errs.message = 'Please enter at least 10 characters describing your requirement.';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (state.status === 'loading') return;

    const errs = validateClient();
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      setState({ status: 'error', message: 'Please review the highlighted fields before submitting.', referenceCode: '' });
      return;
    }

    setState({ status: 'loading', message: '', referenceCode: '' });
    setFieldErrors({});

    try {
      const payload = {
        ...form,
        sourcePage,
        formStartedAt: startedAtRef.current,
      };
      const res =
        mode === 'quote'
          ? await api.submitQuote(payload, idempotencyRef.current)
          : await api.submitContact(payload, idempotencyRef.current);

      setState({
        status: 'success',
        message: res.message || 'Your enquiry has been received.',
        referenceCode: res.data?.referenceCode || '',
      });
      setForm({
        fullName: '',
        organization: '',
        email: '',
        phone: '',
        country: 'India',
        enquiryType: defaultEnquiryType,
        interestedService: defaultService || (mode === 'quote' ? 'Web Development' : ''),
        budgetRange: '',
        timeline: '',
        message: '',
        website: '',
      });
      startedAtRef.current = Date.now();
      idempotencyRef.current = createIdempotencyKey();
    } catch (err) {
      const serverDetails = err.details && typeof err.details === 'object' ? err.details : {};
      const mapped = {};
      Object.entries(serverDetails).forEach(([k, v]) => {
        if (Array.isArray(v) && v.length > 0) mapped[k] = v[0];
      });
      setFieldErrors(mapped);
      setState({ status: 'error', message: err.message, referenceCode: '' });
    }
  };

  return (
    <div className="rounded-xl border border-border-subtle bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-navy sm:text-2xl">{title}</h2>
        <p className="mt-1.5 text-sm text-body-muted">{subtitle}</p>
      </div>

      {state.status === 'success' && (
        <div role="status" className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
            <div>
              <p className="font-semibold">Enquiry Submitted Successfully</p>
              <p className="mt-1 text-sm">{state.message}</p>
              {state.referenceCode && (
                <p className="mt-2 inline-block rounded bg-white px-2.5 py-1 font-mono text-xs font-semibold text-emerald-800 border border-emerald-200">
                  Ref: {state.referenceCode}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {state.status === 'error' && state.message && (
        <div role="alert" className="mb-6 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{state.message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Honeypot anti-spam field */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => update('website', e.target.value)}
          className="hidden"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${mode}-fullName`} className={LABEL_CLASS}>Full Name *</label>
            <input
              id={`${mode}-fullName`}
              type="text"
              required
              value={form.fullName}
              onChange={(e) => update('fullName', e.target.value)}
              placeholder="Your full name"
              className={INPUT_CLASS}
            />
            {fieldErrors.fullName && <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>}
          </div>

          <div>
            <label htmlFor={`${mode}-organization`} className={LABEL_CLASS}>Organisation / Institution</label>
            <input
              id={`${mode}-organization`}
              type="text"
              value={form.organization}
              onChange={(e) => update('organization', e.target.value)}
              placeholder="Company, college, or school"
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label htmlFor={`${mode}-email`} className={LABEL_CLASS}>Email Address *</label>
            <input
              id={`${mode}-email`}
              type="email"
              required
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
              placeholder="name@organisation.com"
              className={INPUT_CLASS}
            />
            {fieldErrors.email && <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>}
          </div>

          <div>
            <label htmlFor={`${mode}-phone`} className={LABEL_CLASS}>Phone Number *</label>
            <input
              id={`${mode}-phone`}
              type="tel"
              required
              value={form.phone}
              onChange={(e) => update('phone', e.target.value)}
              placeholder="+91 98765 43210"
              className={INPUT_CLASS}
            />
            {fieldErrors.phone && <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>}
          </div>

          <div>
            <label htmlFor={`${mode}-country`} className={LABEL_CLASS}>Country *</label>
            <select
              id={`${mode}-country`}
              value={form.country}
              onChange={(e) => update('country', e.target.value)}
              className={INPUT_CLASS}
            >
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {mode === 'contact' ? (
            <div>
              <label htmlFor="contact-enquiryType" className={LABEL_CLASS}>Enquiry Type *</label>
              <select
                id="contact-enquiryType"
                value={form.enquiryType}
                onChange={(e) => update('enquiryType', e.target.value)}
                className={INPUT_CLASS}
              >
                {ENQUIRY_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          ) : (
            <div>
              <label htmlFor="quote-timeline" className={LABEL_CLASS}>Preferred Timeline</label>
              <select
                id="quote-timeline"
                value={form.timeline}
                onChange={(e) => update('timeline', e.target.value)}
                className={INPUT_CLASS}
              >
                <option value="">Select timeline (optional)</option>
                <option value="Immediate (Within 2 weeks)">Immediate (Within 2 weeks)</option>
                <option value="1–2 Months">1–2 Months</option>
                <option value="3–6 Months">3–6 Months</option>
                <option value="Exploring Options">Exploring Options</option>
              </select>
            </div>
          )}
        </div>

        <div className={mode === 'quote' ? 'grid grid-cols-1 gap-4 sm:grid-cols-2' : ''}>
          <div>
            <label htmlFor={`${mode}-interestedService`} className={LABEL_CLASS}>
              Interested Service {mode === 'quote' ? '*' : ''}
            </label>
            <select
              id={`${mode}-interestedService`}
              value={form.interestedService}
              onChange={(e) => update('interestedService', e.target.value)}
              className={INPUT_CLASS}
            >
              <option value="">Select a service or program</option>
              {INTERESTED_SERVICES.map((svc) => (
                <option key={svc} value={svc}>{svc}</option>
              ))}
            </select>
            {fieldErrors.interestedService && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.interestedService}</p>
            )}
          </div>

          {mode === 'quote' && (
            <div>
              <label htmlFor="quote-budgetRange" className={LABEL_CLASS}>Estimated Budget (Optional)</label>
              <select
                id="quote-budgetRange"
                value={form.budgetRange}
                onChange={(e) => update('budgetRange', e.target.value)}
                className={INPUT_CLASS}
              >
                <option value="">Prefer to discuss</option>
                <option value="Under ₹50,000 / $600">Under ₹50,000 / $600</option>
                <option value="₹50,000 – ₹1.5L / $600 – $1,800">₹50,000 – ₹1.5L / $600 – $1,800</option>
                <option value="₹1.5L – ₹5L / $1,800 – $6,000">₹1.5L – ₹5L / $1,800 – $6,000</option>
                <option value="₹5L+ / $6,000+">₹5L+ / $6,000+</option>
              </select>
            </div>
          )}
        </div>

        <div>
          <label htmlFor={`${mode}-message`} className={LABEL_CLASS}>Message / Requirements *</label>
          <textarea
            id={`${mode}-message`}
            rows={4}
            required
            value={form.message}
            onChange={(e) => update('message', e.target.value)}
            placeholder="Tell us about your project, training goals, audience, or questions..."
            className={INPUT_CLASS}
          />
          {fieldErrors.message && <p className="mt-1 text-xs text-red-600">{fieldErrors.message}</p>}
        </div>

        <Button type="submit" variant="primary" size="lg" disabled={state.status === 'loading'} className="w-full sm:w-auto">
          {state.status === 'loading' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              {mode === 'quote' ? 'Request Free Quote' : 'Submit Enquiry'}
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
