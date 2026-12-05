import { getSession, clearSession, isAdmin, normalizeRole } from './session.js';
import { el, icon, notify, initials } from './ui.js';
import { homeView } from './views/home.js';
import { catalogView } from './views/catalog.js';
import { workshopView } from './views/workshop.js';
import { enrollmentsView } from './views/enrollments.js';
import { adminUsersView } from './views/admin-users.js';
import { adminWorkshopsView, adminWorkshopFormView } from './views/admin-workshops.js';

// nav: enlace del menú que queda activo en esa ruta (el detalle de un taller pertenece al catálogo).
const routes = [
  { path: /^#\/inicio$/, view: homeView, nav: '#/inicio' },
  { path: /^#\/catalogo$/, view: catalogView, nav: '#/catalogo' },
  { path: /^#\/talleres\/([^/]+)$/, view: workshopView, nav: '#/catalogo' },
  { path: /^#\/mis-inscripciones$/, view: enrollmentsView, nav: '#/mis-inscripciones', role: 'USER' },
  { path: /^#\/admin\/talleres$/, view: adminWorkshopsView, nav: '#/admin/talleres', role: 'ADMIN' },
  { path: /^#\/admin\/talleres\/nuevo$/, view: adminWorkshopFormView, nav: '#/admin/talleres', role: 'ADMIN' },
  { path: /^#\/admin\/talleres\/([^/]+)$/, view: adminWorkshopFormView, nav: '#/admin/talleres', role: 'ADMIN' },
  { path: /^#\/admin\/usuarios$/, view: adminUsersView, nav: '#/admin/usuarios', role: 'ADMIN' },
];

// Menú por rol, en grupos separados por un filete: [ruta, icono, etiqueta, etiqueta corta para la barra del móvil].
const NAV = {
  USER: [[
    ['#/inicio', 'home', 'Inicio'],
    ['#/catalogo', 'calendar', 'Catálogo'],
    ['#/mis-inscripciones', 'bookmark', 'Mis inscripciones', 'Inscripciones'],
  ]],
  ADMIN: [[
    ['#/inicio', 'home', 'Inicio'],
    ['#/catalogo', 'calendar', 'Catálogo'],
  ], [
    ['#/admin/talleres', 'clipboard', 'Administrar talleres', 'Talleres'],
    ['#/admin/usuarios', 'users', 'Usuarios'],
  ]],
};

const main = document.getElementById('main');
const session = getSession();
const admin = isAdmin(session);
const role = normalizeRole(session?.role);
const ctx = { session, admin, notify, refresh: render };

let renderId = 0;

function logout() {
  clearSession();
  location.replace('index.html');
}

function start() {
  document.getElementById('nav').replaceChildren(
    ...NAV[role].map((group) => el('ul', {}, group.map(([href, name, label, short]) =>
      el('li', {}, el('a', { href },
        icon(name),
        el('span', { class: short ? 'nav-full' : null }, label),
        short && el('span', { class: 'nav-short', 'aria-hidden': 'true' }, short)))))));

  const name = session.name || session.email || '';
  document.getElementById('user-name').textContent = name;
  document.getElementById('user-avatar').textContent = initials(name);
  document.getElementById('user-role').textContent = admin ? 'Administrador' : 'Estudiante';
  document.getElementById('logout').addEventListener('click', logout);

  window.addEventListener('hashchange', render);

  // Volver con «atrás» tras cerrar sesión no debe mostrar la aplicación.
  window.addEventListener('pageshow', () => {
    if (!getSession()) logout();
  });

  // Otra pestaña cerró o cambió la sesión.
  window.addEventListener('storage', (event) => {
    if (event.key !== 'campustech.session' && event.key !== null) return;
    const current = getSession();
    if (!current) logout();
    else if (current.token !== session.token || normalizeRole(current.role) !== role) location.reload();
  });

  render();
}

function messageView(title, text) {
  return el('section', { class: 'view' },
    el('header', { class: 'page-head' }, el('h1', {}, title)),
    el('div', { class: 'empty' },
      el('p', { class: 'empty-title' }, text),
      el('div', { class: 'empty-actions' },
        el('a', { class: 'btn btn-primary', href: '#/inicio' }, 'Ir al inicio'),
        el('a', { class: 'btn btn-secondary', href: '#/catalogo' }, 'Ver el catálogo'))));
}

async function render() {
  const current = getSession();
  if (!current) return logout();
  if (current.token !== session.token || normalizeRole(current.role) !== role) return location.reload();

  if (!location.hash || location.hash === '#' || location.hash === '#/') {
    location.replace('#/inicio');
    return;
  }
  const hash = location.hash;
  const [route, match] = routes
    .map((r) => [r, hash.match(r.path)])
    .find(([, m]) => m) ?? [];
  const id = ++renderId;

  for (const link of document.querySelectorAll('#nav a')) {
    if (link.getAttribute('href') === route?.nav) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }

  main.setAttribute('aria-busy', 'true');
  main.replaceChildren(el('p', { class: 'state' }, 'Cargando…'));

  let node;
  if (!route) {
    node = messageView('Página no encontrada', 'Esta dirección no existe en CampusTech.');
  } else if (route.role && route.role !== role) {
    node = messageView('Sin acceso', 'Esta sección no está disponible para tu rol.');
  } else {
    try {
      node = await route.view(ctx, match[1] && decodeURIComponent(match[1]));
    } catch (err) {
      console.error(err);
      node = messageView('No se pudo cargar', err.message);
    }
  }

  if (id !== renderId) return; // el usuario ya navegó a otra ruta
  if (!getSession()) return logout();

  main.replaceChildren(node);
  main.removeAttribute('aria-busy');
  scrollTo(0, 0);

  const heading = main.querySelector('h1');
  document.title = `${heading?.dataset.title ?? heading?.textContent ?? 'CampusTech'} · CampusTech`;
  if (heading) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
}

if (!session) logout();
else start();
