import { cp, mkdir, rm } from 'node:fs/promises';

const rootFiles = [
  'index.html',
  'manifest.webmanifest',
  'icon.svg',
  'sw.js',
  'privacy-policy.html'
];

await rm('www', { recursive: true, force: true });
await mkdir('www', { recursive: true });

for (const file of rootFiles) {
  await cp(file, `www/${file}`);
}

console.log('BLOCKORIA web assets prepared in ./www');
