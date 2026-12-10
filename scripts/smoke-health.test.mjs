import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { describe, it } from 'node:test';
import { smokeHealth } from './smoke-health.mjs';

const quiet = () => {};

function serve(handler) {
  return new Promise((resolveServer) => {
    const server = createServer(handler);
    server.listen(0, '127.0.0.1', () => resolveServer({ server, url: `http://127.0.0.1:${server.address().port}` }));
  });
}

describe('smokeHealth', () => {
  it('passes when /api/v1/health answers { status: "ok" }', async () => {
    const { server, url } = await serve((req, res) => {
      assert.equal(req.url, '/api/v1/health');
      res.setHeader('content-type', 'application/json');
      res.end(JSON.stringify({ status: 'ok', airtable: 'unreachable' }));
    });
    try {
      const body = await smokeHealth(`${url}/`, { attempts: 1, log: quiet });
      assert.equal(body.status, 'ok');
    } finally {
      server.close();
    }
  });

  it('retries and succeeds once the service comes up', async () => {
    let calls = 0;
    const { server, url } = await serve((_req, res) => {
      calls += 1;
      if (calls < 3) {
        res.statusCode = 503;
        res.end('{}');
        return;
      }
      res.end(JSON.stringify({ status: 'ok', airtable: 'reachable' }));
    });
    try {
      await smokeHealth(url, { attempts: 5, delayMs: 10, log: quiet });
      assert.equal(calls, 3);
    } finally {
      server.close();
    }
  });

  it('fails after the last attempt when the service never becomes healthy', async () => {
    const { server, url } = await serve((_req, res) => {
      res.statusCode = 500;
      res.end('{}');
    });
    try {
      await assert.rejects(smokeHealth(url, { attempts: 2, delayMs: 10, log: quiet }), /Health check failed/);
    } finally {
      server.close();
    }
  });
});
