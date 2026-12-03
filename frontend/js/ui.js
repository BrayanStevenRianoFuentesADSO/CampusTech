// Utilidades de interfaz. Los datos del servidor siempre entran como texto, nunca como HTML.

export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value == null || value === false) continue;
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value === true ? '' : value);
  }
  node.append(...children.flat(Infinity).filter((child) => child != null && child !== false));
  return node;
}

export const STATUS_LABELS = {
  PROGRAMADO: 'Programado',
  EN_CURSO: 'En curso',
  FINALIZADO: 'Finalizado',
  CANCELADO: 'Cancelado',
};

export const statusBadge = (status) =>
  el('span', { class: `status status--${status}` }, STATUS_LABELS[status] ?? status ?? 'Sin estado');

const format = (value, options) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : new Intl.DateTimeFormat('es', options).format(date);
};

export const formatDateTime = (value, options = { dateStyle: 'full', timeStyle: 'short' }) =>
  format(value, options) ?? 'Fecha por confirmar';

export function seatInfo(workshop) {
  const total = Number(workshop.maxCapacity) || 0;
  const free = Math.max(0, workshop.availableSeats ?? total - (workshop.occupiedSeats ?? 0));
  return { total, free };
}

export function seatsMeter(workshop) {
  const { total, free } = seatInfo(workshop);
  const used = total ? Math.round(((total - free) / total) * 100) : 100;
  return el('div', { class: `seats${free === 0 ? ' seats--full' : ''}` },
    el('span', {}, free === 0 ? 'Sin cupos disponibles' : `${free} de ${total} cupos libres`),
    el('div', { class: 'seats-bar', 'aria-hidden': 'true' }, el('span', { style: `width:${used}%` })));
}

// Reglas del documento: solo PROGRAMADO, con cupo y sin inscripción previa. El backend vuelve a validarlas.
export function enrollBlockReason(workshop, enrolled) {
  if (enrolled) return 'Ya estás inscrito en este taller.';
  if (workshop.status !== 'PROGRAMADO') {
    return `Inscripciones cerradas: el taller está ${(STATUS_LABELS[workshop.status] ?? 'sin estado').toLowerCase()}.`;
  }
  if (seatInfo(workshop).free === 0) return 'No quedan cupos disponibles.';
  return null;
}

export function workshopRow(workshop, ...extras) {
  const date = workshop.dateTime && new Date(workshop.dateTime);
  const valid = date && !Number.isNaN(date.getTime());
  return el('li', { class: 'ws-row' },
    // Fecha como en la agenda del login: día de la semana, número grande, mes y hora.
    valid
      ? el('time', { class: 'ws-date', datetime: workshop.dateTime },
          el('span', { class: 'weekday' }, format(date, { weekday: 'short' }).replace('.', '')),
          el('span', { class: 'day' }, format(date, { day: 'numeric' })),
          el('span', { class: 'when' }, `${format(date, { month: 'short' }).replace('.', '')} · ${format(date, { hour: '2-digit', minute: '2-digit' })}`))
      : el('span', { class: 'ws-date' }, el('span', { class: 'when' }, 'Fecha por confirmar')),
    el('div', { class: 'ws-main' },
      el('p', { class: 'ws-cat' }, workshop.category || 'Sin categoría'),
      el('h2', {}, el('a', { href: `#/talleres/${workshop.id}` }, workshop.title)),
      el('p', { class: 'ws-mentor' }, `Mentor: ${workshop.mentor || '—'}`)),
    el('div', { class: 'ws-meta' }, statusBadge(workshop.status), seatsMeter(workshop), ...extras));
}

export const pageHead = (title, lead, ...rest) =>
  el('header', { class: 'page-head' },
    el('div', {}, el('h1', {}, title), el('p', { class: 'lead' }, lead)),
    ...rest);

export const field = (label, control) =>
  el('div', { class: 'field' }, el('label', { for: control.id }, label), control);

export const options = (list, selected) =>
  list.map(([value, text]) => el('option', { value, selected: value === selected }, text));

const timers = {};
export function notify(message, type = 'status') {
  const region = document.getElementById(type === 'error' ? 'toast-alert' : 'toast-status');
  region.textContent = message;
  region.classList.add('is-visible');
  clearTimeout(timers[type]);
  timers[type] = setTimeout(() => {
    region.classList.remove('is-visible');
    timers[type] = setTimeout(() => { region.textContent = ''; }, 300);
  }, type === 'error' ? 8000 : 5000);
}

// <dialog> nativo: atrapa el foco, cierra con Escape y devuelve el foco al botón que lo abrió.
export function confirmDialog(message, confirmLabel) {
  return new Promise((resolve) => {
    const dialog = el('dialog', { class: 'dialog', 'aria-labelledby': 'confirm-text' },
      el('form', { method: 'dialog' },
        el('p', { id: 'confirm-text' }, message),
        el('div', { class: 'dialog-actions' },
          el('button', { value: 'cancel', class: 'btn btn-secondary' }, 'Volver'),
          el('button', { value: 'ok', class: 'btn btn-danger' }, confirmLabel))));
    dialog.addEventListener('close', () => {
      resolve(dialog.returnValue === 'ok');
      dialog.remove();
    });
    document.body.append(dialog);
    dialog.showModal();
  });
}
