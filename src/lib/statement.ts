/**
 * Home statement — timed entrance (views/Home, .statement).
 *
 * Arms the section (data-statement-ready → hidden state in CSS), then plays
 * once when the statement text is a third into view (data-statement-in).
 * All easing and timing live in CSS (per-line --i set in the markup).
 * Reduced motion or no IntersectionObserver: nothing is armed, so the
 * finished state shows.
 */
import { prefersReducedMotion } from './motion';

export function initStatement(root: HTMLElement) {
  if (root.dataset.statementReady || prefersReducedMotion() || !('IntersectionObserver' in window)) return;

  const text = root.querySelector<HTMLElement>('h2');
  if (!text) return;

  // Already on screen (e.g. reload mid-page): leave it finished.
  const r = text.getBoundingClientRect();
  if (r.top < window.innerHeight * 0.7) return;

  root.dataset.statementReady = 'true';

  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      root.dataset.statementIn = 'true';
      io.disconnect();
    },
    { rootMargin: '0px 0px -33% 0px' }
  );
  io.observe(text);
  document.addEventListener('astro:before-swap', () => io.disconnect(), { once: true });
}
