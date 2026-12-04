import { getSession, clearSession, isAdmin, normalizeRole } from './session.js';
import { el, notify } from './ui.js';
import { catalogView } from './views/catalog.js';
import { workshopView } from './views/workshop.js';
import { enrollmentsView } from './views/enrollments.js';
import { adminUsersView } from './views/admin-users.js';
import { adminWorkshopsView } from './views/admin-workshops.js';

const routes = [
  { path: /^#\/catalogo$/, view: catalogView },
  { path: /^#\/talleres\/([^/]+)$/, view: workshopView },
  { path: /^#\/mis-inscripciones$/, view: enrollmentsView, role: 'USER' },
  { path: /^#\/admin\/usuarios$/, view: adminUsersView, role: 'ADMIN' },
  { path: /^#\/admin\/talleres$/, view: adminWorkshopsView, role: 'ADMIN' },
];

const main = document.getElementById('main');
const session = getSession();
const admin = isAdmin(session);
const ctx = { session, admin, notify, refresh: render };
let renderId = 0;

if (!session?.token) location.replace('index.html');
else start();

function start() {
  const tabs = admin
    ? [['#/catalogo', 'Catálogo'], ['#/admin/usuarios', 'Usuarios'], ['#/admin/talleres', 'Administrar talleres']]
    : [['#/catalogo', 'Catálogo'], ['#/mis-inscripciones', 'Mis inscripciones']];
  document.getElementById('tabs').replaceChildren(...tabs.map(([href, label]) => el('a', { href }, label)));
  document.getElementById('user-name').textContent = session.name || session.email || '';
  document.getElementById('user-role').textContent = normalizeRole(session.role) || 'USER';
  document.getElementById('logout').addEventListener('click', () => {
    clearSession();
    location.replace('index.html');
  });
  window.addEventListener('hashchange', render);
  render();
}

const messageView = (title, text) =>
  el('section', { class: 'view' },
    el('header', { class: 'page-head' }, el('h1', {}, title)),
    el('p', { class: 'alert' }, text),
    el('a', { class: 'btn btn-secondary', href: '#/catalogo' }, 'Ir al catálogo'));

async function render() {
  const hash = location.hash || '#/catalogo';
  const found = routes.map((route) => [route, hash.match(route.path)]).find(([, match]) => match);
  if (!found) return location.replace('#/catalogo');

  const [route, match] = found;
  const id = ++renderId;
  for (const link of document.querySelectorAll('#tabs a')) {
    if (link.getAttribute('href') === hash) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  main.setAttribute('aria-busy', 'true');
  main.replaceChildren(el('p', { class: 'state' }, 'Cargando…'));

  let node;
  if (route.role && route.role !== (admin ? 'ADMIN' : 'USER')) {
    node = messageView('Sin acceso', 'Esta sección no está disponible para tu rol.');
  } else {
    try {
      node = await route.view(ctx, match[1]);
    } catch (err) {
      node = messageView('No se pudo cargar', err.message);
    }
  }
  if (id !== renderId) return;

  main.replaceChildren(node);
  main.removeAttribute('aria-busy');
  const heading = main.querySelector('h1');
  document.title = `${heading?.textContent ?? 'Inicio'} · CampusTech`;
  if (heading) {
    heading.tabIndex = -1;
    heading.focus();
  }
}