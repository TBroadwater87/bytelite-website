import { test, expect } from '@playwright/test';

const RESEARCH_TOGGLE = '[data-group-toggle][aria-controls="research-menu"]';
const PRODUCTS_TOGGLE = '[data-group-toggle][aria-controls="products-menu"]';

test.describe('Desktop navigation', () => {
  test.use({ viewport: { width: 1366, height: 900 } });

  test('the research menu opens, lists every research page and closes with Escape', async ({ page }) => {
    await page.goto('/');
    const groupToggle = page.locator(RESEARCH_TOGGLE);
    const groupMenu = page.locator('#research-menu');
    await expect(groupToggle).toHaveAttribute('aria-expanded', 'false');
    await expect(groupMenu).toBeHidden();
    await groupToggle.click();
    await expect(groupToggle).toHaveAttribute('aria-expanded', 'true');
    await expect(groupMenu).toBeVisible();
    await expect(groupMenu.locator('a')).toHaveCount(7);
    await page.keyboard.press('Escape');
    await expect(groupToggle).toHaveAttribute('aria-expanded', 'false');
    await expect(groupMenu).toBeHidden();
    await expect(groupToggle).toBeFocused();
  });

  test('the products menu leads to Celestial', async ({ page }) => {
    await page.goto('/');
    await page.locator(PRODUCTS_TOGGLE).click();
    await page.locator('#products-menu a', { hasText: 'ByteLite Celestial' }).click();
    await expect(page).toHaveURL(/\/celestial$/);
    await expect(page.locator('h1')).toHaveText('Your stars. Your story. Every day.');
  });

  test('opening one menu closes the other', async ({ page }) => {
    await page.goto('/');
    await page.locator(PRODUCTS_TOGGLE).click();
    await page.locator(RESEARCH_TOGGLE).click();
    await expect(page.locator(PRODUCTS_TOGGLE)).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('#research-menu')).toBeVisible();
  });

  test('a research menu link navigates to its page', async ({ page }) => {
    await page.goto('/');
    await page.locator(RESEARCH_TOGGLE).click();
    await page.locator('#research-menu a', { hasText: 'Machine Cognition' }).click();
    await expect(page).toHaveURL(/\/research\/machine-cognition$/);
    await expect(page.locator('h1')).toHaveText('Answers that can show their work.');
  });

  test('clicking outside closes the research menu', async ({ page }) => {
    await page.goto('/');
    await page.locator(RESEARCH_TOGGLE).click();
    await page.locator('h1').click();
    await expect(page.locator(RESEARCH_TOGGLE)).toHaveAttribute('aria-expanded', 'false');
  });

  test('the current section is marked', async ({ page }) => {
    await page.goto('/research/vision');
    await expect(page.locator('.navigation-link.is-current')).toHaveText('Research');
    await page.goto('/research/milestones');
    await expect(page.locator('.navigation-link.is-current')).toHaveText('Discoveries');
    await page.goto('/celestial');
    await expect(page.locator('.navigation-link.is-current')).toHaveText('Products');
    await page.goto('/products');
    await expect(page.locator('.navigation-link[aria-current="page"]')).toHaveText('Products');
  });
});

test.describe('Mobile navigation', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('the menu toggle reveals the navigation and Escape closes it', async ({ page }) => {
    await page.goto('/');
    const menuToggle = page.locator('[data-menu-toggle]');
    const navigation = page.locator('#site-navigation');
    await expect(menuToggle).toBeVisible();
    await expect(navigation).toBeHidden();
    await menuToggle.click();
    await expect(menuToggle).toHaveAttribute('aria-expanded', 'true');
    await expect(navigation).toBeVisible();
    await expect(navigation.locator('a.navigation-link', { hasText: 'Products' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
    await expect(navigation).toBeHidden();
  });

  test('the discoveries and research pages are reachable from the mobile menu', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-menu-toggle]').click();
    await page.locator(RESEARCH_TOGGLE).click();
    await page.locator('#research-menu a', { hasText: 'Vision' }).click();
    await expect(page).toHaveURL(/\/research\/vision$/);
    await page.locator('[data-menu-toggle]').click();
    await page.locator('#site-navigation a', { hasText: 'Discoveries' }).click();
    await expect(page).toHaveURL(/\/research\/milestones$/);
  });

  test('Celestial is reachable within the first two screens of the home page', async ({ page }) => {
    await page.goto('/');
    const link = page.locator('main a[href="/celestial"]').first();
    const box = await link.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.y + box!.height).toBeLessThanOrEqual(812 * 2);
  });
});

