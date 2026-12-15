import { ArrowRight } from 'lucide-react';
import Button from './ui/Button';

export default function CtaBanner({
  eyebrow,
  title,
  description,
  primaryLabel = 'Get a Quote',
  primaryTo = '/get-a-quote',
  secondaryLabel = 'Contact Our Team',
  secondaryTo = '/contact-us',
}) {
  return (
    <section className="gx-cta-gradient relative overflow-hidden py-16 text-white sm:py-20">
      <div className="gx-grid-dots pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />
      <div className="gx-container relative text-center">
        {eyebrow && (
          <p className="mb-3 text-xs font-bold tracking-[0.14em] text-cyan uppercase">{eyebrow}</p>
        )}
        <h2 className="mx-auto max-w-3xl text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-200">{description}</p>
        )}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Button to={primaryTo} variant="primary" size="lg">
            {primaryLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button to={secondaryTo} variant="outlineLight" size="lg">
            {secondaryLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
