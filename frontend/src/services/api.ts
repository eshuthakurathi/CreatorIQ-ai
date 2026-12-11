const base = (
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1'
).replace(/\/+$/, '');

export type Session = {
  access_token: string;
  user: { username: string; email: string };
};
const key = 'creatoriq.session';
export const sessionEvent = 'creatoriq-session';

export function currentSession(): Session | null {
  try {
    return JSON.parse(sessionStorage.getItem(key) || 'null');
  } catch {
    return null;
  }
}

export function saveSession(session: Session | null) {
  if (session) sessionStorage.setItem(key, JSON.stringify(session));
  else sessionStorage.removeItem(key);
  window.dispatchEvent(new Event(sessionEvent));
}

export async function api<T>(
  path: string,
  body?: object,
  authenticated = true,
): Promise<T> {
  const token = authenticated ? currentSession()?.access_token : undefined;
  if (authenticated && !token) throw new Error('Please log in to continue.');
  const headers = new Headers();
  if (token) headers.set('Authorization', 'Bearer ' + token);
  if (body) headers.set('Content-Type', 'application/json');
  const response = await fetch(base + path, {
    method: body ? 'POST' : 'GET',
    headers,
    body: JSON.stringify(body),
    cache: 'no-store',
  });
  if (
    response.status === 401 &&
    token &&
    currentSession()?.access_token === token
  ) {
    saveSession(null);
    throw new Error('Your session expired. Please log in again.');
  }
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const detail = data?.detail;
    throw new Error(
      typeof detail === 'string'
        ? detail
        : detail?.[0]?.msg ||
            data?.message ||
            'Request failed (' + response.status + ').',
    );
  }
  if (!data) throw new Error('The API returned an empty response.');
  return data;
}

export function errorText(error: unknown) {
  return error instanceof TypeError
    ? 'Could not reach the API. Check your connection and try again.'
    : error instanceof Error
      ? error.message
      : 'Request failed. Please try again.';
}
