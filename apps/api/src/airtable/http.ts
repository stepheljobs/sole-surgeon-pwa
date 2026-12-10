import type { Env } from '../env';

export const AIRTABLE_API = 'https://api.airtable.com/v0';

export type FetchFn = (input: string, init?: RequestInit) => Promise<Response>;

/** GET against the Airtable Web API for the configured base. Never logs or returns the token. */
export function airtableGet(
  env: Pick<Env, 'AIRTABLE_TOKEN' | 'AIRTABLE_BASE_ID'>,
  fetchFn: FetchFn,
  table: string,
  params: URLSearchParams,
  timeoutMs = 3000,
): Promise<Response> {
  const url = `${AIRTABLE_API}/${env.AIRTABLE_BASE_ID}/${encodeURIComponent(table)}?${params.toString()}`;
  return fetchFn(url, {
    method: 'GET',
    headers: { Authorization: `Bearer ${env.AIRTABLE_TOKEN}`, Accept: 'application/json' },
    signal: AbortSignal.timeout(timeoutMs),
  });
}
