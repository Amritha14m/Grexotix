import { ArrowRight } from 'lucide-react';
import Button from './ui/Button';

export default function CtaBanner({
  eyebrow,
  title,
  description,
  primaryLabel = 'Contact Our Team',
  primaryTo = '/contact-us',
  secondaryLabel = 'Explore Our Services',
  secondaryTo = '/services',
}) {
  return (
    <section className="relative overflow-hidden border-t border-white/15 bg-navy-deep/85 py-14 text-white sm:py-16 lg:py-18">
      <div className="gx-container relative text-center">
        {eyebrow && (
          <p className="mb-2.5 font-heading text-sm font-bold tracking-[0.14em] text-accent-yellow uppercase">
            {eyebrow}
          </p>
        )}
        <h2 className="mx-auto max-w-3xl text-[26px] leading-tight font-extrabold tracking-tight text-white sm:text-[32px] lg:text-[38px]">
          {title}
        </h2>
        {description && (
          <p className="mx-auto mt-4 max-w-2xl text-[16.5px] leading-relaxed text-body-muted sm:text-[18px]">
            {description}
          </p>
        )}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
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
