import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '@playwright/test';
import { MOCK_ADMIN_USER, MOCK_DASHBOARD_STATS, MOCK_ENQUIRIES } from '../fixtures/mockData.js';

const SCREENSHOT_DIR = path.resolve('tests/reports/screenshots');

test.beforeAll(() => {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
});

async function assertNoBrokenImages(page) {
  // Force eager fetch of below-the-fold lazy images to verify every image actually loads
  const broken = await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll('img')).filter((img) => img.offsetParent !== null);
    await Promise.all(
      imgs.map((img) => {
        if (img.complete && img.naturalWidth > 0) return Promise.resolve();
        img.loading = 'eager';
        const src = img.getAttribute('src');
        if (src && !img.complete) img.src = src;
        return new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
          setTimeout(resolve, 4000);
        });
      }),
    );
    return imgs
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.getAttribute('src') || img.alt || 'unknown');
  });
  expect(broken, `Broken images found: ${broken.join(', ')}`).toEqual([]);
}

test('Workflow 1: Website visitor explores hero, Services, Campus to Corporate, and submits enquiry', async ({ page }) => {
  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error' && !msg.text().includes('ERR_NAME_NOT_RESOLVED')) {
      consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => consoleErrors.push(err.message));

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');

  // Header logo enlarged & loaded
  const headerLogo = page.locator('header img').first();
  await expect(headerLogo).toBeVisible();
  const logoBox = await headerLogo.boundingBox();
  expect(logoBox?.height).toBeGreaterThanOrEqual(42);
  await assertNoBrokenImages(page);

  // Hero checks: 7 slides (no Consulting slide), 10 Countries, no Contact Grexotix / counters / play-pause
  const hero = page.locator('section').first();
  await expect(hero.getByRole('heading', { level: 1 })).toContainText(/building digital experiences/i);
  await expect(hero.getByRole('link', { name: /contact grexotix/i })).toHaveCount(0);
  await expect(hero.getByRole('tab')).toHaveCount(7);
  await expect(hero.getByRole('tab', { name: 'Consulting' })).toHaveCount(0);
  await expect(hero.getByText(/01\s*\/\s*07/)).toHaveCount(0);
  await expect(hero.getByRole('button', { name: /pause|play|resume/i })).toHaveCount(0);
  await expect(hero.getByText('Serving in 10 Countries')).toBeVisible();
  await expect(hero.getByText(/google rating/i)).toHaveCount(0);

  // Floating official WhatsApp button visible at bottom-left with no duplicates
  const waBtn = page.getByRole('link', { name: 'Chat with Grexotix on WhatsApp' });
  await expect(waBtn).toHaveCount(1);
  await expect(waBtn).toBeVisible();
  const waBox = await waBtn.boundingBox();
  expect(waBox?.x).toBeLessThan(80);
  // Bottom footer bar must not include the 3 removed links
  const footer = page.locator('footer');
  await expect(footer.getByRole('link', { name: 'Our Achievement' })).toHaveCount(0);
  await expect(footer.getByRole('link', { name: 'Campus to Corporate' })).toHaveCount(0);
  await expect(footer.getByRole('link', { name: 'Our Products' })).toHaveCount(0);

  // Header has direct About Us link (no dropdown)
  const primaryNav = page.getByRole('navigation', { name: /primary navigation/i });
  await expect(primaryNav.getByRole('link', { name: 'About Us' })).toHaveAttribute('href', '/about-us');
  await expect(primaryNav.getByRole('button', { name: /about us/i })).toHaveCount(0);

  // Capture restored dark-purple & cyan launch screenshots
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'restored-home-1440.png') });
  await assertNoBrokenImages(page);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'restored-home-full-1440.png'), fullPage: true });
  await page.goto('/about-us');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/empowering growth/i);
  await expect(page.getByRole('heading', { level: 2, name: /our achievement/i })).toBeVisible();
  await expect(page.getByText(/media innovator awards 2026/i).first()).toBeVisible();
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'restored-about-1440.png'), fullPage: true });
  await page.goto('/services');
  await expect(page.getByRole('link', { name: /explore more/i })).toHaveCount(3);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'restored-services-1440.png'), fullPage: true });
  await page.goto('/innovation-lab');
  await expect(page.getByRole('link', { name: /explore more/i })).toHaveCount(2);
  await page.goto('/');

  // Scene tab switching (including Education slide, wrapping to Web Dev)
  await hero.getByRole('tab', { name: 'Education' }).click();
  await expect(hero.getByText(/structured school skill development/i)).toBeVisible();
  await hero.getByRole('button', { name: /next studio scene/i }).click();
  await expect(hero.getByText(/custom websites, react engineering/i)).toBeVisible();

  // Services dropdown click stays open and links to IT Services overview
  const servicesBtn = page.getByRole('navigation', { name: /primary navigation/i }).getByRole('button', { name: /services/i });
  await servicesBtn.click();
  await expect(servicesBtn).toHaveAttribute('aria-expanded', 'true');
  await page.getByRole('menuitem', { name: /^it services$/i }).click();
  await expect(page).toHaveURL(/\/services\/it-services/);
  await expect(page.getByRole('heading', { name: /our technology & digital services/i })).toBeVisible();
  await expect(page.getByRole('navigation', { name: /breadcrumb/i })).toBeVisible();

  // Navigate to Campus to Corporate and verify all 15 programs exist + accordion works
  await page.goto('/campus-to-corporate');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/campus to/i);
  const programSection = page.locator('#programs');
  await expect(programSection.locator('button[aria-expanded]')).toHaveCount(15);
  const firstToggle = programSection.locator('button[aria-expanded]').first();
  await firstToggle.click();
  await expect(firstToggle).toHaveAttribute('aria-expanded', 'true');
  await assertNoBrokenImages(page);

  // Navigate to Contact Us and submit mocked enquiry
  await page.route('**/api/enquiries/contact', async (route) => {
    await route.fulfill({
      status: 201,
      contentType: 'application/json',
      body: JSON.stringify({
        data: { id: 901, referenceCode: 'CNT-261215-E2E101', enquiryType: 'CONTACT', notificationSent: false },
        message: 'Thank you for contacting Grexotix. Your reference number is CNT-261215-E2E101.',
      }),
    });
  });

  await page.goto('/contact-us');
  await expect(page.locator('iframe[title*="Grexotix"]')).toBeVisible();
  await expect(page.getByRole('link', { name: /open in google maps/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /get directions/i })).toHaveCount(0);
  await expect(page.getByRole('link', { name: /chat on whatsapp/i })).toHaveCount(0);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'restored-contact-1440.png'), fullPage: true });

  await page.getByLabel(/full name/i).fill('Arjun Kumar');
  await page.getByLabel(/organisation/i).fill('Nilgiris Tech');
  await page.getByLabel(/email address/i).fill('arjun@example.com');
  await page.getByLabel(/phone number/i).fill('+91 98765 43210');
  await page.getByLabel(/interested service/i).selectOption('Web Development');
  await page.getByLabel(/message/i).fill('We need a complete corporate website redesign with enquiry tracking.');
  // Wait > 800ms client-side human pacing if needed
  await page.waitForTimeout(900);
  await page.getByRole('button', { name: /submit enquiry/i }).click();

  await expect(page.getByText(/enquiry submitted successfully/i)).toBeVisible();
  await expect(page.getByText(/Ref:\s*CNT-261215-E2E101/)).toBeVisible();

  // Verify Our Network shows Global Collaboration (no disclaimer), Our Associates, and static 24-logo Prestigious Clients grid
  await page.goto('/our-network');
  await expect(page.getByRole('heading', { name: /our global collaboration/i })).toBeVisible();
  await expect(page.getByText(/all product names and trademarks/i)).toHaveCount(0);
  await expect(page.getByRole('heading', { name: /our associates/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: /prestigious clients/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /next client logos/i })).toHaveCount(0);
  await expect(page.getByText(/astralcode/i)).toHaveCount(0);
  await expect(page.getByText(/it infostar/i)).toHaveCount(0);
  await expect(page.getByAltText('Tally Globe')).toBeVisible();
  await expect(page.getByAltText('Omni Books')).toBeVisible();
  await expect(page.locator('#prestigious-clients img')).toHaveCount(24);
  await assertNoBrokenImages(page);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'network-grid-1440.png'), fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  const netMobileOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  expect(netMobileOverflow).toBe(false);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'network-grid-mobile-390.png'), fullPage: true });
  await page.setViewportSize({ width: 1440, height: 900 });

  // Verify Our Achievement, VSR, and Client Testimonials routes
  await page.goto('/our-achievement');
  await expect(page.getByText(/media innovator awards 2026/i).first()).toBeVisible();
  await expect(page.getByText(/pending management verification/i)).toHaveCount(0);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'launch-achievement-1440.png'), fullPage: true });
  await page.goto('/vsr');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('VSR');
  await page.goto('/client-testimonials');
  await expect(page.getByText('Saranya Kanagaraj')).toBeVisible();

  // Verify Services has 3 primary cards and /services/it-services has renamed directory heading
  await page.goto('/services');
  await expect(page.getByRole('link', { name: /explore more/i })).toHaveCount(3);
  await expect(page.getByText(/all 13/i)).toHaveCount(0);

  // Verify Skill Hub has no "45" in main heading
  await page.goto('/skill-hub');
  await expect(page.getByRole('heading', { level: 1 })).not.toContainText('45');

  // Get a Quote route must render 404 (removed)
  await page.goto('/get-a-quote');
  await expect(page.getByText(/404/)).toBeVisible();

  expect(consoleErrors, `Unexpected console errors: ${consoleErrors.join(' | ')}`).toEqual([]);
});