test.describe('Discoveries filter', () => {
  test('filtering shows one program at a time, announces the change and is shareable', async ({ page }) => {
    await page.goto('/research/milestones');
    const filter = page.locator('[data-ledger-filter]');
    await expect(filter).toBeVisible();
    await filter.locator('button', { hasText: 'Data Representation' }).click();
    await expect(filter.locator('button', { hasText: 'Data Representation' })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-program-section="data-representation"]')).toBeVisible();
    await expect(page.locator('[data-program-section="machine-cognition"]')).toBeHidden();
    await expect(page.locator('[data-filter-announcement]')).toContainText('Showing');
    await expect(page).toHaveURL(/\?program=data-representation/);
    await page.goto('/research/milestones?program=vision&level=separately-reproduced');
    await expect(page.locator('.evidence-card:visible')).toHaveCount(2);
    await expect(page.locator('#vision-binary-sweep-reproduction')).toBeVisible();
    await expect(page.locator('#visual-structural-components')).toBeHidden();
  });

  test('a shared milestone link reveals its milestone even when filters would hide it', async ({ page }) => {
    await page.goto('/research/milestones?program=audio#representation-net-reduction');
    await expect(page.locator('#representation-net-reduction')).toBeVisible();
  });
});

test.describe('Interactive illustrations', () => {
  test('the vision grid counts and numbers the drawn pattern', async ({ page }) => {
    await page.goto('/research/vision');
    const grid = page.locator('[data-vision-grid]');
    await grid.locator('[data-action="clear"]').click();
    await expect(grid.locator('[data-readout="bits"]')).toHaveText('0000000000000000');
    await grid.locator('[data-cell="15"]').click();
    await expect(grid.locator('[data-readout="bits"]')).toHaveText('0000000000000001');
    await expect(grid.locator('[data-readout="index"]')).toHaveText('1');
    await expect(grid.locator('[data-readout="filled"]')).toHaveText('1 of 16');
  });

  test('the cognition walkthrough states when information is missing', async ({ page }) => {
    await page.goto('/research/machine-cognition');
    await page.locator('[data-scenario="unknown"]').click();
    await expect(page.locator('[data-panel="unknown"]')).toBeVisible();
    await expect(page.locator('[data-panel="unknown"]')).toContainText('Not enough information');
  });

  test('the round trip rebuilds typed text byte for byte', async ({ page }) => {
    await page.goto('/research/data-representation');
    await page.locator('[data-round-trip-input]').fill('AB');
    await expect(page.locator('[data-round-trip-bits]')).toHaveText('01000001 01000010');
    await expect(page.locator('[data-round-trip-match]')).toHaveText('Yes');
  });
});

