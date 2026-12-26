/* Local authoring only. Use the same index checks as the Deployment Builder,
   without reading manifests or treating an index as verified package metadata. */
(() => {
  'use strict';
  const R = typeof WorkspaceRepository === 'undefined' ? require('../builder/repository-engine.js') : WorkspaceRepository;
  const reserved = ['Microsoft365Apps','MicrosoftTeams','Teams','AdobeAcrobatUnified','GoogleChromeEnterprise','MozillaFirefoxEnterprise','CiscoWebex','VisualCRedist','DotNetRuntime','VisualStudioCode','7Zip','ZoomWorkplace','WindowsInboxCleanup'];
  const architectures = ['x64','arm64','any'];
  const limit = 5 * 1024 * 1024;
  const device = /^(?:con|prn|aux|nul|com[0-9]|lpt[0-9])(?:\.|$)/i;
  const safeName = value => typeof value === 'string' && /^[a-z0-9][a-z0-9._-]{0,179}$/i.test(value)
    && !value.includes('..') && !value.endsWith('.') && !device.test(value);
  function check(ok, message) {
    if (!ok) throw Error(message);
  }
  function shape(value, allowed) {
    check(value && typeof value === 'object' && !Array.isArray(value), 'Expected a catalog object.');
    check(Object.keys(value).every(k => allowed.includes(k)), 'Unsupported catalog fields. Nothing was changed.');
  }
  function standard(id, version, arch) {
    check(safeName(id), 'Enter a valid package ID. Use letters, numbers, dots, underscores and hyphens.');
    check(safeName(version), 'Enter a valid folder name for the version, such as 1.2.0.');
    return 'Packages/' + id + '/' + version + '/' + arch + '/manifest.json';
  }
  function validatePath(path) {
    const reason = 'Use a relative JSON file path or HTTPS URL without credentials, query parameters or fragments.';
    check(typeof path === 'string' && path && path === path.trim() && !/[\u0000-\u001f\u007f?#]/.test(path), reason);
    const normal = path.replaceAll('\\','/');
    const full = /^https:\/\//i.test(normal);
    check(!normal.startsWith('/') && (full || !/^[^/]*:/.test(normal)), reason);
    if (full) {
      check(/^https:\/\/[^/\\@ ]+\//i.test(path), reason);
      try { R.url(path); } catch { throw Error(reason); }
    }
    const relative = full ? normal.slice(normal.indexOf('/',8) + 1) : normal.replace(/^\.\//,'');
    for (const segment of relative.split('/')) {
      let text;
      try { text = decodeURIComponent(segment); } catch { throw Error(reason); }
      check(text && !/[. ]$/.test(text) && !/[<>:"/\\|?*\u0000-\u001f\u007f]/.test(text)
        && !/%[a-f0-9]{2}/i.test(text) && !device.test(text), reason);
    }
    check(/\.json$/i.test(relative), reason);
  }
  function validate(data) {
    shape(data,['SchemaVersion','GeneratedAt','Packages']);
    check([2,'2'].includes(data.SchemaVersion) && Array.isArray(data.Packages), 'Choose a schema 2 catalog.json with a Packages array.');
    check(data.GeneratedAt === undefined || typeof data.GeneratedAt === 'string', 'Invalid GeneratedAt timestamp.');
    check(data.Packages.length <= 500, 'The Builder supports up to 500 packages.');
    for (const pkg of data.Packages) {
      shape(pkg,['Id','Aliases','Architectures']);
      check(safeName(pkg.Id), 'Enter a valid package ID. Use letters, numbers, dots, underscores and hyphens.');
      check(pkg.Aliases === undefined || (Array.isArray(pkg.Aliases) && pkg.Aliases.every(safeName)),
        'Use valid package IDs as aliases. Separate aliases with commas.');
      check(Array.isArray(pkg.Architectures) && pkg.Architectures.length && pkg.Architectures.length <= 3,
        'Include one to three architecture variants per package.');
      for (const variant of pkg.Architectures) {
        shape(variant,['Architecture','Manifest']);
        check(typeof variant.Architecture === 'string' && architectures.includes(variant.Architecture.toLowerCase()),
          'Choose x64, arm64 or any as the architecture.');
        validatePath(variant.Manifest);
      }
    }
    const rows = R.index(data,'https://repository.invalid/catalog.json',reserved);
    const error = rows.find(R.hasError);
    if (error) throw Error(error.id + ' — ' + error.findings[0].message);
    return data.Packages;
  }
  function read(text) {
    const raw = text.replace(/^\uFEFF/, '');
    let data;
    try { data = JSON.parse(raw); } catch { throw Error('Choose a valid UTF-8 JSON file.'); }
    // JSON.parse keeps only the final duplicate key. Reject ambiguous input.
    const scopes = [];
    for (const m of raw.matchAll(/"(?:\\.|[^"\\])*"\s*:?|[{}[\]]/g)) {
      const token = m[0];
      if (token === '{' || token === '[') {
        check(scopes.length < 8, 'Too many nested objects in the catalog.');
        scopes.push(new Set());
      } else if (token === '}' || token === ']') scopes.pop();
      else if (token.endsWith(':')) {
        const key = JSON.parse(token.slice(0,-1));
        check(!scopes.at(-1).has(key), 'The catalog contains duplicate JSON keys.');
        scopes.at(-1).add(key);
      }
    }
    return validate(data);
  }
  function serialize(entries) {
    const data = {SchemaVersion:2,GeneratedAt:new Date().toISOString(),Packages:entries};
    validate(data);
    const json = JSON.stringify(data,null,2) + '\n';
    check(new TextEncoder().encode(json).length <= limit,'The resulting catalog exceeds the 5 MiB browser limit.');
    return json;
  }
  if (typeof module !== 'undefined') {
    module.exports = {read,serialize,standard,reserved};
    return;
  }

  const $ = id => document.getElementById(id);
  const variants = () => [...$('variants').children];
  const count = (n,word) => n + ' ' + word + (n === 1 ? '' : 's');
  function message(id,text = '') {
    const box = $(id);
    box.hidden = !text;
    box.textContent = text;
    if (text && box.getAttribute('role') === 'alert') box.focus();
  }
  function confirmChange(title,text,action,onAccept) {
    const dialog = $('catalog-confirm');
    $('confirm-title').textContent = title;
    $('confirm-text').textContent = text;
    $('confirm-accept').textContent = action;
    dialog.returnValue = '';
    dialog.onclose = () => { if (dialog.returnValue === 'accept') onAccept(); };
    dialog.showModal();
  }
  let entries = [], json = serialize([]), editing = -1, openRequest = 0;
  function refreshDraft() {
    const blocks = variants();
    const selected = blocks.map(el => el.querySelector('.arch').value);
    const dirty = editing >= 0 || blocks.length > 1 || $('package-id').value || $('aliases').value
      || selected[0] !== 'x64' || blocks.some(el => !el.querySelector('.path-field').hidden || el.querySelector('.version').value);
    const id = $('package-id').value.trim();
    for (const [i,el] of blocks.entries()) {
      const arch = selected[i], version = el.querySelector('.version').value.trim();
      const custom = !el.querySelector('.path-field').hidden;
      el.querySelector('legend').textContent = 'Variant ' + (i + 1);
      for (const option of el.querySelectorAll('.arch option')) {
        option.disabled = option.value !== arch && selected.includes(option.value);
      }
      el.querySelector('.remove-variant').hidden = blocks.length === 1;
      el.querySelector('.version-field').hidden = custom;
      el.querySelector('.version').disabled = custom;
      el.querySelector('.toggle-path').textContent = custom ? 'Use standard path' : 'Use custom path';
      const path = el.querySelector('.path-preview');
      path.hidden = custom;
      path.textContent = 'Packages/' + (id || '<ID>') + '/' + (version || '<Version>') + '/' + arch + '/manifest.json';
    }
    $('add-variant').disabled = selected.length === architectures.length;
    $('cancel').hidden = !dirty;
    $('download').disabled = !!dirty || !entries.length;
    $('draft').hidden = !dirty;
    for (const button of $('entries').querySelectorAll('button')) button.disabled = !!dirty;
  }
  function appendVariant(variant) {
    const el = $('variant').content.firstElementChild.cloneNode(true);
    const used = variants().map(v => v.querySelector('.arch').value);
    const arch = variant ? variant.Architecture.toLowerCase() : architectures.find(a => !used.includes(a));
    el.querySelector('.arch').value = arch;
    const version = el.querySelector('.version'), custom = el.querySelector('.path');
    if (variant) {
      const parts = variant.Manifest.split('/');
      if (parts.length === 5 && safeName(parts[2]) && variant.Manifest === standard($('package-id').value,parts[2],arch)) {
        version.value = parts[2];
      } else {
        el.querySelector('.path-field').hidden = false;
        custom.value = variant.Manifest;
      }
    }
    el.querySelector('.toggle-path').onclick = () => {
      const field = el.querySelector('.path-field');
      if (field.hidden && !custom.value && version.value && $('package-id').value) custom.value = el.querySelector('.path-preview').textContent;
      field.hidden = !field.hidden;
      refreshDraft();
      (field.hidden ? version : custom).focus();
    };
    el.querySelector('.remove-variant').onclick = () => {
      el.remove();
      refreshDraft();
      $('add-variant').focus();
    };
    $('variants').append(el);
  }
  function edit(i = -1) {
    editing = i;
    const pkg = entries[i];
    $('editor-title').textContent = pkg ? 'Edit package' : 'Add a package';
    $('apply').textContent = pkg ? 'Apply changes' : 'Add package';
    $('package-id').value = pkg ? pkg.Id : '';
    $('aliases').value = pkg?.Aliases?.join(', ') || '';
    $('variants').replaceChildren();
    if (pkg) pkg.Architectures.forEach(appendVariant);
    else appendVariant();
    message('form-error');
    message('catalog-status');
    refreshDraft();
  }
  function draft() {
    const Id = $('package-id').value.trim(), aliases = $('aliases').value.trim();
    const Architectures = variants().map(el => {
      const Architecture = el.querySelector('.arch').value;
      const Manifest = el.querySelector('.path-field').hidden
        ? standard(Id,el.querySelector('.version').value.trim(),Architecture)
        : el.querySelector('.path').value.trim();
      return {Architecture,Manifest};
    });
    const pkg = {Id,Architectures};
    if (aliases) pkg.Aliases = aliases.split(',').map(a => a.trim());
    return pkg;
  }
  function renderEntries() {
    const search = $('filter').value.toLowerCase().trim();
    const list = $('entries');
    list.replaceChildren();
    for (const [i,pkg] of entries.entries()) {
      if (search && ![pkg.Id,...(pkg.Aliases || [])].some(k => k.toLowerCase().includes(search))) continue;
      const item = document.createElement('div');
      item.setAttribute('role','listitem');
      const info = document.createElement('div');
      const title = document.createElement('strong');
      title.textContent = pkg.Id;
      const details = document.createElement('p');
      details.textContent = pkg.Architectures.map(v => v.Architecture).join(' · ')
        + (pkg.Aliases?.length ? ' — ' + pkg.Aliases.join(', ') : '');
      info.append(title,details);
      item.append(info);
      for (const action of ['Edit','Remove']) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = action;
        button.setAttribute('aria-label',action + ' ' + pkg.Id);
        button.onclick = () => {
          if (action === 'Edit') {
            edit(i);
            $('package-id').focus();
          } else {
            confirmChange('Remove ' + pkg.Id + '?','This removes the entry and all its variants from this index. Package files remain untouched.','Remove', () => {
              replace(entries.filter((_,j) => i !== j),'Removed ' + pkg.Id + '.');
              $('package-id').focus();
            });
          }
        };
        item.append(button);
      }
      list.append(item);
    }
    if (!list.children.length && search) list.textContent = 'No matching packages.';
    refreshDraft();
  }
  function replace(next,notice) {
    const text = serialize(next);
    entries = next;
    json = text;
    message('file-error');
    $('catalog-json').textContent = json;
    $('total').textContent = count(entries.length,'package') + ' · ' + count(entries.reduce((n,p) => n + p.Architectures.length,0),'variant');
    $('catalog-empty').hidden = !!entries.length;
    $('entries').hidden = !entries.length;
    $('filter').value = '';
    $('filter-field').hidden = entries.length < 6;
    edit();
    renderEntries();
    message('catalog-status',notice);
  }
  $('package-editor').oninput = () => {
    message('form-error');
    message('catalog-status');
    refreshDraft();
  };
  $('add-variant').onclick = () => {
    appendVariant();
    refreshDraft();
    variants().at(-1).querySelector('.arch').focus();
  };
  $('cancel').onclick = () => { edit(); $('package-id').focus(); };
  $('package-editor').onsubmit = event => {
    event.preventDefault();
    try {
      const next = entries.slice(), pkg = draft();
      if (editing >= 0) next[editing] = pkg;
      else next.push(pkg);
      replace(next,(editing >= 0 ? 'Updated ' : 'Added ') + pkg.Id + '.');
      $('package-id').focus();
    } catch (e) { message('form-error',e.message); }
  };
  $('filter').oninput = renderEntries;
  $('new-catalog').onclick = () => {
    ++openRequest;
    if (entries.length || !$('cancel').hidden) {
      confirmChange('Start a new catalog?','This clears your entries and any pending changes. Download your catalog first to keep a copy.','New catalog', () => replace([],'Started a new catalog.'));
    } else replace([],'Started a new catalog.');
  };
  $('open-catalog').onclick = () => $('catalog-file').click();
  $('catalog-file').onchange = async event => {
    const file = event.target.files[0], request = ++openRequest;
    event.target.value = '';
    if (!file) return;
    try {
      check(file.size <= limit,'Choose a catalog of up to 5 MiB.');
      const text = await file.text();
      if (request !== openRequest) return;
      const next = read(text);
      serialize(next);
      const load = () => replace(next,'Opened ' + count(next.length,'package') + '.');
      if (entries.length || !$('cancel').hidden) {
        confirmChange('Replace current catalog?', 'This file contains ' + count(next.length,'package') + '. Opening it will replace all current entries and pending changes.','Open catalog',load);
      } else load();
    } catch (e) { if (request === openRequest) message('file-error',e.message); }
  };
  $('download').onclick = () => {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([json],{type:'application/json'}));
    link.download = 'catalog.json';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href),30000);
  };
  replace([]);
})();
