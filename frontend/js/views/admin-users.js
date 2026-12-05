import { request } from '../api.js';
import { el, field, pageHead } from '../ui.js';

const ROLE_LABELS = { USER: 'Estudiante', ADMIN: 'Administrador' };

// La API solo permite crear usuarios (POST /api/users): no hay listado. Se muestran los creados en esta visita.
export function adminUsersView(ctx) {
  // Límites de UserRequest: nombre ≤ 150, correo ≤ 254, contraseña de 12 a 72.
  const name = el('input', {
    id: 'register-name', name: 'name', type: 'text', placeholder: 'Nombre completo',
    maxlength: 150, autocomplete: 'off', required: true,
  });
  const email = el('input', {
    id: 'register-email', name: 'email', type: 'email', placeholder: 'nombre@campus.edu',
    maxlength: 254, autocomplete: 'off', spellcheck: 'false', required: true,
  });
  const password = el('input', {
    id: 'register-password', name: 'password', type: 'password',
    minlength: 12, maxlength: 72, autocomplete: 'new-password', required: true,
    'aria-describedby': 'register-hint',
  });
  const role = el('select', { id: 'register-role', name: 'role', required: true },
    el('option', { value: 'USER' }, 'Estudiante (USER)'),
    el('option', { value: 'ADMIN' }, 'Administrador (ADMIN)'));

  const error = el('p', { id: 'register-error', class: 'form-error', role: 'alert', tabindex: '-1' });
  const submit = el('button', { type: 'submit', class: 'btn btn-primary' }, 'Registrar usuario');

  const form = el('form', { class: 'form', 'data-state': 'idle', novalidate: true, 'aria-describedby': 'register-error' },
    field('Nombre completo', name),
    field('Correo electrónico', email),
    el('div', {},
      field('Contraseña', password),
      el('p', { id: 'register-hint', class: 'form-hint' }, 'Entre 12 y 72 caracteres.')),
    field('Rol de usuario', role),
    error,
    el('div', { class: 'form-actions' }, submit));

  const created = el('ul', { class: 'created-list' });
  const createdSection = el('section', { class: 'card info-card', hidden: true, 'aria-labelledby': 'created-title' },
    el('h2', { id: 'created-title' }, 'Creados en esta visita'),
    created);

  function setState(state, message = '') {
    form.dataset.state = state;
    error.textContent = message;
    submit.disabled = state === 'loading';
    submit.textContent = state === 'loading' ? 'Registrando…' : 'Registrar usuario';
  }

  function fail(message, control) {
    setState('error', message);
    control.focus();
  }

  form.addEventListener('input', () => {
    if (form.dataset.state === 'error') setState('idle');
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (form.dataset.state === 'loading') return;

    const data = {
      name: name.value.trim(),
      email: email.value.trim(),
      password: password.value,
      role: role.value,
    };

    if (!data.name) return fail('Ingresa un nombre válido.', name);
    if (!data.email || !email.checkValidity()) return fail('Ingresa un correo electrónico válido.', email);
    if (!data.password.trim()) return fail('Ingresa una contraseña válida.', password);
    if (data.password.length < 12 || data.password.length > 72) {
      return fail('La contraseña debe tener entre 12 y 72 caracteres.', password);
    }

    setState('loading');
    try {
      // UserResponse: { id, name, email, role }.
      const user = (await request('POST', '/api/users', data)) ?? data;
      form.reset();
      setState('idle');
      created.prepend(el('li', {},
        el('span', { class: 'created-name' }, user.name || data.name),
        el('span', { class: 'created-email' }, user.email || data.email),
        el('span', { class: 'role' }, ROLE_LABELS[user.role] ?? user.role ?? '')));
      createdSection.hidden = false;
      ctx.notify(`Usuario «${user.name || data.name}» registrado correctamente.`);
      name.focus();
    } catch (err) {
      // 400 de validación o 409 por correo repetido: el mensaje del servidor va junto al formulario.
      setState('error', err.message);
      error.focus();
    }
  });

  const roleCard = (label, title, text) =>
    el('li', {},
      el('span', { class: 'role' }, label),
      el('div', {}, el('h3', {}, title), el('p', {}, text)));

  return el('section', { class: 'view admin-users' },
    pageHead('Usuarios', 'Crea las cuentas de acceso a CampusTech. No hay registro público.'),
    el('div', { class: 'admin-layout' },
      el('section', { class: 'card', 'aria-labelledby': 'register-title' },
        el('h2', { id: 'register-title', class: 'card-title' }, 'Registrar usuario'),
        form),
      el('aside', { class: 'admin-side', 'aria-label': 'Roles y usuarios creados' },
        createdSection,
        el('section', { class: 'card info-card' },
          el('h2', {}, 'Roles'),
          el('ul', { class: 'role-list' },
            roleCard('USER', 'Estudiante', 'Consulta talleres, reserva cupos y gestiona sus inscripciones.'),
            roleCard('ADMIN', 'Administrador', 'Gestiona talleres y registra nuevas cuentas dentro de la plataforma.')),
          el('p', { class: 'form-hint' }, 'El registro de cuentas es exclusivo de los administradores.')))));
}
