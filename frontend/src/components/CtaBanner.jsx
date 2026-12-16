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
  surface = 'default',
}) {
  const surfaceClass =
    surface === 'transparent'
      ? 'bg-transparent border-t border-white/15'
      : 'gx-purple-gradient';

  return (
    <section className={`${surfaceClass} relative overflow-hidden py-12 text-white sm:py-14 lg:py-16`}>
      <div className="gx-container relative text-center">
        {eyebrow && (
          <p className="mb-2.5 font-heading text-sm font-bold tracking-[0.14em] text-brand-teal-light uppercase">
            {eyebrow}
          </p>
        )}
        <h2 className="mx-auto max-w-3xl text-[26px] leading-tight font-extrabold tracking-tight text-white sm:text-[34px] lg:text-[40px]">
          {title}
        </h2>
        {description && (
          <p className="mx-auto mt-3.5 max-w-2xl text-[15.5px] leading-relaxed text-brand-lavender/95 sm:text-[17px]">
            {description}
          </p>
        )}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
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
