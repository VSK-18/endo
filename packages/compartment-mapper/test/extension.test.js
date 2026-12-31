import test from 'ava';
import { parseExtension } from '../src/extension.js';

const q = JSON.stringify;

[
  {
    location: 'https://example.com/',
    extension: '',
  },
  {
    location: 'https://example.com/.',
    extension: '',
  },
  {
    location: 'https://example.com/.bashrc',
    extension: 'bashrc',
  },
  {
    location: 'https://example.com/foo.js',
    extension: 'js',
  },
  {
    location: 'https://example.com/foo.tar.gz',
    extension: 'gz',
  },
  {
    location: 'file:///app/config.mjs?v=1.0',
    extension: 'mjs',
  },
  {
    location: 'file:///app/helper.cjs#init',
    extension: 'cjs',
  },
  {
    location: 'file:///app/config.mjs?from=/lib/other.cjs#a/b.json',
    extension: 'mjs',
  },
  {
    location: 'file:///app/README?v=1.0',
    extension: '',
  },
  {
    location: 'file:///app/c%23.js',
    extension: 'js',
  },
].forEach(c => {
  test(`parseExtension(${q(c.location)}) -> ${q(c.extension)}`, t => {
    t.plan(1);
    const extension = parseExtension(c.location);
    t.is(
      extension,
      c.extension,
      `parseExtension(${q(c.location)}) === ${q(c.extension)}`,
    );
  });
});
