// Órbita semanal del login: la semana (lunes a domingo) es un arco y el casco de Campuslands
// marca el momento actual. Todo lo que se dibuja es real (fechas, hora, número de semana);
// no hay talleres ni datos inventados.

const SVG_NS = 'http://www.w3.org/2000/svg';
const DAY_MS = 864e5;
const WIDE = '(min-width: 1240px)'; // mismo corte que login.css
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

/**
 * Lógica de fechas, pura. Devuelve los siete días de la semana de `now` (lunes primero),
 * el índice de hoy, el avance 0–1 de la semana y el número de semana ISO.
 */
export function weekOrbit(now) {
  const todayIndex = (now.getDay() + 6) % 7;
  const days = Array.from({ length: 7 }, (_, i) =>
    new Date(now.getFullYear(), now.getMonth(), now.getDate() - todayIndex + i));
  // Con horas locales (no milisegundos) el cambio de horario no desplaza el casco.
  const progress = (todayIndex + (now.getHours() + now.getMinutes() / 60) / 24) / 7;
  // ISO 8601: la semana pertenece al año de su jueves; la semana 1 contiene el 4 de enero.
  const thursday = days[3];
  const jan4 = new Date(thursday.getFullYear(), 0, 4);
  const week = 1 + Math.round(((thursday - jan4) / DAY_MS - 3 + ((jan4.getDay() + 6) % 7)) / 7);
  return { days, todayIndex, progress, week };
}

function svg(tag, attrs = {}, text) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
  if (text != null) node.textContent = text;
  return node;
}

// Geometría en píxeles reales del contenedor: el texto no se escala con el dibujo.
function layoutFor(root, wide) {
  const w = root.clientWidth;
  if (wide) {
    // Disco grande que se sale por la derecha y por abajo; la semana baja por su borde izquierdo.
    const k = w / 900;
    return { wide, w, h: w, cx: 640 * k, cy: 500 * k, r: 470 * k, from: 244, to: 126 };
  }
  // Franja: el disco asoma desde abajo y la semana corre de izquierda a derecha.
  // El radio sale de una flecha fija de 30 px: la curva se ve igual en 320 px que en 1200 px.
  const chord = Math.max(100, w / 2 - 28);
  const r = (chord * chord + 900) / 60;
  const half = Math.asin(chord / r) * 180 / Math.PI;
  return { wide, w, h: 150, cx: w / 2, cy: 62 + r, r, from: 270 - half, to: 270 + half };
}

