import { useEffect, useState } from 'react';
import {
  Briefcase,
  Database,
  Globe,
  GraduationCap,
  Layers,
  MessageSquare,
  Search,
  Smartphone,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';

const CODE_LINES = [
  'import { Header, Hero } from "./components";',
  'export default function Website() {',
  '  return (',
  '    <main className="responsive-grid">',
  '      <Header brand="Grexotix" />',
  '      <Hero title="Build Faster" cta="Start" />',
  '      <section className="features" />',
  '    </main>',
  '  );',
  '}',
];

function WorkstationFrame({ label, badge, children }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/20 bg-[#24212A] shadow-[0_20px_50px_-16px_rgba(0,0,0,0.55)]">
      {/* Monitor Top Bar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#3B123B] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
        </div>
        <span className="font-heading text-[11px] font-semibold tracking-wider text-brand-lavender uppercase">
          {label}
        </span>
        <span className="font-heading text-[10px] font-bold tracking-wider text-brand-teal-light uppercase">
          {badge}
        </span>
      </div>
      <div className="flex-1 overflow-hidden p-3.5 sm:p-4">{children}</div>
    </div>
  );
}

/* SCENE 1: Website & Mobile Development */
export function WebDevMonitor({ active }) {
  const [visibleLines, setVisibleLines] = useState(CODE_LINES.length);

  useEffect(() => {
    if (!active) return undefined;
    setVisibleLines(1);
    const id = window.setInterval(() => {
      setVisibleLines((n) => (n >= CODE_LINES.length ? 2 : n + 1));
    }, 420);
    return () => window.clearInterval(id);
  }, [active]);

  return (
    <WorkstationFrame label="Web Development" badge="HTML · CSS · REACT">
      <div className="grid h-full grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="rounded-lg border border-white/10 bg-[#1B1820] p-3 font-mono text-[11px] leading-[1.65] text-brand-lavender sm:col-span-6">
          <p className="mb-1.5 border-b border-white/10 pb-1 text-[10px] text-white/60">App.jsx</p>
          {CODE_LINES.map((line, i) => (
            <div
              key={line}
              className={`flex gap-2.5 transition-opacity duration-300 ${i < visibleLines ? 'opacity-100' : 'opacity-45'}`}
            >
              <span className="w-4 select-none text-right text-white/35">{i + 1}</span>
              <span className={i === 0 ? 'text-brand-teal-light' : i === 5 ? 'text-[#E8B2E7]' : 'text-white/90'}>
                {line}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2.5 sm:col-span-6">
          <div className="flex-1 rounded-lg border border-white/15 bg-[#331B36] p-3">
            <div className="flex items-center justify-between border-b border-white/12 pb-2">
              <span className="h-2 w-14 rounded-sm bg-white/80" />
              <div className="flex gap-1.5">
                <span className="h-1.5 w-7 rounded-sm bg-white/40" />
                <span className="h-1.5 w-7 rounded-sm bg-white/40" />
                <span className="h-1.5 w-7 rounded-sm bg-brand-teal" />
              </div>
            </div>
            <div className="mt-3 space-y-2">
              <div className="h-3 w-4/5 rounded-sm bg-white/90" />
              <div className="h-2 w-3/5 rounded-sm bg-brand-lavender/55" />
              <div className="flex gap-2 pt-1">
                <span className="h-5 w-16 rounded-sm bg-brand-primary" />
                <span className="h-5 w-16 rounded-sm border border-brand-teal-light/70" />
              </div>
            </div>
            <div className="mt-3.5 grid grid-cols-3 gap-2">
              <div className="h-12 rounded border border-white/12 bg-white/5" />
              <div className="h-12 rounded border border-brand-teal/40 bg-brand-teal/15" />
              <div className="h-12 rounded border border-white/12 bg-white/5" />
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-lg border border-white/12 bg-[#1B1820] px-3 py-2">
            <Smartphone className="h-4 w-4 shrink-0 text-brand-teal-light" aria-hidden="true" />
            <div className="flex-1">
              <p className="font-heading text-[11px] font-bold text-white">Responsive Web &amp; Mobile App</p>
              <p className="text-[10px] text-white/65">Desktop · Tablet · iOS · Android</p>
            </div>
          </div>
        </div>
      </div>
    </WorkstationFrame>
  );
}

/* SCENE 2: Graphic Design & Creative Production */
export function GraphicDesignMonitor() {
  return (
    <WorkstationFrame label="Creative Design" badge="BRAND · ADS · SOCIAL">
      <div className="grid h-full grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="hidden flex-col gap-2 rounded-lg border border-white/10 bg-[#1B1820] p-2.5 text-[10px] text-white/85 sm:col-span-3 sm:flex">
          <p className="border-b border-white/10 pb-1 font-heading font-bold tracking-wider text-white/60 uppercase">
            Layers
          </p>
          {['Headline Type', 'Product Visual', 'CTA Layout', 'Brand Grid', 'Backdrop'].map((layer, i) => (
            <div
              key={layer}
              className={`rounded px-2 py-1.5 ${
                i === 0 ? 'bg-brand-primary text-white font-semibold' : 'bg-white/6'
              }`}
            >
              {layer}
            </div>
          ))}
          <div className="mt-auto border-t border-white/10 pt-2">
            <p className="text-[9px] text-white/60 uppercase">Brand Palette</p>
            <div className="mt-1.5 flex gap-1.5">
              <span className="h-4 w-4 rounded-sm bg-[#81017E] ring-1 ring-white/30" />
              <span className="h-4 w-4 rounded-sm bg-[#3B123B] ring-1 ring-white/30" />
              <span className="h-4 w-4 rounded-sm bg-[#F2E8F3]" />
              <span className="h-4 w-4 rounded-sm bg-[#168C88]" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-2.5 sm:col-span-9">
          <div className="col-span-7 flex flex-col justify-between rounded-lg border border-white/25 bg-[#3B123B] p-4">
            <span className="font-mono text-[9px] text-brand-teal-light">1080 × 1080 · AD CREATIVE</span>
            <div className="my-2">
              <p className="font-heading text-lg font-extrabold leading-tight text-white">
                Brand Visual <span className="text-brand-teal-light">Identity</span>
              </p>
              <div className="mt-2 h-1 w-16 bg-brand-teal" />
              <p className="mt-2 text-[10px] text-brand-lavender/85">Grid-aligned typography &amp; campaign art direction</p>
            </div>
            <div className="flex items-center justify-between">
              <span className="rounded bg-white px-2.5 py-1 font-heading text-[9px] font-bold text-brand-primary uppercase">
                Campaign
              </span>
              <Layers className="h-4 w-4 text-brand-teal-light" aria-hidden="true" />
            </div>
          </div>

          <div className="col-span-5 flex flex-col gap-2.5">
            <div className="flex-1 rounded-lg border border-white/15 bg-[#81017E] p-3">
              <span className="font-mono text-[9px] text-white/80">REEL COVER</span>
              <div className="mt-2 h-2.5 w-4/5 rounded-sm bg-white/90" />
              <div className="mt-1.5 h-2 w-1/2 rounded-sm bg-brand-lavender" />
            </div>
            <div className="flex-1 rounded-lg bg-[#FAF8FA] p-3 text-brand-dark">
              <span className="font-mono text-[9px] font-bold text-brand-teal-dark">PRINT / DECK</span>
              <p className="mt-1.5 font-heading text-xs font-extrabold">Corporate Profile</p>
              <div className="mt-2 flex gap-1">
                <span className="h-4 flex-1 rounded-sm bg-brand-primary" />
                <span className="h-4 w-5 rounded-sm bg-brand-teal" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </WorkstationFrame>
  );
}

/* SCENE 3: Meta Ads & Digital Marketing */
export function MetaAdsMonitor() {
  return (
    <WorkstationFrame label="Digital Marketing" badge="PAID CAMPAIGNS">
      <div className="grid h-full grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="flex flex-col gap-2 rounded-lg border border-white/10 bg-[#1B1820] p-3 sm:col-span-7">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-heading text-[11px] font-bold text-white">Campaign Setup &amp; Optimization</span>
            <span className="rounded bg-brand-teal/25 px-2 py-0.5 font-heading text-[9px] font-bold text-brand-teal-light">
              WORKFLOW
            </span>
          </div>
          {[
            ['Objective', 'Lead Generation & Brand Reach'],
            ['Placements', 'Facebook Feed · Instagram Reels · Stories'],
            ['Targeting', 'Geo-Radius · Interest Segments · Lookalike'],
          ].map(([k, v]) => (
            <div key={k} className="rounded border border-white/10 bg-[#2C2330] px-2.5 py-2">
              <p className="font-heading text-[9px] font-bold tracking-wider text-brand-teal-light uppercase">{k}</p>
              <p className="text-[11px] text-white/90">{v}</p>
            </div>
          ))}

          <div className="mt-auto rounded border border-white/10 bg-[#24212A] p-2.5">
            <div className="flex items-center justify-between text-[9px] text-white/70">
              <span>Audience Engagement Trend</span>
              <TrendingUp className="h-3.5 w-3.5 text-brand-teal-light" aria-hidden="true" />
            </div>
            <svg viewBox="0 0 240 46" className="mt-1.5 h-11 w-full" aria-hidden="true">
              <polyline
                fill="none"
                stroke="#7AD7D2"
                strokeWidth="2.5"
                strokeLinecap="round"
                points="4,40 44,34 84,36 124,22 164,25 204,12 236,8"
              />
              <polyline
                fill="none"
                stroke="#E8B2E7"
                strokeWidth="2"
                strokeDasharray="4 4"
                points="4,42 52,38 100,30 148,26 196,18 236,15"
              />
            </svg>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 sm:col-span-5">
          <div className="rounded-lg border border-white/15 bg-[#3B123B] p-3">
            <p className="font-heading text-[10px] font-bold text-white">Instagram &amp; Facebook Ads</p>
            <p className="text-[9px] text-white/65">Sponsored Creative Slot</p>
            <div className="mt-2.5 flex h-16 items-center justify-center rounded bg-[#81017E] px-2 text-center">
              <span className="font-heading text-[10px] font-bold text-white">Creative A/B Testing</span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="h-2 w-20 rounded-sm bg-white/30" />
              <span className="rounded bg-white px-2 py-0.5 font-heading text-[9px] font-bold text-brand-primary">
                Learn More
              </span>
            </div>
          </div>

          <div className="flex flex-1 items-center gap-3 rounded-lg border border-white/12 bg-[#1B1820] p-3">
            <Target className="h-7 w-7 shrink-0 text-brand-teal-light" aria-hidden="true" />
            <div>
              <p className="font-heading text-[11px] font-bold text-white">Audience Targeting</p>
              <p className="text-[10px] text-white/65">Precision segments &amp; funnel retargeting</p>
            </div>
          </div>
        </div>
      </div>
    </WorkstationFrame>
  );
}

/* SCENE 4: SEO & Search Visibility */
export function SeoMonitor() {
  return (
    <WorkstationFrame label="SEO Analytics" badge="TECHNICAL SEO">
      <div className="grid h-full grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="flex flex-col gap-2 rounded-lg border border-white/10 bg-[#1B1820] p-3 sm:col-span-6">
          <div className="flex items-center gap-2 rounded border border-white/15 bg-[#2C2330] px-2.5 py-2 text-[11px] text-white">
            <Search className="h-3.5 w-3.5 text-brand-teal-light" aria-hidden="true" />
            <span>Keyword Intent &amp; Topic Mapping</span>
          </div>
          {[
            'On-Page Schema & Metadata',
            'Core Web Vitals & Mobile Speed',
            'Crawl & XML Sitemap Audit',
            'Local Search & Authority Links',
          ].map((item) => (
            <div key={item} className="rounded border-l-2 border-brand-teal bg-white/6 px-2.5 py-2 text-[11px] text-white/90">
              {item}
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between gap-2.5 sm:col-span-6">
          <div className="rounded-lg border border-white/15 bg-[#3B123B] p-3">
            <p className="font-heading text-[10px] font-bold tracking-wider text-brand-teal-light uppercase">
              Organic Visibility Trajectory
            </p>
            <div className="mt-3 flex h-24 items-end gap-2">
              {[22, 34, 41, 52, 64, 74, 88].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-brand-teal"
                  style={{ height: `${h}%`, opacity: 0.55 + i * 0.06 }}
                />
              ))}
            </div>
            <div className="mt-2 flex justify-between text-[9px] text-white/70">
              <span>Audit</span>
              <span>Optimize</span>
              <span>Index</span>
              <span>Grow</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-lg border border-white/12 bg-[#1B1820] px-3 py-2.5">
            <Globe className="h-4 w-4 shrink-0 text-brand-teal-light" aria-hidden="true" />
            <div>
              <p className="font-heading text-[11px] font-bold text-white">Search Engine Discovery</p>
              <p className="text-[10px] text-white/65">Semantic HTML &amp; clean URL structure</p>
            </div>
          </div>
        </div>
      </div>
    </WorkstationFrame>
  );
}

/* SCENE 5: AI Agents & Automation */
export function AiAgentsMonitor() {
  const nodes = [
    { label: 'Trigger', sub: 'Form / Chat', border: 'border-brand-teal-light/60' },
    { label: 'AI Agent', sub: 'Context & Route', border: 'border-[#E8B2E7]/70' },
    { label: 'Workflow', sub: 'CRM · MySQL', border: 'border-white/35' },
    { label: 'Action', sub: 'Auto Reply', border: 'border-brand-teal-light/60' },
  ];

  return (
    <WorkstationFrame label="AI Automation" badge="AI WORKFLOWS">
      <div className="flex h-full flex-col gap-3">
        <div className="rounded-lg border border-white/10 bg-[#1B1820] p-3.5">
          <p className="mb-3 font-heading text-[10px] font-bold tracking-wider text-white/65 uppercase">
            Automated Process Pipeline
          </p>
          <div className="grid grid-cols-4 items-center gap-2">
            {nodes.map((node, idx) => (
              <div key={node.label} className="relative flex flex-col items-center">
                <div className={`w-full rounded border bg-[#3B123B] px-2 py-2.5 text-center ${node.border}`}>
                  <p className="font-heading text-[10px] font-bold text-white sm:text-[11px]">{node.label}</p>
                  <p className="mt-0.5 text-[9px] text-white/65">{node.sub}</p>
                </div>
                {idx < nodes.length - 1 && (
                  <span aria-hidden="true" className="absolute top-1/2 -right-2 z-10 h-0.5 w-2 bg-brand-teal-light" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 rounded-lg border border-white/15 bg-[#2C2330] p-3">
          <div className="mb-2 flex items-center gap-1.5 font-heading text-[10px] font-bold text-brand-teal-light uppercase">
            <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
            Business Assistant Workflow
          </div>
          <div className="space-y-2 text-[11px]">
            <div className="ml-auto max-w-[82%] rounded-lg bg-[#81017E] px-3 py-1.5 text-white">
              Qualify this training enquiry and suggest a Campus to Corporate track.
            </div>
            <div className="max-w-[88%] rounded-lg border border-white/15 bg-[#1B1820] px-3 py-2 text-brand-lavender">
              <span className="font-heading font-semibold text-brand-teal-light">Agent Response:</span>{' '}
              Categorized as Institutional Training · Recommended: Placement-Oriented Program · Queued for follow-up.
            </div>
          </div>
        </div>
      </div>
    </WorkstationFrame>
  );
}

/* SCENE 6: Digital Product Development */
export function ProductMonitor() {
  return (
    <WorkstationFrame label="Product Engineering" badge="WEB · APP · API">
      <div className="grid h-full grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="flex flex-col gap-2.5 rounded-lg border border-white/10 bg-[#1B1820] p-3 sm:col-span-8">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-heading text-[11px] font-bold text-white">SaaS Application Architecture</span>
            <span className="rounded bg-brand-teal/25 px-2 py-0.5 font-heading text-[9px] font-bold text-brand-teal-light">
              MODULAR
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded bg-[#3B123B] p-2.5">
              <p className="text-[9px] text-white/65 uppercase">Frontend</p>
              <p className="mt-1 font-heading text-[11px] font-bold text-white">React + UI</p>
            </div>
            <div className="rounded bg-[#3B123B] p-2.5">
              <p className="text-[9px] text-white/65 uppercase">Backend</p>
              <p className="mt-1 font-heading text-[11px] font-bold text-brand-teal-light">REST API</p>
            </div>
            <div className="rounded bg-[#3B123B] p-2.5">
              <p className="text-[9px] text-white/65 uppercase">Storage</p>
              <p className="mt-1 font-heading text-[11px] font-bold text-[#E8B2E7]">MySQL DB</p>
            </div>
          </div>
          <div className="mt-auto space-y-2 rounded border border-white/10 bg-[#2C2330] p-2.5">
            {['Authentication & Roles', 'Enquiry & Workflow Engine', 'Responsive Mobile Client'].map((row) => (
              <div key={row} className="flex items-center justify-between text-[10px] text-white/90">
                <span>{row}</span>
                <span className="h-1.5 w-14 overflow-hidden rounded-full bg-white/15">
                  <span className="block h-full w-4/5 rounded-full bg-brand-teal-light" />
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2.5 sm:col-span-4">
          <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-white/15 bg-[#3B123B] p-3 text-center">
            <Database className="h-6 w-6 text-brand-teal-light" aria-hidden="true" />
            <p className="mt-1.5 font-heading text-[11px] font-bold text-white">Data &amp; API Layer</p>
            <p className="text-[9px] text-white/65">Schema · Auth · Integrations</p>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-white/12 bg-[#1B1820] p-3 text-center">
            <Smartphone className="h-6 w-6 text-[#E8B2E7]" aria-hidden="true" />
            <p className="mt-1.5 font-heading text-[11px] font-bold text-white">Companion App</p>
            <p className="text-[9px] text-white/65">Synced iOS &amp; Android</p>
          </div>
        </div>
      </div>
    </WorkstationFrame>
  );
}

/* SCENE 7: Education & Training */
export function EducationTrainingMonitor() {
  return (
    <WorkstationFrame label="Education & Training" badge="SCHOOL · C2C · SKILL HUB">
      <div className="grid h-full grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="flex flex-col justify-between gap-2.5 rounded-lg border border-white/10 bg-[#1B1820] p-3.5 sm:col-span-7">
          <div className="flex items-center gap-2.5 border-b border-white/10 pb-2.5">
            <GraduationCap className="h-5 w-5 text-brand-teal-light" aria-hidden="true" />
            <p className="font-heading text-[12px] font-bold text-white">Structured Learning Pathways</p>
          </div>
          {[
            ['Schools', 'Technical, creative, life & leadership curriculum'],
            ['Campus to Corporate', 'Placement prep, aptitude, soft skills & AI literacy'],
            ['Skill Hub', 'Hands-on mentoring across career-focused domains'],
            ['Faculty Development', 'Modern pedagogy & digital classroom empowerment'],
          ].map(([title, desc]) => (
            <div key={title} className="rounded border-l-2 border-brand-teal bg-[#2C2330] px-3 py-2">
              <p className="font-heading text-[11px] font-bold text-white">{title}</p>
              <p className="text-[10px] text-white/70">{desc}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2.5 sm:col-span-5">
          <div className="flex flex-1 flex-col justify-center rounded-lg border border-white/15 bg-[#3B123B] p-4">
            <p className="font-heading text-[10px] font-bold tracking-wider text-brand-teal-light uppercase">
              Delivery Formats
            </p>
            <ul className="mt-2.5 space-y-2 text-[11px] font-medium text-white">
              <li className="border-b border-white/10 pb-1.5">On-Campus Workshops</li>
              <li className="border-b border-white/10 pb-1.5">Instructor-Led Online</li>
              <li>Hybrid Mentoring Cohorts</li>
            </ul>
          </div>
          <div className="flex items-center gap-2.5 rounded-lg border border-white/12 bg-[#81017E] px-3 py-3 text-white">
            <Users className="h-5 w-5 shrink-0 text-white" aria-hidden="true" />
            <div>
              <p className="font-heading text-[11px] font-bold">500+ Students Trained</p>
              <p className="text-[10px] text-white/85">Practical, project-driven cohorts</p>
            </div>
          </div>
        </div>
      </div>
    </WorkstationFrame>
  );
}

/* SCENE 8: Consulting & Strategy */
export function ConsultingMonitor() {
  return (
    <WorkstationFrame label="Strategic Consulting" badge="BUSINESS · EDTECH · TECH">
      <div className="grid h-full grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="flex flex-col gap-2.5 rounded-lg border border-white/10 bg-[#1B1820] p-3.5 sm:col-span-7">
          <div className="flex items-center gap-2.5 border-b border-white/10 pb-2.5">
            <Briefcase className="h-5 w-5 text-brand-teal-light" aria-hidden="true" />
            <p className="font-heading text-[12px] font-bold text-white">Advisory &amp; Execution Roadmap</p>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {[
              ['01', 'Discovery', 'Goals & institutional audit'],
              ['02', 'Strategy', 'Digital & training roadmap'],
              ['03', 'Execution', 'Systems & team rollout'],
              ['04', 'Review', 'Outcome evaluation & scale'],
            ].map(([num, label, desc]) => (
              <div key={label} className="rounded border border-white/12 bg-[#2C2330] p-2.5">
                <span className="font-heading text-[10px] font-bold text-brand-teal-light">{num}</span>
                <p className="mt-0.5 font-heading text-[11px] font-bold text-white">{label}</p>
                <p className="mt-0.5 text-[10px] text-white/65">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2.5 sm:col-span-5">
          <div className="flex-1 rounded-lg border border-white/15 bg-[#3B123B] p-4">
            <p className="font-heading text-[10px] font-bold tracking-wider text-brand-teal-light uppercase">
              Who We Advise
            </p>
            <ul className="mt-2.5 space-y-2 text-[11px] text-white/90">
              <li className="border-b border-white/10 pb-1.5">Startups &amp; SMEs</li>
              <li className="border-b border-white/10 pb-1.5">Schools &amp; Colleges</li>
              <li className="border-b border-white/10 pb-1.5">Corporate Teams</li>
              <li>Entrepreneurs &amp; Founders</li>
            </ul>
          </div>
          <div className="rounded-lg bg-[#81017E] px-3.5 py-2.5 text-center font-heading text-[11px] font-bold text-white">
            16+ Years Combined Team Expertise
          </div>
        </div>
      </div>
    </WorkstationFrame>
  );
}