test('Workflow 2: Product visitor opens Our Products and follows Contact CTA', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.getByRole('navigation', { name: /primary navigation/i }).getByRole('link', { name: 'Our Products' }).click();
  await expect(page).toHaveURL(/\/our-products/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/our products/i);
  await expect(page.getByText('Coming Soon', { exact: true })).toBeVisible();
  await expect(page.getByText(/exciting solutions are coming soon/i)).toBeVisible();
  await page.getByRole('link', { name: /enquire \/ contact us/i }).click();
  await expect(page).toHaveURL(/\/contact-us/);
});

test('Workflow 3: Mobile visitor navigates drawer and submits contact enquiry with zero overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/building digital experiences/i);
  // Mobile header must not have standalone Register button
  await expect(page.locator('header').getByRole('link', { name: /^Register$/ })).toHaveCount(0);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'restored-home-mobile-390.png') });
  await page.goto('/about-us');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/empowering growth/i);
  const aboutMobileOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  expect(aboutMobileOverflow).toBe(false);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'about-mobile-390.png'), fullPage: true });
  await page.goto('/');

  const homeOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  expect(homeOverflow).toBe(false);

  await page.getByRole('button', { name: /open navigation menu/i }).click();
  const mobileNav = page.getByRole('navigation', { name: /mobile navigation/i });
  await mobileNav.getByRole('button', { name: /^services$/i }).click();
  await mobileNav.getByRole('button', { name: /toggle education & training items/i }).click();
  await mobileNav.getByRole('link', { name: /campus to corporate/i }).click();
  await expect(page).toHaveURL(/\/campus-to-corporate/);

  const c2cOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  expect(c2cOverflow).toBe(false);

  await page.route('**/api/enquiries/contact', async (route) => {
    await route.fulfill({
      status: 201,
      contentType: 'application/json',
      body: JSON.stringify({
        data: { id: 902, referenceCode: 'CNT-261215-MOB202', enquiryType: 'CONTACT' },
        message: 'Thank you for contacting Grexotix. Your reference number is CNT-261215-MOB202.',
      }),
    });
  });

  await page.goto('/contact-us');
  await page.getByLabel(/full name/i).fill('Mobile Visitor');
  await page.getByLabel(/email address/i).fill('mobile@example.com');
  await page.getByLabel(/phone number/i).fill('9876543210');
  await page.getByLabel(/message/i).fill('Testing mobile enquiry submission flow end to end.');
  await page.waitForTimeout(900);
  await page.getByRole('button', { name: /submit enquiry/i }).click();
  await expect(page.getByText(/Ref:\s*CNT-261215-MOB202/)).toBeVisible();
});

