import { test, expect } from '@playwright/test';
import { ALL_PAGE_ROUTES, DISCOVERABLE_ROUTES } from './public-routes';
import { loadDisclosureDenylist, disclosureFindings } from '../disclosure-denylist';
import { CLAIM_CLASSES } from '../../src/data/evidence-status';

const OVERCLAIMS = [
  'universal compression',
  'universal shrink',
  'every file shrinks',
  'smaller representation for every source file',
  'compresses every file',
  'independently verified result',
  'third-party verified',
  'peer reviewed',
  'production ready',
  'production-ready',
  'shannon does not apply',
  'defeated information theory',
  'artificial general intelligence has been',
  'achieved agi',
  'superintelligent',
  'solved alignment',
  'patent pending',
  'patented',
  'trademark',
  '®',
  '™',
  '1tb to',
  'one-terabyte',
  'four hundred kilobytes',
  'fully tested',
  'in our labs',
  'is proven',
  'has proven',
  'proof before claim',
  'proof by design',
];

const HYPE = ['revolutionary', 'disruptive', 'breakthrough', 'world-changing', 'next-generation', 'industry-leading', 'game-changing'];

const disclosureDenylist = loadDisclosureDenylist();

for (const route of ALL_PAGE_ROUTES) {
  test(`${route} carries no denylisted name, term or pattern in text or markup`, async ({ page }) => {
    await page.goto(route);
    const html = await page.content();
    const text = (await page.locator('body').innerText()) ?? '';
    expect(disclosureFindings(html, disclosureDenylist), `${route} markup`).toEqual([]);
    expect(disclosureFindings(text, disclosureDenylist), `${route} text`).toEqual([]);
  });

  test(`${route} makes no overclaim and uses no hype`, async ({ page }) => {
    await page.goto(route);
    const text = ((await page.locator('body').innerText()) ?? '').toLowerCase();
    for (const phrase of [...OVERCLAIMS, ...HYPE]) {
      expect(text, `${route} must not say "${phrase}"`).not.toContain(phrase);
    }
  });
}

test.describe('Required honesty statements', () => {
  for (const route of ['/research/machine-cognition', '/research/data-representation', '/research/vision', '/research/audio']) {
    test(`${route} separates shown results, design possibilities and future work`, async ({ page }) => {
      await page.goto(route);
      await expect(page.locator('.claim-boundary h3')).toHaveText(CLAIM_CLASSES.map((claimClass) => claimClass.label));
      await expect(page.locator('.claim-boundary').nth(1)).toContainText('It has not been shown, so it is not a result.');
    });
  }

  test('validation defines the three kinds of statement', async ({ page }) => {
    await page.goto('/validation');
    await expect(page.locator('.claim-classes dt')).toHaveText(CLAIM_CLASSES.map((claimClass) => claimClass.label));
  });

  test('validation states where the evidence comes from', async ({ page }) => {
    await page.goto('/validation');
    await expect(page.locator('body')).toContainText('Most milestones are based on in-house testing.');
  });

  test('every homepage discovery carries its evidence level beside its figure', async ({ page }) => {
    await page.goto('/');
    const discoveries = page.locator('.discovery');
    await expect(discoveries).toHaveCount(3);
    for (let index = 0; index < 3; index++) {
      await expect(discoveries.nth(index).locator('.status-badge')).toBeVisible();
      await expect(discoveries.nth(index).locator('a[href^="/research/milestones#"]')).toBeVisible();
    }
  });

  test('data representation states the counting limit and the absence of net reduction', async ({ page }) => {
    await page.goto('/research/data-representation');
    const body = page.locator('body');
    await expect(body).toContainText('No lossless method can make every possible input smaller.');
    await expect(body).toContainText('Net size reduction has not been demonstrated.');
    await expect(body).toContainText('does not rely on probabilistic inference or confidence scores');
  });

  test('machine cognition states that the full chain is not demonstrated end to end', async ({ page }) => {
    await page.goto('/research/machine-cognition');
    const body = page.locator('body');
    await expect(body).toContainText('Not demonstrated end to end.');
    await expect(body).toContainText('Complete governance has not been demonstrated');
    await expect(body).toContainText('The example on this page is hand-written. No ByteLite system runs on this site, and none is simulated.');
  });

  test('the approaches page claims no superiority and cites its sources', async ({ page }) => {
    await page.goto('/research/approaches-to-ai');
    const body = page.locator('body');
    await expect(body).toContainText('That the ByteLite LLC approach is better. There is no comparable evidence.');
    const sourceLinks = page.locator('ol.sources a[href^="https://"]');
    expect(await sourceLinks.count()).toBeGreaterThanOrEqual(10);
    const rowsWithoutSource = await page.locator('table.comparison tbody tr').evaluateAll((rows) =>
      rows.filter((row) => !row.querySelector('.source-references a')).map((row) => row.querySelector('th')?.textContent?.trim() ?? ''),
    );
    expect(rowsWithoutSource.length, `rows without a source: ${rowsWithoutSource.join(', ')}`).toBeLessThanOrEqual(1);
  });

  test('every decorative or conceptual graphic is labelled', async ({ page }) => {
    for (const route of ['/', '/research', '/research/machine-cognition', '/research/data-representation', '/research/vision', '/research/audio', '/celestial']) {
      await page.goto(route);
      const labels = await page.locator('[data-structure-field], svg.celestial-sky').evaluateAll((elements) => elements.map((element) => element.getAttribute('aria-label') ?? ''));
      expect(labels.length, `${route} should carry a signature graphic`).toBeGreaterThan(0);
      for (const label of labels) expect(label.length, `${route} graphic label`).toBeGreaterThan(15);
      const classifications = await page.locator('figure').evaluateAll((figures) => figures.map((figure) => figure.getAttribute('data-figure-classification')));
      for (const classification of classifications) expect(['Conceptual illustration', 'Product concept rendering']).toContain(classification);
    }
  });

  test('no milestone is shown with a percentage', async ({ page }) => {
    for (const route of ['/', '/research/milestones', '/validation', '/research/machine-cognition']) {
      await page.goto(route);
      const text = (await page.locator('main').innerText()) ?? '';
      expect(text, `${route} shows a percentage`).not.toMatch(/\d\s?%/);
    }
  });
});

test.describe('Discoverable pages carry complete metadata', () => {
  for (const route of DISCOVERABLE_ROUTES) {
    test(`${route} has a title, description, canonical and social image`, async ({ page }) => {
      await page.goto(route);
      await expect(page).toHaveTitle(/ByteLite LLC/);
      const description = await page.locator('meta[name="description"]').getAttribute('content');
      expect((description ?? '').length).toBeGreaterThan(50);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(canonical).toBe(route === '/' ? 'https://www.thebytelite.com/' : `https://www.thebytelite.com${route}`);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /^https:\/\/www\.thebytelite\.com\/og\/[a-z-]+\.jpg$/);
      await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    });
  }
});

test('Celestial has its own social image, distinct from the company image', async ({ page }) => {
  await page.goto('/');
  const homeImage = await page.locator('meta[property="og:image"]').getAttribute('content');
  await page.goto('/celestial');
  const celestialImage = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect(celestialImage).toBe('https://www.thebytelite.com/og/celestial.jpg');
  expect(celestialImage).not.toBe(homeImage);
});
