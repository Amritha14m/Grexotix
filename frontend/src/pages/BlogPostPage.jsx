import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, CheckCircle2, Clock } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import CtaBanner from '../components/CtaBanner';
import NotFoundPage from './NotFoundPage';
import { BLOG_POSTS, getBlogBySlug } from '../data/blog';

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = getBlogBySlug(slug);
  if (!post) return <NotFoundPage />;

  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  return (
    <>
      <Seo
        title={post.title}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        image={post.image}
      />
      <PageHero
        eyebrow={post.category}
        title={post.title}
        description={post.excerpt}
        breadcrumbs={[
          { label: 'Blog', to: '/blog' },
          { label: post.title },
        ]}
      />

      <article className="bg-off-white py-11 sm:py-14">
        <div className="gx-container max-w-4xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-charcoal/12 pb-4 text-xs text-charcoal-muted">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                {post.readTime}
              </span>
            </div>
            <Link to="/blog" className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              All Articles
            </Link>
          </div>

          <img
            src={post.image}
            alt={post.title}
            className="mt-7 aspect-[16/9] w-full rounded-2xl border border-charcoal/10 object-cover shadow-[var(--shadow-card)]"
          />

          <div className="mt-8 space-y-8">
            {post.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="text-xl font-extrabold text-charcoal sm:text-2xl">{sec.heading}</h2>
                {sec.paragraphs?.map((p) => (
                  <p key={p} className="mt-3 text-[15.5px] leading-relaxed text-charcoal-muted">{p}</p>
                ))}
                {sec.bullets && (
                  <ul className="mt-4 space-y-2.5">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-[15px] text-charcoal">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sec.table && (
                  <div className="mt-5 overflow-x-auto rounded-xl border border-charcoal/12 shadow-[var(--shadow-card)]">
                    <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                      <thead className="bg-plum-dark text-white">
                        <tr>
                          {sec.table.headers.map((h) => (
                            <th key={h} className="px-4 py-3 font-semibold">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-charcoal/10">
                        {sec.table.rows.map((row) => (
                          <tr key={row[0]} className="bg-white even:bg-lavender/50">
                            {row.map((cell, i) => (
                              <td key={cell} className={`px-4 py-3 ${i === 0 ? 'font-bold text-charcoal' : 'text-charcoal-muted'}`}>
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          <div className="mt-14 border-t border-charcoal/12 pt-10">
            <h3 className="text-lg font-extrabold text-charcoal">More Insights</h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  to={`/blog/${o.slug}`}
                  className="gx-surface-card gx-card-hover rounded-xl p-5"
                >
                  <p className="text-xs font-semibold text-teal-text">{o.category} · {o.date}</p>
                  <p className="mt-1.5 text-base font-bold text-charcoal">{o.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <CtaBanner title="Need Help Turning Traffic Into Real Enquiries?" />
    </>
  );
}
