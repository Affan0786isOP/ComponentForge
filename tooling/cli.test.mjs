import test from 'node:test';
import assert from 'node:assert/strict';
import {
  mkdtempSync,
  writeFileSync,
  rmSync,
  symlinkSync,
  readFileSync,
  existsSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import entries from '../registry/registry.json' with { type: 'json' };
function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), 'cf-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const run = (...args) =>
    spawnSync(process.execPath, ['tooling/cli.mjs', ...args, '--dir', dir], {
      encoding: 'utf8',
    });
  return { dir, run };
}
for (const m of entries.filter(
  (m) => !['reference', 'deprecated'].includes(m.status),
))
  for (const fw of ['vanilla', ...Object.keys(m.adapters)])
    test(m.name + ' ' + fw, (t) => {
      const { dir, run } = fixture(t);
      const cmd = (c) => run(c, m.name, '--framework', fw);
      assert.equal(cmd('check').status, 1);
      assert.equal(cmd('add').status, 0);
      assert.equal(cmd('check').status, 0);
      const path = join(dir, m.files[0]);
      writeFileSync(path, 'mine');
      rmSync(join(dir, m.files[1]));
      assert.match(cmd('diff').stdout, /modified/);
      assert.equal(cmd('add').status, 2);
      assert.equal(readFileSync(path, 'utf8'), 'mine');
      assert.ok(!existsSync(join(dir, m.files[1])));
    });
test('discovery and invalid targets', (t) => {
  const { dir, run } = fixture(t);
  assert.match(run('search', 'spinner').stdout, /animated-icons/);
  assert.equal(run('add', '../').status, 2);
  assert.equal(run('add', 'glass-navbar', '--framework', 'vue').status, 2);
  symlinkSync(dir, join(dir, 'components'), 'junction');
  assert.equal(run('add', 'glass-navbar').status, 2);
});

for (const flags of [['--compact'], ['--best'], ['--limit', '2']])
  test('search routes when given ' + flags.join(' '), (t) => {
    const { run } = fixture(t);
    const args = ['animated-icons', ...flags, '--json'];
    const actual = run('search', ...args);
    assert.equal(actual.status, 0, actual.stderr);
    const expected = run('route', ...args);
    assert.equal(expected.status, 0, expected.stderr);
    assert.equal(JSON.parse(actual.stdout).matches[0].id, 'animated-icons');
    assert.equal(actual.stdout, expected.stdout);
  });
