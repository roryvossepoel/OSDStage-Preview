'use strict';
const assert = require('node:assert/strict');
const {test} = require('node:test');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {createHash} = require('node:crypto');
const {execFileSync} = require('node:child_process');
const {File} = require('node:buffer');
const {chromium} = require('playwright');
const B = require('../site/package-builder/app.js');
const R = require('../site/builder/repository-engine.js');
const site = path.resolve(__dirname,'../site');
const base = {type:'App',id:'ContosoTools',name:'Contoso Tools',vendor:'Contoso',version:'1.0.0',architecture:'x64',codes:'0, 3010'};
const source = (name,bytes = 'test') => {
  const f = new File([bytes],name.split('/').at(-1));
  return Object.defineProperty(f,'webkitRelativePath',{value:'Source/'+name});
};
const script = source('Install.ps1','# Test data only.\r\n');
const sha = bytes => createHash('sha256').update(bytes).digest('hex').toUpperCase();

function inspect(bytes) {
  // Validate the archive with an independent reader, including every entry's CRC.
  return JSON.parse(execFileSync('python3',['-c',[
    'import zipfile, io, json, sys, hashlib',
    'with zipfile.ZipFile(io.BytesIO(sys.stdin.buffer.read())) as z:',
    '    assert z.testzip() is None',
    '    print(json.dumps({f.filename:hashlib.sha256(z.read(f)).hexdigest().upper() for f in z.infolist()}))'
  ].join('\n')],{input:bytes,encoding:'utf8'}));
}

test('ZIP preserves nested paths, Unicode, empty and binary files, including files larger than a read chunk',async () => {
  const data = Buffer.alloc(1024 * 1024 + 7,255);
  data[0] = 0;
  const files = [script,source('resources/é.bin',data),source('empty.txt','')];
  const a = await B.build({...base,codes:'0, 3010, -1, 0'},files);
  assert.deepEqual(inspect(a.bytes),{
    'Package/Install.ps1':sha(await script.text()), 'Package/resources/é.bin':sha(data), 'Package/empty.txt':sha('')
  });
  assert.equal(a.manifest.Payload.Sha256,sha(a.bytes));
  assert.deepEqual(a.manifest.SuccessCodes,[0,3010,-1]);
  const b = await B.build({...base,version:'2.0',vendor:''},files.reverse());
  assert.equal(b.manifest.Payload.Sha256,a.manifest.Payload.Sha256);
  assert(!Object.hasOwn(b.manifest,'Vendor'));
});

test('all supported types pass Deployment Builder manifest checks', async () => {
  const png = source('Desktop.png',fs.readFileSync(path.join(site,'apple-touch-icon.png')));
  const samples = {App:[script],Script:[script],Font:[source('Fonts/Contoso.ttf')],Driver:[source('Network/Setup.inf'),source('Network/Setup.cat')],Wallpaper:[png],LockScreen:[png]};
  for (const [type,files] of Object.entries(samples)) {
    const architecture = type === 'Driver' ? 'arm64' : type === 'App' ? 'x64' : 'any';
    const {manifest,bytes} = await B.build({...base,type,architecture},files);
    const ref = {Architecture:architecture,Manifest:'Packages/'+base.id+'/1.0.0/'+architecture+'/manifest.json'};
    const [row] = R.index({SchemaVersion:2,Packages:[{Id:base.id,Architectures:[ref]}]},'https://example.invalid/catalog.json');
    assert.deepEqual(R.manifest(row,manifest).findings,[]);
    assert.equal(manifest.PackageType,type);
    assert.equal(manifest.Payload.Sha256,sha(bytes));
    assert.equal(Object.keys(inspect(bytes)).length,files.length);
  }
});

