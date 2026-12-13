// Environment-driven API client using Vite /api proxy in dev and VITE_API_BASE_URL in production.
const rawBaseUrl = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '';
const apiBaseUrl = rawBaseUrl.replace(/\/+$/, '');

export interface AdminLoginResponse {
  accessToken: string;
  tokenType: string;
  expiresAtUtc: string;
}

export function buildApiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${apiBaseUrl}${normalizedPath}`;
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
  token?: string
): Promise<T> {
  const headers = new Headers(options.headers);
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(buildApiUrl(path), { ...options, headers });

  if (response.status === 429) {
    throw new Error('Too many requests. Please wait a few minutes before submitting again.');
  }

  if (response.status === 401) {
    throw new Error('Unauthorized. Please sign in again.');
  }

  if (!response.ok) {
    let message = `Request failed (${response.status}).`;
    try {
      const data = (await response.json()) as { error?: string };
      if (data.error) {
        message = data.error;
      }
    } catch {
      // Fallback to status message when response has no JSON body.
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export async function loginAdmin(email: string, password: string): Promise<AdminLoginResponse> {
  return apiRequest<AdminLoginResponse>('/api/admin/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}
