export interface Env {
  /** Airtable personal access token (Worker secret). */
  AIRTABLE_TOKEN: string;
  /** Airtable base ID, for example appXXXXXXXXXXXXXX (Worker secret). */
  AIRTABLE_BASE_ID: string;
  /** Cloudflare Turnstile secret key (Worker secret). */
  TURNSTILE_SECRET: string;
  /** The one PWA origin CORS allows (wrangler var). */
  ALLOWED_ORIGIN: string;
  /** "true" verifies the field mapping against the base on the first request (wrangler var). */
  AIRTABLE_MAPPING_CHECK?: string;
}

export const REQUIRED_ENV = ['AIRTABLE_TOKEN', 'AIRTABLE_BASE_ID', 'TURNSTILE_SECRET', 'ALLOWED_ORIGIN'] as const;

export class EnvError extends Error {
  readonly missing: string[];

  constructor(missing: string[]) {
    super(`Server configuration error: missing required setting(s): ${missing.join(', ')}`);
    this.name = 'EnvError';
    this.missing = missing;
  }
}

/** Throws an EnvError naming every missing binding. Values are never included. */
export function assertEnv(env: Partial<Record<keyof Env, unknown>>): asserts env is Env {
  const missing = REQUIRED_ENV.filter((key) => typeof env[key] !== 'string' || (env[key] as string).trim() === '');
  if (missing.length > 0) throw new EnvError([...missing]);
}
