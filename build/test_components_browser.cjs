const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const {chromium} = require('playwright');

const root = path.resolve(__dirname, '../dist/site');
const base = new URL('https://docs.test/preview/');
const browse = base + 'builder/#/browse';
const commands = base + 'commands.html';
const cards = '#workspace-items .workspace-card';

async function openSite(t, options = {}) {
  const browser = await chromium.launch({executablePath:process.env.OSDSTAGE_CHROMIUM || undefined});
  t.after(() => browser.close());
  const context = await browser.newContext({viewport:{width:390,height:844}, reducedMotion:'reduce', ...options});
  context.setDefaultTimeout(8000);
  const errors = [];
  context.on('page', page => page.on('pageerror', error => errors.push(error.message)));
  t.after(() => assert.deepEqual(errors, []));
  // Route the entire context so a guide opened in a new tab uses the same local build.
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return route.abort();
    const file = path.resolve(root, decodeURIComponent(url.pathname.slice(base.pathname.length)),
      url.pathname.endsWith('/') ? 'index.html' : '');
    if (!file.startsWith(root + path.sep)) return route.abort();
    return route.fulfill({path:file});
  });
  return context;
}

test('Every read-only catalog card, component guide and related command links back to its source', async t => {
  const context = await openSite(t);
  const catalog = await context.newPage();
  await catalog.goto(browse);
  await catalog.locator(cards).first().waitFor();
  const links = await catalog.locator(cards).evaluateAll(all => all.map(card => ({
    key:card.dataset.componentKey,
    guide:card.querySelector('a.workspace-guide-link[target="_blank"]')?.getAttribute('href'),
    help:card.querySelector('.field-help-popover a[target="_blank"]')?.getAttribute('href')
  })));
  assert.equal(links.length, 34);
  assert.equal(new Set(links.map(link => link.key)).size, 34);
  assert.equal(await catalog.locator('#workspace-items [data-component]').count(), 0);
  const groups = new Map();
  for (const {key,guide,help} of links) {
    assert.match(guide, /^\.\.\/components\/[a-z0-9-]+\.html$/, key);
    assert.equal(help, guide, key);
    const url = new URL(guide, catalog.url()).href;
    if (!groups.has(url)) groups.set(url, new Set());
    groups.get(url).add(key);
  }
  assert.equal(groups.size, 27);
  const page = await context.newPage();
  await page.goto(commands);
  const backlinks = await page.locator('.command-tools a[href^="components/"]').evaluateAll(all =>
    all.map(a => [a.href, location.origin + location.pathname + '#' + a.closest('details.command').id]));
  const expected = new Map();
  for (const [guide,command] of backlinks) {
    assert(groups.has(guide), command + ' links to unknown guide ' + guide);
    if (!expected.has(guide)) expected.set(guide, new Set());
    expected.get(guide).add(command);
  }
  const repository = new Map([
    ['Certificate','certificates'], ['Font','fonts'], ['Driver','drivers'],
    ['Script','scripts'], ['Wallpaper','wallpaper'], ['LockScreen','lockscreen']
  ]);
  for (const [guide,keys] of groups) {
    await page.goto(guide);
    const references = await page.locator('.component-commands a').evaluateAll(all => all.map(a => a.href));
    assert(references.length, 'No command links on ' + guide);
    assert.deepEqual(new Set(references), expected.get(guide), guide);
    // Shared guides need a separate return link for each card, even when filters overlap.
    const targets = await page.locator('.guide-catalog a[href^="../builder/#/browse/"]').evaluateAll(all =>
      all.map(a => a.href));
    const found = new Set();
    for (const url of targets) {
      const id = url.split('/').pop();
      const key = repository.has(id) ? 'Repository type:' + repository.get(id) : 'Built-in:' + id;
      found.add(key);
      await catalog.goto(url);
      await catalog.locator(cards + '[data-component-key="' + key + '"]').waitFor();
      const visible = id === 'EnvironmentVariables' ? [key, 'Built-in:ExtendPath'] : [key];
      await catalog.locator(cards).nth(visible.length).waitFor({state:'detached'});
      const matches = await catalog.locator(cards).evaluateAll(all => all.map(card => card.dataset.componentKey));
      assert.deepEqual(matches.sort(), visible.sort(), url);
      assert.equal(await catalog.locator('#workspace-items [data-component]').count(), 0, url);
      assert.equal(await catalog.locator('#selection-count').textContent(), '0 items', url);
    }
    assert.deepEqual(found, keys, guide);
  }
});

test('Opening the Windows Update guide and command in a new tab preserves the Builder selection', async t => {
  const context = await openSite(t);
  const page = await context.newPage();
  await page.goto(browse + '/7Zip');
  await page.locator('#browse-create').click();
  await page.locator('#foundation-continue').click();
  await page.locator('#repository-continue').click();
  await page.locator('#workspace-items [data-component-key="Built-in:7Zip"] [data-action="add"]').click();
  await page.locator('#app-save').click();
  const selected = page.locator('#selection-list').getByText('7-Zip', {exact:true});
  await selected.waitFor({state:'attached'});
  const updates = browse + '/WindowsUpdate';
  const guide = base + 'components/windows-update.html';
  const command = '#Add-OSDStageWindowsUpdate';
  await page.goto(updates);
  const [tab] = await Promise.all([
    page.waitForEvent('popup'),
    page.locator('#workspace-items [data-component-key="Built-in:WindowsUpdate"] .workspace-guide-link').click()
  ]);
  await tab.waitForURL(guide);
  await tab.locator('.component-commands a[href="../commands.html' + command + '"]').click();
  await tab.waitForURL(commands + command);
  await tab.locator(command + '[open] .command-tools a[href="components/windows-update.html"]').click();
  await tab.waitForURL(guide);
  await tab.close();
  assert.equal(page.url(), updates);
  await page.locator('#browse-create').click();
  await page.locator('#workspace-items [data-action="add"]').waitFor();
  assert.equal(await page.locator('#selection-count').textContent(), '1 item');
  assert.equal(await selected.count(), 1);
});

