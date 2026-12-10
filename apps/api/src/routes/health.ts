import { Hono } from 'hono';
import type { HealthResponse } from '@solesurgeon/shared';
import type { AppEnv } from '../app';
import { airtableGet } from '../airtable/http';
import { AIRTABLE_MAPPING } from '../airtable/field-mapping';

export const healthRoutes = new Hono<AppEnv>();

/** GET /health: the Worker is up; reports whether a lightweight read of the base succeeds. */
healthRoutes.get('/health', async (c) => {
  let airtable: HealthResponse['airtable'] = 'unreachable';
  try {
    const params = new URLSearchParams({ maxRecords: '1', pageSize: '1' });
    const res = await airtableGet(c.env, c.var.fetch, AIRTABLE_MAPPING.catalog.table, params, 2000);
    if (res.ok) airtable = 'reachable';
  } catch {
    // Network error or timeout: report unreachable, never fail the health route itself.
  }
  const body: HealthResponse = { status: 'ok', airtable };
  return c.json(body, 200);
});
