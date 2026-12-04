/**
 * Project gallery lightbox, built on the native <dialog> element
 * (focus trapping, Esc to close and the backdrop come for free).
 */
export function initGallery(root: HTMLElement) {
  if (root.dataset.galleryReady) return;
  root.dataset.galleryReady = 'true';

  const triggers = [...root.querySelectorAll<HTMLButtonElement>('[data-gallery-item]')];
  const dialog = root.querySelector<HTMLDialogElement>('[data-gallery-dialog]');
  if (!dialog || !triggers.length) return;

  const img = dialog.querySelector<HTMLImageElement>('[data-gallery-image]')!;
  const caption = dialog.querySelector<HTMLElement>('[data-gallery-caption]')!;
  const counter = dialog.querySelector<HTMLElement>('[data-gallery-counter]')!;
  let index = 0;
  const pad = (v: number) => String(v).padStart(2, '0');

  const show = (i: number) => {
    index = (i + triggers.length) % triggers.length;
    const t = triggers[index];
    dialog.classList.remove('is-loaded');
    img.onload = () => dialog.classList.add('is-loaded');
    img.src = t.dataset.full ?? '';
    img.alt = t.dataset.alt ?? '';
    caption.textContent = t.dataset.caption ?? '';
    counter.textContent = `${pad(index + 1)}/${pad(triggers.length)}`;
  };

  triggers.forEach((t, i) =>
    t.addEventListener('click', () => {
      show(i);
      dialog.showModal();
    })
  );
  dialog.querySelector('[data-gallery-prev]')?.addEventListener('click', () => show(index - 1));
  dialog.querySelector('[data-gallery-next]')?.addEventListener('click', () => show(index + 1));
  dialog.querySelector('[data-gallery-close]')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
  // Click on the backdrop closes.
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => triggers[index]?.focus());
}
