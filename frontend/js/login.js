import { request } from './api.js';
import { saveSession, getSession } from './session.js';
import { startScene } from './login-scene.js';

if (getSession()?.token) location.replace('app.html');

startScene(document.getElementById('scene'));

const form = document.getElementById('login-form');
const error = document.getElementById('login-error');
const button = form.querySelector('button[type="submit"]');
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const { email, password } = Object.fromEntries(new FormData(form));
  error.textContent = '';
  button.disabled = true;
  button.textContent = 'Entrando…';

  try {
    const data = await request('POST', '/api/auth/login', { email: email.trim(), password }, { auth: false });
    if (!data?.token) throw new Error('El servidor respondió sin token. Revisa el endpoint de inicio de sesión.');
    saveSession({ token: data.token, type: data.type ?? 'Bearer', email: data.email, name: data.name, role: data.role });
    if (!reducedMotion()) {
      document.body.classList.add('is-leaving');
      await new Promise((resolve) => setTimeout(resolve, 240));
    }
    location.replace('app.html');
  } catch (err) {
    error.textContent = err.message;
    if (!reducedMotion()) {
      error.animate([{ opacity: 0, transform: 'translateY(-4px)' }, { opacity: 1, transform: 'none' }],
        { duration: 180, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' });
    }
    button.disabled = false;
    button.textContent = 'Entrar';
  }
});
