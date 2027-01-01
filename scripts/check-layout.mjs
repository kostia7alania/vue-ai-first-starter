import { existsSync, readdirSync } from 'node:fs';
import { basename, dirname } from 'node:path';

const files = readdirSync('src', { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => `${entry.parentPath}/${entry.name}`);
const misplaced = files.filter(
  (file) =>
    /\.(test|e2e)\.[cm]?[jt]s$/.test(file) &&
    basename(dirname(file)) !== 'test',
);
if (existsSync('tests'))
  misplaced.push('tests/ (keep tests inside their owning module)');
if (misplaced.length) {
  console.error('Tests must live in their owning module/test/:', misplaced);
  process.exitCode = 1;
} else {
  console.log('Page-first test placement verified.');
}
