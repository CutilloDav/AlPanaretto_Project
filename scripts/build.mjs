import { mkdir, cp } from 'node:fs/promises';
await import('./render-menu.mjs');
await import('./check.mjs');
await mkdir('dist', { recursive: true });
for (const file of ['index.html', 'menu.html', 'styles.css', 'main.js', 'assets']) {
  await cp(file, `dist/${file}`, { recursive: true });
}
console.log('Build completata: dist/ (nessuna dipendenza runtime).');
