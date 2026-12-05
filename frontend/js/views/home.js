import { request } from '../api.js';
import {
  el, icon, workshopRow, emptyState, loadError, seatsMeter, isActive, toDate, formatDateTime, STATUS_LABELS,
} from '../ui.js';

// Inicio: resumen por rol armado solo con los endpoints que ya existen (talleres y mis inscripciones).

const number = new Intl.NumberFormat('es');
const time = (w) => toDate(w.scheduledAt)?.getTime() ?? Infinity;
const byDate = (a, b) => time(a) - time(b);
const plural = (n, one, many) => (n === 1 ? one : many);

function greeting(session, lead) {
  const name = String(session.name || session.email?.split('@')[0] || '').trim().split(/\s+/)[0];
  return el('header', { class: 'home-head' },
    // data-title: el título de la pestaña dice «Inicio», no el saludo.
    el('h1', { 'data-title': 'Inicio' }, name ? `Hola, ${name} ` : 'Hola ', el('span', { class: 'wave', 'aria-hidden': 'true' }, '👋')),
    el('p', { class: 'lead' }, lead));
}

// Tarjeta de cifra: título, número grande, etiqueta pequeña y, si aplica, «Ver más».
const stat = (title, value, note, more) =>
  el('article', { class: 'card stat' },
    el('h2', {}, title),
    el('p', { class: 'stat-value' }, value),
    el('p', { class: 'stat-note' }, note),
    more && el('a', { class: 'btn btn-secondary btn-sm', href: more[0], 'aria-label': `Ver más: ${more[1]}` }, 'Ver más'));

const sessions = (title, rows, more, fallback) =>
  el('section', { class: 'home-section', 'aria-labelledby': 'home-sessions' },
    el('div', { class: 'section-head' },
      el('h2', { id: 'home-sessions' }, title),
      el('a', { class: 'btn btn-secondary btn-sm', href: more[0], 'aria-label': `Ver más: ${more[1]}` }, 'Ver más')),
    rows.length ? el('ul', { class: 'ws-list' }, rows) : fallback);

function nextSession(w) {
  if (!w) {
    return stat('Próxima sesión', el('span', { class: 'stat-none' }, 'Sin sesiones'),
      'Inscríbete en un taller para verlo aquí.');
  }
  const date = toDate(w.scheduledAt);
  const today = date?.toDateString() === new Date().toDateString();
  const day = !date ? 'Por confirmar'
    : today ? 'Hoy' : formatDateTime(date, { weekday: 'short', day: 'numeric', month: 'short' }).replaceAll('.', '');
  return stat('Próxima sesión', day,
    el('span', {},
      date && `${formatDateTime(date, { hour: '2-digit', minute: '2-digit' })} · `,
      el('a', { href: `#/talleres/${encodeURIComponent(w.id)}` }, w.title || 'Taller sin título')));
}

async function userHome(ctx) {
  const [workshops, mine] = await Promise.all([
    request('GET', '/api/workshops'),
    request('GET', '/api/enrollments/my'),
  ]);
  const upcoming = (mine ?? []).map((e) => e.workshop).filter((w) => w && isActive(w)).sort(byDate);
  const open = (workshops ?? []).filter((w) => w.status === 'PROGRAMADO' && Number(w.availableSlots) > 0);

  return el('section', { class: 'view home' },
    greeting(ctx.session, 'Tus talleres y lo que viene en el campus.'),
    el('div', { class: 'stats' },
      stat('Próximas inscripciones', number.format(upcoming.length),
        plural(upcoming.length, 'taller en el que tienes cupo', 'talleres en los que tienes cupo'),
        ['#/mis-inscripciones', 'mis inscripciones']),
      stat('Talleres abiertos', number.format(open.length),
        plural(open.length, 'programado y con cupo disponible', 'programados y con cupo disponible'),
        ['#/catalogo', 'catálogo de talleres']),
      nextSession(upcoming[0])),
    sessions('Próximas sesiones',
      upcoming.slice(0, 4).map((w) => workshopRow(w, el('span', { class: 'tag' }, 'Inscrito'))),
      ['#/mis-inscripciones', 'mis inscripciones'],
      emptyState('Aún no tienes sesiones próximas', 'Elige un taller con cupo y aparecerá aquí con su fecha.')),
    el('a', { class: 'btn btn-primary home-cta', href: '#/catalogo' }, 'Explorar el catálogo', icon('arrow')));
}

