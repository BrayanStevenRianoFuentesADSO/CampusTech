import { request } from '../api.js';
import {
  el, icon, field, pageHead, statusBadge, STATUS_LABELS, options, confirmDialog,
  workshopRow, workshopGroup, emptyState, loadError, seatsMeter, seatInfo, isActive, toDate,
} from '../ui.js';

const LIST = '#/admin/talleres';
const MAX_INT = 2147483647; // Integer de Java
const time = (w) => toDate(w.scheduledAt)?.getTime() ?? Infinity;

// Listado de administración: cada taller con sus cupos y el acceso a editarlo.
export async function adminWorkshopsView(ctx) {
  let items;
  try {
    items = (await request('GET', '/api/workshops')) ?? [];
  } catch (err) {
    return loadError(ctx, err);
  }

  const create = () => el('a', { class: 'btn btn-primary', href: `${LIST}/nuevo` }, icon('plus'), 'Crear taller');
  const row = (w) => workshopRow(w, seatsMeter(w),
    el('a', {
      class: 'btn btn-secondary btn-sm',
      href: `${LIST}/${encodeURIComponent(w.id)}`,
      'aria-label': `Editar ${w.title}`,
    }, 'Editar'));
  const active = items.filter(isActive).sort((a, b) => time(a) - time(b));
  const closed = items.filter((w) => !isActive(w)).sort((a, b) => time(b) - time(a));

  return el('section', { class: 'view admin-workshops' },
    pageHead('Administrar talleres',
      'Edita la información y el estado de cada taller. Entra en el título para ver sus inscritos.',
      create()),
    items.length
      ? [
          workshopGroup('Programados y en curso', active.map(row),
            el('p', { class: 'ws-group-empty' }, 'No hay talleres activos.')),
          closed.length > 0 && workshopGroup('Finalizados y cancelados', closed.map(row)),
        ]
      : emptyState('Todavía no hay talleres', 'Crea el primero para abrir inscripciones.', create()));
}