test('Component directory searches names, commands and tasks, including shared guides', async t => {
  const context = await openSite(t, {viewport:{width:1366,height:900}});
  const page = await context.newPage();
  await page.goto(base + 'guides.html');
  await page.locator('.documentation-links a[href="components/"]').click();
  await page.waitForURL(base + 'components/');
  const search = page.getByRole('searchbox', {name:'Search guides'});
  const results = page.locator('.component-entry:visible');
  assert.equal(await results.count(), 27);
  for (const [term, target] of [
    ['WiFi', 'wifi-staging'], ['NET Desktop Runtime', 'runtime-prerequisites'],
    ['Sync-OSDStageMicrosoft365Apps', 'microsoft-365-apps'], ['Start taskbar', 'desktop-settings'],
    ['update drivers', 'windows-update']
  ]) {
    await search.fill(term);
    assert.deepEqual(await results.evaluateAll(links => links.map(a => a.getAttribute('href'))), [target + '.html']);
  }
  await search.fill('definitely-missing');
  assert.equal(await results.count(), 0);
  await page.locator('.docs-empty button').click();
  assert.equal(await results.count(), 27);
  await page.locator('.docs-topics a[href="#windows-servicing"]').click();
  await page.locator('.component-entry[href="windows-update.html"]').click();
  await page.locator('.component-toc a[href="#stage-in-winpe"]').click();
  await page.waitForURL(base + 'components/windows-update.html#stage-in-winpe');
  await page.locator('.documentation-toggle').click();
  await page.locator('#documentation-menu a[href$="/commands.html"]').click();
  await page.waitForURL(commands);
});

test('Mobile contents, section links and copy controls work in dark mode', async t => {
  const context = await openSite(t, {viewport:{width:320,height:740},colorScheme:'dark'});
  const page = await context.newPage();
  await page.addInitScript(() => {
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async text => { window.copied = text; }}});
  });
  const guide = base + 'components/windows-update.html';
  await page.goto(guide);
  const toggle = page.locator('.component-toc button');
  const section = page.locator('.component-toc a[href="#stage-in-winpe"]');
  assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(await section.isVisible(), false);
  await toggle.press('Enter');
  assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
  await section.click();
  await page.waitForURL(guide + '#stage-in-winpe');
  assert.equal(await section.isVisible(), false);
  await page.waitForFunction(() => Math.abs(document.getElementById('stage-in-winpe').getBoundingClientRect().top) < 70);
  const block = page.locator('.component-prose .code-block').first();
  await block.locator('.copy-code').click();
  assert.equal(await page.evaluate(() => window.copied), 'Add-OSDStageWindowsUpdate -ScanOnly\nTest-OSDStageDeployment -ThrowOnFailure');
  await page.goto(base + 'components/repository.html');
  const json = page.locator('.code-block:has(code[data-language=json])').first();
  assert.equal(await json.locator('.ps-cmdlet,.numbered-code').count(), 0);
  await json.locator('.copy-code').click();
  assert.equal(await page.evaluate(() => window.copied), await json.locator('code').textContent());
  await page.setViewportSize({width:1280,height:800});
  await page.locator('.component-toc a[href="#repository-layout"]').waitFor();
});

test('Every guide fits a narrow screen and has locally available icons and diagrams', async t => {
  const context = await openSite(t, {viewport:{width:320,height:760}});
  const page = await context.newPage();
  await page.goto(base + 'components/');
  const links = await page.locator('.component-entry').evaluateAll(all => all.map(a => a.href));
  for (const url of [page.url(), ...links]) {
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), url);
    assert(await page.evaluate(() => [...document.querySelectorAll('main img')].every(img => img.naturalWidth)), url);
    assert.equal(await page.locator('.component-toc a:visible').count(), 0);
  }
});

test('Static component documentation remains readable without JavaScript', async t => {
  const context = await openSite(t, {javaScriptEnabled:false});
  const page = await context.newPage();
  await page.goto(base + 'components/');
  assert.equal(await page.locator('.component-entry:visible').count(), 27);
  await page.locator('a[href="desktop-settings.html"]').click();
  assert.equal(await page.locator('.guide-catalog a').count(), 2);
  assert.equal(await page.locator('.component-commands a').count(), 2);
  assert.equal(await page.locator('.copy-code:visible').count(), 0);
  await page.locator('.component-toc a[href="#taskbar-mode"]').click();
  await page.waitForURL(base + 'components/desktop-settings.html#taskbar-mode');
  assert(await page.locator('#taskbar-mode').isVisible());
});
