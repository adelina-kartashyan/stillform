/**
 * Generic filtering used by Work and Index.
 *
 * <div data-filter-scope data-filter-param="category">
 *   <button data-filter-value="all" aria-pressed="true">…</button>
 *   <span data-filter-count></span>
 *   <li data-filter-item="residential">…</li>
 * </div>
 *
 * The active value is mirrored to the URL (?category=…) so filtered views
 * can be linked and shared, e.g. from the home page category links.
 *
 * Items that represent the same thing in two views (Work grid + list) share a
 * data-filter-id, so the count counts each once. After every change the scope
 * dispatches a `filter:change` event (detail: { value }).
 */
export function initFilters(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-filter-scope]').forEach((scope) => {
    if (scope.dataset.filterReady) return;
    scope.dataset.filterReady = 'true';

    const param = scope.dataset.filterParam ?? 'category';
    const buttons = [...scope.querySelectorAll<HTMLButtonElement>('[data-filter-value]')];
    const items = [...scope.querySelectorAll<HTMLElement>('[data-filter-item]')];
    const count = scope.querySelector<HTMLElement>('[data-filter-count]');

    const apply = (value: string, updateUrl = true) => {
      const shown = new Set<string>();
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filterValue === value)));
      items.forEach((item) => {
        const match = value === 'all' || (item.dataset.filterItem ?? '').split(' ').includes(value);
        item.hidden = !match;
        if (match) shown.add(item.dataset.filterId ?? String(items.indexOf(item)));
      });
      if (count) count.textContent = String(shown.size).padStart(2, '0');
      scope.dispatchEvent(new CustomEvent('filter:change', { detail: { value } }));

      if (updateUrl) {
        const url = new URL(window.location.href);
        if (value === 'all') url.searchParams.delete(param);
        else url.searchParams.set(param, value);
        history.replaceState(history.state, '', url);
      }
    };

    buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.filterValue ?? 'all')));

    const initial = new URL(window.location.href).searchParams.get(param);
    if (initial && buttons.some((b) => b.dataset.filterValue === initial)) apply(initial, false);
  });
}
