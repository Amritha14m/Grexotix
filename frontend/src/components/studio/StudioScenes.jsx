import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  Globe,
  Layers,
  MessageSquare,
  Search,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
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

function WorkstationFrame({ label, badge, accent = 'cyan', children }) {
  const accentText = accent === 'orange' ? 'text-[#F47721]' : 'text-cyan';
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-700/80 bg-[#0B162B] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75)]">
      {/* Monitor Top Chrome */}
      <div className="flex items-center justify-between border-b border-slate-700/70 bg-[#0F1F3A] px-3.5 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-300 uppercase">
          {label}
        </span>
        <span className={`font-mono text-[10px] font-bold tracking-wider uppercase ${accentText}`}>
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
    <WorkstationFrame label="studio / web-development" badge="HTML · CSS · REACT">
      <div className="grid h-full grid-cols-1 gap-3 sm:grid-cols-12">
        {/* Live Code Editor */}
        <div className="rounded-lg border border-slate-700/60 bg-[#060E1E] p-3 font-mono text-[11px] leading-[1.65] text-slate-200 sm:col-span-6">
          <p className="mb-1.5 border-b border-slate-800 pb-1 text-[10px] text-slate-400">App.jsx</p>
          {CODE_LINES.map((line, i) => (
            <div
              key={line}
              className={`flex gap-2.5 transition-opacity duration-300 ${i < visibleLines ? 'opacity-100' : 'opacity-15'}`}
            >
              <span className="w-4 select-none text-right text-slate-600">{i + 1}</span>
              <span className={i === 0 ? 'text-cyan' : i === 5 ? 'text-[#F47721]' : 'text-slate-200'}>
                {line}
              </span>
            </div>
          ))}
          <span className="mt-1 inline-block h-3.5 w-1.5 animate-pulse bg-cyan" aria-hidden="true" />
        </div>

        {/* Live Responsive Preview + Mobile Frame */}
        <div className="relative flex flex-col gap-2.5 sm:col-span-6">
          <div className="flex-1 rounded-lg border border-cyan/25 bg-[#10203E] p-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="h-2 w-14 rounded-full bg-cyan" />
              <div className="flex gap-1.5">
                <span className="h-1.5 w-7 rounded-full bg-slate-500" />
                <span className="h-1.5 w-7 rounded-full bg-slate-500" />
                <span className="h-1.5 w-7 rounded-full bg-[#F47721]" />
              </div>
            </div>
            <div className="mt-3 space-y-2">
              <div className="h-3 w-4/5 rounded bg-white/90" />
              <div className="h-2 w-3/5 rounded bg-slate-300/60" />
              <div className="flex gap-2 pt-1">
                <span className="h-5 w-16 rounded bg-[#F47721]" />
                <span className="h-5 w-16 rounded border border-cyan/60" />
              </div>
            </div>
            <div className="mt-3.5 grid grid-cols-3 gap-2">
              <div className="h-12 rounded-md border border-white/10 bg-white/5" />
              <div className="h-12 rounded-md border border-cyan/30 bg-cyan/10" />
              <div className="h-12 rounded-md border border-white/10 bg-white/5" />
            </div>
          </div>

          {/* Mobile App Frame */}
          <div className="flex items-center gap-2.5 rounded-lg border border-slate-700/70 bg-[#071124] px-3 py-2">
            <Smartphone className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
            <div className="flex-1">
              <p className="text-[11px] font-bold text-white">Responsive Web &amp; Mobile App</p>
              <p className="text-[10px] text-slate-400">Desktop · Tablet · iOS · Android preview synced</p>
            </div>
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
          </div>
        </div>
      </div>
    </WorkstationFrame>
  );
}

