import { useMemo, useState } from 'react';
import { Clock, Search } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import CtaBanner from '../components/CtaBanner';
import { SKILL_HUB_COURSES } from '../data/skillHub';

const CATEGORIES = ['All', 'Technical', 'Non-Technical', 'Management'];

const BADGE_MAP = {
  Technical: 'bg-lavender text-primary border-primary/20',
  'Non-Technical': 'bg-teal/10 text-teal-text border-teal/25',
  Management: 'bg-plum-dark/10 text-plum-dark border-plum-dark/20',
};

export default function SkillHubPage() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SKILL_HUB_COURSES.filter((c) => {
      const catOk = category === 'All' || c.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return `${c.name} ${c.areas} ${c.applications} ${c.scope}`.toLowerCase().includes(q);
    });
  }, [category, query]);

  return (
    <>
      <Seo
        title="Skill Hub — Technical, Non-Technical & Management Courses"
        description="Explore Grexotix Skill Hub practical courses spanning Web Development, AI, Python, Digital Marketing, Communicative English, Leadership, and Project Management."
        path="/skill-hub"
      />
      <PageHero
        eyebrow="Grexotix Skill Hub"
        title="Career-Focused Courses Built for"
        highlight="Real-World Skills"
        description="Hands-on mentorship across Technical, Non-Technical, and Management tracks designed for students, graduates, freelancers, and working professionals."
        breadcrumbs={[{ label: 'Skill Hub' }]}
        actions={
          <Button to="/register-for-events" variant="primary" size="lg">
            Register for Upcoming Batch
          </Button>
        }
      />

      <section className="bg-off-white py-11 sm:py-14">
        <div className="gx-container">
          {/* Controls */}
          <div className="gx-surface-card flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Course categories">
              {CATEGORIES.map((cat) => {
                const count =
                  cat === 'All'
                    ? SKILL_HUB_COURSES.length
                    : SKILL_HUB_COURSES.filter((c) => c.category === cat).length;
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`cursor-pointer rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                      active ? 'bg-primary text-white shadow-xs' : 'bg-lavender/70 text-charcoal hover:bg-lavender hover:text-primary'
                    }`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-charcoal-muted" aria-hidden="true" />
              <input
                type="search"
                aria-label="Search Skill Hub courses"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Python, SEO, Agile..."
                className="w-full rounded-lg border border-charcoal/15 bg-off-white py-2 pr-3 pl-9 text-sm text-charcoal placeholder:text-charcoal-muted/70 focus:border-primary focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="gx-surface-card mt-10 rounded-xl p-12 text-center">
              <p className="text-base font-bold text-charcoal">No courses matched “{query}”.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
                className="mt-3 cursor-pointer text-sm font-semibold text-primary hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((course) => (
                <article
                  key={course.category + course.name}
                  className="gx-surface-card gx-card-hover flex flex-col rounded-xl p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${BADGE_MAP[course.category]}`}>
                      {course.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-charcoal-muted">
                      <Clock className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                      {course.duration}
                    </span>
                  </div>
                  <h2 className="mt-3.5 text-lg font-extrabold text-charcoal">{course.name}</h2>
                  <dl className="mt-3.5 flex-1 space-y-2.5 text-xs leading-relaxed">
                    <div>
                      <dt className="font-bold text-teal-text uppercase">Key Areas Covered</dt>
                      <dd className="text-charcoal">{course.areas}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-teal-text uppercase">Real-Life Applications</dt>
                      <dd className="text-charcoal-muted">{course.applications}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-teal-text uppercase">Career Scope</dt>
                      <dd className="text-charcoal-muted">{course.scope}</dd>
                    </div>
                  </dl>
                  <div className="mt-5 border-t border-charcoal/10 pt-4">
                    <Button
                      to={`/contact-us?service=${encodeURIComponent('Skill Hub Course')}&course=${encodeURIComponent(course.name)}`}
                      variant="primary"
                      size="sm"
                      className="w-full"
                    >
                      Enroll / Enquire Now
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBanner
        title="Need Customized Training for a Group or Department?"
        description="Explore our Campus to Corporate tracks or request a custom institutional cohort."
        primaryLabel="View Campus to Corporate"
        primaryTo="/campus-to-corporate"
      />
    </>
  );
}
