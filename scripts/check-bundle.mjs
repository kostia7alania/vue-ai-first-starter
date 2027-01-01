import { readdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { gzipSync } from 'node:zlib';

const root = resolve('dist/assets');
const files = (await readdir(root)).filter((file) => /\.(js|css)$/.test(file));
const sizes = await Promise.all(
  files.map(async (file) => ({
    file,
    gzip: gzipSync(await readFile(resolve(root, file))).length,
  })),
);
const total = sizes.reduce((sum, file) => sum + file.gzip, 0);
const budget = 160 * 1024;
console.log(
  `JS/CSS gzip across all chunks: ${Math.round(total / 1024)} KiB / ${budget / 1024} KiB budget`,
);
if (!files.length || total > budget) process.exitCode = 1;
