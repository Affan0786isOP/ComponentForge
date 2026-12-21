#!/usr/bin/env node
import {
  readFileSync,
  existsSync,
  lstatSync,
  mkdirSync,
  writeFileSync,
} from 'node:fs';
import { resolve, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import entries from '../registry/registry.json' with { type: 'json' };
const root = fileURLToPath(new URL('../', import.meta.url));
const {
  positionals: [cmd = 'list', term = '', ...extra],
  values: { framework, dir },
} = parseArgs({
  allowPositionals: true,
  options: {
    framework: { type: 'string', default: 'vanilla' },
    dir: { type: 'string', default: '.' },
  },
});
function run() {
  if (extra.length) throw Error('Quote multi-word searches');
  if (cmd === 'list' || cmd === 'search') {
    for (const m of entries) {
      const keys = [m.name, m.category, ...m.tags, ...Object.keys(m.adapters)];
      if (
        cmd === 'list' ||
        keys.join(' ').toLowerCase().includes(term.toLowerCase())
      )
        console.log(
          m.name,
          m.version,
          m.status,
          ['vanilla', ...Object.keys(m.adapters)].join(','),
        );
    }
    return;
  }
  if (!['add', 'diff', 'check'].includes(cmd))
    throw Error('Use list, search, add, diff or check');
  const m = entries.find((m) => m.name === term);
  if (!m || ['deprecated', 'reference'].includes(m.status))
    throw Error('Unknown or unavailable component');
  if (framework !== 'vanilla' && !Object.hasOwn(m.adapters, framework))
    throw Error('Unsupported framework');
  const base = resolve(dir);
  const files = new Set([
    ...m.files,
    ...(framework === 'vanilla' ? [] : m.adapters[framework]),
  ]);
  const plan = Array.from(files, (file) => {
    if (
      !/^(components|foundations)\/[\w./-]+$/.test(file) ||
      file.split('/').includes('..')
    )
      throw Error('Invalid path');
    const target = resolve(base, file);
    let cursor = base;
    for (const part of relative(base, target).split(sep)) {
      cursor = resolve(cursor, part);
      if (lstatSync(cursor, { throwIfNoEntry: false })?.isSymbolicLink())
        throw Error('Refusing symlink ' + cursor);
    }
    const data = readFileSync(resolve(root, file));
    const status = !existsSync(target)
      ? 'missing'
      : data.equals(readFileSync(target))
        ? 'same'
        : 'modified';
    return { file, target, data, status };
  });
  if (cmd === 'add') {
    if (plan.some((p) => p.status === 'modified'))
      throw Error('Local edits detected. Run diff before installing.');
    for (const p of plan)
      if (p.status === 'missing') {
        mkdirSync(dirname(p.target), { recursive: true });
        writeFileSync(p.target, p.data, { flag: 'wx' });
        console.log('added', p.file);
      }
    console.log(
      'Read components/' + term + '/README.md for setup.',
      framework === 'react' ? 'Requires React.' : '',
      ...m.dependencies,
    );
  } else {
    for (const p of plan)
      if (cmd === 'check' || p.status !== 'same') console.log(p.status, p.file);
    if (plan.some((p) => p.status !== 'same')) process.exitCode = 1;
  }
}
try {
  run();
} catch (e) {
  console.error(e.message);
  process.exitCode = 2;
}
