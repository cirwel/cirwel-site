// Run after "npm run build". Use Playwright's Chromium or set CHROME to a local browser.
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium } from 'playwright-core';

const dist = resolve('dist');
const files = readdirSync(dist, { recursive: true }).filter(file => file.endsWith('.html'));
assert(files.includes('index.html'), 'Build the site first');

const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  await page.addInitScript(name => { window.name = name; }, `cirwel-layout-${process.pid}`);
  // Serve only the build in this isolated page, including root-relative font URLs.
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== 'https://cirwel.test') return route.abort();
    return route.fulfill({ path: resolve(dist, '.' + url.pathname) });
  });

  for (const width of [320, 390, 768, 1024, 1440]) {
    const colorScheme = [768, 1440].includes(width) ? 'dark' : 'light';
    await page.emulateMedia({ colorScheme });
    await page.setViewportSize({ width, height: 900 });
    const sizes = new Map();
    for (const file of files) {
      await page.goto('https://cirwel.test/' + file);
      const result = await page.evaluate(async () => {
        await document.fonts.ready;
        const all = selector => [...document.querySelectorAll(selector)];
        const rows = element => {
          const style = getComputedStyle(element);
          return Math.round(element.getBoundingClientRect().height / parseFloat(style.lineHeight));
        };
        const nav = all('header nav a').filter(a => a.offsetWidth);
        const roles = ['.chapter h2', '.lead', '.label', 'code, .font-mono', 'h3, .display'];
        return {
          overflow: document.documentElement.scrollWidth > innerWidth,
          missingAnchor: all('a[href^="#"]').find(a => !document.getElementById(a.hash.slice(1)))?.hash,
          scheme: getComputedStyle(document.documentElement).colorScheme,
          navLinks: nav.length,
          navRows: new Set(nav.map(a => a.offsetTop)).size,
          wrappedLink: nav.some(a => a.offsetHeight > parseFloat(getComputedStyle(a).lineHeight) * 2),
          titleRows: rows(document.querySelector('h1')),
          fonts: [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family),
          type: roles.flatMap(role => all(role).map(el => {
            const { fontFamily, fontSize } = getComputedStyle(el);
            return [role, fontFamily + ' ' + fontSize];
          })),
        };
      });
      const where = `${file} at ${width}px`;
      assert(!result.missingAnchor, `Missing ${result.missingAnchor} on ${where}`);
      assert(!result.overflow, `Horizontal overflow on ${where}`);
      assert.equal(result.scheme, colorScheme, `Theme on ${where}`);
      assert.equal(result.navLinks, width <= 640 ? 4 : 6, `Navigation links on ${where}`);
      assert.equal(result.navRows, 1, `Wrapped navigation on ${where}`);
      assert(!result.wrappedLink, `Wrapped header link on ${where}`);
      if (file === 'index.html') assert.equal(result.titleRows, 2, `Headline on ${where}`);
      for (const name of ['Bodoni Moda Variable', 'EB Garamond Variable', 'JetBrains Mono']) {
        assert(result.fonts.includes(name), `Missing ${name} on ${where}`);
      }
      for (const [role, value] of result.type) {
        if (!sizes.has(role)) sizes.set(role, value);
        assert.equal(value, sizes.get(role), `Inconsistent ${role} on ${where}`);
      }
    }
    console.log(`${width}px — ${files.length} layouts checked`);
  }

  await page.emulateMedia({ media: 'print' });
  for (const file of ['index.html', files.find(file => file.startsWith('papers/'))].filter(Boolean)) {
    await page.goto('https://cirwel.test/' + file);
    const size = await page.locator('h1').evaluate(el => parseFloat(getComputedStyle(el).fontSize));
    assert(Math.abs(size * 0.75 - 28) < 0.01, `Unexpected print title size on ${file}`);
  }
} finally {
  await browser.close();
}
