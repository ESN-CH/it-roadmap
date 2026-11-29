// Browser smoke tests against the generated GitHub Pages site, not a mock.
import assert from 'node:assert/strict';
import http from 'node:http';
import path from 'node:path';
import { readFile, stat } from 'node:fs/promises';
import { chromium } from 'playwright';

const site = path.resolve(process.argv[2] || '_site');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml' };
const server = http.createServer(async (req, res) => {
  try {
    let pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (pathname === '/it-roadmap') { res.writeHead(302, { Location: '/it-roadmap/' }); res.end(); return; }
    pathname = pathname.replace(/^\/it-roadmap\//, '/');
    let file = path.resolve(site, '.' + pathname);
    if (file !== site && !file.startsWith(site + path.sep)) { res.writeHead(403); res.end(); return; }
    if ((await stat(file)).isDirectory()) file = path.join(file, 'index.html');
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    res.end(await readFile(file));
  } catch (_) { res.writeHead(404); res.end('Not found'); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = 'http://127.0.0.1:' + server.address().port;
let browser;
try {
  browser = await chromium.launch({ headless: true });
  const routes = ['', 'sections/account/', 'sections/drive/', 'sections/groups/', 'sections/admin/', 'sections/email/', 'sections/help/', 'sections/best-practices/', 'sections/handover/', 'sections/training/'];
  const checkOverflow = async page => {
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, 'Page overflows horizontally: ' + page.url());
  };
  const open = async (page, base, route = '') => {
    const response = await page.goto(base + route, { waitUntil: 'networkidle' });
    assert.equal(response.status(), 200, 'Page did not render: ' + base + route);
    assert.equal(await page.locator('h1').count(), 1, 'Expected a single page title');
    await page.locator('#open-search').waitFor({ state: 'visible' });
    assert.equal(await page.locator('.brand-logo').evaluate(img => img.complete && img.naturalWidth > 0), true, 'Logo failed');
    await checkOverflow(page);
  };
  for (const mount of ['/', '/it-roadmap/']) {
    const base = origin + mount;
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'] });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const route of routes) {
      await open(page, base, route);
      assert.equal(await page.locator('.nav-content a[aria-current="page"]').count(), 1);
    }
    const indexResponse = await page.request.get(base + 'search-index.json');
    assert.equal(indexResponse.status(), 200);
    const index = await indexResponse.json();
    assert.equal(index.length, 10);
    assert(index.some(item => item.url === '/sections/admin/' && /reset/i.test(item.body)));

    await open(page, base);
    await page.locator('#section-select').selectOption('zurich');
    assert.match(await page.locator('#section-drive-note').innerText(), /existing Shared Drive/);
    assert.equal(await page.locator('#section-details [data-section-address="members"]').innerText(), 'access-members@zurich.esn.ch');
    await page.locator('[data-copy-address="members"]').click();
    await page.waitForFunction(() => document.querySelector('#copy-address-status').textContent.includes('Copied'));
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), 'access-members@zurich.esn.ch');
    await page.locator('#onboarding-role').selectOption('member');
    assert.equal(await page.locator('[data-checklist="onboarding"] input[data-task="confirm-group"]').isVisible(), true);
    assert.equal(await page.locator('[data-checklist="onboarding"] input[data-task="activate-account"]').isVisible(), false);
    await page.locator('[data-task="confirm-group"]').check();
    await page.reload({ waitUntil: 'networkidle' });
    assert.equal(await page.locator('#section-select').inputValue(), 'zurich');
    assert.equal(await page.locator('#onboarding-role').inputValue(), 'member');
    assert.equal(await page.locator('[data-task="confirm-group"]').isChecked(), true);
    await page.locator('#section-select').selectOption('bern');
    assert.equal(await page.locator('[data-task="confirm-group"]').isChecked(), false, 'Section-specific progress must not leak');
    assert.match(await page.locator('#section-drive-note').innerText(), /standardized Shared Drive/);
    await page.locator('#section-select').selectOption('zurich');
    assert.equal(await page.locator('[data-task="confirm-group"]').isChecked(), true);
    page.once('dialog', d => d.accept());
    await page.locator('[data-reset-checklist]').click();
    assert.equal(await page.locator('[data-task="confirm-group"]').isChecked(), false);

    await open(page, base, 'sections/groups/');
    assert.equal(await page.locator('#section-select').inputValue(), 'zurich');
    assert.equal(await page.locator('table [data-section-address="members"]').innerText(), 'access-members@zurich.esn.ch');
    await page.keyboard.press('Control+k');
    await page.locator('#search-input').fill('reset password');
    await page.waitForFunction(() => !document.querySelector('#search-status').textContent.includes('Loading full-text'));
    assert.match(await page.locator('#search-results').innerText(), /Local Workspace administration/);
    await page.locator('#search-input').fill('zzzz-no-result-test');
    assert.match(await page.locator('#search-status').innerText(), /No matches/);
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#search-dialog').isVisible(), false);

    await open(page, base, 'sections/handover/');
    assert(await page.locator('#toc-links a').count() >= 5);
    const link = page.locator('#toc-links a').filter({ hasText: 'Acceptance tests' });
    await link.click();
    assert.match(page.url(), /#acceptance-tests$/);
    await page.locator('[data-checklist="handover"] input').first().check();
    await page.locator('[data-copy-checklist]').click();
    await page.waitForFunction(() => document.querySelector('[data-checklist-status]').textContent.includes('Copied'));
    assert.match(await page.evaluate(() => navigator.clipboard.readText()), /- \[x\]/);
    assert.deepEqual(errors, [], 'Client errors: ' + errors.join('; '));

    // Verify actual compact UI and controls at phone and tablet sizes.
    for (const width of [320, 390, 768, 1024]) {
      await page.setViewportSize({ width, height: 844 });
      await open(page, base);
      if (width <= 820) {
        assert.equal(await page.locator('#guide-menu').evaluate(el => el.open), false);
        assert((await page.locator('#guide-menu summary').boundingBox()).height >= 44);
        assert((await page.locator('#open-search').boundingBox()).height >= 44);
        await page.locator('#guide-menu summary').click();
        assert.equal(await page.locator('#guide-menu').evaluate(el => el.open), true);
      }
      await open(page, base, 'sections/handover/');
      await checkOverflow(page);
      if (width <= 1199) {
        assert.equal(await page.locator('#toc-menu').evaluate(el => el.open), false);
        await page.locator('#toc-menu summary').click();
        assert.equal(await page.locator('#toc-menu').evaluate(el => el.open), true);
      }
    }
    await context.close();
  }
  // Resilient search when full-text index is not reachable.
  const fallbackContext = await browser.newContext();
  const fallbackPage = await fallbackContext.newPage();
  await fallbackPage.route('**/search-index.json', route => route.abort());
  await fallbackPage.goto(origin + '/it-roadmap/');
  await fallbackPage.locator('#open-search').click();
  await fallbackPage.locator('#search-input').fill('handover');
  await fallbackPage.waitForFunction(() => document.querySelector('#search-status').textContent.includes('Full-text search is unavailable'));
  assert.match(await fallbackPage.locator('#search-results').innerText(), /Board transition/);
  await fallbackContext.close();
  // JavaScript disabled: all pages, navigation and factual checklist content still visible.
  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const staticPage = await noJs.newPage();
  await staticPage.goto(origin + '/it-roadmap/');
  assert.equal(await staticPage.locator('.nav-content a[data-guide-url]').count(), 10);
  assert.equal(await staticPage.locator('[data-checklist="onboarding"] .checklist-item').count(), 7);
  assert.equal(await staticPage.locator('#open-search').isVisible(), false);
  await staticPage.locator('.task-link[href="./sections/groups/"]').click();
  assert.match(staticPage.url(), /sections\/groups\/$/);
  await noJs.close();
  console.log('Help Centre browser smoke tests passed on root and project paths.');
} finally {
  if (browser) await browser.close();
  await new Promise(resolve => server.close(resolve));
}