test.describe('Contact form', () => {
  test('a type link preselects the topic and reveals the organization field', async ({ page }) => {
    await page.goto('/contact?type=validation-partnership');
    await expect(page.locator('#contact-topic')).toHaveValue('evaluation');
    await expect(page.locator('#contact-organization')).toBeVisible();
    await page.locator('#contact-topic').selectOption('general');
    await expect(page.locator('#contact-organization-field')).toBeHidden();
    await page.goto('/contact?type=celestial');
    await expect(page.locator('#contact-topic')).toHaveValue('celestial');
  });

  test('an incomplete form is not submitted', async ({ page }) => {
    let contactRequests = 0;
    await page.route('**/api/contact', (route) => {
      contactRequests += 1;
      return route.fulfill({ status: 500 });
    });
    await page.goto('/contact');
    await page.locator('button[type="submit"]').click();
    expect(contactRequests).toBe(0);
  });

  test('a filled spam trap sends nothing, says so, keeps the message and lets a second try through', async ({ page }) => {
    let contactRequests = 0;
    await page.route('**/api/contact', (route) => {
      contactRequests += 1;
      return route.fulfill({ status: 202, contentType: 'application/json', body: '{"status":"sent"}' });
    });
    await page.goto('/contact?type=general');
    await page.locator('#contact-name').fill('Test Reviewer');
    await page.locator('#contact-email').fill('reviewer@example.com');
    await page.locator('#contact-message').fill('A message used only by the automated interface test.');
    await page.locator('.contact-trap input').evaluate((element) => { (element as HTMLInputElement).value = 'spam'; });
    await page.locator('#contact-consent').check();
    await page.locator('button[type="submit"]').click();
    await expect(page.locator('#contact-status')).toHaveText('Your message was not sent. Nothing was stored, so please try again.');
    expect(contactRequests).toBe(0);
    await expect(page.locator('#contact-name')).toHaveValue('Test Reviewer');
    await expect(page.locator('#contact-message')).toHaveValue('A message used only by the automated interface test.');
    await page.locator('button[type="submit"]').click();
    await expect(page.locator('#contact-status')).toHaveText('Message sent. You will get a personal reply by email.');
    expect(contactRequests).toBe(1);
  });

  test('the spam trap has no name that form-filling tools recognise', async ({ page }) => {
    await page.goto('/contact');
    const trap = page.locator('.contact-trap input');
    await expect(trap).toHaveAttribute('name', 'leave-empty');
    await expect(trap).toHaveAttribute('autocomplete', 'off');
    await expect(trap).toHaveAttribute('tabindex', '-1');
  });

  for (const answer of [
    { what: 'an ordinary web page', status: 200, contentType: 'text/html', body: '<!doctype html><title>Home</title>' },
    { what: 'a 200 that says sent', status: 200, contentType: 'application/json', body: '{"status":"sent"}' },
    { what: 'a 202 that does not say sent', status: 202, contentType: 'application/json', body: '{}' },
    { what: 'a 202 with an empty JSON value', status: 202, contentType: 'application/json', body: 'null' },
  ]) {
    test(`${answer.what} is not reported as sent`, async ({ page }) => {
      await page.route('**/api/contact', (route) =>
        route.fulfill({ status: answer.status, contentType: answer.contentType, body: answer.body }),
      );
      await page.goto('/contact?type=general');
      await page.locator('#contact-name').fill('Test Reviewer');
      await page.locator('#contact-email').fill('reviewer@example.com');
      await page.locator('#contact-message').fill('A message used only by the automated interface test.');
      await page.locator('#contact-consent').check();
      await page.locator('button[type="submit"]').click();
      await expect(page.locator('#contact-status')).toHaveText('The website could not confirm that your message was sent. Please try again.');
      await expect(page.locator('#contact-message')).toHaveValue('A message used only by the automated interface test.');
      await expect(page.locator('button[type="submit"]')).toBeEnabled();
    });
  }

  test('a valid submission sends only the server contract fields with a mapped inquiry type', async ({ page }) => {
    let submittedBody: Record<string, unknown> = {};
    await page.route('**/api/contact', async (route) => {
      submittedBody = JSON.parse(route.request().postData() ?? '{}');
      expect(route.request().headers()['content-type']).toBe('application/json');
      await route.fulfill({ status: 202, contentType: 'application/json', body: '{"status":"sent"}' });
    });
    await page.goto('/contact?type=funding');
    await page.locator('#contact-name').fill('Test Reviewer');
    await page.locator('#contact-email').fill('reviewer@example.com');
    await page.locator('#contact-organization').fill('Example Organization');
    await page.locator('#contact-message').fill('A message used only by the automated interface test.');
    await page.locator('#contact-consent').check();
    await page.locator('button[type="submit"]').click();
    await expect(page.locator('#contact-status')).toHaveText('Message sent. You will get a personal reply by email.');
    expect(Object.keys(submittedBody).sort()).toEqual(['email', 'inquiryType', 'message', 'name', 'organization']);
    expect(submittedBody.inquiryType).toBe('investor');
    expect(String(submittedBody.message).startsWith('[Topic: Funding or grants]')).toBe(true);
  });

  test('a server refusal is reported as not sent', async ({ page }) => {
    await page.route('**/api/contact', (route) =>
      route.fulfill({ status: 503, contentType: 'application/json', body: '{"error":"Contact delivery is not configured."}' }),
    );
    await page.goto('/contact');
    await page.locator('#contact-topic').selectOption('general');
    await page.locator('#contact-name').fill('Test Reviewer');
    await page.locator('#contact-email').fill('reviewer@example.com');
    await page.locator('#contact-message').fill('A message used only by the automated interface test.');
    await page.locator('#contact-consent').check();
    await page.locator('button[type="submit"]').click();
    await expect(page.locator('#contact-status')).toHaveText('Contact delivery is not configured.');
    await expect(page.locator('button[type="submit"]')).toBeEnabled();
  });
});