/* SCENE 2: Graphic Design & Creative Production */
export function GraphicDesignMonitor() {
  return (
    <WorkstationFrame label="studio / creative-design" badge="BRAND · ADS · SOCIAL" accent="orange">
      <div className="grid h-full grid-cols-1 gap-3 sm:grid-cols-12">
        {/* Layer Panel */}
        <div className="hidden flex-col gap-2 rounded-lg border border-slate-700/60 bg-[#060E1E] p-2.5 text-[10px] text-slate-300 sm:col-span-3 sm:flex">
          <p className="border-b border-slate-800 pb-1 font-bold tracking-wider text-slate-400 uppercase">Layers</p>
          {['Headline Type', 'Product Visual', 'CTA Badge', 'Brand Grid', 'Backdrop'].map((layer, i) => (
            <div
              key={layer}
              className={`flex items-center justify-between rounded px-2 py-1.5 ${
                i === 0 ? 'bg-cyan/15 text-cyan font-semibold' : 'bg-white/4'
              }`}
            >
              <span>{layer}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
            </div>
          ))}
          <div className="mt-auto pt-2 border-t border-slate-800">
            <p className="text-[9px] text-slate-400 uppercase">Swatches</p>
            <div className="mt-1.5 flex gap-1.5">
              <span className="h-4 w-4 rounded bg-[#101F3D] ring-1 ring-white/25" />
              <span className="h-4 w-4 rounded bg-cyan" />
              <span className="h-4 w-4 rounded bg-[#F47721]" />
              <span className="h-4 w-4 rounded bg-white" />
            </div>
          </div>
        </div>

        {/* Artboard Canvas */}
        <div className="grid grid-cols-12 gap-2.5 sm:col-span-9">
          {/* Primary Product Ad Artboard */}
          <div className="relative col-span-7 flex flex-col justify-between overflow-hidden rounded-lg border border-dashed border-cyan/55 bg-gradient-to-br from-[#101F3D] via-[#13325E] to-[#0B162B] p-4">
            <span className="text-[9px] font-mono text-cyan/80">1080 × 1080 · AD CREATIVE</span>
            <div className="my-2">
              <p className="font-heading text-lg font-extrabold leading-tight text-white">
                Brand Visual <span className="text-cyan">Identity</span>
              </p>
              <div className="mt-2 h-1.5 w-20 rounded-full bg-[#F47721]" />
              <p className="mt-2 text-[10px] text-slate-200">Grid-aligned typography &amp; campaign art direction</p>
            </div>
            <div className="flex items-center justify-between">
              <span className="rounded bg-[#F47721] px-2.5 py-1 text-[9px] font-bold text-white uppercase">Campaign</span>
              <Layers className="h-4 w-4 text-cyan/80" aria-hidden="true" />
            </div>
          </div>

          {/* Side Social Creatives */}
          <div className="col-span-5 flex flex-col gap-2.5">
            <div className="flex-1 rounded-lg border border-slate-700/70 bg-gradient-to-tr from-[#0B162B] to-[#164A76] p-3">
              <span className="text-[9px] font-mono text-slate-300">REEL COVER</span>
              <div className="mt-2 h-2.5 w-4/5 rounded bg-white/85" />
              <div className="mt-1.5 h-2 w-1/2 rounded bg-cyan" />
            </div>
            <div className="flex-1 rounded-lg border border-slate-700/70 bg-white p-3 text-navy">
              <span className="text-[9px] font-mono font-bold text-[#F47721]">PRINT / DECK</span>
              <p className="mt-1.5 font-heading text-xs font-extrabold">Corporate Profile</p>
              <div className="mt-2 flex gap-1">
                <span className="h-4 flex-1 rounded bg-navy" />
                <span className="h-4 w-5 rounded bg-cyan" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </WorkstationFrame>
  );
}

