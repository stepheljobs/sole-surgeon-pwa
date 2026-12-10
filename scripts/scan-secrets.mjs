// Fails the build if an Airtable personal access token (or the configured AIRTABLE_TOKEN value)
// appears anywhere in the built PWA output.
//
//   node scripts/scan-secrets.mjs [dir]        (default dir: apps/web/dist)
//   AIRTABLE_TOKEN=... node scripts/scan-secrets.mjs apps/web/dist
//
// Airtable personal access tokens look like: pat + 14 chars + "." + 64 hex chars.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const AIRTABLE_PAT_PATTERN = /pat[A-Za-z0-9]{14}\.[a-f0-9]{64}/;

/** Returns a list of finding kinds for one piece of text. Never returns the secret itself. */
export function scanText(text, { secretValue } = {}) {
  const findings = [];
  if (AIRTABLE_PAT_PATTERN.test(text)) findings.push('airtable-token-pattern');
  if (secretValue && secretValue.length >= 8 && text.includes(secretValue)) findings.push('AIRTABLE_TOKEN-value');
  return findings;
}

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const info = statSync(full);
    if (info.isDirectory()) yield* walk(full);
    else if (info.isFile()) yield full;
  }
}

/** Scans every file under dir. Returns [{ file, kind }]. Throws if dir does not exist. */
export function scanDir(dir, options = {}) {
  if (!existsSync(dir)) throw new Error(`Directory not found: ${dir}. Build the PWA first.`);
  const results = [];
  for (const file of walk(dir)) {
    const text = readFileSync(file, 'latin1');
    for (const kind of scanText(text, options)) results.push({ file, kind });
  }
  return results;
}

function main() {
  const dir = resolve(process.argv[2] ?? 'apps/web/dist');
  let findings;
  try {
    findings = scanDir(dir, { secretValue: process.env.AIRTABLE_TOKEN });
  } catch (err) {
    console.error(String(err.message ?? err));
    process.exit(2);
  }
  if (findings.length > 0) {
    for (const f of findings) console.error(`SECRET FOUND (${f.kind}) in ${f.file}`);
    console.error('Build output must never contain Airtable credentials.');
    process.exit(1);
  }
  console.log(`Secret scan passed: no Airtable credentials found in ${dir}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
