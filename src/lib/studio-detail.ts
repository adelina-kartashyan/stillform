/**
 * Studio "one building, three views" (src/components/StudioDetail).
 *
 * Frames the façade view on a region of the photo (data-frame), places each
 * callout rectangle where its detail crop comes from, and links hover / tap
 * between a detail and its callout.
 */
type El = HTMLElement;

export function initStudioDetail(root: El) {
  if (root.dataset.studioReady) return;
  root.dataset.studioReady = 'true';

  const whole = root.querySelector<El>('[data-studio-whole]');
  const views = whole?.parentElement;
  if (!whole || !views) return;

  const ratio = Number(whole.dataset.ratio) || 1; // source width / height
  const [fx0, fy0, fw, fh] = (whole.dataset.frame ?? '0,0,1,1').split(',').map(Number);
  const callouts = [...whole.querySelectorAll<El>('[data-studio-callout]')];
  const details = [...root.querySelectorAll<El>('[data-studio-detail-item]')];

  const place = () => {
    const bw = whole.clientWidth;
    const bh = whole.clientHeight;
    if (!bw || !bh) return;
    // Fit the frame region's width (so every callout is visible), always cover the box,
    // centre on the region and never show past the photo's edge.
    const s = Math.max(bw / (fw * ratio), bw / ratio, bh);
    const dw = ratio * s;
    const dh = s;
    const clamp = (v: number, min: number) => Math.min(0, Math.max(min, v));
    const ox = clamp(bw / 2 - (fx0 + fw / 2) * dw, bw - dw);
    const oy = clamp(bh / 2 - (fy0 + fh / 2) * dh, bh - dh);
    whole.style.setProperty('--il', `${ox}px`);
    whole.style.setProperty('--it', `${oy}px`);
    whole.style.setProperty('--iw', `${dw}px`);
    whole.style.setProperty('--ih', `${dh}px`);
    whole.classList.add('is-framed');
    callouts.forEach((c) => {
      const x = ox + Number(c.dataset.x) * dw;
      const y = oy + Number(c.dataset.y) * dh;
      c.style.setProperty('--cl', `${x}px`);
      c.style.setProperty('--ct', `${y}px`);
      c.style.setProperty('--cw', `${Number(c.dataset.w) * dw}px`);
      c.style.setProperty('--ch', `${Number(c.dataset.h) * dh}px`);
    });
  };
  place();
  new ResizeObserver(place).observe(whole);

  const activate = (i: number | null) => {
    views.classList.toggle('has-active', i !== null);
    details.forEach((d, j) => d.classList.toggle('is-active', j === i));
    callouts.forEach((c, j) => c.classList.toggle('is-active', j === i));
  };

  details.forEach((d, i) => {
    d.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') activate(i);
    });
    d.addEventListener('pointerleave', () => activate(null));
    // Touch: tap a detail to show where it is on the façade.
    d.addEventListener('click', () => activate(d.classList.contains('is-active') ? null : i));
  });
}
