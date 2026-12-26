'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const {chromium} = require('playwright');

const root = path.resolve(__dirname,'../dist/site');
const origin = 'https://preview.test';
const repository = 'https://repository.test';
const id = 'ContosoTools', version = '1.2.3';
const catalogUrl = repository+'/catalog.json?sv=2024-01-01&sp=r&sig=privateTestSignature';
const wrongUrl = repository+'/other/catalog.json';

test('create a package and catalog, then save and restore the deployment with an explicit catalog connection',async () => {
  const browser = await chromium.launch({executablePath:process.env.OSDSTAGE_CHROMIUM||undefined});
  try {
    const page = await browser.newPage({viewport:{width:1366,height:900}});
    page.setDefaultTimeout(15000);
    const failures = [], requests = [], metadata = new Map();
    page.on('pageerror',error=>failures.push(error.message));
    // Route every request locally. The only repository files available are JSON.
    await page.route('**/*',async route=>{
      const request = route.request(), url = new URL(request.url());
      if (url.origin===origin && request.method()==='GET') {
        const local = path.resolve(root,'.'+decodeURIComponent(url.pathname),url.pathname.endsWith('/')?'index.html':'');
        if (local.startsWith(root+path.sep) && fs.existsSync(local)) return route.fulfill({path:local});
      }
      if (url.origin===repository && request.method()==='GET' && metadata.has(url.pathname)) {
        requests.push(url.href);
        return route.fulfill({contentType:'application/json',headers:{'access-control-allow-origin':origin},body:metadata.get(url.pathname)});
      }
      failures.push(request.method()+' '+url.href);
      return route.abort();
    });
    const download = async (selector,filename) => {
      const [file] = await Promise.all([page.waitForEvent('download'),page.click(selector)]);
      assert.equal(file.suggestedFilename(),filename);
      return fs.readFileSync(await file.path());
    };
    await page.goto(origin+'/package-builder/');
    await page.fill('#package-id',id);
    await page.fill('#display-name','Contoso Tools');
    await page.fill('#version',version);
    await page.setInputFiles('#files',{name:'Install.ps1',mimeType:'text/plain',buffer:Buffer.from('# Test fixture')});
    await page.click('#build');
    const bytes = await download('#download-zip','Package.zip');
    const manifest = await download('#download-manifest','manifest.json');
    const app = JSON.parse(manifest);
    const relative = await page.inputValue('#manifest-path');
    assert.equal(app.Id,id);
    assert.equal(app.PackageType,'App');
    assert.equal(app.Payload.Sha256,createHash('sha256').update(bytes).digest('hex').toUpperCase());
    metadata.set('/'+relative,manifest);

    await page.goto(origin+'/catalog-builder/');
    await page.fill('#package-id',app.Id);
    await page.fill('.version',app.Version);
    await page.selectOption('.arch',app.Architecture);
    await page.click('#apply');
    const catalog = await download('#download','catalog.json');
    assert.equal(JSON.parse(catalog).Packages[0].Architectures[0].Manifest,relative);
    metadata.set('/catalog.json',catalog);
    // A different, structurally valid repository must not satisfy this deployment.
    metadata.set('/other/catalog.json',JSON.stringify({SchemaVersion:2,Packages:[{Id:'OtherTool',Architectures:[{Architecture:'x64',Manifest:'manifest.json'}]}]}));
    metadata.set('/other/manifest.json',JSON.stringify({...app,Id:'OtherTool',DisplayName:'Other tool'}));

    async function connect(url) {
      await page.click('#foundation-connect');
      await page.fill('#workspace-url',url);
      await page.click('#workspace-load');
      await page.click('#workspace-use:enabled');
      await page.waitForSelector('#workspace-repo-dialog',{state:'hidden'});
      assert.match(await page.textContent('#foundation-repository-detail'),/1 manifest validated/);
    }
    assert.deepEqual(requests,[]);
    await page.goto(origin+'/builder/#/start');
    await page.click('#foundation-continue');
    await connect(catalogUrl);
    assert.deepEqual(requests,[catalogUrl,repository+'/'+relative]);
    await page.click('#repository-continue');
    await page.fill('#workspace-search',id);
    await page.click('[data-component-key="Repository:'+id+'"] [data-action="add"]');
    await page.click('#app-save');
    const chosen = page.locator('#selection-list [data-selection-key]').filter({hasText:/Contoso/});
    await chosen.waitFor();

    async function saveProject() {
      await page.click('#save-project');
      await page.fill('#project-name','Deployment');
      const file = await download('#project-confirm','Deployment.osdstage.json');
      const project = JSON.parse(file);
      assert.equal(project.catalogRequired,true);
      assert.deepEqual(project.components.find(c=>c.id==='apps')?.settings.repoSelected,[id]);
      assert.doesNotMatch(file.toString(),/repository\.test|TestSignature|sig=|manifest\.json/i);
      return file;
    }
    const saved = await saveProject();
    async function openProject() {
      const before = requests.length;
      await page.reload();
      await page.waitForSelector('#foundation-continue');
      assert.equal(await chosen.count(),0);
      await page.setInputFiles('#project-file',{name:'Deployment.osdstage.json',mimeType:'application/json',buffer:saved});
      await page.click('#project-confirm');
      await page.waitForSelector('#project-reconnect');
      assert.equal(await chosen.count(),1);
      assert.equal(await page.isVisible('#project-builtin-only'),false);
      await page.click('#foundation-continue');
      await page.waitForSelector('#foundation-connect');
      assert.equal(requests.length,before,'Opening a project must not contact the repository');
    }
    async function review() {
      await page.click('#repository-continue');
      await page.waitForSelector('#workspace-search');
      await page.click('#review-step');
      await page.waitForSelector('#review-view');
    }
    await openProject();
    await review();
    assert.equal(await page.isVisible('#review-output'),false);
    assert.match(await page.textContent('#review-help'),/catalog/i);
    await page.click('#repository-step');
    const refreshedUrl = repository+'/catalog.json?sp=r&sig=newTestSignature';
    await connect(refreshedUrl);
    assert.deepEqual(requests.slice(-2),[refreshedUrl,repository+'/'+relative]);
    await review();
    await page.waitForSelector('#review-output');
    const code = await page.textContent('#review-code');
    assert(code.includes("Add-OSDStage -Name @('"+id+"')"));
    assert(code.includes(refreshedUrl));
    assert(!code.includes('privateTestSignature'));

    await openProject();
    await page.click('#foundation-connect');
    await page.fill('#workspace-url',wrongUrl);
    await page.click('#workspace-load');
    await page.locator('#workspace-status').filter({hasText:/Catalog not connected.*ContosoTools/}).waitFor();
    assert(await page.isDisabled('#workspace-use'));
    await page.click('#workspace-cancel');
    assert.equal(await chosen.count(),1,'Connecting an unrelated catalog must not erase the selected package');
    await review();
    assert.equal(await page.isVisible('#review-output'),false);
    assert.match(await page.textContent('#review-help'),/Reconnect your catalog/);
    await saveProject();
    await page.click('#review-help a[href="#/repository"]');
    await connect(refreshedUrl);
    await review();
    await page.waitForSelector('#review-output');
    assert.equal(await page.textContent('#review-code'),code);
    assert.deepEqual(failures,[]);
  } finally {await browser.close();}
});
