import { readdirSync, existsSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import { ALL_PAGE_ROUTES } from './public-routes';

/**
 * Website graphics are drawn in code (SVG and canvas). The only raster images a page may show are
 * the company mark and the one approved Cordel Play component rendering. Celestial card art, app
 * emblems and app screens are published only after the owner's approval records release them.
 */
const APPROVED_PAGE_IMAGES = new Set(['/bytelite-mark-64.png', '/cordel/cordel-play-consent-cup-final.webp']);
const REVIEW_ONLY_ARTWORK_FILENAME_MARKERS = /invented|placeholder|mockup|exploratory|blank-screen/i;
const ILLUSTRATED_RESEARCH_ROUTES = ['/research/machine-cognition', '/research/data-representation', '/research/vision', '/research/audio'];

test.describe('Artwork placement', () => {
  for (const route of ALL_PAGE_ROUTES) {
    test(`${route} shows only approved images, each with dimensions`, async ({ page }) => {
      await page.goto(route);
      const images = await page.locator('img').evaluateAll((elements) =>
        elements.map((element) => ({ src: element.getAttribute('src'), width: element.getAttribute('width'), height: element.getAttribute('height'), alt: element.getAttribute('alt') })),
      );
      for (const image of images) {
        expect(APPROVED_PAGE_IMAGES.has(image.src ?? ''), `${route} shows unapproved image ${image.src}`).toBe(true);
        expect(Number(image.width)).toBeGreaterThan(0);
        expect(Number(image.height)).toBeGreaterThan(0);
        expect(image.alt).not.toBeNull();
      }
    });
  }

  test('the Celestial page uses original website graphics and no app artwork', async ({ page }) => {
    await page.goto('/celestial');
    await expect(page.locator('main img')).toHaveCount(0);
    const sky = page.locator('svg.celestial-sky').first();
    await expect(sky).toBeVisible();
    expect(((await sky.getAttribute('aria-label')) ?? '').length).toBeGreaterThan(20);
    await expect(page.locator('main')).not.toContainText(/download now|buy now|pre-?order|subscribe|join the beta/i);
  });

  for (const route of ILLUSTRATED_RESEARCH_ROUTES) {
    test(`${route} labels its browser illustration and keeps it apart from recorded results`, async ({ page }) => {
      await page.goto(route);
      await expect(page.locator('#approach .illustration-label').first()).toBeVisible();
      await expect(page.locator('#results .illustration-label')).toHaveCount(0);
      await expect(page.locator('.evidence-card img, .evidence-card canvas, .claim-boundary img')).toHaveCount(0);
    });
  }

  test('the public Cordel Play page never presents an adult-tier product name in any capitalisation, and shows no tier artwork', async ({ page }) => {
    await page.goto('/cordel-play');
    const surfaces = {
      sourceMarkup: await page.content(),
      renderedText: await page.locator('body').innerText(),
    };
    const capitalisationForms = (word: string) => [word.toUpperCase(), word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()];
    const tierWordForms = (word: string) => [word, word.toUpperCase(), word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(), word.toLowerCase()];
    const wholeWord = (form: string) => new RegExp('\\b' + form + '\\b');
    const alwaysForbidden = ['Seduce'];
    const ordinaryEnglishTierNames = ['Stimulate', 'Edge', 'Climax', 'Decree'];
    const ambiguousProductNames = ['Initiate', 'Connect'];
    const tierContextWords = ['tier', 'deck', ...alwaysForbidden, ...ordinaryEnglishTierNames].flatMap(tierWordForms);
    const tierContextAlternation = '(' + tierContextWords.join('|') + ')';
    for (const [surfaceName, surface] of Object.entries(surfaces)) {
      for (const name of alwaysForbidden) {
        expect(surface, surfaceName + ' must not contain ' + name + ' in any case').not.toMatch(new RegExp('\\b' + name + '\\b', 'i'));
      }
      for (const name of ordinaryEnglishTierNames) {
        for (const form of capitalisationForms(name)) {
          expect(surface, surfaceName + ' must not present ' + form + ' as a tier name').not.toMatch(wholeWord(form));
        }
      }
      for (const name of ambiguousProductNames) {
        for (const form of capitalisationForms(name)) {
          expect(surface, surfaceName + ' must not present ' + form + ' before a tier word').not.toMatch(new RegExp('\\b' + form + '\\b[^<]{0,60}\\b' + tierContextAlternation + '\\b'));
          expect(surface, surfaceName + ' must not present ' + form + ' after a tier word').not.toMatch(new RegExp('\\b' + tierContextAlternation + '\\b[^<]{0,60}\\b' + form + '\\b'));
        }
      }
    }
    await expect(page.locator('img[src*="cordel-play-board-landscape"], img[src*="cordel-play-tier-deck-backs"]')).toHaveCount(0);
  });

  test('no review-only product concept is published', () => {
    const publishedFiles = ['public/art', 'public/cordel', 'public/og'].flatMap((directory) => (existsSync(directory) ? readdirSync(directory) : []));
    expect(publishedFiles.filter((fileName) => REVIEW_ONLY_ARTWORK_FILENAME_MARKERS.test(fileName))).toEqual([]);
  });
});
