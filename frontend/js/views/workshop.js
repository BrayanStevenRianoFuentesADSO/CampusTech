import { request } from '../api.js';
import { el, statusBadge, seatsMeter, seatInfo, dateBlock, formatDateTime, enrollBlockReason, loadError } from '../ui.js';
import { enroll, cancel } from './enrollments.js';

export async function workshopView(ctx, id) {
  const path = `/api/workshops/${encodeURIComponent(id)}`;
  let w;
  let mine;
  let attendees;
  try {
    [w, mine, attendees] = await Promise.all([
      request('GET', path),
      ctx.admin ? null : request('GET', '/api/enrollments/my'),
      ctx.admin ? request('GET', `${path}/enrollments`) : null,
    ]);
  } catch (err) {
    return loadError(ctx, err);
  }
  let enrolled = (mine ?? []).some((e) => e.workshop?.id === w.id);

  const panel = el('aside', { class: 'panel', 'aria-label': ctx.admin ? 'Fecha y cupos' : 'Fecha, cupos e inscripción' });

  // Inscribirse o cancelar repinta solo el panel; el foco pasa al elemento que explica el nuevo estado.
  function paint(focus) {
    panel.replaceChildren(
      dateBlock(w.scheduledAt, { large: true }),
      el('dl', {},
        el('dt', {}, 'Cupos'), el('dd', {}, seatsMeter(w))),
      ctx.admin
        ? el('div', { class: 'actions' },
            el('a', { class: 'btn btn-secondary', href: `#/admin/talleres/${encodeURIComponent(w.id)}` }, 'Editar taller'))
        : userActions());
    if (focus) panel.querySelector(focus)?.focus();
  }

  function userActions() {
    if (enrolled) {
      return el('div', { class: 'actions' },
        el('p', { class: 'tag', tabindex: '-1' }, 'Estás inscrito'),
        w.status === 'PROGRAMADO'
          ? el('button', {
              type: 'button',
              class: 'btn btn-danger',
              onclick: async () => {
                if (!await cancel(ctx, w)) return;
                enrolled = false;
                w = await request('GET', path).catch(() => w); // cupos al día
                paint('.btn, .note');
              },
            }, 'Cancelar inscripción')
          : el('p', { class: 'note' }, 'Ya no se puede cancelar: el taller no está programado.'));
    }
    const reason = enrollBlockReason(w, false);
    if (reason) {
      return el('div', { class: 'actions' },
        el('p', { class: 'note', tabindex: '-1' }, reason),
        el('a', { class: 'btn btn-secondary', href: '#/catalogo' }, 'Ver otros talleres'));
    }
    const button = el('button', {
      type: 'button',
      class: 'btn btn-primary',
      onclick: async () => {
        const fresh = await enroll(ctx, w, button);
        if (!fresh) return;
        w = fresh;
        enrolled = true;
        paint('.tag');
      },
    }, 'Inscribirme');
    return el('div', { class: 'actions' }, button,
      el('p', { class: 'note' }, 'Puedes cancelar mientras el taller siga programado.'));
  }

  paint();
  return el('article', { class: 'view' },
    el('a', { class: 'back', href: '#/catalogo' }, '← Volver al catálogo'),
    el('div', { class: 'detail' },
      el('header', { class: 'detail-head' },
        el('p', { class: 'ws-eyebrow' },
          w.category && el('span', { class: 'ws-cat' }, w.category),
          statusBadge(w.status)),
        el('h1', {}, w.title || 'Taller sin título'),
        el('p', { class: 'detail-mentor' }, w.mentorName ? `Con ${w.mentorName}` : 'Mentor por confirmar')),
      // en móvil el panel va antes de la descripción: la acción no queda enterrada bajo un texto largo
      panel,
      el('section', { class: 'detail-about' },
        el('h2', {}, 'Sobre este taller'),
        w.description
          ? el('p', { class: 'description' }, w.description)
          : el('p', { class: 'description description--none' }, 'Este taller todavía no tiene descripción.'))),
    // fuera de .detail para que en móvil el panel quede antes de una lista larga
    ctx.admin && attendeesSection(attendees ?? [], seatInfo(w).total));
}

// EnrollmentAttendeeResponse: { enrollmentId, userId, name, email, enrolledAt }.
function attendeesSection(list, total) {
  return el('section', { class: 'attendees', 'aria-labelledby': 'attendees-title' },
    el('h2', { id: 'attendees-title' }, 'Inscritos', el('span', { class: 'ws-group-count' }, `${list.length} de ${total}`)),
    list.length
      ? el('div', { class: 'table-wrap', tabindex: '0', role: 'region', 'aria-labelledby': 'attendees-title' },
          el('table', { class: 'table' },
            el('thead', {}, el('tr', {}, ['Nombre', 'Correo', 'Inscripción'].map((t) => el('th', { scope: 'col' }, t)))),
            el('tbody', {}, list.map((a) => el('tr', {},
              el('td', {}, a.name || '—'),
              el('td', {}, a.email ? el('a', { href: `mailto:${a.email}` }, a.email) : '—'),
              el('td', { class: 'num' }, a.enrolledAt ? formatDateTime(a.enrolledAt, { dateStyle: 'medium', timeStyle: 'short' }) : '—'))))))
      : el('p', { class: 'ws-group-empty' }, 'Todavía no hay inscritos en este taller.'));
}