// Formulario de creación (sin id) o edición (con id). El estado se cambia aparte, con PATCH.
export async function adminWorkshopFormView(ctx, id) {
  let currentWorkshop = null;
  if (id !== undefined) {
    try {
      currentWorkshop = await request('GET', `/api/workshops/${encodeURIComponent(id)}`);
    } catch (err) {
      return loadError(ctx, err);
    }
  }
  const isEditing = currentWorkshop !== null;
  const occupied = isEditing ? seatInfo(currentWorkshop).taken : 0;
  let changingStatus = false;

  // Límites de WorkshopRequest / WorkshopUpdateRequest.
  const title = el('input', {
    id: 'workshop-title', name: 'title', type: 'text', maxlength: 150,
    placeholder: 'Ej. Introducción a Spring Boot', autocomplete: 'off', required: true,
    value: currentWorkshop?.title ?? '',
  });
  const description = el('textarea', {
    id: 'workshop-description', name: 'description', rows: 5,
    placeholder: 'Describe el contenido del taller', required: true,
  }, currentWorkshop?.description ?? '');
  const mentor = el('input', {
    id: 'workshop-mentor', name: 'mentorName', type: 'text', maxlength: 150,
    placeholder: 'Nombre del mentor', autocomplete: 'off', required: true,
    value: currentWorkshop?.mentorName ?? '',
  });
  const category = el('input', {
    id: 'workshop-category', name: 'category', type: 'text', maxlength: 100,
    placeholder: 'Ej. Backend', autocomplete: 'off', required: true,
    value: currentWorkshop?.category ?? '',
  });
  const dateTime = el('input', {
    id: 'workshop-date', name: 'scheduledAt', type: 'datetime-local', required: true,
    // LocalDateTime sin zona: los 16 primeros caracteres son justo el formato de datetime-local.
    value: String(currentWorkshop?.scheduledAt ?? '').slice(0, 16),
  });
  const maxCapacity = el('input', {
    id: 'workshop-capacity', name: 'maxCapacity', type: 'number', inputmode: 'numeric',
    placeholder: 'Ej. 30', min: Math.max(1, occupied), max: MAX_INT, step: 1, required: true,
    value: currentWorkshop?.maxCapacity ?? '',
  });
  const controls = [title, description, mentor, category, dateTime, maxCapacity];

  const error = el('p', { id: 'workshop-error', class: 'form-error', role: 'alert' });
  const submit = el('button', { type: 'submit', class: 'btn btn-primary' }, isEditing ? 'Guardar cambios' : 'Publicar taller');
  const idleLabel = submit.textContent;

  const form = el('form', { class: 'form', 'data-state': 'idle', novalidate: true, 'aria-describedby': 'workshop-error' },
    field('Título del taller', title),
    field('Descripción', description),
    el('div', { class: 'form-grid' },
      field('Mentor', mentor),
      field('Categoría o tecnología', category),
      field('Fecha y hora', dateTime),
      field('Capacidad máxima', maxCapacity)),
    error,
    el('div', { class: 'form-actions' },
      submit,
      el('a', { class: 'btn btn-secondary', href: LIST }, 'Cancelar')));

  // Estado del taller (solo al editar).
  const statusContainer = el('div', {}, statusBadge(currentWorkshop?.status ?? 'PROGRAMADO'));
  const statusSelect = el('select', { id: 'workshop-status', name: 'status' },
    options(Object.entries(STATUS_LABELS), currentWorkshop?.status ?? 'PROGRAMADO'));
  const statusError = el('p', { class: 'form-error', role: 'alert' });
  const statusSubmit = el('button', { type: 'button', class: 'btn btn-secondary', disabled: true }, 'Actualizar estado');

  function syncStatusControls() {
    const busy = changingStatus || form.dataset.state === 'loading';
    statusSelect.disabled = busy;
    statusSubmit.disabled = busy || statusSelect.value === currentWorkshop?.status;
    statusSubmit.textContent = changingStatus ? 'Actualizando…' : 'Actualizar estado';
  }

  function setState(state, message = '') {
    form.dataset.state = state;
    error.textContent = message;
    const busy = state === 'loading' || changingStatus;
    submit.disabled = busy;
    for (const control of controls) control.disabled = busy;
    submit.textContent = state === 'loading' ? (isEditing ? 'Guardando…' : 'Publicando…') : idleLabel;
    syncStatusControls();
  }

  function fail(message, control) {
    setState('error', message);
    control?.focus();
  }

  async function updateStatus() {
    if (!isEditing || changingStatus || form.dataset.state === 'loading') return;
    const newStatus = statusSelect.value;
    if (!Object.hasOwn(STATUS_LABELS, newStatus) || newStatus === currentWorkshop.status) return;

    const previousState = form.dataset.state;
    const previousError = error.textContent;
    changingStatus = true;
    statusError.textContent = '';
    setState(previousState, previousError);

    try {
      if (newStatus === 'FINALIZADO' || newStatus === 'CANCELADO') {
        const confirmed = await confirmDialog(
          `¿Deseas cambiar el estado del taller a ${STATUS_LABELS[newStatus]}? Las inscripciones quedarán cerradas.`,
          'Cambiar estado');
        if (!confirmed) return;
      }
      const fresh = await request('PATCH', `/api/workshops/${encodeURIComponent(id)}/status`, { status: newStatus });
      currentWorkshop = { ...currentWorkshop, ...fresh, status: newStatus };
      statusContainer.replaceChildren(statusBadge(newStatus));
      ctx.notify(`Estado actualizado a ${STATUS_LABELS[newStatus]}.`);
    } catch (err) {
      statusError.textContent = err.message;
    } finally {
      changingStatus = false;
      setState(previousState, previousError);
      statusSelect.focus(); // el botón queda deshabilitado y perdería el foco
    }
  }

  statusSelect.addEventListener('change', () => {
    statusError.textContent = '';
    syncStatusControls();
  });
  statusSubmit.addEventListener('click', updateStatus);

  form.addEventListener('input', () => {
    if (form.dataset.state === 'error') setState('idle');
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (form.dataset.state === 'loading' || changingStatus) return;

    const data = {
      title: title.value.trim(),
      description: description.value.trim(),
      mentorName: mentor.value.trim(),
      category: category.value.trim(),
      scheduledAt: dateTime.value,
      maxCapacity: Number(maxCapacity.value),
    };

    const blank = [[title, data.title], [description, data.description], [mentor, data.mentorName], [category, data.category]]
      .find(([, value]) => !value);
    if (blank) return fail('Completa todos los campos.', blank[0]);

    const selectedDate = new Date(data.scheduledAt);
    if (Number.isNaN(selectedDate.getTime())) return fail('Selecciona una fecha y hora.', dateTime);
    // @Future solo está en WorkshopRequest: al editar, un taller ya iniciado conserva su fecha.
    if (!isEditing && selectedDate.getTime() <= Date.now()) return fail('Selecciona una fecha y hora futura.', dateTime);

    if (!Number.isInteger(data.maxCapacity) || data.maxCapacity <= 0 || data.maxCapacity > MAX_INT) {
      return fail('Ingresa una capacidad válida: un número entero mayor que cero.', maxCapacity);
    }
    if (data.maxCapacity < occupied) {
      return fail(`La capacidad no puede ser menor que los ${occupied} cupos ya ocupados.`, maxCapacity);
    }

    setState('loading');
    try {
      if (isEditing) await request('PUT', `/api/workshops/${encodeURIComponent(id)}`, data);
      else await request('POST', '/api/workshops', data);
      ctx.notify(isEditing ? 'Taller actualizado correctamente.' : 'Taller publicado correctamente.');
      location.hash = LIST; // el listado muestra el resultado
    } catch (err) {
      setState('error', err.message);
      error.focus();
    }
  });
  error.tabIndex = -1;
  syncStatusControls();

  return el('section', { class: 'view admin-workshops' },
    el('a', { class: 'back', href: LIST }, '← Administrar talleres'),
    pageHead(isEditing ? 'Editar taller' : 'Crear taller', isEditing
      ? 'Modifica la información del taller. El estado se actualiza aparte.'
      : 'Completa la información para publicar un nuevo taller.'),
    el('div', { class: 'admin-layout' },
      el('div', { class: 'card' }, form),
      el('aside', { class: 'admin-side', 'aria-label': 'Estado y cupos' },
        el('section', { class: 'card info-card' },
          el('h2', {}, isEditing ? 'Estado actual' : 'Estado inicial'),
          statusContainer,
          el('p', {}, isEditing
            ? 'Puedes actualizar el estado del taller independientemente de su información.'
            : 'El taller se publicará como programado y podrá recibir inscripciones según los cupos disponibles.'),
          isEditing && el('div', { class: 'status-actions' },
            field('Nuevo estado', statusSelect),
            statusError,
            statusSubmit)),
        el('section', { class: 'card info-card' },
          el('h2', {}, 'Capacidad'),
          isEditing
            ? [
                el('p', { class: 'seats' }, `${occupied} de ${seatInfo(currentWorkshop).total} cupos ocupados`),
                el('p', {}, 'La capacidad máxima no puede quedar por debajo de los cupos ya ocupados.'),
                el('a', { class: 'btn btn-secondary btn-sm', href: `#/talleres/${encodeURIComponent(id)}` }, 'Ver inscritos'),
              ]
            : el('p', {}, 'Define la cantidad máxima de participantes que podrán inscribirse.')))));
}
