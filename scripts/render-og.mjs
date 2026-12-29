// Render the public share art with the same variable fonts as the site.
// Use data URLs so setContent works without access to local file:// resources.
import { chromium } from 'playwright-core';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const asset = path => fileURLToPath(new URL('../' + path, import.meta.url));
const svg = readFileSync(asset('public/og.svg'), 'utf8');
const face = (family, file, style = 'normal') => {
  const data = readFileSync(asset('node_modules/@fontsource-variable/' + file), 'base64');
  return `@font-face { font-family: '${family} Variable'; font-style: ${style}; font-weight: 400 900;
    src: url(data:font/woff2;base64,${data}) format('woff2'); }`;
};
const html = `<!doctype html><meta charset="utf-8"><style>
${face('Bodoni Moda', 'bodoni-moda/files/bodoni-moda-latin-opsz-normal.woff2')}
${face('Bodoni Moda', 'bodoni-moda/files/bodoni-moda-latin-opsz-italic.woff2', 'italic')}
${face('EB Garamond', 'eb-garamond/files/eb-garamond-latin-wght-normal.woff2')}
html,body{margin:0}svg{display:block}
</style><body>${svg}</body>`;

const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.evaluate(name => { window.name = name; }, `cirwel-share-${process.pid}`);
  await page.setContent(html);
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (const face of document.fonts) {
      if (face.status !== 'loaded') throw new Error(`Missing ${face.family} ${face.style}`);
    }
  });
  await page.screenshot({ path: asset('public/og.png') });
  console.log('wrote public/og.png');
} finally {
  await browser.close();
}
