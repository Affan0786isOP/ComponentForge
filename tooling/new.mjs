import { mkdirSync, writeFileSync } from 'node:fs';
const name = process.argv[2];
if (!/^[a-z][a-z0-9-]*$/.test(name || ''))
  throw Error('Provide a lowercase component slug');
const dir = 'components/' + name + '/';
mkdirSync(dir);
const put = (file, text) => writeFileSync(dir + file, text, { flag: 'wx' });
put(
  'README.md',
  '# ' +
    name +
    '\n\nDocument initialization, dependencies, cleanup and browser support.\n',
);
put('CHANGELOG.md', '# 0.1.0\n\nInitial extraction.\n');
put(
  'component.json',
  JSON.stringify(
    {
      name,
      category: 'other',
      version: '0.1.0',
      status: 'reference',
      source: '',
      tags: [name],
      files: [dir + 'README.md'],
      adapters: {},
      assets: {},
      dependencies: [],
      evidence: [],
    },
    null,
    2,
  ) + '\n',
);
console.log('Fill in source and files before running npm run registry.');
