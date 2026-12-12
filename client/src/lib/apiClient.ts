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

export async function loginAdmin(email: string, password: string): Promise<AdminLoginResponse> {
  const response = await fetch(buildApiUrl('/api/admin/login'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  if (response.status === 401) {
    throw new Error('Invalid email or password.');
  }

  if (!response.ok) {
    throw new Error(`Sign-in failed (${response.status}). Check database and AdminSeed setup.`);
  }

  return (await response.json()) as AdminLoginResponse;
}
