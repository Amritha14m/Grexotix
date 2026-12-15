import { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, MapPin, Send } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import { JOB_OPENINGS } from '../data/educationAndLab';
import { SITE } from '../data/site';
import { api, createIdempotencyKey } from '../services/api';

const INPUT_CLASS =
  'w-full rounded-lg border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-navy focus:border-cyan-dark focus:ring-2 focus:ring-cyan/20 focus:outline-none';
const LABEL_CLASS = 'mb-1.5 block text-xs font-semibold tracking-wide text-navy uppercase';

const VALUES = ['Innovation', 'Collaboration', 'Integrity', 'Customer-Centric Excellence'];
const WHY_WORK = [
  { num: '01', title: 'Inspiring Work Environment', desc: 'A team that values creativity, diversity, and fresh ideas.' },
  { num: '02', title: 'Growth Opportunities', desc: 'Continuous learning, mentoring, and real ownership.' },
  { num: '03', title: 'Impactful Work', desc: 'Projects that shape businesses, campuses, and learner futures.' },
  { num: '04', title: 'Work-Life Balance', desc: 'Supportive collaboration balancing professional and personal priorities.' },
];

export default function CareersPage() {
  const startedAtRef = useRef(Date.now());
  const idempotencyRef = useRef(createIdempotencyKey());
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    position: JOB_OPENINGS[0].title,
    experienceLevel: 'Experienced',
    yearsOfExperience: '1–2 Years',
    portfolioUrl: '',
    message: '',
    website: '',
  });
  const [state, setState] = useState({ status: 'idle', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (state.status === 'loading') return;
    setState({ status: 'loading', message: '' });
    try {
      const res = await api.submitCareer(
        { ...form, sourcePage: '/careers', formStartedAt: startedAtRef.current },
        idempotencyRef.current,
      );
      setState({ status: 'success', message: res.message });
      setForm({
        fullName: '',
        email: '',
        phone: '',
        position: JOB_OPENINGS[0].title,
        experienceLevel: 'Experienced',
        yearsOfExperience: '1–2 Years',
        portfolioUrl: '',
        message: '',
        website: '',
      });
      startedAtRef.current = Date.now();
      idempotencyRef.current = createIdempotencyKey();
    } catch (err) {
      setState({ status: 'error', message: err.message });
    }
  };

  return (
    <>
      <Seo
        title="Careers — Join the Grexotix Team"
        description="Explore full-time career opportunities at Grexotix Edutech LLP including Full Stack Developer and Graphic Designer roles."
        path="/careers"
      />
      <PageHero
        eyebrow="Careers"
        title="Let Us Grow as a"
        highlight="Team"
        description={`Browse open positions or share your portfolio directly with ${SITE.emailHr}.`}
        breadcrumbs={[
          { label: 'Careers & Internships', to: '/opportunities' },
          { label: 'Careers' },
        ]}
      />

      <section className="bg-white py-11 sm:py-14">
        <div className="gx-container">
          <div className="flex flex-wrap gap-2">
            {VALUES.map((v) => (
              <span key={v} className="rounded-full border border-cyan/30 bg-cyan/10 px-4 py-1.5 text-xs font-bold text-navy">
                {v}
              </span>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_WORK.map((w) => (
              <div key={w.num} className="rounded-xl border border-border-subtle bg-surface-light p-5">
                <span className="font-heading text-xl font-extrabold text-cyan-dark">{w.num}</span>
                <h2 className="mt-2 text-base font-bold text-navy">{w.title}</h2>
                <p className="mt-1.5 text-sm text-body-muted">{w.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-14 text-2xl font-extrabold text-navy">Current Openings</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {JOB_OPENINGS.map((job) => (
              <div key={job.title} className="rounded-2xl border border-border-subtle bg-white p-6 shadow-[var(--shadow-card)]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-navy px-3 py-1 text-xs font-bold text-cyan">{job.type}</span>
                  <span className="inline-flex items-center gap-1 text-xs text-body-muted">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {job.location}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-extrabold text-navy">{job.title}</h3>
                <p className="mt-1 text-xs font-semibold text-brand-blue">Experience Needed: {job.experience}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-body">
                  {job.skills.map((sk) => (
                    <li key={sk} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-dark" aria-hidden="true" />
                      <span>{sk}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <Button
                    href="#apply-form"
                    variant="outline"
                    size="sm"
                    onClick={() => setForm((prev) => ({ ...prev, position: job.title }))}
                  >
                    Apply for {job.title}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="apply-form" className="scroll-mt-20 border-t border-border-subtle bg-surface-light py-16">
        <div className="gx-container max-w-3xl">
          <div className="rounded-2xl border border-border-subtle bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
            <h2 className="text-2xl font-extrabold text-navy">Submit Your Application</h2>
            <p className="mt-1 text-sm text-body-muted">
              Include a Google Drive, LinkedIn, GitHub, or portfolio link to your resume for faster screening.
            </p>

            {state.status === 'success' && (
              <div role="status" className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>{state.message}</span>
              </div>
            )}
            {state.status === 'error' && (
              <div role="alert" className="mt-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-800">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                <span>{state.message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <input type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm((p) => ({ ...p, website: e.target.value }))} className="hidden" aria-hidden="true" />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="car-name" className={LABEL_CLASS}>Full Name *</label>
                  <input id="car-name" required value={form.fullName} onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="car-email" className={LABEL_CLASS}>Email Address *</label>
                  <input id="car-email" type="email" required value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="car-phone" className={LABEL_CLASS}>Phone Number *</label>
                  <input id="car-phone" type="tel" required value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="car-position" className={LABEL_CLASS}>Position Applying For *</label>
                  <input id="car-position" required value={form.position} onChange={(e) => setForm((p) => ({ ...p, position: e.target.value }))} className={INPUT_CLASS} />
                </div>
                <div>
                  <label htmlFor="car-exp" className={LABEL_CLASS}>Experience Level *</label>
                  <select id="car-exp" value={form.experienceLevel} onChange={(e) => setForm((p) => ({ ...p, experienceLevel: e.target.value }))} className={INPUT_CLASS}>
                    <option value="Fresher">Fresher</option>
                    <option value="Experienced">Experienced</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="car-yrs" className={LABEL_CLASS}>Years of Experience</label>
                  <input id="car-yrs" value={form.yearsOfExperience} onChange={(e) => setForm((p) => ({ ...p, yearsOfExperience: e.target.value }))} placeholder="e.g., 2 Years" className={INPUT_CLASS} />
                </div>
              </div>
              <div>
                <label htmlFor="car-url" className={LABEL_CLASS}>Resume / Portfolio Link (Optional)</label>
                <input id="car-url" type="url" value={form.portfolioUrl} onChange={(e) => setForm((p) => ({ ...p, portfolioUrl: e.target.value }))} placeholder="https://drive.google.com/..." className={INPUT_CLASS} />
              </div>
              <div>
                <label htmlFor="car-msg" className={LABEL_CLASS}>Cover Note &amp; Skills *</label>
                <textarea id="car-msg" required rows={4} value={form.message} onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))} placeholder="Briefly share your core skills, projects, and availability..." className={INPUT_CLASS} />
              </div>
              <Button type="submit" variant="primary" size="lg" disabled={state.status === 'loading'}>
                {state.status === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
                Submit Application
              </Button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
