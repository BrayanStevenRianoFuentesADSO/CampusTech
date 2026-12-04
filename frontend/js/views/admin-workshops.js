import { request } from '../api.js';
import {
    el,
    field,
    pageHead,
    statusBadge,
    STATUS_LABELS,
    options,
    confirmDialog
} from '../ui.js';

export function adminWorkshopsView(ctx) {
    let editingId = null;
    let currentWorkshop = null;
    let loadingWorkshop = false;
    let loadingList = false;
    let changingStatus = false;

    const workshopSelect = el('select', {
        id: 'workshop-select',
        disabled: true
    },
        el('option', { value: '' }, 'Cargando talleres…')
    );

    const selectionError = el('p', {
        class: 'workshop-form-error',
        role: 'alert'
    });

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

    const formTitle = el('h2', {
        class: 'workshop-form-title'
    }, 'Crear taller');

    const formDescription = el('p', {
        class: 'workshop-form-description'
    }, 'Completa la información para publicar un nuevo taller.');

    const statusTitle = el('h3', {}, 'Estado inicial');

    const statusContainer = el('div', {},
        statusBadge('PROGRAMADO')
    );

    const statusDescription = el('p', {},
        'El taller se publicará como programado y podrá recibir inscripciones según los cupos disponibles.'
    );

    const statusSelect = el('select', {
        id: 'workshop-status',
        name: 'status'
    },
        options(
            Object.entries(STATUS_LABELS),
            'PROGRAMADO'
        )
    );

    const statusError = el('p', {
        class: 'workshop-status-error',
        role: 'alert'
    });

    const statusSubmit = el('button', {
        type: 'button',
        class: 'btn btn-primary workshop-status-submit',
        disabled: true
    }, 'Actualizar estado');

    const statusActions = el('div', {
        class: 'workshop-status-actions',
        hidden: true
    },
        field('Nuevo estado', statusSelect),
        statusError,
        statusSubmit
    );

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

    const cancelEdit = el('button', {
        type: 'button',
        class: 'btn btn-secondary workshop-cancel',
        hidden: true
    }, 'Cancelar edición');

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
        submit,
        cancelEdit
    );

    const controls = [
        title,
        description,
        mentor,
        category,
        dateTime,
        maxCapacity
    ];

    function syncStatusControls() {
        const busy =
            loadingWorkshop ||
            changingStatus ||
            form.dataset.state === 'loading';

        statusSelect.disabled =
            busy || editingId === null;

        statusSubmit.disabled =
            busy ||
            editingId === null ||
            !statusSelect.value ||
            statusSelect.value === currentWorkshop?.status;

        statusSubmit.textContent =
            changingStatus
                ? 'Actualizando…'
                : 'Actualizar estado';
    }

    function setState(state, message = '') {
        form.dataset.state = state;
        error.textContent = message;

        const busy =
            state === 'loading' ||
            loadingWorkshop ||
            changingStatus;

        submit.disabled = busy;
        cancelEdit.disabled = busy;
        workshopSelect.disabled = busy || loadingList;

        controls.forEach(control => {
            control.disabled = busy;
        });

        submit.firstElementChild.textContent =
            state === 'loading'
                ? editingId !== null
                    ? 'Guardando…'
                    : 'Publicando…'
                : editingId !== null
                    ? 'Guardar cambios'
                    : 'Publicar taller';

        syncStatusControls();
    }

    async function loadWorkshops() {
        loadingList = true;
        workshopSelect.disabled = true;
        selectionError.textContent = '';

        try {
            const workshops = await request('GET', '/api/workshops');

            workshopSelect.replaceChildren(
                el('option', { value: '' }, 'Crear nuevo taller'),

                ...(workshops ?? []).map(workshop =>
                    el('option', {
                        value: workshop.id
                    }, workshop.title)
                )
            );

            workshopSelect.value = editingId ?? '';
        } catch (err) {
            workshopSelect.replaceChildren(
                el('option', { value: '' }, 'Crear nuevo taller')
            );

            selectionError.textContent = err.message;
        } finally {
            loadingList = false;

            workshopSelect.disabled =
                loadingWorkshop ||
                changingStatus ||
                form.dataset.state === 'loading';
        }
    }

    function resetForm() {
        editingId = null;
        currentWorkshop = null;

        form.reset();

        workshopSelect.value = '';

        formTitle.textContent = 'Crear taller';

        formDescription.textContent =
            'Completa la información para publicar un nuevo taller.';

        statusTitle.textContent = 'Estado inicial';

        statusContainer.replaceChildren(
            statusBadge('PROGRAMADO')
        );

        statusDescription.textContent =
            'El taller se publicará como programado y podrá recibir inscripciones según los cupos disponibles.';

        statusSelect.value = 'PROGRAMADO';
        statusActions.hidden = true;
        statusError.textContent = '';

        cancelEdit.hidden = true;

        setState('idle');
    }

    async function loadWorkshop(id) {
        loadingWorkshop = true;
        selectionError.textContent = '';
        statusError.textContent = '';

        setState('idle');

        try {
            const workshop = await request(
                'GET',
                `/api/workshops/${encodeURIComponent(id)}`
            );

            editingId = id;
            currentWorkshop = workshop;

            title.value = workshop.title ?? '';
            description.value = workshop.description ?? '';
            mentor.value = workshop.mentor ?? '';
            category.value = workshop.category ?? '';

            dateTime.value = String(
                workshop.dateTime ?? ''
            ).slice(0, 16);

            maxCapacity.value = workshop.maxCapacity ?? '';

            formTitle.textContent = 'Editar taller';

            formDescription.textContent =
                'Modifica la información del taller seleccionado.';

            statusTitle.textContent = 'Estado actual';

            statusContainer.replaceChildren(
                statusBadge(workshop.status)
            );

            statusDescription.textContent =
                'Puedes actualizar el estado del taller independientemente de su información.';

            statusSelect.value = workshop.status;
            statusActions.hidden = false;

            cancelEdit.hidden = false;
        } catch (err) {
            resetForm();

            selectionError.textContent = err.message;
        } finally {
            loadingWorkshop = false;
            setState('idle');
        }
    }

    async function updateStatus() {
        if (
            editingId === null ||
            loadingWorkshop ||
            changingStatus ||
            form.dataset.state === 'loading'
        ) return;

        const newStatus = statusSelect.value;

        if (
            !Object.hasOwn(STATUS_LABELS, newStatus) ||
            newStatus === currentWorkshop?.status
        ) return;

        const id = editingId;
        const previousState = form.dataset.state;
        const previousError = error.textContent;

        changingStatus = true;
        statusError.textContent = '';

        setState(previousState, previousError);

        try {
            if (
                newStatus === 'FINALIZADO' ||
                newStatus === 'CANCELADO'
            ) {
                const confirmed = await confirmDialog(
                    `¿Deseas cambiar el estado del taller a ${STATUS_LABELS[newStatus]}? Las inscripciones quedarán cerradas.`,
                    'Cambiar estado'
                );

                if (!confirmed) return;
            }

            await request(
                'PATCH',
                `/api/workshops/${encodeURIComponent(id)}/status`,
                {
                    status: newStatus
                }
            );

            currentWorkshop = {
                ...currentWorkshop,
                status: newStatus
            };

            statusContainer.replaceChildren(
                statusBadge(newStatus)
            );

            statusSelect.value = newStatus;

            ctx.notify('Estado actualizado correctamente.');
        } catch (err) {
            statusError.textContent = err.message;
        } finally {
            changingStatus = false;
            setState(previousState, previousError);
        }
    }

    workshopSelect.addEventListener('change', async () => {
        if (!workshopSelect.value) {
            resetForm();
            return;
        }

        await loadWorkshop(workshopSelect.value);
    });

    statusSelect.addEventListener('change', () => {
        statusError.textContent = '';
        syncStatusControls();
    });

    statusSubmit.addEventListener('click', updateStatus);

    cancelEdit.addEventListener('click', () => {
        resetForm();
        title.focus();
    });

    form.addEventListener('input', () => {
        if (form.dataset.state === 'error') {
            setState('idle');
        }
    });

    form.addEventListener('submit', async event => {
        event.preventDefault();

        if (
            form.dataset.state === 'loading' ||
            loadingWorkshop ||
            changingStatus
        ) return;

        const isEditing = editingId !== null;

        const data = {
            title: title.value.trim(),
            description: description.value.trim(),
            mentor: mentor.value.trim(),
            category: category.value.trim(),
            dateTime: dateTime.value,
            maxCapacity: Number(maxCapacity.value)
        };

        if (!isEditing) {
            data.status = 'PROGRAMADO';
        }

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

        const originalDate = String(
            currentWorkshop?.dateTime ?? ''
        ).slice(0, 16);

        const dateChanged = data.dateTime !== originalDate;

        if (
            Number.isNaN(selectedDate.getTime()) ||
            ((!isEditing || dateChanged) &&
                selectedDate.getTime() <= Date.now())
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
            if (isEditing) {
                await request(
                    'PUT',
                    `/api/workshops/${encodeURIComponent(editingId)}`,
                    data
                );
            } else {
                await request(
                    'POST',
                    '/api/workshops',
                    data
                );
            }

            resetForm();

            ctx.notify(
                isEditing
                    ? 'Taller actualizado correctamente.'
                    : 'Taller publicado correctamente.'
            );

            await loadWorkshops();

            title.focus();
        } catch (err) {
            setState('error', err.message);
        }
    });

    loadWorkshops();

    return el('section', {
        class: 'view admin-workshops'
    },
        pageHead(
            'Administración de talleres',
            'Crea y administra experiencias de aprendizaje.'
        ),

        el('div', { class: 'workshop-selector' },

            field(
                'Seleccionar taller',
                workshopSelect
            ),

            el('p', { class: 'workshop-selector-description' },
                'Selecciona un taller existente para administrarlo o crea uno nuevo.'
            ),

            selectionError
        ),

        el('div', { class: 'workshop-admin-layout' },

            el('section', { class: 'workshop-form-panel' },

                el('p', { class: 'workshop-eyebrow' },
                    'ADMINISTRACIÓN / TALLERES'
                ),

                formTitle,

                formDescription,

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

                    statusTitle,

                    statusContainer,

                    statusDescription,

                    statusActions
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