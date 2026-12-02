// Letrero de paletas (split-flap) del login. DOM y Web Animations API nativos, sin librerías.
// Cada celda pasa por letras al azar antes de quedarse en la suya, como un tablero de estación.
const GLYPHS = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ0123456789';
const COLS = 14;
const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

export function startBoard(board, rows, { interval = 3800, toggle } = {}) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const timers = new Map();
  const lines = rows.map((row) => {
    const cells = Array.from({ length: COLS }, () => {
      const glyph = document.createElement('span');
      const cell = document.createElement('span');
      cell.className = 'flap';
      cell.append(glyph);
      return cell;
    });
    const line = document.createElement('div');
    line.className = `board-row${row.accent ? ' board-row--accent' : ''}`;
    line.append(...cells);
    board.append(line);
    return { cells, texts: row.texts, index: 0 };
  });

  function flip(cell, target, delay) {
    clearTimeout(timers.get(cell));
    if (cell.dataset.char === target) return;
    const glyph = cell.firstChild;
    if (reduce.matches) {
      glyph.textContent = target.trim();
      cell.dataset.char = target;
      return;
    }
    let left = target === ' ' ? 1 : 3 + Math.floor(Math.random() * 6);
    const tick = () => {
      const done = left-- <= 0;
      glyph.textContent = done ? target.trim() : randomGlyph();
      glyph.animate(
        [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.1)', offset: 0.45 }, { transform: 'scaleY(1)' }],
        { duration: 90, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' });
      if (done) cell.dataset.char = target;
      else timers.set(cell, setTimeout(tick, 60));
    };
    timers.set(cell, setTimeout(tick, delay));
  }

  function show(line, text, delay = 0) {
    const padded = text.toUpperCase().padEnd(COLS).slice(0, COLS);
    line.cells.forEach((cell, i) => flip(cell, padded[i], delay + i * 30));
  }

  lines.forEach((line, i) => show(line, line.texts[0], 200 + i * 220));

  let cycle = null;
  const advance = () => {
    for (const line of lines) {
      if (line.texts.length < 2) continue;
      line.index = (line.index + 1) % line.texts.length;
      show(line, line.texts[line.index]);
    }
  };
  const play = (on) => {
    clearInterval(cycle);
    cycle = on && !reduce.matches ? setInterval(advance, interval) : null;
    if (toggle) {
      toggle.hidden = reduce.matches;
      toggle.setAttribute('aria-pressed', String(!on));
      toggle.textContent = on ? 'Pausar letrero' : 'Reanudar letrero';
    }
  };

  toggle?.addEventListener('click', () => play(cycle === null));
  reduce.addEventListener('change', () => play(!reduce.matches));
  play(true);
}
