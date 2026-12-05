const KEY = 'campustech.session';

export function saveSession(session) {
  if (!isValidSession(session)) {
    throw new Error('El servidor devolvió una sesión no válida.');
  }

  localStorage.setItem(KEY, JSON.stringify(session));
}

export function getSession() {
  try {
    const session = JSON.parse(localStorage.getItem(KEY));

    if (!isValidSession(session)) {
      clearSession();
      return null;
    }

    return session;
  } catch {
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem(KEY);
}

export const normalizeRole = (role) =>
  String(role ?? '').trim().toUpperCase().replace(/^ROLE_/, '');

export const isAdmin = (session) =>
  normalizeRole(session?.role) === 'ADMIN';

export function isTokenExpired(token) {
  try {
    if (typeof token !== 'string') return true;

    const parts = token.split('.');

    if (parts.length !== 3 || parts.some(part => !part)) {
      return true;
    }

    const base64 = parts[1]
      .replace(/-/g, '+')
      .replace(/_/g, '/');

    const padded = base64.padEnd(
      Math.ceil(base64.length / 4) * 4,
      '='
    );

    const payload = JSON.parse(atob(padded));

    if (!Number.isFinite(payload.exp)) {
      return true;
    }

    return payload.exp * 1000 <= Date.now();
  } catch {
    return true;
  }
}

export function isValidSession(session) {
  if (!session?.token) return false;

  const role = normalizeRole(session.role);

  if (!['ADMIN', 'USER'].includes(role)) {
    return false;
  }

  return !isTokenExpired(session.token);
}