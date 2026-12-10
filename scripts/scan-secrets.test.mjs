import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { after, before, describe, it } from 'node:test';
import { scanDir, scanText } from './scan-secrets.mjs';

const SCRIPT = fileURLToPath(new URL('./scan-secrets.mjs', import.meta.url));
// Built from pieces so this test file itself never contains a token-shaped literal.
const FAKE_PAT = 'pat' + 'ABCDEFGHIJKLMN' + '.' + 'a1b2c3d4'.repeat(8);

describe('scanText', () => {
  it('passes ordinary bundle text', () => {
    assert.deepEqual(scanText('const api = "https://api.example.com"; // pat of butter'), []);
  });

  it('flags the Airtable personal access token pattern', () => {
    assert.deepEqual(scanText(`x="${FAKE_PAT}"`), ['airtable-token-pattern']);
  });

  it('flags the configured AIRTABLE_TOKEN value even when it has no standard shape', () => {
    assert.deepEqual(scanText('key=my-custom-secret-123', { secretValue: 'my-custom-secret-123' }), ['AIRTABLE_TOKEN-value']);
  });

  it('ignores very short secret values to avoid false positives', () => {
    assert.deepEqual(scanText('abc', { secretValue: 'abc' }), []);
  });
});

describe('scanDir and the CLI', () => {
  let dir;
  before(() => {
    dir = mkdtempSync(join(tmpdir(), 'scan-'));
    mkdirSync(join(dir, 'assets'));
    writeFileSync(join(dir, 'index.html'), '<html></html>');
    writeFileSync(join(dir, 'assets', 'app.js'), 'console.log("hello")');
  });
  after(() => rmSync(dir, { recursive: true, force: true }));

  it('returns no findings for a clean build', () => {
    assert.deepEqual(scanDir(dir), []);
  });

  it('exits 0 for a clean build and 1 when a token is present, without printing the token', () => {
    const clean = spawnSync(process.execPath, [SCRIPT, dir], { encoding: 'utf8' });
    assert.equal(clean.status, 0);

    writeFileSync(join(dir, 'assets', 'leak.js'), `var t="${FAKE_PAT}";`);
    const dirty = spawnSync(process.execPath, [SCRIPT, dir], { encoding: 'utf8' });
    assert.equal(dirty.status, 1);
    assert.match(dirty.stderr, /SECRET FOUND \(airtable-token-pattern\)/);
    assert.ok(!dirty.stderr.includes(FAKE_PAT));
  });

  it('exits 1 when the AIRTABLE_TOKEN value appears in the output', () => {
    const d = mkdtempSync(join(tmpdir(), 'scan-'));
    writeFileSync(join(d, 'main.js'), 'x="super-secret-token-value"');
    const res = spawnSync(process.execPath, [SCRIPT, d], { encoding: 'utf8', env: { ...process.env, AIRTABLE_TOKEN: 'super-secret-token-value' } });
    rmSync(d, { recursive: true, force: true });
    assert.equal(res.status, 1);
    assert.match(res.stderr, /AIRTABLE_TOKEN-value/);
  });

  it('exits 2 when the build directory does not exist', () => {
    const res = spawnSync(process.execPath, [SCRIPT, join(dir, 'missing')], { encoding: 'utf8' });
    assert.equal(res.status, 2);
  });
});
