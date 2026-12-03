import { request, enrollmentWorkshopId } from '../api.js';
import { el, pageHead, workshopRow, formatDateTime, confirmDialog } from '../ui.js';

export async function enroll(ctx, w, button) {
  button.disabled = true;
  try {
    await request('POST', `/api/workshops/${encodeURIComponent(w.id)}/enroll`);
    ctx.notify(`Inscripción confirmada en «${w.title}».`);
    ctx.refresh();
  } catch (err) {
    ctx.notify(err.message, 'error');
    button.disabled = false;
  }
}

export async function cancel(ctx, w) {
  const ok = await confirmDialog(
    `¿Cancelar tu inscripción en «${w.title}»? Liberarás tu cupo y otra persona podría ocuparlo.`,
    'Cancelar inscripción');
  if (!ok) return;
  try {
    await request('DELETE', `/api/workshops/${encodeURIComponent(w.id)}/enroll`);
    ctx.notify(`Cancelaste tu inscripción en «${w.title}».`);
    ctx.refresh();
  } catch (err) {
    ctx.notify(err.message, 'error');
  }
}

export async function enrollmentsView(ctx) {
  const [mine, workshops] = await Promise.all([
    request('GET', '/api/enrollments/my'),
    request('GET', '/api/workshops'),
  ]);
  const byId = new Map((workshops ?? []).map((w) => [w.id, w]));
  const items = (mine ?? [])
    .map((e) => ({ e, w: byId.get(enrollmentWorkshopId(e)) ?? e.workshop }))
    .filter(({ w }) => w)
    .sort((a, b) => new Date(a.w.dateTime) - new Date(b.w.dateTime));

  const list = items.length
    ? el('ul', { class: 'ws-list' }, items.map(({ e, w }) => {
        const enrolledAt = e.enrolledAt ?? e.enrollmentDate;
        return workshopRow(w,
          enrolledAt && el('p', { class: 'note' }, `Inscrito el ${formatDateTime(enrolledAt, { dateStyle: 'medium' })}`),
          w.status === 'PROGRAMADO' && el('button', {
            type: 'button',
            class: 'btn btn-danger btn-sm',
            'aria-label': `Cancelar inscripción en ${w.title}`,
            onclick: () => cancel(ctx, w),
          }, 'Cancelar'));
      }))
    : el('div', { class: 'state' },
        el('p', {}, 'Aún no te has inscrito en ningún taller.'),
        el('a', { href: '#/catalogo' }, 'Explorar el catálogo'));

  return el('section', { class: 'view' }, pageHead('Mis inscripciones', 'Los talleres en los que tienes cupo, ordenados por fecha.'), list);
}
