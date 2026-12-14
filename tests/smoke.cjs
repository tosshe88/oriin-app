// Run from the repository root: node tests/smoke.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const source = fs.readFileSync(path.join(__dirname, '..', 'Orinn'), 'utf8');
assert.match(source, /^<!DOCTYPE html>/i);
assert.match(source, /<title>oRIIN<\/title>/i);
const inlineScripts = [...source.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter((match) => !/\bsrc\s*=/i.test(match[1]));
assert.ok(inlineScripts.length > 0, 'No inline JavaScript found');
for (const [, , script] of inlineScripts) {
  const result = spawnSync(process.execPath, ['--check'], { input: script, encoding: 'utf8' });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
}
assert.match(source, /const\s+API_KEY\s*=\s*["']["']/, 'Never commit a real API key to the frontend');
console.log('Static HTML, inline JavaScript syntax and API-key placeholder checks passed.');
