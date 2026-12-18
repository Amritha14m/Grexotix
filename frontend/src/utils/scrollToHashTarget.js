/**
 * Smoothly scrolls to an element by hash/id with sticky-header offset,
 * retrying briefly if a lazy-loaded route is still mounting, and moves
 * keyboard focus to the first visible form field inside the target section.
 */
export function scrollToHashTarget(hashOrId, { focusInput = true, maxAttempts = 20 } = {}) {
  if (typeof window === 'undefined' || !hashOrId) return;
  const id = String(hashOrId).replace(/^#/, '');
  if (!id) return;

  let attempts = 0;

  const tryScroll = () => {
    const target = document.getElementById(id);
    if (!target) {
      attempts += 1;
      if (attempts < maxAttempts) {
        window.setTimeout(tryScroll, 30);
      }
      return;
    }

    const header = document.querySelector('header');
    const headerHeight = header ? header.getBoundingClientRect().height : 80;
    const targetTop = target.getBoundingClientRect().top + window.scrollY;
    const offsetTop = Math.max(0, targetTop - headerHeight - 16);

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: offsetTop,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });

    if (focusInput) {
      const firstField = target.querySelector(
        'input:not([type="hidden"]):not([tabindex="-1"]):not(:disabled), select:not(:disabled), textarea:not(:disabled)',
      );
      if (firstField && typeof firstField.focus === 'function') {
        window.setTimeout(() => {
          firstField.focus({ preventScroll: true });
        }, prefersReduced ? 0 : 250);
      }
    }
  };

  tryScroll();
}