export function startOrbit(root) {
  const weekdayFmt = new Intl.DateTimeFormat('es', { weekday: 'short' });
  const rangeFmt = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short' });
  const timeFmt = new Intl.DateTimeFormat('es', { hour: '2-digit', minute: '2-digit', hour12: false });
  const fullFmt = new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'long' });
  const media = matchMedia(WIDE);
  const short = (fmt, date) => fmt.format(date).replaceAll('.', '');
  let width = 0;

  function build(animate) {
    width = root.clientWidth;
    if (!width) return;
    const L = layoutFor(root, media.matches);
    const now = new Date();
    const state = weekOrbit(now);
    const angle = (p) => L.from + (L.to - L.from) * p;
    const at = (deg, radius = L.r) => {
      const t = deg * Math.PI / 180;
      return [L.cx + radius * Math.cos(t), L.cy + radius * Math.sin(t)];
    };
    const xy = (deg, radius) => { const [x, y] = at(deg, radius); return { x: x.toFixed(1), y: y.toFixed(1) }; };

    const view = svg('svg', { viewBox: `0 0 ${L.w} ${L.h}`, width: L.w, height: L.h, 'aria-hidden': 'true', focusable: 'false' });
    view.append(svg('circle', { class: 'orbit-disc', cx: L.cx, cy: L.cy, r: L.r }));
    if (L.wide) {
      view.append(
        svg('circle', { class: 'orbit-ring', cx: L.cx, cy: L.cy, r: L.r * 0.66 }),
        svg('circle', { class: 'orbit-ring', cx: L.cx, cy: L.cy, r: L.r * 0.36 }),
      );
    }
    view.append(svg('circle', { class: 'orbit-path', cx: L.cx, cy: L.cy, r: L.r }));

    // Tramo ya recorrido de la semana: del lunes a las 00:00 hasta ahora.
    const nowDeg = angle(state.progress);
    const [x0, y0] = at(L.from);
    const [x1, y1] = at(nowDeg);
    const done = svg('path', {
      class: 'orbit-done', pathLength: 1,
      d: `M${x0.toFixed(1)} ${y0.toFixed(1)}A${L.r} ${L.r} 0 0 ${L.to > L.from ? 1 : 0} ${x1.toFixed(1)} ${y1.toFixed(1)}`,
    });
    view.append(done);

    state.days.forEach((date, i) => {
      const deg = angle((i + 0.5) / 7); // el nodo de cada día va en su mediodía
      const kind = i === state.todayIndex ? ' is-today' : i < state.todayIndex ? ' is-past' : '';
      const rest = i > 4 ? ' is-rest' : '';
      const [nx, ny] = at(deg);
      view.append(svg('circle', { class: `orbit-node${kind}${rest}`, cx: nx.toFixed(1), cy: ny.toFixed(1), r: i === state.todayIndex ? 5 : 3.5 }));
      const label = svg('text', { class: `orbit-day${kind}${rest}`, ...xy(deg, L.r - (L.wide ? 26 : 24)), 'text-anchor': L.wide ? 'start' : 'middle' });
      const num = svg('tspan', { class: 'orbit-daynum' }, date.getDate());
      if (L.wide) num.setAttribute('dx', 6);
      else { num.setAttribute('x', label.getAttribute('x')); num.setAttribute('dy', 18); }
      label.append(svg('tspan', {}, short(weekdayFmt, date)), num);
      view.append(label);
    });

    if (L.wide) {
      view.append(
        svg('text', { class: 'orbit-week', x: L.cx, y: L.cy - 4, 'text-anchor': 'middle' }, `Semana ${state.week}`),
        svg('text', { class: 'orbit-range', x: L.cx, y: L.cy + 24, 'text-anchor': 'middle' },
          `${short(rangeFmt, state.days[0])} – ${short(rangeFmt, state.days[6])}`),
      );
    }

    // Hora actual, por fuera del arco para no chocar con los días.
    const time = svg('text', { class: 'orbit-now', ...xy(nowDeg, L.r + (L.wide ? 40 : 30)), 'text-anchor': L.wide ? 'end' : 'middle' },
      `ahora ${timeFmt.format(now)}`);
    if (!L.wide) time.setAttribute('x', Math.min(L.w - 48, Math.max(48, x1)).toFixed(1));
    view.append(time);

    // Casco: el grupo exterior gira alrededor del centro del disco y el interior lo compensa
    // para que el casco viaje por la órbita sin inclinarse.
    const size = L.wide ? 1.3 : 1;
    const ship = svg('g', { class: 'orbit-ship' });
    ship.style.transformOrigin = `${L.cx}px ${L.cy}px`;
    const body = svg('g', { class: 'orbit-ship-body' });
    body.style.transformOrigin = `${x1}px ${y1}px`;
    body.append(
      svg('circle', { cx: x1.toFixed(1), cy: y1.toFixed(1), r: 19 * size }),
      svg('image', { href: 'assets/campuslands-casco.svg', x: (x1 - 12.5 * size).toFixed(1), y: (y1 - 10 * size).toFixed(1), width: 25 * size, height: 19.5 * size }),
    );
    ship.append(body);
    view.append(ship);

    root.setAttribute('aria-label', `Semana ${state.week}. Hoy es ${fullFmt.format(now)}.`);
    root.replaceChildren(view);

    if (animate) {
      // Único momento orquestado: el casco recorre la semana desde el lunes hasta ahora
      // y el tramo recorrido se enciende detrás de él. Luego todo queda quieto.
      const turn = L.from - nowDeg;
      const timing = { duration: 1100, delay: 150, easing: EASE, fill: 'backwards' };
      ship.animate([{ transform: `rotate(${turn}deg)` }, { transform: 'rotate(0deg)' }], timing);
      body.animate([{ transform: `rotate(${-turn}deg)` }, { transform: 'rotate(0deg)' }], timing);
      done.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], timing);
      time.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 1050, easing: 'ease-out', fill: 'backwards' });
    }
  }

  build(!matchMedia('(prefers-reduced-motion: reduce)').matches);

  // Al cambiar el ancho (giro, zoom, ventana) se redibuja sin animación.
  new ResizeObserver(() => { if (root.clientWidth !== width) build(false); }).observe(root);

  // Se actualiza al cambio de minuto, también sin animación.
  const untilNextMinute = () => 60000 - (Date.now() % 60000) + 50;
  setTimeout(function tick() {
    build(false);
    setTimeout(tick, untilNextMinute());
  }, untilNextMinute());
}
