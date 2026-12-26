const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const editor = require('../site/catalog-builder/app.js');
const reader = require('../site/builder/repository-engine.js');
const variant = (Architecture,Manifest) => ({Architecture,Manifest});
const app = (Id,...Architectures) => ({Id,Architectures});
const windows = variant('x64','Packages/Tools/1.0.0/x64/manifest.json');
const tools = {...app('Tools',windows,variant('arm64','packages/Arm/manifest.json')),Aliases:['ToolsOld']};
const neutral = app('Extra',variant('any','https://cdn.example.com/pkg/manifest.json'));
const parse = (...Packages) => editor.read(JSON.stringify({SchemaVersion:2,Packages}));

test('schema 2 round-trip retains aliases, paths, architecture variants and ordering',()=>{
  assert.equal(editor.standard('Tools','1.0.0','x64'),windows.Manifest);
  const json = editor.serialize([tools,neutral]);
  assert.deepEqual(editor.read('\uFEFF'+json),[tools,neutral]);
  const data = JSON.parse(json);
  assert.equal(data.SchemaVersion,2);
  assert(Number.isFinite(Date.parse(data.GeneratedAt)));
  const rows = reader.index(data,'https://catalog.example.com/repo/catalog.json',editor.reserved);
  assert.equal(rows.length,3);
  assert.ok(!rows.some(reader.hasError));
  assert.equal(rows[0].manifestUrl,'https://catalog.example.com/repo/'+windows.Manifest);
  assert.equal(rows[1].manifestUrl,'https://catalog.example.com/repo/packages/Arm/manifest.json');
  assert.equal(rows[2].manifestUrl,neutral.Architectures[0].Manifest);
  assert.deepEqual(editor.read(editor.serialize([])),[]);
});

test('catalog names and aliases follow the Deployment Builder rules',()=>{
  const workspace = fs.readFileSync(path.join(__dirname,'../site/builder/workspace.js'),'utf8');
  const reserved = workspace.match(/const reserved\s*=\s*(\[[^\]]+\])/)[1];
  assert.deepEqual(editor.reserved,JSON.parse(reserved.replaceAll("'",'"')));
  for (const Id of ['.','bad:name','x..y','folder.','nul','COM1.zip','folder/A','7ZiP','x'.repeat(181)]) {
    assert.throws(()=>parse({...tools,Id}));
    assert.throws(()=>parse({...tools,Aliases:[Id]}));
  }
  assert.throws(()=>parse({...tools,Aliases:['TOOLS']}),/duplicate/i);
  assert.throws(()=>parse({...tools,Aliases:['old','OLD']}),/duplicate/i);
  assert.throws(()=>parse(tools,{...neutral,Id:'toolsold'}),/duplicate/i);
  assert.throws(()=>parse(tools,{...neutral,Id:'tools'}),/duplicate/i);
  assert.throws(()=>parse(tools,{...neutral,Aliases:['TOOLSOLD']}),/duplicate/i);
  assert.throws(()=>parse({...tools,Aliases:'ToolsOld'}),/alias/i);
});

test('reject duplicate or malformed manifest references and invalid variants',()=>{
  assert.throws(()=>parse(app('Test')));
  assert.throws(()=>parse(app('Test',windows,variant('X64','next.json'))),/duplicate/i);
  assert.throws(()=>parse(app('Test',variant('x86','manifest.json'))));
  assert.throws(()=>parse(app('Test',windows),app('Duplicate',windows)),/more than once/i);
  for (const ref of ['http://a/manifest.json','https://user:secret@example.com/m.json','/a.json','//host/x.json',
                      '../x.json','folder\\..\\x.json','a/%2e%2e/x.json','a/%2F/x.json','a/%252e%252e/x.json',
                      'x.json?sig=private','x.json#part','data:text/plain,hello','file:abc','x.zip','a/','.','']) {
    assert.throws(()=>parse(app('Test',variant('any',ref))),/relative JSON/);
  }
  assert.throws(()=>editor.standard('Tools','..','x64'));
  assert.throws(()=>editor.standard('../Tools','1.2.0','x64'),/package ID/);
  assert.deepEqual(parse(app('Demo',variant('any','Resources\\manifest.json'))),
    [app('Demo',variant('any','Resources\\manifest.json'))]);
});

test('reject files that cannot be edited without dropping data',()=>{
  for (const text of ['','null','{"SchemaVersion":2,"Packages":{}}',
    '{"SchemaVersion":2,"Packages":[],"Packages":[]}',
    '{"SchemaVersion":2,"Packages":[],"\\u0050ackages":[]}',
    '{"SchemaVersion":2,"Extra":true,"Packages":[]}','{"SchemaVersion":3,"Packages":[]}']) {
    assert.throws(()=>editor.read(text));
  }
  assert.throws(()=>parse({...tools,Custom:'metadata'}));
  assert.throws(()=>parse(app('Test',{...windows,ExtraField:false})));
  assert.throws(()=>parse(...Array(501).fill(tools)),/500/);
  assert.throws(()=>parse(...Array.from({length:334},(_,i)=>app('Tools'+i,...['x64','arm64','any']
    .map(a=>variant(a,i+'/'+a+'/manifest.json'))))),/1,000/);
});
