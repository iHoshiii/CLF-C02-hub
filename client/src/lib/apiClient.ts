// Environment-driven API client using Vite /api proxy in dev and VITE_API_BASE_URL in production.
const rawBaseUrl = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '';
const apiBaseUrl = rawBaseUrl.replace(/\/+$/, '');

export interface HealthResponse {
  status: string;
  environment: string;
  timestampUtc: string;
}

export function buildApiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${apiBaseUrl}${normalizedPath}`;
}

export async function fetchApiHealth(signal?: AbortSignal): Promise<HealthResponse> {
  const response = await fetch(buildApiUrl('/api/health'), { signal });
  if (!response.ok) {
    throw new Error(`Health check failed with status ${response.status}`);
  }
  return (await response.json()) as HealthResponse;
}
