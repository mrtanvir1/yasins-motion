import { mkdir, copyFile, readFile, writeFile } from 'node:fs/promises';

const files = ['index.html', 'manifest.webmanifest', 'sw.js'];
for (const dir of ['www', 'site']) {
  await mkdir(dir, { recursive: true });
  for (const file of files) await copyFile(file, `${dir}/${file}`);
}
// Keep all URLs relative so the app works both at a GitHub Pages project path
// and inside Capacitor's bundled WebView.
for (const dir of ['www', 'site']) {
  const p = `${dir}/manifest.webmanifest`;
  const manifest = JSON.parse(await readFile(p, 'utf8'));
  manifest.start_url = './index.html';
  manifest.scope = './';
  await writeFile(p, JSON.stringify(manifest, null, 2) + '\n');
}
console.log('Prepared GitHub Pages (site/) and Capacitor (www/) web assets.');
