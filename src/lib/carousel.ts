/**
 * Home hero carousel (Figma 21:3). Dependency-free.
 *
 * The active slide is large and centred; the others sit to either side at a
 * smaller height, looping. Geometry comes from CSS custom properties on the
 * stage (see HeroCarousel.module.scss), so layout stays in the style system:
 *   --active-w  --small-scale  --small-h  --small-top  --gap-sm  --gap-lg
 *
 * Interaction: drag/swipe, prev/next buttons, ← → keys, click a side slide.
 * The slide that becomes active plays a paper page-turn (.is-turning).
 */
import { prefersReducedMotion } from './motion';
import { breakpoints } from './tokens';

type El = HTMLElement;

export function initCarousel(root: El) {
  if (root.dataset.carouselReady) return;
  root.dataset.carouselReady = 'true';

  const stage = root.querySelector<El>('[data-carousel-stage]')!;
  const slides = [...root.querySelectorAll<El>('[data-carousel-slide]')];
  const meta = root.querySelector<El>('[data-carousel-meta]');
  const counter = root.querySelector<El>('[data-carousel-counter]');
  const progress = root.querySelector<El>('[data-carousel-progress]');
  const categories = [...root.querySelectorAll<El>('[data-carousel-category]')];
  const n = slides.length;
  let active = 0;
  const prevRel = new Map<El, number>();

  const num = (name: string) => parseFloat(getComputedStyle(stage).getPropertyValue(name)) || 0;
  const pad = (v: number) => String(v).padStart(2, '0');

  function relOf(i: number) {
    let rel = (((i - active) % n) + n) % n;
    if (rel > n / 2) rel -= n;
    return rel;
  }

  function render() {
    const activeW = num('--active-w');
    const scale = num('--small-scale') || 1;
    const smallH = num('--small-h');
    const smallTop = num('--small-top');
    const gapSm = num('--gap-sm');
    const gapLg = num('--gap-lg');
    const width = (el: El) => parseFloat(el.dataset.w ?? '0.13') * scale;

    const byRel = new Map<number, El>();
    slides.forEach((s, i) => byRel.set(relOf(i), s));

    const place = (el: El, x: number, w: number, h: number, top: number) => {
      const rel = relOf(slides.indexOf(el));
      const jumped = prevRel.has(el) && Math.abs(rel - (prevRel.get(el) ?? 0)) > 1;
      if (jumped) {
        clearTimeout(Number(el.dataset.fadeTimer));
        el.classList.add('is-jumping', 'is-hidden');
      }
      el.style.setProperty('--x', String(x));
      el.style.setProperty('--w', String(w));
      el.style.setProperty('--h', String(h));
      el.style.setProperty('--top', String(top));
      if (jumped) {
        void el.offsetWidth; // move while invisible, so it never crosses the other slides
        requestAnimationFrame(() => el.classList.remove('is-jumping'));
        // Fade back in once the other slides have mostly arrived.
        el.dataset.fadeTimer = String(window.setTimeout(() => el.classList.remove('is-hidden'), 520));
      }
      prevRel.set(el, rel);
    };

    const xA = 0.5 - activeW / 2;
    place(byRel.get(0)!, xA, activeW, 1, 0);

    // Desktop (no peek scaling): stretch each side's slides so they fill
    // exactly from the active slide to the stage edge, keeping left and
    // right margins equal. On phones the side slides peek off-screen instead.
    const avail = xA - gapLg;
    const fit = (dir: 1 | -1) => {
      if (scale !== 1) return 1;
      let total = 0;
      let k = 0;
      for (let r = dir; byRel.has(r); r += dir) {
        total += width(byRel.get(r)!);
        k++;
      }
      return k ? (avail - gapSm * (k - 1)) / total : 1;
    };
    const fr = fit(1);
    const fl = fit(-1);

    let x = xA + activeW + gapLg;
    for (let r = 1; byRel.has(r); r++) {
      const el = byRel.get(r)!;
      const w = width(el) * fr;
      place(el, x, w, smallH, smallTop);
      x += w + gapSm;
    }
    x = xA - gapLg;
    for (let r = -1; byRel.has(r); r--) {
      const el = byRel.get(r)!;
      const w = width(el) * fl;
      x -= w;
      place(el, x, w, smallH, smallTop);
      x -= gapSm;
    }

    slides.forEach((s, i) => {
      const isActive = i === active;
      s.classList.toggle('is-active', isActive);
      s.setAttribute('aria-hidden', String(!isActive));
      const link = s.querySelector('a');
      link?.setAttribute('tabindex', isActive ? '0' : '-1');
    });

    const current = slides[active];
    if (meta) {
      meta.querySelector('[data-meta-index]')!.textContent = `${pad(active + 1)}/`;
      meta.querySelector('[data-meta-title]')!.textContent = current.dataset.title ?? '';
      meta.querySelector('[data-meta-place]')!.textContent = current.dataset.place ?? '';
      meta.querySelector<HTMLAnchorElement>('[data-meta-link]')!.href = current.dataset.href ?? '#';
    }
    if (counter) counter.textContent = `${pad(active + 1)}/${pad(n)}`;
    progress?.style.setProperty('--index', String(active));
    categories.forEach((c) =>
      c.classList.toggle('is-active',c.dataset.carouselCategory === current.dataset.category)
    );
  }

  const PAGE_TURN_MS = 1100; // matches --duration-pageturn
  const go = (i: number) => {
    const next = ((i % n) + n) % n;
    if (next === active) return;
    active = next;
    render();
    if (prefersReducedMotion()) return;
    // Paper page-turn on the slide that just became active.
    const el = slides[active];
    el.classList.remove('is-turning');
    void el.offsetWidth; // restart the animation
    el.classList.add('is-turning');
    window.clearTimeout(Number(el.dataset.turnTimer));
    el.dataset.turnTimer = String(window.setTimeout(() => el.classList.remove('is-turning'), PAGE_TURN_MS + 50));
  };

  root.querySelector('[data-carousel-prev]')?.addEventListener('click', () => go(active - 1));
  root.querySelector('[data-carousel-next]')?.addEventListener('click', () => go(active + 1));
  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') go(active - 1);
    if (e.key === 'ArrowRight') go(active + 1);
  });

  // Click a side slide to bring it forward.
  slides.forEach((s, i) =>
    s.addEventListener('click', (e) => {
      if (i !== active) {
        e.preventDefault();
        go(i);
      }
    })
  );

  // Drag / swipe.
  let startX = 0;
  let dragging = false;
  let moved = false;
  stage.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    dragging = true;
    moved = false;
    startX = e.clientX;
    stage.classList.add('is-dragging');
  });
  stage.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) moved = true;
    stage.style.setProperty('--drag', `${dx * 0.35}px`);
  });
  const end = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove('is-dragging');
    stage.style.setProperty('--drag', '0px');
    const dx = e.clientX - startX;
    if (dx < -50) go(active + 1);
    else if (dx > 50) go(active - 1);
  };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);
  stage.addEventListener('pointerleave', end);
  // Swallow the click that follows a drag so it doesn't open a project.
  stage.addEventListener(
    'click',
    (e) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    },
    true
  );
  stage.addEventListener('dragstart', (e) => e.preventDefault());

  window.matchMedia(`(min-width: ${breakpoints.md}px)`).addEventListener('change', render);
  render();
  root.classList.add('is-ready');
}
