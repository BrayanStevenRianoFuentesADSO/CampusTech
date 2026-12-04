import { request } from '../api.js';
import {
  el, pageHead, workshopRow, workshopGroup, emptyState, loadError, seatsMeter, field, options,
  enrollBlockReason, isActive, toDate, formatDateTime, STATUS_LABELS,
} from '../ui.js';
import { enroll } from './enrollments.js';

// Los filtros sobreviven a entrar en un taller y volver al catálogo.
const saved = { q: '', status: '', category: '' };

// Búsqueda sin distinguir mayúsculas ni tildes.
const fold = (text) => String(text ?? '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

const monday = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate() - ((date.getDay() + 6) % 7));

function weekLabel(value) {
  const date = toDate(value);
  if (!date) return 'Fecha por confirmar';
  const weeks = Math.round((monday(date) - monday(new Date())) / 6048e5); // round absorbe el cambio de hora
  if (weeks < 0) return 'Semanas anteriores';
  if (weeks === 0) return 'Esta semana';
  if (weeks === 1) return 'Próxima semana';
  return `Semana del ${formatDateTime(monday(date), { day: 'numeric', month: 'long' })}`;
}

// Primero lo que sigue vivo, semana a semana; lo finalizado y cancelado al final, de lo más reciente a lo más viejo.
function byWeek(list) {
  const time = (w) => toDate(w.scheduledAt)?.getTime() ?? Infinity;
  const groups = new Map();
  for (const w of list.filter(isActive).sort((a, b) => time(a) - time(b))) {
    const label = weekLabel(w.scheduledAt);
    groups.set(label, [...(groups.get(label) ?? []), w]);
  }
  const closed = list.filter((w) => !isActive(w)).sort((a, b) => time(b) - time(a));
  if (closed.length) groups.set('Finalizados y cancelados', closed);
  return [...groups];
}

export async function catalogView(ctx) {
  let items;
  let mine;
  try {
    [items, mine] = await Promise.all([
      request('GET', '/api/workshops'),
      ctx.admin ? [] : request('GET', '/api/enrollments/my'),
    ]);
  } catch (err) {
    return loadError(ctx, err);
  }
  items = items ?? [];
  const enrolled = new Set((mine ?? []).map((e) => e.workshop?.id));

  // Filtro en el navegador sobre la lista completa: responde al teclear y deja contar «3 de 12».
  const categories = [...new Set(items.map((w) => w.category).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es'));
  if (!categories.includes(saved.category)) saved.category = '';
  const search = el('input', { id: 'filter-q', type: 'search', value: saved.q, placeholder: 'Título o mentor', autocomplete: 'off', enterkeyhint: 'search' });
  const status = el('select', { id: 'filter-status' }, options([['', 'Todos'], ...Object.entries(STATUS_LABELS)], saved.status));
  const category = el('select', { id: 'filter-category' }, options([['', 'Todas'], ...categories.map((c) => [c, c])], saved.category));
  const count = el('p', { class: 'count', 'aria-live': 'polite' });
  const clear = el('button', { type: 'button', class: 'link-btn', onclick: reset }, 'Limpiar filtros');
  const body = el('div');

  function reset() {
    search.value = status.value = category.value = '';
    draw();
    search.focus();
  }

  const actions = (w) => {
    if (ctx.admin) return [];
    if (enrolled.has(w.id)) return [el('span', { class: 'tag' }, 'Inscrito')];
    // Sin botón cuando no se puede: el estado y los cupos ya dicen por qué.
    if (enrollBlockReason(w, false)) return [];
    const button = el('button', {
      type: 'button',
      class: 'btn btn-primary btn-sm',
      'aria-label': `Inscribirme en ${w.title}`,
      onclick: async () => {
        const fresh = await enroll(ctx, w, button);
        if (!fresh) return;
        items[items.indexOf(w)] = fresh;
        enrolled.add(fresh.id);
        draw(); // solo cambia esta fila: la página no salta
        body.querySelector(`[data-id="${CSS.escape(String(fresh.id))}"] h3 a`)?.focus();
      },
    }, 'Inscribirme');
    return [button];
  };

  function draw() {
    const q = fold(search.value.trim());
    Object.assign(saved, { q: search.value, status: status.value, category: category.value });
    const shown = items.filter((w) =>
      (!q || fold(`${w.title} ${w.mentorName ?? ''}`).includes(q))
      && (!status.value || w.status === status.value)
      && (!category.value || w.category === category.value));
    const filtered = Boolean(q || status.value || category.value);
    clear.hidden = !filtered;
    const noun = items.length === 1 ? 'taller' : 'talleres';
    count.textContent = filtered ? `${shown.length} de ${items.length} ${noun}` : `${items.length} ${noun}`;

    if (shown.length) {
      body.replaceChildren(...byWeek(shown).map(([label, list]) =>
        workshopGroup(label, list.map((w) => workshopRow(w, seatsMeter(w), ...actions(w))))));
    } else if (items.length) {
      body.replaceChildren(emptyState('Ningún taller coincide con tu búsqueda',
        'Prueba con otra palabra o quita algún filtro.',
        el('button', { type: 'button', class: 'btn btn-secondary', onclick: reset }, 'Limpiar filtros')));
    } else {
      body.replaceChildren(emptyState('Todavía no hay talleres publicados',
        'Cuando el equipo del campus publique talleres, aparecerán aquí.'));
    }
  }

  search.addEventListener('input', draw);
  status.addEventListener('change', draw);
  category.addEventListener('change', draw);
  draw();

  return el('section', { class: 'view' },
    pageHead('Talleres', ctx.admin
      ? 'Talleres y mentorías del campus, semana a semana. Entra en uno para ver quién se inscribió.'
      : 'Talleres y mentorías del campus, semana a semana. Busca el tuyo e inscríbete.'),
    el('div', { class: 'toolbar', role: 'search', 'aria-label': 'Filtrar talleres' },
      field('Buscar', search), field('Estado', status), field('Categoría', category)),
    el('div', { class: 'toolbar-foot' }, count, clear),
    body);
}
