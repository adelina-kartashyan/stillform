/**
 * Contact band (src/components/ContactInvite):
 *   - "I'm planning a …" picker rewrites the CTA text and its /contact?type= link
 *   - live local time for each studio (data-tz = IANA time zone)
 */
type El = HTMLElement;

const clockTimers = new Set<number>();

export function initContactInvite(root: El) {
  if (root.dataset.inviteReady) return;
  root.dataset.inviteReady = 'true';

  const cta = root.querySelector<HTMLAnchorElement>('[data-invite-cta]');
  const ctaText = root.querySelector<El>('[data-invite-cta-text]');
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('button[data-type]')];

  buttons.forEach((btn) =>
    btn.addEventListener('click', () => {
      const type = btn.dataset.type!;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      if (ctaText) ctaText.textContent = `Start a ${type} project`;
      if (cta) cta.href = `/contact?type=${encodeURIComponent(type)}`;
    })
  );

  const clocks = [...root.querySelectorAll<HTMLTimeElement>('time[data-tz]')];
  if (!clocks.length) return;
  const formatters = clocks.map(
    (c) => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: c.dataset.tz })
  );
  const tick = () => {
    const now = new Date();
    clocks.forEach((c, i) => {
      c.textContent = formatters[i].format(now);
      c.dateTime = now.toISOString();
    });
  };
  tick();
  // Clear timers from previous pages (View Transitions keep the window alive).
  clockTimers.forEach((t) => window.clearInterval(t));
  clockTimers.clear();
  clockTimers.add(window.setInterval(tick, 15000));
}
