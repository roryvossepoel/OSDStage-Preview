/* Local repository authoring. Selected files are read as bytes and never executed. */
'use strict';
const PackageBuilder = (() => {
  const MiB = 1024 * 1024;
  const instructions = {
    App: 'Choose a folder with Install.ps1 at its root and the installer files it needs. SetupComplete runs your script as SYSTEM.',
    Script: 'Include Install.ps1 at the top level and any supporting files. The script runs as SYSTEM and should leave restart decisions to OSDStage.',
    Font: 'Include at least one .ttf or .otf font. Use unique font filenames across all subfolders.',
    Driver: 'Select the full vendor folder with at least one INF file. Check the file list for missing data. Use PowerShell if your browser skips hidden files.',
    Wallpaper: 'Choose one PNG or JPEG file up to 32 MiB and 64 million pixels. Use a separate package ID for the lock screen.',
    LockScreen: 'Choose one PNG or JPEG file up to 32 MiB and 64 million pixels. Use a separate package ID for the wallpaper.'
  };
  const reserved = new Set(['Microsoft365Apps','MicrosoftTeams','Teams','AdobeAcrobatUnified','GoogleChromeEnterprise',
    'MozillaFirefoxEnterprise','CiscoWebex','VisualCRedist','DotNetRuntime','VisualStudioCode','7Zip','ZoomWorkplace',
    'WindowsInboxCleanup'].map(s => s.toLowerCase()));
  const scripted = type => type === 'App' || type === 'Script';
  const image = type => type === 'Wallpaper' || type === 'LockScreen';
  function requireValue(ok, message) {
    if (!ok) throw new Error(message);
  }

  function safeSegment(s) {
    return s.length > 0 && s.length <= 240 && !/[\x00-\x1F<>:"/\\|?*\u202a-\u202e\u2066-\u2069]|[. ]$/.test(s) &&
      !/^(?:CON|PRN|AUX|NUL|CONIN\$|CONOUT\$|COM[0-9¹²³]|LPT[0-9¹²³]) *(?:\.|$)/i.test(s);
  }
  function validIdentifier(s) {
    return /^[a-z0-9][a-z0-9._-]{0,179}$/i.test(s) && !s.includes('..') && safeSegment(s);
  }
  function parseCodes(text) {
    const codes = text.split(',').map(s => s.trim());
    requireValue(codes.every(n => /^-?\d+$/.test(n) && Number(n) >= -2147483648 && Number(n) <= 2147483647),
      'Enter one or more whole success codes separated by commas.');
    return [...new Set(codes.map(Number))];
  }
  function properties({id, name, vendor, version, type, architecture, codes}) {
    requireValue(validIdentifier(id), 'Choose a Windows-safe package ID starting with a letter or digit. Use letters, digits, periods, underscores or hyphens.');
    requireValue(!reserved.has(id.toLowerCase()), 'Choose a package ID that differs from an OSDStage built-in.');
    requireValue(validIdentifier(version), 'Use a valid version for the repository path, such as 1.0.0.');
    requireValue(name.trim() && name.length <= 200 && vendor.length <= 200 && !/[\x00-\x1F]/.test(name + vendor),
      'Enter a display name and use up to 200 characters per field.');
    requireValue(Object.hasOwn(instructions, type) && ['x64','arm64','any'].includes(architecture),
      'Choose a supported package type and architecture.');
    return {SchemaVersion:2, Id:id, DisplayName:name, ...(vendor ? {Vendor:vendor} : {}), Version:version,
      Architecture:architecture, PackageType:type, SuccessCodes:scripted(type) ? parseCodes(codes) : [0,3010]};
  }

  // Remove only the selected outer directory. Keep all interior paths, including binary support files.
  function inventory(files) {
    requireValue(files.length > 0 && files.length <= 1000, 'Select between 1 and 1,000 source files.');
    const seen = new Set(), dirs = new Set(), result = [];
    let size = 0;
    for (const file of files) {
      const relative = file.webkitRelativePath;
      const path = relative ? relative.split('/').slice(1).join('/') : file.name;
      const pieces = path.split('/');
      requireValue(pieces.at(-1) === file.name && path.length <= 240 && pieces.every(safeSegment),
        'One source path is too long or incompatible with Windows. Check the names in your source folder.');
      const key = path.normalize('NFC').toUpperCase();
      requireValue(!seen.has(key) && !dirs.has(key), 'Two entries would use the same Windows path. Check the source files.');
      for (let i = key.indexOf('/'); i !== -1; i = key.indexOf('/', i+1)) {
        const dir = key.slice(0, i);
        requireValue(!seen.has(dir), 'A source file and folder have the same Windows name.');
        dirs.add(dir);
      }
      seen.add(key);
      size += file.size;
      requireValue(size <= 256 * MiB, 'This selection exceeds 256 MiB. Use the PowerShell tools for larger packages.');
      result.push({path, file});
    }
    return result.sort((a,b) => a.path === b.path ? 0 : a.path < b.path ? -1 : 1);
  }

  function checkLayout(entries, type) {
    requireValue(entries.length, 'Choose source files or a source folder first.');
    const matches = re => entries.some(e => re.test(e.path) && e.file.size > 0);
    if (scripted(type)) {
      requireValue(matches(/^Install\.ps1$/i), 'Include a non-empty Install.ps1 at the root of the selected source folder.');
    } else if (image(type)) {
      requireValue(entries.length === 1 && matches(/^[^ .\/][^/]*\.(?:png|jpe?g)$/i) && entries[0].file.size <= 32 * MiB,
        'Choose one non-empty PNG or JPEG image up to 32 MiB directly in the source folder.');
    } else if (type === 'Font') {
      const fonts = entries.filter(e => /\.(ttf|otf)$/i.test(e.path));
      requireValue(fonts.length && fonts.every(e => e.file.size > 0), 'Include a non-empty .ttf or .otf file and remove any empty fonts.');
      requireValue(new Set(fonts.map(e => e.file.name.toUpperCase())).size === fonts.length,
        'Use unique font filenames. Fonts install into a single folder.');
    } else if (type === 'Driver') {
      requireValue(matches(/\.inf$/i), 'Select the complete driver source including at least one non-empty INF file.');
    }
  }

  // Mirror the module's image container and dimension checks without rendering user files.
  function checkImage(name, bytes) {
    const end = bytes.length, view = new DataView(bytes.buffer, bytes.byteOffset, end);
    const valid = ok => requireValue(ok, 'The file does not have a supported PNG or JPEG structure. Check its content and extension.');
    let width, height;
    if (/\.png$/i.test(name)) {
      valid(end >= 58 && view.getUint32(0) === 0x89504e47 && view.getUint32(4) === 0x0d0a1a0a &&
        view.getUint32(8) === 13 && view.getUint32(12) === 0x49484452 &&
        view.getUint32(end-12) === 0 && view.getUint32(end-8) === 0x49454e44 && view.getUint32(end-4) === 0xae426082);
      width = view.getUint32(16);
      height = view.getUint32(20);
      let data = false;
      for (let pos = 33, n = 0; pos < end - 12; n++) {
        valid(n <= 8192 && pos + 24 <= end);
        const len = view.getUint32(pos), type = view.getUint32(pos + 4);
        valid(type !== 0x49484452 && type !== 0x49454e44 && len <= end - pos - 24);
        if (type === 0x49444154 && len) data = true;
        pos += len + 12;
      }
      valid(data);
    } else {
      valid(end >= 28 && view.getUint16(0) === 0xffd8 && view.getUint16(end-2) === 0xffd9);
      let scan = false;
      for (let pos = 2, n = 0; pos + 4 < end - 2; n++) {
        valid(n <= 8192 && bytes[pos++] === 255);
        if (bytes[pos] === 255) continue;
        const marker = bytes[pos++], len = view.getUint16(pos);
        valid(len >= 2 && pos + len <= end - 2);
        if ([192,193,194].includes(marker)) {
          valid(len >= 11);
          height = view.getUint16(pos + 3);
          width = view.getUint16(pos + 5);
        }
        if (marker === 218) {
          scan = len >= 8 && pos + len < end - 2;
          break;
        }
        pos += len;
      }
      valid(scan);
    }
    requireValue(width && height && width * height <= 64000000, 'The image needs valid dimensions up to 64 million pixels.');
  }

  const crcTable = Uint32Array.from({length:256}, (_, n) => {
    for (let j = 0; j < 8; j++) n = (n >>> 1) ^ ((n & 1) ? 0xedb88320 : 0);
    return n;
  });

  // Binary ZIP32, stored entries. Limits in inventory keep offsets and counts within the format.
  // Allocate once and read each selected file in chunks, retaining its bytes verbatim.
  async function zip(entries, type) {
    const encoder = new TextEncoder();
    const items = entries.map(({file,path}) => ({file, name:encoder.encode('Package/'+path)}));
    const central = items.reduce((s,e) => s + 30 + e.name.length + e.file.size, 0);
    const directorySize = items.reduce((s,e) => s + 46 + e.name.length, 0);
    const bytes = new Uint8Array(central + directorySize + 22), view = new DataView(bytes.buffer);
    const u16 = (offset,n) => view.setUint16(offset,n,true);
    const u32 = (offset,n) => view.setUint32(offset,n,true);
    let local = 0, record = central;
    for (const {file,name} of items) {
      const start = local + 30 + name.length;
      let pos = start, crc = 0xffffffff;
      for (let offset = 0; offset < file.size; offset += MiB) {
        const block = new Uint8Array(await file.slice(offset,offset+MiB).arrayBuffer());
        bytes.set(block,pos);
        pos += block.length;
        for (let i = 0; i < block.length; i++) crc = (crc >>> 8) ^ crcTable[(crc ^ block[i]) & 255];
      }
      requireValue(pos - start === file.size, 'A selected file changed. Choose the source again.');
      if (image(type)) checkImage(file.name, bytes.subarray(start,pos));
      u32(local,0x04034b50);
      u32(record,0x02014b50);
      u16(record+4,20);
      for (const h of [local+4,record+6]) {
        u16(h,20);                  // Version needed
        u16(h+2,0x800);             // UTF-8 filenames
        u16(h+8,0x5821);            // Fixed DOS date for reproducible archives
        u32(h+10,crc ^ 0xffffffff);
        u32(h+14,file.size);
        u32(h+18,file.size);
        u16(h+22,name.length);
      }
      u32(record+42,local);
      bytes.set(name,local+30);
      bytes.set(name,record+46);
      local = pos;
      record += 46 + name.length;
    }
    u32(record,0x06054b50);
    u16(record+8,items.length);
    u16(record+10,items.length);
    u32(record+12,directorySize);
    u32(record+16,central);
    return bytes;
  }

  async function build(values, files) {
    const manifest = properties(values);
    const entries = inventory(files);
    checkLayout(entries, manifest.PackageType);
    requireValue(globalThis.crypto?.subtle, 'Open Package Builder over HTTPS to calculate the SHA-256 hash.');
    const bytes = await zip(entries, manifest.PackageType);
    const hash = await crypto.subtle.digest('SHA-256',bytes);
    const sha = Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2,'0')).join('').toUpperCase();
    manifest.Payload = {FileName:'Package.zip',Sha256:sha};
    return {bytes,manifest};
  }
  return {instructions, scripted, image, validIdentifier, inventory, checkLayout, build};
})();

