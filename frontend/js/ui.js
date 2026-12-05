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

// Iconos propios: trazo simple, un solo grosor y currentColor. Son trazados fijos, nunca datos del servidor.
const ICONS = {
  home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  calendar: 'M4 5h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM3 10h18M8 3v4M16 3v4',
  bookmark: 'M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1zM9 10l2 2 4-4',
  clipboard: 'M9 3h6v4H9zM9 5H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-3M9 12h6M9 16h6',
  users: 'M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM21 20v-1a4 4 0 0 0-3-3.85M16 4.15a3.5 3.5 0 0 1 0 6.7',
  plus: 'M12 5v14M5 12h14',
  'user-plus': 'M15 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM19 8v6M16 11h6',
  arrow: 'M5 12h14M13 6l6 6-6 6',
};

export function icon(name) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  for (const [key, value] of Object.entries({
    class: 'icon', viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none', stroke: 'currentColor',
    'stroke-width': 1.75, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false',
  })) svg.setAttribute(key, value);
  const path = document.createElementNS(NS, 'path');
  path.setAttribute('d', ICONS[name]);
  svg.append(path);
  return svg;
}

// Iniciales del avatar: primera letra del primer y del último nombre. Array.from respeta emojis y letras compuestas.
export function initials(name) {
  const words = String(name ?? '').split('@')[0].trim().split(/\s+/).filter(Boolean);
  if (!words.length) return '';
  const first = (word) => Array.from(word)[0] ?? '';
  return (first(words[0]) + (words.length > 1 ? first(words.at(-1)) : '')).toUpperCase();
}

export const STATUS_LABELS = {
  PROGRAMADO: 'Programado',
  EN_CURSO: 'En curso',
  FINALIZADO: 'Finalizado',
  CANCELADO: 'Cancelado',
};

export const statusBadge = (status) =>
  el('span', { class: `status status--${status}` }, STATUS_LABELS[status] ?? status ?? 'Sin estado');

// LocalDateTime del backend llega sin zona ("2026-12-10T15:00:00"): se lee como hora local del navegador.
export const toDate = (value) => {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime()) ? date : null;
};

const format = (value, options) => {
  const date = toDate(value);
  return date && new Intl.DateTimeFormat('es', options).format(date);
};

export const formatDateTime = (value, options = { dateStyle: 'full', timeStyle: 'short' }) =>
  format(value, options) ?? 'Fecha por confirmar';

const isToday = (date) => date.toDateString() === new Date().toDateString();

// Sigue vivo (PROGRAMADO o EN_CURSO); FINALIZADO y CANCELADO van aparte y atenuados.
export const isActive = (workshop) => workshop.status === 'PROGRAMADO' || workshop.status === 'EN_CURSO';

export function seatInfo(workshop) {
  const total = Number(workshop.maxCapacity) || 0;
  const free = Math.max(0, Number(workshop.availableSlots) || 0);
  // Pocos cupos: el último 20 % del aforo, con tope de 5.
  const low = free > 0 && free <= Math.min(5, Math.max(1, Math.round(total * 0.2)));
  return { total, free, low, taken: Number(workshop.occupiedSlots) || 0 };
}

// El estado de los cupos se dice con texto; el color y la barra solo lo refuerzan.
export function seatsMeter(workshop) {
  const { total, free, low, taken } = seatInfo(workshop);
  const seats = total === 1 ? 'cupo' : 'cupos';
  // Solo se ofrecen cupos mientras está PROGRAMADO; después la ocupación es un dato, no una urgencia.
  if (workshop.status !== 'PROGRAMADO') {
    return el('p', { class: 'seats' }, `${taken} de ${total} ${seats} ocupados`);
  }
  const state = free === 0 ? 'full' : low ? 'low' : 'ok';
  const text = {
    full: 'Sin cupos',
    low: `${free === 1 ? 'Queda' : 'Quedan'} ${free} de ${total} ${seats}`,
    ok: `${free} de ${total} ${seats} libres`,
  }[state];
  const used = total ? Math.min(100, Math.round(((total - free) / total) * 100)) : 100;
  return el('div', { class: `seats seats--${state}` },
    el('span', {}, text),
    el('div', { class: 'seats-bar', 'aria-hidden': 'true' }, el('span', { style: `width:${used}%` })));
}

