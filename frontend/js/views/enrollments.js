import { request } from '../api.js';
import { el, pageHead, workshopRow, workshopGroup, emptyState, loadError, isActive, toDate, formatDateTime, confirmDialog } from '../ui.js';

// Inscribe y devuelve el taller actualizado (EnrollmentResponse.workshop), o null si falló.
// La vista que llama repinta solo lo suyo: nada de recargar la página entera.
export async function enroll(ctx, w, button) {
  const label = button.textContent;
  button.disabled = true;
  button.textContent = 'Inscribiendo…';
  try {
    const enrollment = await request('POST', `/api/workshops/${encodeURIComponent(w.id)}/enroll`);
    ctx.notify(`Inscripción confirmada en «${w.title}».`);
    return enrollment?.workshop ?? w;
  } catch (err) {
    ctx.notify(err.message, 'error');
    // 409: ya inscrito, sin cupos o ya no está programado; lo que hay en pantalla quedó viejo.
    if (err.status === 409) ctx.refresh();
    else {
      button.disabled = false;
      button.textContent = label;
    }
    return null;
  }
}

// Pide confirmación y cancela. Devuelve true si la inscripción se canceló.
export async function cancel(ctx, w) {
  const ok = await confirmDialog(
    `¿Cancelar tu inscripción en «${w.title}»? Liberarás tu cupo y otra persona podría ocuparlo.`,
    'Cancelar inscripción');
  if (!ok) return false;
  try {
    await request('DELETE', `/api/workshops/${encodeURIComponent(w.id)}/enroll`);
    ctx.notify(`Cancelaste tu inscripción en «${w.title}».`);
    return true;
  } catch (err) {
    ctx.notify(err.message, 'error');
    return false;
  }
}

const time = (enrollment) => toDate(enrollment.workshop.scheduledAt)?.getTime() ?? Infinity;

export async function enrollmentsView(ctx) {
  let items;
  try {
    // Cada inscripción ya trae su taller: no hace falta pedir el catálogo.
    items = ((await request('GET', '/api/enrollments/my')) ?? []).filter((e) => e.workshop);
  } catch (err) {
    return loadError(ctx, err);
  }

  const catalogLink = (cls) => el('a', { class: cls, href: '#/catalogo' }, 'Explorar el catálogo');
  const body = el('div');
  const view = el('section', { class: 'view' },
    pageHead('Mis inscripciones', 'Los talleres en los que tienes cupo. Puedes cancelar mientras sigan programados.'),
    body);

  const row = (e) => workshopRow(e.workshop,
    e.enrolledAt && el('p', { class: 'note' }, `Inscrito el ${formatDateTime(e.enrolledAt, { dateStyle: 'medium' })}`),
    e.workshop.status === 'PROGRAMADO' && el('button', {
      type: 'button',
      class: 'btn btn-danger btn-sm',
      'aria-label': `Cancelar inscripción en ${e.workshop.title}`,
      onclick: async () => {
        if (!await cancel(ctx, e.workshop)) return;
        items = items.filter((item) => item !== e);
        draw();
        view.querySelector('h1').focus(); // el botón pulsado ya no existe
      },
    }, 'Cancelar'));

  function draw() {
    if (!items.length) {
      body.replaceChildren(emptyState('Aún no te has inscrito en ningún taller',
        'Cuando te inscribas, tus talleres aparecerán aquí con su fecha.', catalogLink('btn btn-primary')));
      return;
    }
    const upcoming = items.filter((e) => isActive(e.workshop)).sort((a, b) => time(a) - time(b));
    const past = items.filter((e) => !isActive(e.workshop)).sort((a, b) => time(b) - time(a));
    body.replaceChildren(
      workshopGroup('Próximas', upcoming.map(row),
        el('p', { class: 'ws-group-empty' }, 'No tienes talleres próximos. ', catalogLink())),
      ...(past.length ? [workshopGroup('Anteriores', past.map(row))] : []));
  }

  draw();
  return view;
}