if (typeof module !== 'undefined' && module.exports) module.exports = PackageBuilder;
if (typeof document !== 'undefined') {
  const $ = id => document.getElementById(id);
  const form = $('package-form');
  const B = PackageBuilder;
  let files = [], entries = [], result, revision = 0;
  const size = n => n < 1024 ? n + ' B' : n < 1048576 ? (n/1024).toFixed(1)+' KiB' : (n/1048576).toFixed(1)+' MiB';
  const field = id => $(id).value.trim();
  const values = () => ({id:field('package-id'), name:field('display-name'), vendor:field('vendor'), type:field('package-type'),
    architecture:field('architecture'), version:field('version'), codes:field('success-codes')});
  function error(message) {
    $('error').textContent = message;
    $('error').hidden = !message;
  }
  function resetOutput() {
    revision++;
    result = null;
    $('downloads').hidden = true;
    $('output-guide').hidden = false;
    $('manifest').textContent = $('progress').textContent = $('copy-result').textContent = '';
    $('manifest-path').value = '';
    $('archive-size').textContent = 'Source files under Package/';
    const v = values();
    $('source-guide').textContent = B.instructions[v.type];
    $('codes-field').hidden = $('success-codes').disabled = !B.scripted(v.type);
    $('files').multiple = !B.image(v.type);
    $('files').accept = B.image(v.type) ? '.jpg,.png,.jpeg' : '';
    $('select-folder').hidden = !('webkitdirectory' in $('folder')) || B.image(v.type);
    const folder = 'Packages/' + (B.validIdentifier(v.id) ? v.id : '<ID>') + '/' +
      (B.validIdentifier(v.version) ? v.version : '<Version>') + '/' + v.architecture + '/';
    $('output-dir').textContent = folder;
    error('');
    if (files.length) {
      try { B.checkLayout(entries, v.type); }
      catch (e) { error(e.message); }
    }
  }
  function select(selection) {
    files = [];
    entries = [];
    $('file-list').hidden = $('clear-files').hidden = true;
    $('file-names').replaceChildren();
    resetOutput();
    if (!selection.length) return;
    try {
      entries = B.inventory(selection);
      files = [...selection];
      const total = files.reduce((sum,f) => sum+f.size,0);
      $('file-summary').textContent = files.length + (files.length === 1 ? ' file' : ' files') + ' · ' + size(total);
      for (const {path,file} of entries) {
        const li = document.createElement('li');
        li.textContent = 'Package/' + path + ' · ' + size(file.size);
        $('file-names').append(li);
      }
      $('file-list').hidden = $('clear-files').hidden = false;
      $('file-list').open = files.length <= 5;
      B.checkLayout(entries,field('package-type'));
    } catch (e) { error(e.message); }
  }
  function download(blob,name) {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = name;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href),30000);
  }
  $('select-files').onclick = () => $('files').click();
  $('select-folder').onclick = () => $('folder').click();
  $('clear-files').onclick = () => { select([]); $('select-files').focus(); };
  for (const input of [$('files'),$('folder')]) {
    input.onchange = () => {
      const selected = Array.from(input.files);
      input.value = '';
      select(selected);
    };
  }
  form.oninput = e => { if (e.target.type !== 'file') resetOutput(); };
  form.onchange = e => { if (e.target.type !== 'file') resetOutput(); };
  form.onsubmit = async event => {
    event.preventDefault();
    if ($('build').disabled) return;
    resetOutput();
    const snapshot = revision;
    $('build').disabled = true;
    $('progress').textContent = 'Building locally…';
    try {
      const {bytes,manifest} = await B.build(values(),files);
      if (revision !== snapshot) return;
      const json = JSON.stringify(manifest,null,2) + '\n';
      result = {zip:new Blob([bytes],{type:'application/zip'}), metadata:new Blob([json],{type:'application/json'})};
      $('archive-size').textContent = size(bytes.length) + ' · ' + files.length + (files.length === 1 ? ' file' : ' files');
      $('manifest').textContent = json;
      $('manifest-path').value = $('output-dir').textContent + 'manifest.json';
      $('check-command').textContent = 'Test-OSDStagePackage -PackagePath .\\Package.zip -PackageType ' + manifest.PackageType;
      $('progress').textContent = 'Ready to download';
      $('downloads').hidden = false;
      $('output-guide').hidden = true;
      $('download-zip').focus({preventScroll:true});
      $('download-zip').scrollIntoView({block:'center'});
    } catch (e) {
      if (revision !== snapshot) return;
      $('progress').textContent = '';
      error(e instanceof RangeError ? 'Browser memory is limited. Try fewer files or use the PowerShell tools.' : e.message);
    } finally {
      $('build').disabled = false;
    }
  };
  $('download-zip').onclick = () => { if (result) download(result.zip, 'Package.zip'); };
  $('download-manifest').onclick = () => { if (result) download(result.metadata,'manifest.json'); };
  $('copy-path').onclick = async () => {
    const path = $('manifest-path');
    try {
      await navigator.clipboard.writeText(path.value);
      $('copy-result').textContent = 'Copied';
    } catch {
      path.select();
      $('copy-result').textContent = 'Copy the selected path.';
    }
  };
  resetOutput();
}
