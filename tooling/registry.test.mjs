import test from 'node:test';
import assert from 'node:assert/strict';
import {
  mkdtempSync,
  rmSync,
  cpSync,
  symlinkSync,
  writeFileSync,
  readFileSync,
} from 'node:fs';
import { resolve, join, basename } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
test('scaffold, provenance, promotion and index drift', (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'cf-schema-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  for (const d of ['components', 'tooling', 'registry'])
    cpSync(d, join(cwd, d), { recursive: true, filter: (file) => basename(file) !== 'node_modules' });
  symlinkSync(resolve('node_modules'), join(cwd, 'node_modules'), 'junction');
  const run = (...args) =>
    spawnSync(process.execPath, args, { cwd, encoding: 'utf8' });
  assert.equal(run('tooling/new.mjs', 'trial').status, 0);
  assert.notEqual(run('tooling/new.mjs', 'trial').status, 0);
  const path = join(cwd, 'components/trial/component.json');
  const m = JSON.parse(readFileSync(path));
  const check = () => run('tooling/registry.mjs');
  assert.match(check().stderr, /source/);
  m.source = 'Fixture';
  m.status = 'stable';
  writeFileSync(path, JSON.stringify(m));
  assert.match(check().stderr, /Missing evidence/);
  m.status = 'reference';
  writeFileSync(path, JSON.stringify(m));
  assert.match(check().stderr, /Stale registry/);
  assert.equal(run('tooling/registry.mjs', '--write').status, 0);
  assert.equal(check().status, 0);
});
