/* All-user shortcuts. URL parsing is local. The Builder never visits the target. */
const ShortcutSettings=(()=>{
 'use strict';
 const empty=()=>({
  name:'',location:'Desktop',target:'',arguments:'',workingDirectory:'',description:'',
  windowStyle:'Normal',iconSource:'Automatic',iconPath:'',iconIndex:0
 });
 const keys=Object.keys(empty());
 const fileKeys=['arguments','workingDirectory','description','windowStyle'];
 const locations=[['Desktop','Desktop'],['StartMenu','Start menu']];
 const styles=[['Normal','Normal'],['Minimized','Minimized'],['Maximized','Maximized']];
 const sources=[['Automatic','Website favicon (automatic)'],['Custom','Custom icon'],['Windows','Default browser icon']];
 const object=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
 const match=(choices,value)=>choices.some(([key])=>key===value);
 const isWeb=target=>/^https?:/i.test(target);
 const multiIcon=path=>/\.(?:exe|dll)$/i.test(path);
 const unsafe=/[\x00-\x1f\x7f-\x9f\u2028\u2029\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u;
 const reserved=/^(?:con|aux|nul|prn|conin\$|conout\$|com[1-9¹²³]|lpt[1-9¹²³]) *(?:\.|$)/i;
 const validPart=v=>v.length>0&&v.length<=255&&!/[<>:"/\\|?*]|[. ]$/.test(v)&&!reserved.test(v);
 const sharedRoot=/^(?:[a-z]:|%(?:ProgramFiles(?:\(x86\))?|ProgramW6432|PUBLIC|ProgramData|SystemRoot|windir|SystemDrive)%)\\/i;

 function validPath(path,localOnly=false){
  if(!path||path!==path.trim())return false;
  const root=path.match(sharedRoot);
  if(!root&&(localOnly||!path.startsWith('\\\\')))return false;
  const subpath=path.slice(root?root[0].length:2);
  if(!subpath)return !!root;
  const parts=subpath.replace(/\\$/,'').split('\\');
  if(!root&&(parts.length<2||!/^[-a-z0-9._]+$/i.test(parts[0])||parts[0].startsWith('.')||parts[0].includes('..')))return false;
  return !subpath.includes('%')&&parts.every(validPart);
 }
 function validUrl(value){
  const host=/^https?:\/\/([^/?#]+)/i.exec(value);
  if(!host||/[\s\\<>"]|%(?![0-9a-f]{2})/i.test(value)||/[@%]|:$/.test(host[1]))return false;
  try{
   const url=new URL(value);
   return !!url.hostname&&!url.username&&!url.password&&!url.hostname.startsWith('.')&&!url.hostname.includes('..');
  }catch{return false;}
 }
 function validRow(row){
  return object(row)&&Object.keys(row).length===keys.length&&keys.every(k=>
   Object.prototype.hasOwnProperty.call(row,k)&&(k==='iconIndex'?typeof row[k]==='number':
    typeof row[k]==='string'&&row[k].length<=32767&&!unsafe.test(row[k])));
 }
 function validate(s){
  if(!object(s)||Object.keys(s).length!==1||!Array.isArray(s.shortcuts)||!s.shortcuts.length)
   return ['Add at least one shortcut.'];
  const errors=[],seen=new Set();
  for(const [i,r] of s.shortcuts.entries()){
   const issue=msg=>errors.push('Shortcut '+(i+1)+': '+msg);
   if(!validRow(r)){issue('Use the supported shortcut fields and single-line text.');continue;}
   if(!match(locations,r.location))issue('Select Desktop or Start menu.');
   if(!validPart(r.name)||r.name.length>251||r.name!==r.name.trim()||/\.(?:lnk|url)$/i.test(r.name))
    issue('Enter a valid Windows name without a path, .lnk or .url.');
   else{
    const id=r.location+'|'+r.name.toUpperCase();
    if(seen.has(id))issue('Choose a different name for this location.');
    seen.add(id);
   }
   if(isWeb(r.target)){
    if(!validUrl(r.target))issue('Enter a complete HTTP or HTTPS URL without embedded credentials.');
    if(r.arguments||r.workingDirectory||r.description||r.windowStyle!=='Normal')
     issue('Arguments, working directory, description and window style only apply to file and folder shortcuts.');
    if(!match(sources,r.iconSource))issue('Select a website icon source.');
    else if(r.iconSource==='Custom'&&!r.iconPath)issue('Enter a path for the custom icon.');
    else if(r.iconSource!=='Custom'&&r.iconPath)issue('Select Custom icon to specify an icon path.');
   }else{
    if(!validPath(r.target)||/^[a-z]:\\$/i.test(r.target)||/\.(?:exe|com|bat|cmd|msi)\s+[-/]/i.test(r.target))
     issue('Enter an absolute Windows path, a UNC path or a full HTTP or HTTPS URL. Keep arguments separate.');
    if(r.workingDirectory&&!validPath(r.workingDirectory))issue('Enter an absolute working directory.');
    if(!match(styles,r.windowStyle))issue('Select Normal, Minimized or Maximized.');
    if(r.iconSource!=='Automatic')issue('Website icon sources only apply to URLs.');
   }
   if(r.iconPath&&(!validPath(r.iconPath,true)||!/\.(?:ico|exe|dll)$/i.test(r.iconPath)))
    issue('Use a local .ico, .exe or .dll file for the icon.');
   if(!Number.isInteger(r.iconIndex)||r.iconIndex<0||r.iconIndex>2147483647)
    issue('Enter an icon index between 0 and 2147483647.');
   else if(r.iconIndex!==0&&!multiIcon(r.iconPath))issue('Only EXE and DLL icons support a nonzero index.');
  }
  return errors;
 }
 function commands(s){
  if(validate(s).length)return [];
  return s.shortcuts.map(r=>{
   const params={Name:r.name,TargetPath:r.target,Location:r.location};
   if(isWeb(r.target))params.IconSource=r.iconSource==='Automatic'?'Favicon':r.iconSource;
   else{
    if(r.arguments)params.Arguments=r.arguments;
    if(r.workingDirectory)params.WorkingDirectory=r.workingDirectory;
    if(r.description)params.Description=r.description;
    params.WindowStyle=r.windowStyle;
   }
   if(r.iconPath){params.IconPath=r.iconPath;params.IconIndex=r.iconIndex;}
   return {name:'Add-OSDStageShortcut',params,dest:true};
  });
 }
 function detail(s){
  const rows=Array.isArray(s?.shortcuts)?s.shortcuts:[];
  const text=locations.map(([key,label])=>{
   const count=rows.filter(r=>r?.location===key).length;
   return count?label+' ('+count+')':'';
  }).filter(Boolean);
  return text.length?text.join(' · ')+' · All users':'All users';
 }

 const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function rowForm(r,i,removable){
  const prefix='shortcut-'+i+'-';
  const web=isWeb(r.target),withIcon=!web||r.iconSource==='Custom';
  function field(key,label,placeholder,hint='',choices=null){
   const id=prefix+key;
   const help=hint&&typeof FoundationHelp!=='undefined'?FoundationHelp.control(label,id,hint):'';
   const required=['name','target','location'].includes(key)||(key==='iconPath'&&web&&withIcon);
   const attrs=' id="'+id+'"'+(required?' required':'');
   const control=choices?'<select'+attrs+'>'+choices.map(([value,name])=>
    '<option value="'+esc(value)+'"'+(r[key]===value?' selected':'')+'>'+esc(name)+'</option>').join('')+'</select>':
    '<input'+attrs+(key==='iconIndex'?' type="number" min="0" max="2147483647" step="1"'+(multiIcon(r.iconPath)?'':' disabled'):' type="text"')+
    ' autocomplete="off" placeholder="'+esc(placeholder)+'" value="'+esc(r[key])+'">';
   return '<div class="field component-help-field"><div class="component-list-label"><label for="'+id+'">'+esc(label)+'</label>'+help+'</div>'+control+'</div>';
  }
  const group=(id,visible,html)=>'<div id="'+prefix+id+'"'+(visible?'':' hidden')+'>'+html+'</div>';
  return '<section class="registry-entry"><div class="registry-entry-heading"><strong>Shortcut '+(i+1)+'<span id="'+prefix+'kind" aria-live="polite"></span></strong><div class="component-row-actions">'+
   (removable?'<button type="button" class="registry-remove" id="'+prefix+'remove" aria-label="Remove shortcut '+(i+1)+'">Remove</button>':'')+'</div></div>'+
   '<div class="fields">'+field('name','Name','Company portal','Enter a name without an extension. Windows uses .url for websites and .lnk for files and folders.')+
   field('location','Location','','The desktop and Start menu are shared by all users. Start menu shortcuts appear in the list of programs and are not pinned.',locations)+'</div>'+
   field('target','Target','C:\\Tools\\App.exe or https://intranet.example.com/','Use a full path, a UNC share or a shared variable such as %ProgramFiles%. HTTP and HTTPS shortcuts open in the default browser.')+
   group('file',!web,field('arguments','Arguments','--example','Enter program arguments separately from the target path.')+
    field('workingDirectory','Working directory','%PUBLIC%\\Documents','Use a directory that exists on the destination computer.')+
    '<div class="fields">'+field('description','Description','Open the company portal')+
    field('windowStyle','Window style','','',styles)+'</div>')+
   group('web',web,field('iconSource','Icon source','','Automatic asks the destination computer to retrieve the website icon during deployment. If offline or unavailable, the browser icon is used. Custom and default browser icons require no website request.',sources))+
   group('icons',withIcon,'<div class="fields">'+field('iconPath','Icon path','%SystemRoot%\\System32\\shell32.dll','Use a local .ico, .exe or .dll file readable by all users. A custom icon requires a path.')+
    field('iconIndex','Icon index','0','Icons in an EXE or DLL are numbered from zero. ICO files always use zero.')+'</div>')+
   '</section>';
 }
 function form(s){
  const rows=Array.isArray(s?.shortcuts)?s.shortcuts:[];
  return rows.map((r,i)=>rowForm(validRow(r)?r:empty(),i,rows.length>1)).join('')+
   '<button type="button" class="project-action registry-add" id="shortcut-add">+ Add shortcut</button>';
 }

 // Keep inactive edits out of both the project file and PowerShell. A user can
 // switch back while editing without losing the previous file or icon settings.
 const drafts=new WeakMap();
 function mount(root,s,render,updateOutput){
  const focus=i=>root.querySelector('#shortcut-'+i+'-name')?.focus();
  s.shortcuts.forEach((r,i)=>{
   if(!object(r))return;
   const el=key=>root.querySelector('#shortcut-'+i+'-'+key);
   const draft=drafts.get(r)||{file:empty(),web:empty()};
   drafts.set(r,draft);
   function display(){
    const web=isWeb(r.target),withIcon=!web||r.iconSource==='Custom';
    for(const [group,show] of [['file',!web],['web',web],['icons',withIcon]]){
     el(group).hidden=!show;
     for(const node of el(group).querySelectorAll('input,select'))node.disabled=!show;
    }
    el('kind').textContent=web?' · Website (.url)':r.target?' · File or folder (.lnk)':'';
    el('iconPath').required=web&&withIcon;
    el('iconIndex').disabled=!withIcon||!multiIcon(r.iconPath);
   }
   function restore(key,value){
    r[key]=value;
    el(key).value=value;
   }
   function change(key){
    const wasWeb=isWeb(r.target),wasCustom=r.iconSource==='Custom';
    const input=el(key);
    r[key]=key==='iconIndex'?(input.validity.badInput?NaN:Number(input.value)):input.value;
    if(key==='target'&&wasWeb!==isWeb(r.target)){
     const old=wasWeb?draft.web:draft.file,next=wasWeb?draft.file:draft.web;
     for(const k of [...fileKeys,'iconSource','iconPath','iconIndex']){
      old[k]=r[k];
      restore(k,next[k]);
     }
    }
    if(key==='iconSource'){
     if(wasCustom){draft.iconPath=r.iconPath;draft.iconIndex=r.iconIndex;}
     const custom=r.iconSource==='Custom';
     restore('iconPath',custom?draft.iconPath??'':'');
     restore('iconIndex',custom?draft.iconIndex??0:0);
    }
    if(key==='iconPath'&&!multiIcon(r.iconPath))restore('iconIndex',0);
    if(['target','iconSource','iconPath'].includes(key))display();
    updateOutput();
   }
   for(const key of keys){
    const input=el(key);
    input.addEventListener(input.tagName==='SELECT'?'change':'input',()=>change(key));
   }
   el('remove')?.addEventListener('click',()=>{
    s.shortcuts.splice(i,1);
    render();
    focus(Math.min(i,s.shortcuts.length-1));
   });
   display();
  });
  root.querySelector('#shortcut-add').addEventListener('click',()=>{
   s.shortcuts.push(empty());
   render();
   focus(s.shortcuts.length-1);
  });
 }
 return {shortcuts:{
  title:'Shortcuts',builderId:'Shortcuts',icon:'shortcuts',
  description:'Create desktop or Start menu shortcuts for all users.',
  defaults:{shortcuts:[empty()]},validate,commands,detail,form,mount
 }};
})();