/* SCENE 3: Meta Ads & Digital Marketing (NO fake revenue stats) */
export function MetaAdsMonitor() {
  return (
    <WorkstationFrame label="studio / meta-ads-manager" badge="PAID CAMPAIGNS">
      <div className="grid h-full grid-cols-1 gap-3 sm:grid-cols-12">
        {/* Campaign Structure */}
        <div className="flex flex-col gap-2 rounded-lg border border-slate-700/60 bg-[#060E1E] p-3 sm:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-[11px] font-bold text-white">Campaign Setup &amp; Optimization</span>
            <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[9px] font-bold text-emerald-300">ACTIVE FLOW</span>
          </div>
          {[
            ['Objective', 'Lead Generation & Brand Reach'],
            ['Placements', 'Facebook Feed · Instagram Reels · Stories'],
            ['Targeting', 'Geo-Radius · Interest Segments · Lookalike'],
          ].map(([k, v]) => (
            <div key={k} className="rounded-md border border-slate-800 bg-[#0D1A33] px-2.5 py-2">
              <p className="text-[9px] font-bold tracking-wider text-cyan uppercase">{k}</p>
              <p className="text-[11px] text-slate-200">{v}</p>
            </div>
          ))}

          {/* Directional Optimization Curve (unlabeled trend visual — no fake metrics) */}
          <div className="mt-auto rounded-md border border-slate-800 bg-[#09142A] p-2.5">
            <div className="flex items-center justify-between text-[9px] text-slate-400">
              <span>Audience Engagement Trend</span>
              <TrendingUp className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
            </div>
            <svg viewBox="0 0 240 46" className="mt-1.5 h-11 w-full" aria-hidden="true">
              <polyline
                fill="none"
                stroke="#00C9E8"
                strokeWidth="2.5"
                strokeLinecap="round"
                points="4,40 44,34 84,36 124,22 164,25 204,12 236,8"
              />
              <polyline
                fill="none"
                stroke="#F47721"
                strokeWidth="2"
                strokeDasharray="4 4"
                points="4,42 52,38 100,30 148,26 196,18 236,15"
              />
            </svg>
          </div>
        </div>

        {/* Ad Creative Preview + Audience Radar */}
        <div className="flex flex-col gap-2.5 sm:col-span-5">
          <div className="rounded-lg border border-cyan/30 bg-[#0E1E3B] p-3">
            <div className="flex items-center gap-2">
              <span className="h-6 w-6 rounded-full bg-cyan/25" />
              <div>
                <p className="text-[10px] font-bold text-white">Instagram / Facebook Ad</p>
                <p className="text-[9px] text-slate-400">Sponsored Creative Slot</p>
              </div>
            </div>
            <div className="mt-2.5 flex h-16 items-center justify-center rounded-md bg-gradient-to-r from-[#168BC5] to-[#08172F] text-center">
              <span className="px-2 text-[10px] font-bold text-white">Creative A/B Testing Canvas</span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="h-2 w-20 rounded bg-slate-500/70" />
              <span className="rounded bg-[#F47721] px-2 py-0.5 text-[9px] font-bold text-white">Learn More</span>
            </div>
          </div>

          <div className="flex flex-1 items-center gap-3 rounded-lg border border-slate-700/70 bg-[#060E1E] p-3">
            <Target className="h-8 w-8 shrink-0 text-cyan" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-bold text-white">Audience Targeting</p>
              <p className="text-[10px] text-slate-400">Precision segments &amp; funnel retargeting</p>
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
    <WorkstationFrame label="studio / seo-analytics" badge="TECHNICAL SEO">
      <div className="grid h-full grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="flex flex-col gap-2 rounded-lg border border-slate-700/60 bg-[#060E1E] p-3 sm:col-span-6">
          <div className="flex items-center gap-2 rounded-md border border-slate-700 bg-[#0D1A33] px-2.5 py-2 text-[11px] text-slate-300">
            <Search className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
            <span>Keyword Intent &amp; Topic Mapping</span>
          </div>
          {[
            'On-Page Schema & Metadata',
            'Core Web Vitals & Mobile Speed',
            'Crawl & XML Sitemap Audit',
            'Local Search & Authority Links',
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 rounded-md bg-white/4 px-2.5 py-2 text-[11px] text-slate-100">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between gap-2.5 sm:col-span-6">
          <div className="rounded-lg border border-cyan/30 bg-[#0E1E3B] p-3">
            <p className="text-[10px] font-bold tracking-wider text-cyan uppercase">Organic Visibility Trajectory</p>
            <div className="mt-3 flex h-24 items-end gap-2">
              {[22, 34, 41, 52, 64, 74, 88].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-[#168BC5] to-cyan transition-all"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="mt-2 flex justify-between text-[9px] text-slate-400">
              <span>Audit</span>
              <span>Optimize</span>
              <span>Index</span>
              <span>Grow</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-lg border border-slate-700/70 bg-[#060E1E] px-3 py-2.5">
            <Globe className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-bold text-white">Search Engine &amp; AI Discovery</p>
              <p className="text-[10px] text-slate-400">Semantic structure &amp; clean URL hierarchy</p>
            </div>
          </div>
        </div>
      </div>
    </WorkstationFrame>
  );
}

/* SCENE 5: AI Agents & Automation (Practical, zero sci-fi robots) */
export function AiAgentsMonitor() {
  const nodes = [
    { label: 'Trigger', sub: 'Form / Chat', color: 'border-cyan/60 text-cyan' },
    { label: 'AI Agent', sub: 'Context & Route', color: 'border-[#F47721] text-[#F47721]' },
    { label: 'Workflow', sub: 'CRM · MySQL', color: 'border-blue-400 text-blue-300' },
    { label: 'Action', sub: 'Auto Reply', color: 'border-emerald-400 text-emerald-300' },
  ];

  return (
    <WorkstationFrame label="studio / ai-automation" badge="AI WORKFLOWS" accent="orange">
      <div className="flex h-full flex-col gap-3">
        {/* Connected Node Flow */}
        <div className="relative rounded-lg border border-slate-700/60 bg-[#060E1E] p-3.5">
          <p className="mb-3 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
            Automated Process Pipeline
          </p>
          <div className="grid grid-cols-4 items-center gap-2">
            {nodes.map((node, idx) => (
              <div key={node.label} className="relative flex flex-col items-center">
                <div className={`w-full rounded-lg border bg-[#0E1E3B] px-2 py-2.5 text-center ${node.color}`}>
                  <p className="text-[10px] font-extrabold text-white sm:text-[11px]">{node.label}</p>
                  <p className="mt-0.5 text-[9px] text-slate-400">{node.sub}</p>
                </div>
                {idx < nodes.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 -right-2 z-10 h-0.5 w-2 bg-cyan animate-pulse"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Practical AI Assistant Preview */}
        <div className="flex-1 rounded-lg border border-cyan/25 bg-[#0D1A33] p-3">
          <div className="mb-2 flex items-center gap-1.5 text-[10px] font-bold text-cyan uppercase">
            <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
            Business Assistant Workflow
          </div>
          <div className="space-y-2 text-[11px]">
            <div className="ml-auto max-w-[82%] rounded-lg bg-slate-700/60 px-3 py-1.5 text-slate-100">
              Qualify this training enquiry and suggest a suitable Campus to Corporate track.
            </div>
            <div className="max-w-[88%] rounded-lg border border-cyan/30 bg-[#060E1E] px-3 py-2 text-slate-200">
              <span className="inline-flex items-center gap-1 font-semibold text-cyan">
                <Sparkles className="h-3 w-3" aria-hidden="true" /> Agent Response:
              </span>{' '}
              Categorized as Institutional Training · Recommended: Placement-Oriented Program · Logged to CRM queue.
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
    <WorkstationFrame label="studio / product-engineering" badge="WEB · APP · API">
      <div className="grid h-full grid-cols-1 gap-3 sm:grid-cols-12">
        {/* Product Dashboard */}
        <div className="flex flex-col gap-2.5 rounded-lg border border-slate-700/60 bg-[#060E1E] p-3 sm:col-span-8">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-[11px] font-bold text-white">SaaS Application Workspace</span>
            <span className="rounded bg-cyan/15 px-2 py-0.5 text-[9px] font-bold text-cyan">LIVE PREVIEW</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-md bg-[#0E1E3B] p-2.5">
              <p className="text-[9px] text-slate-400 uppercase">Frontend</p>
              <p className="mt-1 text-[11px] font-bold text-white">React + UI</p>
            </div>
            <div className="rounded-md bg-[#0E1E3B] p-2.5">
              <p className="text-[9px] text-slate-400 uppercase">Backend</p>
              <p className="mt-1 text-[11px] font-bold text-cyan">REST API</p>
            </div>
            <div className="rounded-md bg-[#0E1E3B] p-2.5">
              <p className="text-[9px] text-slate-400 uppercase">Storage</p>
              <p className="mt-1 text-[11px] font-bold text-[#F47721]">MySQL DB</p>
            </div>
          </div>
          <div className="mt-auto space-y-2 rounded-md border border-slate-800 bg-[#0A162C] p-2.5">
            {['Authentication & Roles', 'Enquiry & Workflow Engine', 'Responsive Mobile Client'].map((row) => (
              <div key={row} className="flex items-center justify-between text-[10px] text-slate-200">
                <span>{row}</span>
                <span className="h-1.5 w-14 overflow-hidden rounded-full bg-slate-700">
                  <span className="block h-full w-4/5 rounded-full bg-cyan" />
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Connected Database / Mobile Column */}
        <div className="flex flex-col gap-2.5 sm:col-span-4">
          <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-cyan/30 bg-[#0E1E3B] p-3 text-center">
            <Database className="h-6 w-6 text-cyan" aria-hidden="true" />
            <p className="mt-1.5 text-[11px] font-bold text-white">Data &amp; API Layer</p>
            <p className="text-[9px] text-slate-400">Schema · Auth · Integrations</p>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-slate-700/70 bg-[#060E1E] p-3 text-center">
            <Smartphone className="h-6 w-6 text-[#F47721]" aria-hidden="true" />
            <p className="mt-1.5 text-[11px] font-bold text-white">Companion App</p>
            <p className="text-[9px] text-slate-400">Synced iOS &amp; Android</p>
          </div>
        </div>
      </div>
    </WorkstationFrame>
  );
}
