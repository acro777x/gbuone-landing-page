import { cpSync, existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';

const root = import.meta.dirname + '/..';
const src = path.join(root, 'gbu-one-landing', 'public', 'auth');
const dest = path.join(root, 'gbu-one-landing', 'dist', 'auth');

if (!existsSync(src)) {
  console.error('Missing public/auth directory');
  process.exit(1);
}
mkdirSync(dest, { recursive: true });
cpSync(src, dest, { recursive: true });
console.log('Copied public/auth -> dist/auth');
