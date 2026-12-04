/**
 * Motion utilities. CSS presets live in src/styles/utilities/_animations.scss;
 * this file only toggles state classes.
 */

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let observer: IntersectionObserver | undefined;

/** Reveal [data-reveal] elements as they enter the viewport. */
export function initReveal(root: ParentNode = document) {
  observer?.disconnect();
  const els = [...root.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-revealed)')];
  if (!els.length) return;

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-revealed');
        observer?.unobserve(entry.target);
      }
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => observer!.observe(el));
  // Never leave content hidden (e.g. very tall pages, print, odd viewports).
  window.setTimeout(() => els.forEach((el) => el.classList.add('is-revealed')), 6000);
}

/** Run a callback on every page load, including View Transition navigations. */
export function onPageLoad(fn: () => void) {
  document.addEventListener('astro:page-load', fn);
}
