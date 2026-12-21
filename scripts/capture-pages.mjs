/* global process, console, URL, document, window */
// Capture full-page screenshots and measure page heights for a list of routes.
// Usage: node scripts/capture-pages.mjs <baseUrl> <outputDirectory> [route ...]
// Optional: CAPTURE_VIEWPORTS=320x720,2560x1440 (default: 1440x900 and 390x844).
// Writes <outputDirectory>/<viewport>/<route>.png and <outputDirectory>/measurements.json.
// It never submits a form and never posts to an API route.
import { chromium } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [baseUrl, outputDirectory, ...routeArguments] = process.argv.slice(2);
if (!baseUrl || !outputDirectory) {
  console.error('usage: node scripts/capture-pages.mjs <baseUrl> <outputDirectory> [route ...]');
  process.exit(2);
}

const routes = routeArguments.length ? routeArguments : ['/'];
// CAPTURE_VIEWPORTS="320x720,1280x800" overrides the default pair.
const viewports = process.env.CAPTURE_VIEWPORTS
  ? process.env.CAPTURE_VIEWPORTS.split(',').map((size) => {
      const [width, height] = size.split('x').map(Number);
      return { name: `${width}x${height}`, width, height };
    })
  : [
      { name: 'desktop-1440', width: 1440, height: 900 },
      { name: 'mobile-390', width: 390, height: 844 },
    ];

const browser = await chromium.launch();
const measurements = [];
try {
  for (const viewport of viewports) {
    const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    const page = await context.newPage();
    mkdirSync(join(outputDirectory, viewport.name), { recursive: true });
    for (const route of routes) {
      const response = await page.goto(new URL(route, baseUrl).href, { waitUntil: 'networkidle' });
      await page.evaluate(async () => {
        for (const image of Array.from(document.images)) image.loading = 'eager';
        await Promise.all(Array.from(document.images).map((image) => (image.complete ? null : new Promise((done) => { image.onload = image.onerror = done; }))));
      });
      const metrics = await page.evaluate(() => ({
        height: Math.round(document.documentElement.scrollHeight),
        overflowX: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
        h1Count: document.querySelectorAll('h1').length,
        words: (document.querySelector('main')?.innerText ?? '').split(/\s+/).filter(Boolean).length,
      }));
      const fileName = (route === '/' ? 'home' : route.replace(/^\//, '').replace(/\//g, '__')) + '.png';
      await page.screenshot({ path: join(outputDirectory, viewport.name, fileName), fullPage: true });
      measurements.push({ viewport: viewport.name, route, status: response?.status() ?? null, ...metrics });
      console.log(`${viewport.name} ${route} status=${response?.status()} height=${metrics.height} overflowX=${metrics.overflowX} words=${metrics.words}`);
    }
    await context.close();
  }
} finally {
  await browser.close();
}
writeFileSync(join(outputDirectory, 'measurements.json'), JSON.stringify(measurements, null, 2));
