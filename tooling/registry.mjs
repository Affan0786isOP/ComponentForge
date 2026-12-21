import {
  readFileSync,
  writeFileSync,
  globSync,
  copyFileSync,
  mkdirSync,
  realpathSync,
} from 'node:fs';
import { resolve } from 'node:path';
import Ajv from 'ajv';
import schema from '../registry/schemas/component.json' with { type: 'json' };
const validate = new Ajv({ allErrors: true }).compile(schema);
const assets = new Map();
const read = (p) => readFileSync(p, 'utf8');
const manifests = globSync('components/*/component.json').map(p => p.replaceAll('\\', '/')).sort();
if (!manifests.length) throw Error('No components');
const entries = manifests.map((path) => {
  const m = JSON.parse(read(path));
  if (!validate(m)) throw Error(path + ' ' + JSON.stringify(validate.errors));
  if (
    path !== 'components/' + m.name + '/component.json' ||
    Object.hasOwn(m.adapters, 'vanilla')
  )
    throw Error(path);
  const files = [...m.files, ...Object.values(m.adapters).flat()];
  for (const f of files)
    if (realpathSync(f) !== resolve(f)) throw Error('Unexpected symlink ' + f);
  if (!m.files.includes('components/' + m.name + '/README.md'))
    throw Error('Missing guide ' + path);
  if (['alpha', 'beta', 'stable'].includes(m.status) && !m.evidence.length)
    throw Error('Missing evidence ' + path);
  for (const [dest, src] of Object.entries(m.assets)) {
    if (!m.files.includes(src) || assets.has(dest))
      throw Error('Invalid public asset ' + dest);
    assets.set(dest, src);
  }
  return m;
});
const target = 'registry/registry.json';
const output = JSON.stringify(entries, null, 2) + '\n';
if (process.argv.includes('--write')) writeFileSync(target, output);
else if (read(target).replaceAll('\r\n', '\n') !== output)
  throw Error('Stale registry. Run npm run registry');
if (process.argv.includes('--assets')) {
  mkdirSync('public', { recursive: true });
  for (const [dest, src] of assets) copyFileSync(src, 'public/' + dest);
}
