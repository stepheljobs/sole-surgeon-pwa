import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export interface LiveEnv {
  AIRTABLE_TOKEN: string;
  AIRTABLE_BASE_ID: string;
}

/**
 * The Airtable base the live checks run against: the environment when both values are set, else
 * apps/api/.dev.vars (git-ignored, which points at the development base once 107-004 is done).
 * Returns null when neither is available, so the live suite skips on a fresh checkout.
 */
export function liveEnv(): LiveEnv | null {
  const fromProcess = process.env.AIRTABLE_TOKEN && process.env.AIRTABLE_BASE_ID
    ? { AIRTABLE_TOKEN: process.env.AIRTABLE_TOKEN, AIRTABLE_BASE_ID: process.env.AIRTABLE_BASE_ID }
    : null;
  if (fromProcess) return fromProcess;

  const apiRoot = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
  let text = '';
  try {
    text = readFileSync(join(apiRoot, '.dev.vars'), 'utf8');
  } catch {
    return null;
  }
  const vars = Object.fromEntries(
    text
      .split('\n')
      .filter((line) => line !== '' && !line.startsWith('#'))
      .map((line) => [line.slice(0, line.indexOf('=')), line.slice(line.indexOf('=') + 1)]),
  );
  return vars.AIRTABLE_TOKEN && vars.AIRTABLE_BASE_ID
    ? { AIRTABLE_TOKEN: vars.AIRTABLE_TOKEN, AIRTABLE_BASE_ID: vars.AIRTABLE_BASE_ID }
    : null;
}

/** Airtable base ID without the optional "/table" suffix the dev file may carry. */
export function baseId(env: LiveEnv): string {
  return env.AIRTABLE_BASE_ID.split('/')[0] ?? env.AIRTABLE_BASE_ID;
}

export function airtableGet(env: LiveEnv, table: string, params: URLSearchParams): Promise<Response> {
  return fetch(`https://api.airtable.com/v0/${baseId(env)}/${encodeURIComponent(table)}?${params}`, {
    headers: { Authorization: `Bearer ${env.AIRTABLE_TOKEN}`, Accept: 'application/json' },
  });
}

/** The base's real tables and fields, through the Meta API (needs a token with schema access). */
export async function liveSchema(env: LiveEnv): Promise<{ tables: Array<{ id: string; name: string; fields: Array<{ name: string; type: string }> }> }> {
  const res = await fetch(`https://api.airtable.com/v0/meta/bases/${baseId(env)}/tables`, {
    headers: { Authorization: `Bearer ${env.AIRTABLE_TOKEN}`, Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`Meta API answered ${res.status}: ${await res.text()}`);
  return res.json() as Promise<{ tables: Array<{ id: string; name: string; fields: Array<{ name: string; type: string }> }> }>;
}