test('Workflow 4: Admin signs in, reviews enquiries, updates status, and logs out', async ({ page }) => {
  let authenticated = false;
  let enquiriesState = MOCK_ENQUIRIES.map((e) => ({ ...e }));

  await page.route('**/api/auth/me', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ data: { user: authenticated ? MOCK_ADMIN_USER : null } }),
    });
  });

  await page.route('**/api/auth/login', async (route) => {
    const body = JSON.parse(route.request().postData() || '{}');
    if (body.email === 'admin@grexotix.test' && body.password === 'TestPass123!') {
      authenticated = true;
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ data: { user: MOCK_ADMIN_USER } }),
      });
    } else {
      await route.fulfill({
        status: 401,
        contentType: 'application/json',
        body: JSON.stringify({ error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password.' } }),
      });
    }
  });

  await page.route('**/api/auth/logout', async (route) => {
    authenticated = false;
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ data: { loggedOut: true } }),
    });
  });

  await page.route('**/api/admin/dashboard', async (route) => {
    if (!authenticated) {
      await route.fulfill({ status: 401, contentType: 'application/json', body: JSON.stringify({ error: { code: 'UNAUTHORIZED', message: 'Unauthorized' } }) });
      return;
    }
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ data: MOCK_DASHBOARD_STATS }) });
  });

  await page.route('**/api/admin/enquiries?*', async (route) => {
    if (!authenticated) {
      await route.fulfill({ status: 401, contentType: 'application/json', body: JSON.stringify({ error: { code: 'UNAUTHORIZED', message: 'Unauthorized' } }) });
      return;
    }
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        data: enquiriesState,
        pagination: { page: 1, pageSize: 20, totalItems: enquiriesState.length, totalPages: 1 },
      }),
    });
  });

  await page.route('**/api/admin/enquiries/101', async (route) => {
    if (route.request().method() === 'PATCH') {
      const updates = JSON.parse(route.request().postData() || '{}');
      enquiriesState = enquiriesState.map((row) => (row.id === 101 ? { ...row, ...updates } : row));
      const updated = enquiriesState.find((row) => row.id === 101);
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ data: updated, message: 'Enquiry updated.' }),
      });
    }
  });

  await page.goto('/admin');
  await expect(page.getByRole('heading', { name: /admin enquiry portal/i })).toBeVisible();

  // Invalid login first
  await page.getByLabel(/email address/i).fill('admin@grexotix.test');
  await page.getByLabel(/password/i).fill('WrongPassword');
  await page.getByRole('button', { name: /sign in securely/i }).click();
  await expect(page.getByRole('alert')).toContainText(/invalid email or password/i);

  // Valid login
  await page.getByLabel(/password/i).fill('TestPass123!');
  await page.getByRole('button', { name: /sign in securely/i }).click();
  await expect(page.getByRole('heading', { name: /enquiry management dashboard/i })).toBeVisible();
  await expect(page.getByText('CNT-261215-A1B2C3')).toBeVisible();

  // Open detail modal and update status
  await page.getByRole('button', { name: 'View CNT-261215-A1B2C3' }).click();
  await page.getByLabel(/enquiry status/i).selectOption('RESOLVED');
  await page.getByLabel(/internal admin notes/i).fill('Proposal sent and approved.');
  await page.getByRole('button', { name: /save changes/i }).click();
  await expect(page.getByText(/saved changes/i)).toBeVisible();
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  await expect(page.locator('tr', { hasText: 'CNT-261215-A1B2C3' })).toContainText('RESOLVED');

  // Logout
  await page.getByRole('button', { name: /sign out/i }).click();
  await expect(page.getByRole('heading', { name: /admin enquiry portal/i })).toBeVisible();
});

