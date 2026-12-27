const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const files=['site/builders/apps.js','site/builders/core.js','site/builders/scopes.js','site/builders/components.js','site/builders/project-model.js','site/builder/workspace-code.js'];
const context=vm.createContext({console,URL,TextEncoder,TextDecoder,Date});
for(const f of files)vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),context,{filename:f});
const evaluate=s=>vm.runInContext(s,context);
vm.runInContext(fs.readFileSync(path.join(root,'site/builder/project-file.js'),'utf8'),context)
const {C,D,B,S,W,P,APPS}=evaluate('({C:BuilderCore,D:Deployment,B:BuilderComponents,S:BuilderScopes,W:WorkspaceCode,P:DeploymentProject,APPS})');
const save=p=>P.serialize(p,'Test deployment'),load=p=>P.open(save(p)).project;
function roundTrip(p){
 const before=W.build(p),after=W.build(load(p));
 assert.equal(before.issues.length,0,JSON.stringify(before.issues));
 assert.equal(after.issues.length,0,JSON.stringify(after.issues));
 assert(before.code&&after.code);
 assert.equal(after.code,before.code);
}
test('restores the module, applications and their options, Windows settings and updates in script order',()=>{
 const parts={updates:{drivers:true,driverClassMode:'exclude',driverClasses:'Firmware',scanOnly:true},
  apps:S.appState({selected:['Microsoft365Apps','7Zip','MicrosoftTeams','GoogleChromeEnterprise','MozillaFirefoxEnterprise'],
    officeLanguages:['en-us','nl-nl'],officeChannel:'MonthlyEnterprise',appOptions:{MicrosoftTeams:{addin:false}}}),
  services:{services:[{name:'W32Time',startup:'AutomaticDelayedStart',state:'',timeout:30}]},
  variables:{variables:[{action:'Set',name:'DEPLOYMENT',value:'Example',expand:false}],appendPath:''},
  path:{appendPath:'C:\\Tools'},
  registry:{registry:[{path:'HKLM:\\SOFTWARE\\Example',name:'Region',type:'String',value:'NL',view:'Registry64'}]}};
 for(const preset of C.registryPresets)parts[preset.id]={registry:[{...preset.row,value:'1'}]};
 for(const base of [{final:'Reboot',logDirectory:'C:\\Deployment\\Logs',windowsPath:'D:\\'},{moduleSource:'local',modulePath:'Files\\OSDStage\\OSDStage.psd1'}]){
  roundTrip({base,parts});
  const code=W.build(load({base,parts})).code;
  assert.match(code.split('\r\n').filter(line=>/^    Add-OSDStage/.test(line)).at(-1),/^    Add-OSDStageWindowsUpdate\b/);
 }
});
test('all supported built-in apps can reopen with their defaults',()=>{
 for(const {Id} of APPS){
  const apps=S.appState({selected:[Id]});
  if(!S.validateApps(apps,APPS,'x64').length)roundTrip({base:{},parts:{apps}});
 }
});
test('interleaved folder and file operations retain their relative order',()=>{
 const op=(action,path,content='')=>({action,path,source:'',content,encoding:'UTF8',force:false,recurse:false});
 const parts=D.normalizeParts({filesystem:{fileOperations:[
  op('CreateFolder','C:\\Test'),op('Content','C:\\Test\\Note.txt','Local file'),op('CreateFolder','C:\\Test\\More')]}});
 roundTrip({base:{},parts});
 const data=JSON.parse(save({base:{},parts}));
 for(const c of data.components)c.settings.fileOperations[0].order=0;
 assert.throws(()=>P.open(JSON.stringify(data)),/operation order/);
});
test('Wi-Fi passphrase, catalog credentials and data, unselected app options and consent never travel with the project',()=>{
 const catalog='https://example.test/catalog.json?sig=PRIVATE',base={catalog,source:'both'},
 parts={wifi:{wifiMode:'settings',wifiSSID:'Fixture',wifiSecurity:'WPA2Personal',wifiPasswordMode:'inline',wifiPassword:'PRIVATE-123'},
  apps:S.appState({catalog,source:'both',selected:['7Zip'],appOptions:{CiscoWebex:{email:'PRIVATE'}},
   repoSelected:['MyApp'],repoItems:[{id:'MyApp',type:'App',name:'PRIVATE',status:'ready'}]}),
  wallpaper:{repositoryIds:'NewImage',allowRegistryFallback:true},fonts:{repositoryIds:'SomeFont'}};
 const text=save({base,parts});
 assert.doesNotMatch(text,/PRIVATE|wifiPassword"|allowRegistryFallback|https:|repoItems|CiscoWebex/);
 const {project,notes}=P.open(text);
 assert(project.reconnectCatalog);
 assert.equal(project.base.catalog,'');
 assert.equal(project.parts.apps.repoSelected[0],'MyApp');
 assert.equal(project.parts.wallpaper.allowRegistryFallback,false);
 assert(!project.parts.wifi.wifiPassword);
 assert.equal(notes.length,3);
 assert(B.validate('wifi',project.parts.wifi).length);
 assert(P.open(save(project)).project.reconnectCatalog);
});
test('upgrades the earlier project schema and preserves explicit choices',()=>{
 const data={format:'OSDStageProject',schemaVersion:1,name:'Earlier',foundation:{moduleVersion:'1.1.0',finalAction:'Shutdown'},components:[
  {id:'7Zip',settings:{architecture:'x64'}},{id:'MicrosoftTeams',settings:{architecture:'x64',meetingAddin:false}},
  {id:'WindowsSSO',settings:{enabled:false}},{id:'FastStartup',settings:{enabled:true}},
  {id:'WindowsUpdate',settings:{includeDrivers:true,scanOnly:false,timeoutMinutes:30}}]};
 const {project,notes}=P.open(JSON.stringify(data));
 assert(notes[0].includes('format 2'));
 assert.equal(project.base.final,'Shutdown');
 assert.equal(project.parts['windows-sso'].registry[0].value,'0');
 assert.equal(project.parts.apps.appOptions.MicrosoftTeams.addin,false);
 assert.equal(project.parts.updates.drivers,true);
 assert.equal(JSON.parse(save(project)).schemaVersion,2);
 roundTrip(project);
});
test('refuses wrong formats, duplicate fields, invalid types and unknown settings rather than discarding them',()=>{
 const snapshot=save({base:{},parts:{apps:S.appState({selected:['7Zip']}),updates:{scanOnly:true}}});
 for(const input of ['& { Get-Date }','{}','{"Packages":[]}',snapshot.replace('"name":','"na\\u006de":"dup","name":'),
   snapshot.replace('"name":','"__proto__":{},"name":'),' '.repeat(P.maxBytes+1)])assert.throws(()=>P.open(input));
 for(const change of [
  data=>data.schemaVersion=3,data=>data.foundation.moduleSource='unrecognized',data=>data.foundation.catalog='https://example.test/',
  data=>data.components[1].settings.updates=false,data=>data.components[1].settings.scanOnly='no',
  data=>data.components[0].settings.appOptions['7Zip'].architecture='typo',data=>data.components.push(data.components[0]),
  data=>data.components[0].settings.selected=['Missing'],data=>data.components[0].settings.script='Get-Date',
  data=>data.components[1].id='toString',data=>data.components[0].settings.repoSelected=['NewApp']
 ]){
  const data=JSON.parse(snapshot);change(data);
  assert.throws(()=>P.open(JSON.stringify(data)),undefined,String(change));
 }
});

const earlierProject=fs.readFileSync(path.join(__dirname,'fixtures','legacy-runtime.osdstage.json'),'utf8');
const runtime='DotNetStandaloneRuntime';
function setDate(iso){
 context.Date=class extends Date { constructor(...args){super(...(args.length?args:[iso]));} };
}
test('support dates are rechecked on open and only an explicit edit changes the saved channel',t=>{
 t.after(()=>{context.Date=Date;});
 setDate('2026-10-10T12:00:00Z');
 const {project}=P.open(earlierProject);
 assert.equal(W.build(project).issues.length,0);
 assert.equal(P.review(project).filter(item=>item.problem).length,0);
 const file=save(project);
 setDate('2026-12-27T12:00:00Z');
 const reopened=P.open(file).project;
 assert.equal(P.review(reopened).length,5);
 assert.equal(P.review(reopened).filter(item=>item.problem).length,1);
 assert.equal(P.review(reopened).find(item=>item.problem).version,'8.0');
 assert.equal(W.build(reopened).code,'');
 assert.deepEqual(JSON.parse(save(reopened)).components,JSON.parse(file).components);
 reopened.parts.apps.appOptions[runtime].channel='10.0';
 assert.equal(P.review(reopened).filter(item=>item.problem).length,0);
 roundTrip(reopened);
});
test('multiple recoverable choices stay blocked until the last conflict is resolved',t=>{
 t.after(()=>{context.Date=Date;});
 setDate('2026-12-27T12:00:00Z');
 const data=JSON.parse(earlierProject),settings=data.components[0].settings;
 settings.appOptions[runtime].channel='8.0+10.0';
 settings.officeRemoveMsi=true;
 settings.appOptions['7Zip'].architecture='arm64';
 const project=load(P.open(JSON.stringify(data)).project),apps=project.parts.apps;
 assert.equal(apps.appOptions[runtime].channel,'8.0+10.0');
 assert.equal(apps.officeRemoveMsi,true);
 assert.equal(apps.appOptions['7Zip'].architecture,'arm64');
 for(const [left,edit] of [
   [3,()=>apps.appOptions[runtime].channel='10.0'],
   [2,()=>apps.officeRemoveMsi=false],
   [1,()=>apps.appOptions['7Zip'].architecture='x64']
 ]){
   assert.equal(P.review(project).filter(item=>item.problem).length,left);
   assert.equal(W.build(project).code,'');
   edit();
 }
 roundTrip(project);
});
test('a known retired built-in remains removable and its options still require validation',t=>{
 const index=APPS.findIndex(app=>app.Id==='7Zip'),[app]=APPS.splice(index,1);
 t.after(()=>APPS.splice(index,0,app));
 const data=JSON.parse(earlierProject),apps=data.components[0].settings;
 apps.appOptions[runtime].channel='10.0';
 const project=load(P.open(JSON.stringify(data)).project);
 assert.equal(P.review(project).find(item=>item.id==='7Zip').fix,'remove');
 assert.equal(W.build(project).code,'');
 apps.appOptions['7Zip'].architecture='bad';
 assert.throws(()=>P.open(JSON.stringify(data)));
});
test('unsupported taskbar policy preserves validated pins and explicit module pins stay unchanged',()=>{
 const taskbar={taskbarPinMode:'Enforced',taskbarPins:[{kind:'desktopAppId',value:'Example'}]};
 const project=load({parts:{taskbar,updates:{drivers:true,driverClasses:'Firmware',driverClassMode:'exclude'}},
   base:{moduleVersion:'1.0.0'}});
 assert.equal(P.review(project).find(item=>item.type==='taskbar').fix,'pins');
 assert.equal(P.review(project).find(item=>item.type==='updates').fix,'foundation');
 assert.equal(project.base.moduleVersion,'1.0.0');
 assert.equal(project.parts.taskbar.taskbarPinMode,'Enforced');
 assert.equal(W.build(project).code,'');
 project.base.moduleVersion='current';
 assert.equal(W.build(project).code,'');
 project.parts.taskbar.taskbarPinMode='Initial';
 assert.match(W.build(project).code,/desktopAppId = 'Example'/);
 roundTrip(project);
 assert.throws(()=>save({parts:{taskbar:{...taskbar,taskbarPinMode:'Invalid'}}}));
 assert.throws(()=>save({parts:{taskbar:{...taskbar,taskbarPins:[{kind:'bad',value:'Example'}]}}}));
});
test('a recognized conflict cannot conceal malformed settings or unrecognized components',()=>{
 for(const change of [
  ...['','8','99.0','8.0+8.0','8.0+99.0','8.0+',8,null].map(value=>s=>s.appOptions[runtime].channel=value),
  s=>s.appOptions[runtime].architecture='invalid',s=>s.appOptions['7Zip'].architecture='invalid',
  s=>s.officeLanguages=['not-a-language'],s=>s.officeRemoveMsi='true',
  s=>s.appOptions[runtime].extra=true,s=>{s.selected.push('NotAnApp');s.appOptions.NotAnApp={};},
  s=>{s.selected.push('DotNetRuntime');s.appOptions.DotNetRuntime={architecture:'x64'};}
 ]){
  const data=JSON.parse(earlierProject);
  change(data.components[0].settings);
  assert.throws(()=>P.open(JSON.stringify(data)),undefined,String(change));
 }
});
