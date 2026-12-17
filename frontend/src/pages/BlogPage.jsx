import { Link } from 'react-router-dom';
import { Calendar, ChevronRight, Clock } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import CtaBanner from '../components/CtaBanner';
import { BLOG_POSTS } from '../data/blog';

export default function BlogPage() {
  return (
    <>
      <Seo
        title="Insights & Blog — Digital Marketing, SEO & Web Strategy"
        description="Practical experiments, conversion breakdowns, and honest SEO insights from the Grexotix team."
        path="/blog"
      />
      <PageHero
        eyebrow="Insights & Blog"
        title="Practical Guides &"
        highlight="Digital Experiments"
        description="Real data, transparent marketing tests, and web strategy insights from Grexotix."
        breadcrumbs={[{ label: 'Blog' }]}
      />

      <section className="bg-off-white py-12 sm:py-14">
        <div className="gx-container grid grid-cols-1 gap-6 md:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="gx-surface-card gx-card-hover group flex flex-col overflow-hidden rounded-2xl"
            >
              <img
                src={post.image}
                alt={post.title}
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-3 text-xs text-charcoal-muted">
                  <span className="rounded border border-primary/20 bg-lavender px-2.5 py-0.5 font-semibold text-primary">{post.category}</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                    {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>
                <h2 className="mt-3 text-lg font-extrabold leading-snug text-charcoal group-hover:text-primary">
                  {post.title}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal-muted">{post.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Read Full Article <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Want to Audit Your Website or Marketing Funnel?"
        description="Get practical, conversion-focused recommendations tailored to your audience and market."
      />
    </>
  );
}
