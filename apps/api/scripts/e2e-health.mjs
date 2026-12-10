// End-to-end check: boots `wrangler dev`, then requests /api/v1/health and an unknown route.
// Usage: npm run test:e2e -w @solesurgeon/api   (no real secrets needed; fake values are passed on the command line)
import { spawn } from 'node:child_process';

const PORT = Number(process.env.E2E_PORT ?? 8788);
const BASE = `http://127.0.0.1:${PORT}`;

const args = [
  'wrangler', 'dev',
  '--port', String(PORT),
  '--ip', '127.0.0.1',
  '--var', 'AIRTABLE_TOKEN:pat_e2e_fake_token',
  '--var', 'AIRTABLE_BASE_ID:appE2E000000000',
  '--var', 'TURNSTILE_SECRET:e2e_fake_turnstile',
  '--var', 'ALLOWED_ORIGIN:http://localhost:5173',
  '--var', 'AIRTABLE_MAPPING_CHECK:false',
];

const child = spawn('npx', args, {
  stdio: ['ignore', 'pipe', 'pipe'],
  detached: true,
  env: { ...process.env, WRANGLER_SEND_METRICS: 'false', CI: '1' },
});
let logs = '';
child.stdout.on('data', (d) => (logs += d));
child.stderr.on('data', (d) => (logs += d));

function stop() {
  try {
    process.kill(-child.pid, 'SIGTERM');
  } catch {
    /* already gone */
  }
}

async function waitUntilReady(timeoutMs = 90_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) throw new Error(`wrangler dev exited early with code ${child.exitCode}\n${logs}`);
    try {
      const res = await fetch(`${BASE}/api/v1/health`);
      if (res.status > 0) return;
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`wrangler dev did not become ready in time\n${logs}`);
}

function check(condition, message) {
  if (!condition) throw new Error(`E2E failure: ${message}`);
  console.log(`ok - ${message}`);
}

try {
  await waitUntilReady();

  const health = await fetch(`${BASE}/api/v1/health`, { headers: { Origin: 'http://localhost:5173' } });
  const healthBody = await health.json();
  check(health.status === 200, 'GET /api/v1/health returns 200');
  check(healthBody.status === 'ok', 'health body has status "ok"');
  check(['reachable', 'unreachable'].includes(healthBody.airtable), `health body reports airtable "${healthBody.airtable}"`);
  check(/^req_/.test(health.headers.get('x-request-id') ?? ''), 'health response carries a request ID');
  check(health.headers.get('access-control-allow-origin') === 'http://localhost:5173', 'CORS allows the configured PWA origin');

  const missing = await fetch(`${BASE}/api/v1/does-not-exist`);
  const missingText = await missing.text();
  const missingBody = JSON.parse(missingText);
  check(missing.status === 404, 'unknown route returns 404');
  check(missingBody.error?.code === 'NOT_FOUND' && typeof missingBody.error?.requestId === 'string', 'unknown route uses the documented error format');
  check(!/\sat\s.+\(/.test(missingText), 'error body contains no stack trace');

  const bad = await fetch(`${BASE}/api/v1/orders`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"oops"' });
  const badBody = await bad.json();
  check(bad.status === 400 && badBody.error?.code === 'VALIDATION_FAILED', 'malformed JSON returns 400 VALIDATION_FAILED');

  console.log('API end-to-end check passed');
  stop();
  process.exit(0);
} catch (err) {
  console.error(String(err));
  stop();
  process.exit(1);
}
