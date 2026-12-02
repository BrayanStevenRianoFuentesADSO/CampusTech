// Agenda semanal decorativa del login. Días, fechas y línea de "ahora" son reales;
// los bloques son un patrón fijo, no datos del servidor.

const START = 8;
const END = 18;

// d: día (0 = lunes), s: hora de inicio, h: duración en horas, m: mentoría (bloque de contorno).
const BLOCKS = [
  { d: 0, s: 9, h: 2, label: 'Spring Boot' },
  { d: 0, s: 15, h: 1, m: true },
  { d: 1, s: 11, h: 2, label: 'Bases de Datos' },
  { d: 1, s: 16, h: 1.5 },
  { d: 2, s: 8, h: 1, m: true },
  { d: 2, s: 10, h: 2, label: 'Frontend' },
  { d: 2, s: 14, h: 1, m: true },
  { d: 3, s: 9, h: 1.5 },
  { d: 3, s: 13, h: 2 },
  { d: 3, s: 16, h: 1, m: true },
  { d: 4, s: 10, h: 1, m: true },
  { d: 4, s: 12, h: 2 },
];

/**
 * Lógica de fechas, pura. Devuelve los cinco días (lunes a viernes) de la semana de `now`,
 * el índice de hoy (-1 en fin de semana) y la posición 0–1 de la línea de "ahora"
 * (null si es fin de semana o la hora queda fuera de la franja visible).
 */
export function weekState(now, startHour = START, endHour = END) {
  const weekday = now.getDay(); // 0 = domingo
  const days = Array.from({ length: 5 }, (_, i) =>
    new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((weekday + 6) % 7) + i));
  const todayIndex = weekday >= 1 && weekday <= 5 ? weekday - 1 : -1;
  const hour = now.getHours() + now.getMinutes() / 60;
  const nowPos = todayIndex >= 0 && hour >= startHour && hour < endHour
    ? (hour - startHour) / (endHour - startHour)
    : null;
  return { days, todayIndex, nowPos };
}

const pct = (ratio) => `${(ratio * 100).toFixed(3)}%`;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

export function startAgenda(root, weekLabel) {
  const weekdayFmt = new Intl.DateTimeFormat('es', { weekday: 'short' });
  const dayFmt = new Intl.DateTimeFormat('es', { day: 'numeric' });
  const rangeFmt = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short' });
  const span = END - START;
  const nowLine = el('div', 'agenda-now');
  let heads = [];
  let cols = [];
  let monday = 0;

  function mark(state) {
    heads.forEach((node, i) => node.classList.toggle('is-today', i === state.todayIndex));
    cols.forEach((node, i) => node.classList.toggle('is-today', i === state.todayIndex));
    if (state.nowPos == null) return nowLine.remove();
    nowLine.style.top = pct(state.nowPos);
    cols[state.todayIndex].append(nowLine);
  }

  function build(animate) {
    const state = weekState(new Date());
    monday = +state.days[0];
    weekLabel.textContent = rangeFmt.formatRange(state.days[0], state.days[4]);

    const head = el('div', 'agenda-head');
    head.append(el('span'));
    heads = state.days.map((date) => {
      const cell = el('div', 'agenda-date');
      cell.append(el('span', 'agenda-weekday', weekdayFmt.format(date).replace('.', '')), el('span', 'agenda-daynum', dayFmt.format(date)));
      return cell;
    });
    head.append(...heads);

    const body = el('div', 'agenda-body');
    const hours = el('div', 'agenda-hours');
    for (let i = 0; i <= span; i++) {
      const top = i === span ? 'calc(100% - 1px)' : pct(i / span);
      const label = el('span', '', `${String(START + i).padStart(2, '0')}:00`);
      label.style.top = pct(i / span);
      hours.append(label);
      const rule = el('div', 'agenda-rule');
      rule.style.top = top;
      body.append(rule);
    }
    cols = state.days.map(() => el('div', 'agenda-day'));
    body.append(hours, ...cols);

    // Se encienden por hora de inicio, no por columna: se lee como plazas que se van ocupando.
    [...BLOCKS].sort((a, b) => a.s - b.s || a.d - b.d).forEach((block, i) => {
      const slot = el('div', 'agenda-block');
      slot.style.top = pct((block.s - START) / span);
      slot.style.height = pct(block.h / span);
      const fill = el('div', block.m ? 'agenda-fill agenda-fill--mentoring' : 'agenda-fill', block.label);
      slot.append(fill);
      cols[block.d].append(slot);
      // 12 bloques: 120 + 11 × 60 + 220 ms ≈ 1 s en total.
      if (animate) {
        fill.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }],
          { duration: 220, delay: 120 + i * 60, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'backwards' });
      }
    });

    const legend = el('div', 'agenda-legend');
    legend.append(el('span', 'agenda-key', 'Talleres'), el('span', 'agenda-key agenda-key--mentoring', 'Mentorías'));

    root.replaceChildren(head, body, legend);
    mark(state);
  }

  build(!matchMedia('(prefers-reduced-motion: reduce)').matches);

  // Se reprograma al cambio de minuto; si cambia la semana, se reconstruye sin animación.
  const untilNextMinute = () => 60000 - (Date.now() % 60000) + 50;
  setTimeout(function tick() {
    const state = weekState(new Date());
    if (+state.days[0] !== monday) build(false);
    else mark(state);
    setTimeout(tick, untilNextMinute());
  }, untilNextMinute());
}
