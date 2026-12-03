import { request, enrollmentWorkshopId } from '../api.js';
import { el, pageHead, workshopRow, field, options, enrollBlockReason, STATUS_LABELS } from '../ui.js';
import { enroll } from './enrollments.js';

export async function catalogView(ctx) {
  const [workshops, mine] = await Promise.all([
    request('GET', '/api/workshops'),
    ctx.admin ? [] : request('GET', '/api/enrollments/my'),
  ]);
  const items = [...(workshops ?? [])].sort((a, b) => new Date(a.dateTime) - new Date(b.dateTime));
  const enrolled = new Set((mine ?? []).map(enrollmentWorkshopId));

  // Filtro en el navegador: funciona aunque la API no acepte ?status= o ?category=.
  const categories = [...new Set(items.map((w) => w.category).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es'));
  const status = el('select', { id: 'filter-status' }, options([['', 'Todos'], ...Object.entries(STATUS_LABELS)], ''));
  const category = el('select', { id: 'filter-category' }, options([['', 'Todas'], ...categories.map((c) => [c, c])], ''));
  const count = el('p', { class: 'count', 'aria-live': 'polite' });
  const list = el('ul', { class: 'ws-list' });

  const actions = (w) => {
    if (ctx.admin) return [];
    if (enrolled.has(w.id)) return [el('span', { class: 'tag' }, 'Inscrito')];
    const button = el('button', {
      type: 'button',
      class: 'btn btn-primary btn-sm',
      disabled: Boolean(enrollBlockReason(w, false)),
      'aria-label': `Inscribirme en ${w.title}`,
      onclick: () => enroll(ctx, w, button),
    }, 'Inscribirme');
    return [button];
  };

  function draw() {
    const shown = items.filter((w) =>
      (!status.value || w.status === status.value) && (!category.value || w.category === category.value));
    count.textContent = `${shown.length} ${shown.length === 1 ? 'taller' : 'talleres'}`;
    list.replaceChildren(...(shown.length
      ? shown.map((w) => workshopRow(w, ...actions(w)))
      : [el('li', { class: 'state' }, items.length ? 'Ningún taller coincide con los filtros.' : 'Todavía no hay talleres publicados.')]));
  }

  status.addEventListener('change', draw);
  category.addEventListener('change', draw);
  draw();

  return el('section', { class: 'view' },
    pageHead('Talleres', 'Talleres y mentorías del campus. Filtra por estado o categoría e inscríbete.',
      el('div', { class: 'filters' }, field('Estado', status), field('Categoría', category))),
    count,
    list);
}
