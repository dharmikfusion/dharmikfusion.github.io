// Copy the build to the repo root and give every page its own index.html,
// so links like dharmikfusion.org/sponsors work on GitHub Pages.
import { cpSync, rmSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const dist = resolve(here, '../dist');
const root = resolve(here, '../..');
const routes = ['diwali-2026', 'gallery', 'videos', 'sponsors', 'contact'];
if (existsSync(resolve(root, 'assets'))) rmSync(resolve(root, 'assets'), { recursive: true });
cpSync(resolve(dist, 'assets'), resolve(root, 'assets'), { recursive: true });
copyFileSync(resolve(dist, 'index.html'), resolve(root, 'index.html'));
copyFileSync(resolve(dist, 'index.html'), resolve(root, '404.html'));
for (const r of routes) {
  mkdirSync(resolve(root, r), { recursive: true });
  copyFileSync(resolve(dist, 'index.html'), resolve(root, r, 'index.html'));
}
console.log('Copied build to site root for', ['/', ...routes.map(r => '/' + r)].join(' '));