test('Workflow 5: Error handling covers validation, API 503, network failure, and 404 route', async ({ page }) => {
  await page.goto('/contact-us');
  await page.getByRole('button', { name: /submit enquiry/i }).click();
  await expect(page.getByText(/please enter your full name/i)).toBeVisible();

  // API 503
  await page.route('**/api/enquiries/contact', async (route) => {
    await route.fulfill({
      status: 503,
      contentType: 'application/json',
      body: JSON.stringify({ error: { code: 'SERVICE_UNAVAILABLE', message: 'Database service is temporarily unavailable.' } }),
    });
  });
  await page.getByLabel(/full name/i).fill('Error Test');
  await page.getByLabel(/email address/i).fill('error@example.com');
  await page.getByLabel(/phone number/i).fill('9876543210');
  await page.getByLabel(/message/i).fill('Testing graceful 503 failure handling in browser.');
  await page.waitForTimeout(900);
  await page.getByRole('button', { name: /submit enquiry/i }).click();
  await expect(page.getByRole('alert')).toContainText(/temporarily unavailable/i);

  // Network abort
  await page.unroute('**/api/enquiries/contact');
  await page.route('**/api/enquiries/contact', (route) => route.abort('failed'));
  await page.getByRole('button', { name: /submit enquiry/i }).click();
  await expect(page.getByRole('alert')).toBeVisible();

  // Invalid URL -> 404
  await page.goto('/this-page-definitely-does-not-exist');
  await expect(page.getByText(/404/)).toBeVisible();
});

test('Responsive sweep: zero horizontal overflow across 10 target viewports', async ({ page }) => {
  const viewports = [
    [1920, 1080],
    [1600, 900],
    [1440, 900],
    [1366, 768],
    [1024, 768],
    [768, 1024],
    [430, 932],
    [390, 844],
    [375, 812],
    [360, 800],
  ];

  await page.goto('/');
  for (const [width, height] of viewports) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(150);
    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(metrics.scrollWidth, `Horizontal overflow at ${width}x${height}`).toBeLessThanOrEqual(metrics.clientWidth + 1);
  }
});