// Reglas del documento: solo PROGRAMADO, con cupo y sin inscripción previa. El backend vuelve a validarlas (409).
export function enrollBlockReason(workshop, enrolled) {
  if (enrolled) return 'Ya estás inscrito en este taller.';
  if (workshop.status !== 'PROGRAMADO') {
    return `Inscripciones cerradas: el taller está ${(STATUS_LABELS[workshop.status] ?? 'sin estado').toLowerCase()}.`;
  }
  if (seatInfo(workshop).free === 0) return 'No quedan cupos disponibles.';
  return null;
}

// Fecha como en la agenda del login: día de la semana, número grande, mes y hora. Hoy va resaltado en celeste.
// large: variante del panel del detalle, con el día de la semana y el mes completos.
export function dateBlock(value, { large = false } = {}) {
  const date = toDate(value);
  if (!date) return el('p', { class: `ws-date ws-date--none${large ? ' ws-date--large' : ''}` }, 'Fecha por confirmar');
  const today = isToday(date);
  const sameYear = date.getFullYear() === new Date().getFullYear();
  const weekday = format(date, { weekday: large ? 'long' : 'short' }).replace('.', '');
  const month = format(date, { month: large ? 'long' : 'short', year: large || !sameYear ? 'numeric' : undefined }).replace('.', '');
  return el('time', { class: `ws-date${large ? ' ws-date--large' : ''}${today ? ' is-today' : ''}`, datetime: value },
    el('span', { class: 'weekday' }, today ? (large ? `Hoy, ${weekday}` : 'Hoy') : weekday),
    el('span', { class: 'day' }, format(date, { day: 'numeric' })),
    // En la teja, un mes con año no cabe junto a la hora: la hora baja a su propia línea.
    el('span', { class: 'when' }, month, large || sameYear ? ' · ' : el('br'), format(date, { hour: '2-digit', minute: '2-digit' })));
}

// Fila de taller. Lo que va a la derecha (cupos, acciones, notas) lo decide cada vista.
export function workshopRow(workshop, ...extras) {
  return el('li', { class: `ws-row${isActive(workshop) ? '' : ' ws-row--closed'}`, 'data-id': workshop.id },
    dateBlock(workshop.scheduledAt),
    el('div', { class: 'ws-main' },
      el('p', { class: 'ws-eyebrow' },
        workshop.category && el('span', { class: 'ws-cat' }, workshop.category),
        // Programado es lo normal en el catálogo: solo se marca lo que se sale de eso.
        workshop.status !== 'PROGRAMADO' && statusBadge(workshop.status)),
      el('h3', {}, el('a', { href: `#/talleres/${encodeURIComponent(workshop.id)}` }, workshop.title || 'Taller sin título')),
      el('p', { class: 'ws-mentor' }, workshop.mentorName ? `Con ${workshop.mentorName}` : 'Mentor por confirmar')),
    el('div', { class: 'ws-meta' }, ...extras));
}

// Grupo de filas con título y cuenta (semanas en el catálogo, próximas y anteriores en mis inscripciones).
export const workshopGroup = (label, rows, fallback) =>
  el('section', { class: 'ws-group' },
    el('h2', {}, label, el('span', { class: 'ws-group-count' }, String(rows.length))),
    rows.length ? el('ul', { class: 'ws-list' }, rows) : fallback);

// Estado vacío con una salida: título, explicación y acciones.
export const emptyState = (title, text, ...actions) =>
  el('div', { class: 'empty' },
    el('p', { class: 'empty-title' }, title),
    text && el('p', {}, text),
    actions.length > 0 && el('div', { class: 'empty-actions' }, ...actions));

// Fallo al cargar una vista: el mensaje del backend y cómo seguir (reintentar o volver al catálogo).
export const loadError = (ctx, err) =>
  el('section', { class: 'view' },
    el('header', { class: 'page-head' },
      el('h1', {}, err.status === 404 ? 'No encontramos lo que buscabas' : 'No se pudo cargar')),
    el('div', { class: 'empty' },
      el('p', { class: 'alert' }, err.message),
      el('div', { class: 'empty-actions' },
        err.status !== 404 && el('button', { type: 'button', class: 'btn btn-primary', onclick: ctx.refresh }, 'Reintentar'),
        el('a', { class: 'btn btn-secondary', href: '#/inicio' }, 'Ir al inicio'))));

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
