import { request } from '../api.js';
import { el, field, pageHead, statusBadge } from '../ui.js';

export function adminWorkshopsView(ctx) {
    const title = el('input', {
        id: 'workshop-title',
        name: 'title',
        type: 'text',
        placeholder: 'Ej. Introducción a Spring Boot',
        required: true
    });

    const description = el('textarea', {
        id: 'workshop-description',
        name: 'description',
        placeholder: 'Describe el contenido del taller',
        rows: 5,
        required: true
    });

    const mentor = el('input', {
        id: 'workshop-mentor',
        name: 'mentor',
        type: 'text',
        placeholder: 'Nombre del mentor',
        required: true
    });

    const category = el('input', {
        id: 'workshop-category',
        name: 'category',
        type: 'text',
        placeholder: 'Ej. Backend',
        required: true
    });

    const dateTime = el('input', {
        id: 'workshop-date',
        name: 'dateTime',
        type: 'datetime-local',
        required: true
    });

    const maxCapacity = el('input', {
        id: 'workshop-capacity',
        name: 'maxCapacity',
        type: 'number',
        placeholder: 'Ej. 30',
        min: 1,
        max: 2147483647,
        step: 1,
        required: true
    });

    const error = el('p', {
        class: 'workshop-form-error',
        role: 'alert'
    });

    const submit = el('button', {
        type: 'submit',
        class: 'btn btn-primary workshop-submit'
    },
        el('span', {}, 'Publicar taller'),
        el('span', { 'aria-hidden': 'true' }, '→')
    );

    const form = el('form', {
        class: 'workshop-form',
        'data-state': 'idle'
    },
        field('Título del taller', title),
        field('Descripción', description),

        el('div', { class: 'workshop-form-grid' },
            field('Mentor', mentor),
            field('Categoría o tecnología', category),
            field('Fecha y hora', dateTime),
            field('Capacidad máxima', maxCapacity)
        ),

        error,
        submit
    );

    function setState(state, message = '') {
        form.dataset.state = state;
        error.textContent = message;
        submit.disabled = state === 'loading';

        submit.firstElementChild.textContent =
            state === 'loading'
                ? 'Publicando…'
                : 'Publicar taller';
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
            title: title.value.trim(),
            description: description.value.trim(),
            mentor: mentor.value.trim(),
            category: category.value.trim(),
            dateTime: dateTime.value,
            maxCapacity: Number(maxCapacity.value),
            status: 'PROGRAMADO'
        };

        if (
            !data.title ||
            !data.description ||
            !data.mentor ||
            !data.category
        ) {
            setState('error', 'Completa todos los campos.');
            return;
        }

        const selectedDate = new Date(data.dateTime);

        if (
            Number.isNaN(selectedDate.getTime()) ||
            selectedDate.getTime() <= Date.now()
        ) {
            setState('error', 'Selecciona una fecha y hora futura.');
            dateTime.focus();
            return;
        }

        if (
            !Number.isInteger(data.maxCapacity) ||
            data.maxCapacity <= 0 ||
            data.maxCapacity > 2147483647
        ) {
            setState('error', 'Ingresa una capacidad válida.');
            maxCapacity.focus();
            return;
        }

        setState('loading');

        try {
            await request('POST', '/api/workshops', data);

            form.reset();
            setState('idle');

            ctx.notify('Taller publicado correctamente.');

            title.focus();
        } catch (err) {
            setState('error', err.message);
        }
    });

    return el('section', {
        class: 'view admin-workshops'
    },
        pageHead(
            'Administración de talleres',
            'Crea y publica nuevas experiencias de aprendizaje.'
        ),

        el('div', { class: 'workshop-admin-layout' },

            el('section', { class: 'workshop-form-panel' },

                el('p', { class: 'workshop-eyebrow' },
                    'ADMINISTRACIÓN / TALLERES'
                ),

                el('h2', { class: 'workshop-form-title' },
                    'Crear taller'
                ),

                el('p', { class: 'workshop-form-description' },
                    'Completa la información para publicar un nuevo taller.'
                ),

                form
            ),

            el('aside', { class: 'workshop-info-panel' },

                el('p', { class: 'workshop-info-label' },
                    'CAMPUSTECH / APRENDIZAJE'
                ),

                el('h2', { class: 'workshop-info-title' },
                    'Comparte conocimiento.'
                ),

                el('p', { class: 'workshop-info-description' },
                    'Crea espacios de aprendizaje donde los participantes puedan desarrollar nuevas habilidades.'
                ),

                el('div', { class: 'workshop-info-card' },

                    el('span', { class: 'workshop-info-number' },
                        '01'
                    ),

                    el('h3', {}, 'Estado inicial'),

                    statusBadge('PROGRAMADO'),

                    el('p', {},
                        'El taller se publicará como programado y podrá recibir inscripciones según los cupos disponibles.'
                    )
                ),

                el('div', { class: 'workshop-info-card' },

                    el('span', { class: 'workshop-info-number' },
                        '02'
                    ),

                    el('h3', {}, 'Capacidad'),

                    el('p', {},
                        'Define la cantidad máxima de participantes que podrán inscribirse.'
                    )
                )
            )
        )
    );
}