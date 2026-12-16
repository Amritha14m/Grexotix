import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!shown) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed right-4 bottom-21 z-40 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-navy/90 text-white shadow-lg ring-1 ring-white/20 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan hover:text-navy-deep sm:right-5 sm:bottom-22 sm:h-11 sm:w-11"
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
