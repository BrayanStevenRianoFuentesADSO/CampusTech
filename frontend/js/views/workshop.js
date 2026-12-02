import { request, enrollmentWorkshopId } from '../api.js';
import { el, statusBadge, seatsMeter, formatDateTime, enrollBlockReason } from '../ui.js';
import { enroll, cancel } from './enrollments.js';

export async function workshopView(ctx, id) {
  const path = `/api/workshops/${encodeURIComponent(id)}`;
  const [w, mine, attendees] = await Promise.all([
    request('GET', path),
    ctx.admin ? null : request('GET', '/api/enrollments/my'),
    ctx.admin ? request('GET', `${path}/enrollments`) : null,
  ]);
  const enrolled = (mine ?? []).some((e) => enrollmentWorkshopId(e) === w.id);

  return el('article', { class: 'view' },
    el('a', { class: 'back', href: '#/catalogo' }, '← Volver al catálogo'),
    el('div', { class: 'detail' },
      el('div', { class: 'detail-body' },
        el('p', { class: 'eyebrow' }, w.category || 'Sin categoría'),
        el('h1', {}, w.title),
        statusBadge(w.status),
        el('p', { class: 'description' }, w.description || 'Sin descripción.')),
      el('aside', { class: 'panel', 'aria-label': 'Datos del taller' },
        el('dl', {},
          el('dt', {}, 'Fecha'), el('dd', {}, formatDateTime(w.dateTime)),
          el('dt', {}, 'Mentor'), el('dd', {}, w.mentor || '—'),
          el('dt', {}, 'Cupos'), el('dd', {}, seatsMeter(w))),
        !ctx.admin && userActions(ctx, w, enrolled))),
    // fuera de .detail para que en móvil el panel de acciones quede antes de una lista larga
    ctx.admin && attendeesSection(attendees ?? []));
}

function userActions(ctx, w, enrolled) {
  if (enrolled) {
    return el('div', { class: 'actions' },
      el('p', { class: 'note' }, 'Ya estás inscrito en este taller.'),
      w.status === 'PROGRAMADO'
        ? el('button', { type: 'button', class: 'btn btn-danger', onclick: () => cancel(ctx, w) }, 'Cancelar inscripción')
        : el('p', { class: 'note' }, 'Ya no es posible cancelar: el taller no está programado.'));
  }
  const reason = enrollBlockReason(w, false);
  const button = el('button', {
    type: 'button',
    class: 'btn btn-primary',
    disabled: Boolean(reason),
    'aria-describedby': reason ? 'enroll-reason' : null,
    onclick: () => enroll(ctx, w, button),
  }, 'Inscribirme');
  return el('div', { class: 'actions' }, button, reason && el('p', { id: 'enroll-reason', class: 'note' }, reason));
}

// supuesto: el DTO de inscrito trae userName/userEmail/enrolledAt o un objeto user; ajustar al confirmar el backend.
const attendee = (e) => ({
  name: e.userName ?? e.user?.name ?? e.name ?? '—',
  email: e.userEmail ?? e.user?.email ?? e.email ?? '—',
  date: e.enrolledAt ?? e.enrollmentDate,
});

function attendeesSection(list) {
  return el('section', { class: 'attendees', 'aria-labelledby': 'attendees-title' },
    el('h2', { id: 'attendees-title' }, `Inscritos (${list.length})`),
    list.length
      ? el('div', { class: 'table-wrap', tabindex: '0', role: 'region', 'aria-labelledby': 'attendees-title' },
          el('table', { class: 'table' },
            el('thead', {}, el('tr', {}, ['Nombre', 'Correo', 'Inscripción'].map((t) => el('th', { scope: 'col' }, t)))),
            el('tbody', {}, list.map(attendee).map((a) => el('tr', {},
              el('td', {}, a.name),
              el('td', {}, a.email),
              el('td', {}, a.date ? formatDateTime(a.date, { dateStyle: 'medium', timeStyle: 'short' }) : '—'))))))
      : el('p', { class: 'state' }, 'Todavía no hay inscritos.'));
}