test('refuse invalid metadata, unsafe or ambiguous paths and incomplete packages before output', async () => {
  for (const id of ['7Zip','con','LPT1.data','bad.','../x','x/y','a\\b','a b','a..b','..','']) {
    await assert.rejects(B.build({...base,id},[script]));
  }
  for (const override of [{name:' '},{type:'Certificate'},{architecture:'x86'},{version:'../bad'},{codes:'0,1.2'},{codes:'2147483648'},{codes:'0,'}]) {
    await assert.rejects(B.build({...base,...override},[script]));
  }
  for (const name of ['../Install.ps1','C:/payload','x:y','aux.prn','bad.','bad\\part','nested//file','/abs']) {
    await assert.rejects(B.build(base,[script,source(name)]),/source path/);
  }
  await assert.rejects(B.build(base,[script,source('INSTALL.PS1')]),/same Windows/);
  await assert.rejects(B.build(base,[script,source('data'),source('DATA/payload')]),/same Windows/);
  await assert.rejects(B.build(base,[script,{name:'big.dat',size:256*1024*1024}]),/256 MiB/);
  await assert.rejects(B.build(base,[source('Sub/Install.ps1')]),/Install.ps1/);
  await assert.rejects(B.build({...base,type:'Script'},[source('Install.ps1','')]),/Install.ps1/);
  await assert.rejects(B.build({...base,type:'Driver'},[script]),/INF/);
  await assert.rejects(B.build({...base,type:'Font'},[script]),/ttf/);
  await assert.rejects(B.build({...base,type:'Wallpaper'},[source('bad.png')]),/PNG/);
  await assert.rejects(B.build({...base,type:'LockScreen'},[source('bad.jpg')]),/JPEG/);
  await assert.rejects(B.build({...base,type:'Wallpaper'},[source('a.jpg'),source('b.jpg')]),/one non-empty/);
});

test('browser downloads verified pair, invalidates both on edits, runs locally, supports mobile',async () => {
  const browser = await chromium.launch({executablePath:process.env.OSDSTAGE_CHROMIUM||undefined});
  try {
    const page = await browser.newPage({viewport:{width:1280,height:800}});
    const failures = [];
    page.setDefaultTimeout(15000);
    page.on('pageerror',e=>failures.push(e.message));
    await page.route(/^https?:/,route=>{failures.push('Unexpected network request');return route.abort()});
    await page.goto(pathToFileURL(path.join(site,'package-builder/index.html')).href);
    await page.fill('#package-id',base.id);
    await page.fill('#display-name','<img> Contoso Tools');
    await page.fill('#version',base.version);
    const installer = {name:'Install.ps1',mimeType:'text/plain',buffer:Buffer.from('# Sample')};
    await page.setInputFiles('#files',installer);
    await page.click('#build');
    await page.waitForSelector('#downloads');
    assert.equal(await page.inputValue('#manifest-path'),'Packages/ContosoTools/1.0.0/x64/manifest.json');
    async function download(selector,expected) {
      const [d] = await Promise.all([page.waitForEvent('download'),page.click(selector)]);
      assert.equal(d.suggestedFilename(),expected);
      return fs.readFileSync(await d.path());
    }
    const bytes = await download('#download-zip','Package.zip');
    const manifest = JSON.parse(await download('#download-manifest','manifest.json'));
    assert.equal(sha(bytes),manifest.Payload.Sha256);
    assert.deepEqual(inspect(bytes),{'Package/Install.ps1':sha(installer.buffer)});
    assert.equal(manifest.DisplayName,'<img> Contoso Tools');
    assert.equal(await page.locator('#manifest img').count(),0);
    await page.setViewportSize({width:360,height:800});
    await page.click('#downloads summary');
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));
    await page.fill('#version','2.0.0');
    assert(await page.isHidden('#downloads'));
    await page.selectOption('#package-type','Font');
    assert(await page.isHidden('#codes-field'));
    assert.match(await page.textContent('#error'),/ttf/);
    await page.click('#clear-files');
    assert(await page.isHidden('#file-list'));
    const folder = fs.mkdtempSync(path.join(os.tmpdir(),'osdstage-package-'));
    try {
      fs.mkdirSync(path.join(folder,'fonts'));
      fs.writeFileSync(path.join(folder,'fonts','Example.otf'),'font fixture');
      await page.setInputFiles('#folder',folder);
      await page.waitForSelector('#file-list');
      await page.click('#build');
      await page.waitForSelector('#downloads');
      assert(await page.locator('#download-zip').evaluate(b => b.getBoundingClientRect().bottom <= innerHeight));
      assert.deepEqual(inspect(await download('#download-zip','Package.zip')),{'Package/fonts/Example.otf':sha('font fixture')});
      await page.click('#clear-files');
      assert(await page.isHidden('#downloads'));
    } finally { fs.rmSync(folder,{recursive:true,force:true}); }
    assert.deepEqual(failures,[]);
  } finally { await browser.close(); }
});
