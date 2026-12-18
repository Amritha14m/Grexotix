import { assetUrl } from '../utils/assetUrl';

export const BLOG_POSTS = [
  {
    slug: 'meta-ads-500-rupees-experiment',
    title: "We Spent ₹500 on Meta Ads and Here's What Happened",
    category: 'Digital SEO',
    date: 'July 20, 2026',
    readTime: '4 min read',
    image: assetUrl('/images/photos/c2c-ai-future.jpg'),
    excerpt:
      'Most marketing playbooks dismiss micro-budgets. We loaded exactly ₹500 into a hyper-local Meta Ads campaign and documented the raw reach, clicks, CPC, and real business enquiries.',
    sections: [
      {
        heading: 'The Blueprint: How We Structured a ₹500 Budget',
        paragraphs: [
          'Let’s be completely honest: in digital marketing, ₹500 is pocket change. Most playbooks claim that spending less than a few thousand rupees wastes budget before the algorithm exits its learning phase.',
          'At Grexotix, we love testing boundaries. Rather than running a broad statewide campaign, we treated ₹500 as a tight, surgical validation test with three strict rules:',
        ],
        bullets: [
          'Hyper-Local Targeting: Geography locked strictly to regional business hubs instead of spreading impressions thin.',
          'Single-Ad Simplicity: One sharp, pain-point-driven creative instead of splitting ₹500 across multiple competing ad sets.',
          'High-Intent Offer: A direct, immediately actionable offer, such as a business dashboard audit, instead of vague brand awareness.',
        ],
      },
      {
        heading: 'The Raw Data: What ₹500 Actually Bought',
        paragraphs: ['Because regional auction competition differs significantly from major metros, our micro-budget stretched surprisingly far:'],
        table: {
          headers: ['Metric', 'Performance Realized', 'Takeaway'],
          rows: [
            ['Total Reach', '3,400+ Unique Users', 'Displayed to a tightly targeted regional business segment.'],
            ['Link Clicks', '42 Clicks', 'High-intent traffic sent straight to an optimized landing page.'],
            ['Average CPC', '~₹11.90', 'Highly efficient cost-per-click for a local B2B service category.'],
            ['Enquiries', '5 High-Value Leads', 'Real business owners requesting specific digital infrastructure help.'],
          ],
        },
      },
      {
        heading: 'Strategic Takeaway: Micro-Budgets vs. True Scaling',
        paragraphs: [
          'Did ₹500 build an empire? No. But it proved a core principle: strategy and message relevance always outperform raw spending. Weak copy simply burns ₹50,000 faster.',
          'To sustain reliable lead flow month after month, pair targeted paid experiments with a fast mobile landing page (under two seconds), intent-driven messaging, and a durable local/organic SEO foundation.',
        ],
      },
    ],
  },
  {
    slug: 'beautiful-website-zero-leads',
    title: 'Why This Website Gets Zero Leads Despite Looking Great',
    category: 'Digital SEO',
    date: 'July 20, 2026',
    readTime: '5 min read',
    image: assetUrl('/images/photos/hero-corporate.jpg'),
    excerpt:
      'A polished visual layout gets visitors to look, not automatically to enquire. Here are the three strategy disconnects that silently kill website conversions and how to fix them.',
    sections: [
      {
        heading: '1. The “Brochure” Trap: Flirting Instead of Directing',
        paragraphs: [
          'Many visually striking sites behave like luxury brochures: they present artwork beautifully but leave visitors guessing what to do next. If your only CTA is a tiny Contact link tucked into the corner, enquiries leak away.',
          'Place clear, action-oriented prompts, such as Request a Quote or Book a Consultation, in the hero section, mid-page checkpoints, and the bottom CTA banner so user intent meets an effortless next step.',
        ],
      },
      {
        heading: '2. Desktop Vanity vs. Mobile Reality',
        paragraphs: [
          'It is easy to admire a layout on a 27-inch studio monitor. Your buyers, however, are discovering you on smartphones while commuting or between meetings. Heavy animations, unoptimized images, and cramped multi-column grids cause instant bounces.',
          'Design mobile-first: simplify navigation, size buttons comfortably for thumbs, compress imagery, and verify real mobile viewport ergonomics across 360px to 430px widths.',
        ],
      },
      {
        heading: '3. Copy That Speaks to Ego Instead of Pain',
        paragraphs: [
          'Self-focused headlines filled with abstract buzzwords cause readers to tune out. Buyers care about how clearly you solve their actual problem.',
          'Instead of saying “We provide robust, high-performance web architecture,” say “We build fast, mobile-first websites engineered to convert visitors into enquiries.”',
        ],
      },
      {
        heading: 'The High-Converting Blueprint',
        table: {
          headers: ['Pillar', 'Focus', 'What It Solves'],
          rows: [
            ['Clarity Over Creativity', 'Explain what you offer within five seconds.', 'Eliminates bounce rates caused by confusion.'],
            ['Frictionless Action', 'Short, accessible enquiry forms and clear CTAs.', 'Stops visitors from abandoning the contact flow.'],
            ['Proof of Competence', 'Verified stats, real client brands, and authentic reviews.', 'Removes skepticism before someone clicks Submit.'],
          ],
        },
      },
    ],
  },
  {
    slug: 'can-seo-rank-new-website-30-days',
    title: 'Can SEO Rank a New Website in 30 Days?',
    category: 'Digital SEO',
    date: 'July 20, 2026',
    readTime: '4 min read',
    image: assetUrl('/images/photos/about-team.jpg'),
    excerpt:
      'Skip the fairy tales: no agency can guarantee high-competition first-page dominance in 30 days. Here is what a fresh domain can realistically win during its first month online.',
    sections: [
      {
        heading: 'Why Search Engines Make New Websites Wait',
        paragraphs: [
          'Search engines and AI answer engines operate on trust, authority, and consistent pattern recognition. A brand-new domain has zero crawl history or earned authority compared with established competitors.',
          'Shortcuts like automated content spam or low-quality backlink packages trigger penalties that bury fresh domains before they ever gain traction.',
        ],
      },
      {
        heading: 'What You Can Realistically Win in 30 Days',
        paragraphs: ['While broad national head terms take months, focused execution secures meaningful early visibility:'],
        bullets: [
          'Capture Specific Long-Tail Intent: Target precise local and service-specific queries with genuine buyer intent.',
          'Win Local Search Pods: Fully optimize your Google Business Profile, NAP consistency, and local schema.',
          'Structure for AI Answer Engines: Clean semantic HTML, crisp metadata, and direct FAQ answers help modern discovery tools cite your brand early.',
        ],
      },
      {
        heading: 'The Realistic 30-Day Growth Framework',
        table: {
          headers: ['Phase', 'Core Objective', 'What to Focus On'],
          rows: [
            ['Days 1–10', 'Technical Foundation', 'Clean architecture, Core Web Vitals, mobile speed, sitemap, and indexing.'],
            ['Days 11–20', 'Intent-Driven Content', 'Publish focused service pages and practical guides solving real buyer questions.'],
            ['Days 21–30', 'Distribution & Authority', 'Manual outreach, partner listings, Google reviews, and social amplification.'],
          ],
        },
      },
    ],
  },
];

export const getBlogBySlug = (slug) => BLOG_POSTS.find((p) => p.slug === slug);
