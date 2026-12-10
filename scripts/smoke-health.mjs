// Post-deploy smoke test: requests GET <base>/api/v1/health and expects { status: "ok" }.
//   node scripts/smoke-health.mjs https://solesurgeon-api-staging.<account>.workers.dev
// Retries for up to ~60 seconds so a just-deployed Worker has time to propagate.
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export async function smokeHealth(baseUrl, { attempts = 12, delayMs = 5000, fetchFn = fetch, log = console.log } = {}) {
  const url = `${baseUrl.replace(/\/+$/, '')}/api/v1/health`;
  let lastError = 'no attempt made';
  for (let i = 1; i <= attempts; i++) {
    try {
      const res = await fetchFn(url);
      const body = await res.json().catch(() => null);
      if (res.status === 200 && body?.status === 'ok') {
        log(`Health OK at ${url} (airtable: ${body.airtable})`);
        return body;
      }
      lastError = `status ${res.status}`;
    } catch (err) {
      lastError = String(err?.message ?? err);
    }
    log(`Attempt ${i}/${attempts} failed (${lastError}); retrying...`);
    if (i < attempts) await new Promise((r) => setTimeout(r, delayMs));
  }
  throw new Error(`Health check failed for ${url}: ${lastError}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const target = process.argv[2];
  if (!target) {
    console.error('Usage: node scripts/smoke-health.mjs <api-base-url>');
    process.exit(2);
  }
  smokeHealth(target).catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
