import { healthResponseSchema, type HealthResponse } from '@solesurgeon/shared';

const DEFAULT_API_BASE_URL = 'http://localhost:8787';

/** Base URL of the Worker API, from VITE_API_BASE_URL, without a trailing slash. */
export function apiBaseUrl(): string {
  const configured = import.meta.env.VITE_API_BASE_URL;
  return (configured && configured.trim() !== '' ? configured : DEFAULT_API_BASE_URL).replace(/\/+$/, '');
}

/** GET /api/v1/health, validated with the shared schema. */
export async function fetchHealth(signal?: AbortSignal): Promise<HealthResponse> {
  const res = await fetch(`${apiBaseUrl()}/api/v1/health`, { signal });
  if (!res.ok) throw new Error(`Health check failed with status ${res.status}`);
  return healthResponseSchema.parse(await res.json());
}