const shortcut = (href, name, title, text) =>
  el('a', { class: 'card shortcut', href },
    el('span', { class: 'shortcut-icon' }, icon(name)),
    el('span', { class: 'shortcut-text' }, el('strong', {}, title), el('span', {}, text)),
    icon('arrow'));

async function adminHome(ctx) {
  const workshops = (await request('GET', '/api/workshops')) ?? [];
  const active = workshops.filter(isActive).sort(byDate);
  const sum = (key) => active.reduce((total, w) => total + (Number(w[key]) || 0), 0);
  const taken = sum('occupiedSlots');
  const capacity = sum('maxCapacity');
  const full = workshops.filter((w) => w.status === 'PROGRAMADO' && !(Number(w.availableSlots) > 0)).length;

  return el('section', { class: 'view home' },
    greeting(ctx.session, 'Así van los talleres del campus.'),
    el('div', { class: 'stats' },
      el('article', { class: 'card stat' },
        el('h2', {}, 'Talleres por estado'),
        el('dl', { class: 'stat-split' }, Object.entries(STATUS_LABELS).map(([status, label]) =>
          el('div', { class: `stat-split-item status-dot status-dot--${status}` },
            el('dt', {}, label),
            el('dd', {}, number.format(workshops.filter((w) => w.status === status).length))))),
        el('a', { class: 'btn btn-secondary btn-sm', href: '#/admin/talleres', 'aria-label': 'Ver más: administrar talleres' }, 'Ver más')),
      el('article', { class: 'card stat' },
        el('h2', {}, 'Cupos ocupados'),
        el('p', { class: 'stat-value' }, number.format(taken), el('span', { class: 'stat-of' }, ` / ${number.format(capacity)}`)),
        el('div', { class: 'seats-bar', 'aria-hidden': 'true' },
          el('span', { style: `width:${capacity ? Math.min(100, Math.round((taken / capacity) * 100)) : 0}%` })),
        el('p', { class: 'stat-note' }, 'en talleres programados y en curso')),
      stat('Talleres sin cupo', number.format(full),
        plural(full, 'taller programado que ya se llenó', 'talleres programados que ya se llenaron'),
        ['#/catalogo', 'catálogo de talleres'])),
    el('section', { class: 'home-section', 'aria-labelledby': 'home-shortcuts' },
      el('div', { class: 'section-head' }, el('h2', { id: 'home-shortcuts' }, 'Accesos rápidos')),
      el('div', { class: 'shortcuts' },
        shortcut('#/admin/talleres/nuevo', 'plus', 'Crear taller', 'Publica un taller nuevo'),
        shortcut('#/admin/usuarios', 'user-plus', 'Crear usuario', 'Registra una cuenta de acceso'),
        shortcut('#/admin/talleres', 'clipboard', 'Administrar talleres', 'Edita datos y cambia estados'))),
    sessions('Próximas sesiones',
      active.slice(0, 4).map((w) => workshopRow(w, seatsMeter(w))),
      ['#/catalogo', 'catálogo de talleres'],
      emptyState('No hay talleres activos', 'Crea el primero para abrir inscripciones.',
        el('a', { class: 'btn btn-primary', href: '#/admin/talleres/nuevo' }, 'Crear taller'))));
}

export async function homeView(ctx) {
  try {
    return await (ctx.admin ? adminHome(ctx) : userHome(ctx));
  } catch (err) {
    return loadError(ctx, err);
  }
}
