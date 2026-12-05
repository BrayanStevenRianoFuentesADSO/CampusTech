import { request } from '../api.js';
import { el, field, pageHead } from '../ui.js';

export function adminUsersView(ctx) {
    const name = el('input', {
        id: 'register-name',
        name: 'name',
        type: 'text',
        placeholder: 'Nombre completo',
        maxlength: 150,
        autocomplete: 'off',
        required: true
    });

    const email = el('input', {
        id: 'register-email',
        name: 'email',
        type: 'email',
        placeholder: 'nombre@campus.edu',
        maxlength: 254,
        autocomplete: 'off',
        required: true
    });

    const password = el('input', {
        id: 'register-password',
        name: 'password',
        type: 'password',
        placeholder: 'Contraseña',
        minlength: 12,
        maxlength: 72,
        autocomplete: 'new-password',
        required: true
    });

    const role = el('select', {
        id: 'register-role',
        name: 'role',
        required: true
    },
        el('option', { value: 'USER' }, 'Usuario'),
        el('option', { value: 'ADMIN' }, 'Administrador')
    );

    const error = el('p', {
        class: 'register-error',
        role: 'alert'
    });

    const submit = el('button', {
        type: 'submit',
        class: 'btn btn-primary register-submit'
    },
        el('span', {}, 'Registrar usuario'),
        el('span', { 'aria-hidden': 'true' }, '→')
    );

    const form = el('form', {
        class: 'register-form',
        'data-state': 'idle'
    },
        field('Nombre completo', name),
        field('Correo electrónico', email),
        field('Contraseña', password),
        el('p', { class: 'register-hint' },
            'Entre 12 y 72 caracteres.'
        ),
        field('Rol de usuario', role),
        error,
        submit
    );

    function setState(state, message = '') {
        form.dataset.state = state;
        error.textContent = message;
        submit.disabled = state === 'loading';

        submit.firstElementChild.textContent =
            state === 'loading'
                ? 'Registrando…'
                : 'Registrar usuario';
    }

    form.addEventListener('input', () => {
        if (form.dataset.state === 'error') {
            setState('idle');
        }
    });

    form.addEventListener('submit', async event => {
        event.preventDefault();

        if (form.dataset.state === 'loading') return;

        const data = {
            name: name.value.trim(),
            email: email.value.trim(),
            password: password.value,
            role: role.value
        };

        if (!data.name) {
            setState('error', 'Ingresa un nombre válido.');
            name.focus();
            return;
        }

        if (!data.password.trim()) {
            setState('error', 'Ingresa una contraseña válida.');
            password.focus();
            return;
        }

        setState('loading');

        try {
            await request('POST', '/api/users', data);

            form.reset();
            setState('idle');

            ctx.notify('Usuario registrado correctamente.');

            name.focus();
        } catch (err) {
            setState('error', err.message);
        }
    });

    return el('section', {
        class: 'view admin-users'
    },
        pageHead(
            'Gestión de usuarios',
            'Administra el acceso a CampusTech.'
        ),

        el('div', { class: 'register-layout' },

            el('section', { class: 'register-access' },

                el('p', { class: 'register-eyebrow' },
                    'ADMINISTRACIÓN / USUARIOS'
                ),

                el('h2', { class: 'register-title' },
                    'Registrar usuario'
                ),

                el('p', { class: 'register-description' },
                    'Crea una nueva cuenta de acceso a la plataforma.'
                ),

                form
            ),

            el('aside', { class: 'register-info' },

                el('p', { class: 'register-info-label' },
                    'CAMPUSTECH / ACCESO'
                ),

                el('h2', { class: 'register-info-title' },
                    'Una comunidad que aprende.'
                ),

                el('p', { class: 'register-info-description' },
                    'Gestiona el acceso de los participantes y administradores de tu campus.'
                ),

                el('div', { class: 'register-roles' },

                    el('article', { class: 'register-role-card' },

                        el('span', { class: 'register-role-number' },
                            '01'
                        ),

                        el('div', {},

                            el('span', { class: 'register-role-label' },
                                'USER'
                            ),

                            el('h3', {}, 'Participante'),

                            el('p', {},
                                'Consulta talleres, reserva cupos y gestiona sus inscripciones.'
                            )
                        )
                    ),

                    el('article', { class: 'register-role-card' },

                        el('span', { class: 'register-role-number' },
                            '02'
                        ),

                        el('div', {},

                            el('span', { class: 'register-role-label' },
                                'ADMIN'
                            ),

                            el('h3', {}, 'Administrador'),

                            el('p', {},
                                'Gestiona talleres y registra nuevas cuentas dentro de la plataforma.'
                            )
                        )
                    )
                ),

                el('p', { class: 'register-info-note' },
                    'El registro de cuentas es exclusivo de los administradores.'
                )
            )
        )
    );
}