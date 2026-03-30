/**
 * After `expo export --platform web`, inject favicon links so the tab uses the
 * squircle SVG + square PNG (Expo SPA output often omits them).
 */
const fs = require('fs');
const path = require('path');

const distHtml = path.join(__dirname, '..', 'dist', 'index.html');

if (!fs.existsSync(distHtml)) {
  console.warn('[patch-web-favicon] dist/index.html missing; skip (run expo export first).');
  process.exit(0);
}

let html = fs.readFileSync(distHtml, 'utf8');
if (html.includes('favicon.svg')) {
  process.exit(0);
}

const inject = `
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="icon" type="image/png" sizes="48x48" href="/favicon.png" />`;

const patched = html.replace(/<\/title>/, `</title>${inject}`);
if (patched === html) {
  console.warn('[patch-web-favicon] Could not find </title> to inject favicons.');
  process.exit(0);
}

fs.writeFileSync(distHtml, patched);
console.log('[patch-web-favicon] Injected /favicon.svg and /favicon.png into dist/index.html');
