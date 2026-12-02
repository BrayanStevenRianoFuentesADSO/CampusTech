// Fondo del login: un plano de puntos en perspectiva que ondula y sigue al ratón.
// Canvas 2D nativo, sin librerías. Con movimiento reducido se dibuja un solo cuadro fijo.
const COLS = 56;
const ROWS = 30;
const SOFT = '190, 196, 204'; // --soft
const LIME = '215, 255, 88';  // --lime

export function startScene(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  // Unos pocos puntos lima: los cupos «encendidos» del campus.
  const accents = new Map(Array.from({ length: 12 }, () =>
    [Math.floor(Math.random() * COLS * ROWS), Math.random() * Math.PI * 2]));
  const pointer = { x: 0, y: 0 };
  const target = { x: 0, y: 0 };
  let width = 0;
  let height = 0;
  let running = false;

  function draw(time) {
    pointer.x += (target.x - pointer.x) * 0.06;
    pointer.y += (target.y - pointer.y) * 0.06;
    ctx.clearRect(0, 0, width, height);

    const horizon = height * (0.5 + pointer.y * 0.04);
    const focal = Math.max(width, height) * 0.8;
    const camX = pointer.x * 2;
    const lit = [];

    for (let r = ROWS - 1; r >= 0; r--) {
      const z = 1.6 + r * 0.6;
      const scale = focal / z;
      const near = 1 - r / ROWS;
      const size = Math.max(1, scale * 0.006);
      ctx.fillStyle = `rgba(${SOFT}, ${0.08 + 0.42 * near * near})`;

      for (let c = 0; c < COLS; c++) {
        const wave = Math.sin(c * 0.32 + time * 0.0007) * 0.16 + Math.cos(r * 0.42 - time * 0.0005) * 0.16;
        const sx = width / 2 + ((c - (COLS - 1) / 2) * 0.55 - camX) * scale;
        const sy = horizon + (1.1 - wave) * scale;
        if (sx < -6 || sx > width + 6 || sy > height + 6) continue;

        const phase = accents.get(r * COLS + c);
        if (phase === undefined) ctx.fillRect(sx - size / 2, sy - size / 2, size, size);
        else lit.push([sx, sy, scale, near, phase]);
      }
    }

    for (const [sx, sy, scale, near, phase] of lit) {
      const pulse = 0.5 + 0.5 * Math.sin(time * 0.002 + phase);
      const size = Math.max(1.5, scale * 0.012) * (1 + pulse * 0.6);
      ctx.fillStyle = `rgba(${LIME}, ${0.35 + 0.65 * pulse * near})`;
      ctx.fillRect(sx - size / 2, sy - size / 2, size, size);
    }
  }

  function loop(time) {
    if (!running) return;
    draw(time);
    requestAnimationFrame(loop);
  }

  function setMotion() {
    running = !reduce.matches;
    if (running) requestAnimationFrame(loop);
    else draw(0);
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!running) draw(0);
  }

  window.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return; // en táctil el plano se queda quieto
    target.x = event.clientX / innerWidth - 0.5;
    target.y = event.clientY / innerHeight - 0.5;
  });
  reduce.addEventListener('change', setMotion);
  new ResizeObserver(resize).observe(canvas);
  setMotion();
}
