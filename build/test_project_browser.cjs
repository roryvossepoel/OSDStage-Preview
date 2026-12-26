const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const {chromium} = require('playwright');

const site = path.resolve(__dirname, '../dist/site');
const origin = 'https://builder.test';

// Serve the actual Pages artifact to Chromium without opening an HTTP port.
async function openBuilder(t) {
  const browser = await chromium.launch({executablePath:process.env.OSDSTAGE_CHROMIUM || undefined});
  t.after(() => browser.close());
  const page = await browser.newPage({viewport:{width:1366,height:900}});
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    const file = path.resolve(site, '.' + decodeURIComponent(url.pathname) + (url.pathname.endsWith('/') ? 'index.html' : ''));
    if (!file.startsWith(site + path.sep)) return route.abort();
    await route.fulfill({path:file});
  });
  await page.goto(origin + '/builder/#/start');
  await page.locator('#base-final').waitFor();
  return {page,errors};
}

async function addComponents(page) {
  const search = page.locator('#workspace-search');
  await page.locator('[data-workspace-category="apps"]').click();
  await search.fill('7-Zip');
  await page.locator('#workspace-items article [data-action="add"]').click();
  await page.locator('#app-dialog[open] #app-save').click();
  await page.locator('#selection-list').getByText('7-Zip',{exact:true}).waitFor();

  await page.locator('[data-workspace-category="settings"]').click();
  const editor = page.locator('#inline-editor[open]');
  for (const [key,term,option] of [
    ['AutoAcceptSsoPermission','AutoAcceptSsoPermission','input[name="preset-value"][value="1"]'],
    ['WindowsUpdate','Windows Update','[data-field="drivers"]'],
  ]) {
    await search.fill(term);
    await page.locator(`article[data-component-key="Built-in:${key}"] [data-action="add"]`).click();
    await editor.locator(option).check();
    await editor.locator('#commit').click();
    await editor.waitFor({state:'detached'});
  }
}

async function review(page) {
  await page.locator('#review-step').click();
  await page.locator('#review-output').waitFor();
  return page.locator('#review-code').textContent();
}

async function selectProject(page,buffer) {
  const choice = page.waitForEvent('filechooser');
  await page.locator('#open-project').click();
  const picker = await choice;
  assert.equal(await picker.element().getAttribute('id'),'project-file');
  await picker.setFiles({name:'Test.osdstage.json',mimeType:'application/json',buffer});
  await page.locator('#project-dialog[open]').waitFor();
}

test('Deployment Builder downloads editable choices and restores the same script after a reload',async t => {
  const {page,errors} = await openBuilder(t);
  await page.locator('#base-final').selectOption('Reboot');
  await page.locator('#foundation-continue').click();
  await page.locator('#repository-continue').click();
  await addComponents(page);
  const code = await review(page);
  assert.match(code,/-FinalAction 'Reboot'/);
  assert.match(code,/Add-OSDStage7Zip/);
  assert.match(code,/AutoAcceptSsoPermission/);
  assert.match(code,/Add-OSDStageWindowsUpdate -IncludeDrivers/);

  await page.locator('#save-project').click();
  await page.locator('#project-name').fill('Lab deployment');
  const downloadEvent = page.waitForEvent('download');
  await page.locator('#project-confirm').click();
  const download = await downloadEvent;
  assert.equal(download.suggestedFilename(),'Lab-deployment.osdstage.json');
  const bytes = await fs.readFile(await download.path());
  const data = JSON.parse(bytes.toString('utf8'));
  assert.equal(data.format,'OSDStageProject');
  assert.equal(data.schemaVersion,2);
  assert.equal(data.name,'Lab deployment');
  assert.equal(data.foundation.final,'Reboot');
  assert.deepEqual(data.components.map(c=>c.id).sort(),['apps','updates','windows-sso']);
  assert.doesNotMatch(bytes.toString('utf8'),/Add-OSDStage|Install-Module/);

  await page.reload();
  await page.locator('#open-project').waitFor();
  assert.equal(await page.locator('#review-code').textContent(),'');
  await selectProject(page,bytes);
  assert.match(await page.locator('#project-description').textContent(),/Lab deployment/);
  await page.locator('#project-confirm').click();
  await page.locator('#foundation-view').waitFor();
  assert.equal(await page.textContent('#cart-foundation'),'Changes pending');
  assert.equal(await page.locator('#base-final').inputValue(),'Reboot');
  await page.locator('#foundation-continue').click();
  await page.locator('#repository-continue').click();
  assert.equal(await review(page),code);

  // Cancelling a different, valid project must leave the current choices intact.
  const replacement = {...data,name:'Replacement',foundation:{...data.foundation,final:'Shutdown'}};
  await selectProject(page,Buffer.from(JSON.stringify(replacement)));
  assert.match(await page.locator('#project-description').textContent(),/Shutdown/);
  await page.locator('#project-cancel').click();
  for (const [contents,message] of [
    ['{',/valid .*project/i],
    [JSON.stringify({...data,schemaVersion:100}),/newer Builder/i],
  ]) {
    await selectProject(page,Buffer.from(contents));
    assert.match(await page.locator('#project-file-error').textContent(),message);
    assert(await page.locator('#project-confirm').isHidden());
    await page.locator('#project-cancel').click();
  }
  // Re-render the review to catch stale output masking unintended state changes.
  await page.locator('#choose-step').click();
  await page.locator('#workspace-items').waitFor();
  assert.equal(await review(page),code);

  await page.setViewportSize({width:320,height:740});
  await page.locator('#save-project').click();
  assert.equal(await page.locator('#project-name').inputValue(),'Lab deployment');
  for (const selector of ['html','#project-dialog','#project-dialog .dialog-body']) {
    assert(await page.locator(selector).evaluate(el=>el.scrollWidth<=el.clientWidth+1),selector+' fits on mobile');
  }
  await page.locator('#project-cancel').click();
  assert.deepEqual(errors,[]);
});
