/* Deployment settings only. WinPE and the browser do not launch the selected apps. */
const StartupSettings = (() => {
  'use strict';
  const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  const triggers = {
    AtLogon:'At sign-in', AtStartup:'At startup', Once:'Once', Daily:'Daily', Weekly:'Weekly'
  };
  const recurring = trigger => trigger === 'AtStartup' || trigger === 'AtLogon';
  const accounts = {User:'Signed-in user', System:'SYSTEM'};
  const canDelete = row => row.trigger === 'Once' || (recurring(row.trigger) && row.policy === 'OncePerDevice');
  const maxRows = 100;
  // Keep the project file shape for existing machine entries. Reject any other scope.
  const newEntry = () => ({ name:'', scope:'Machine', userSid:'', target:'', arguments:'' });
  const newTask = () => ({
    name:'', target:'', arguments:'', workingDirectory:'', trigger:'AtLogon',
    runAs:'User', policy:'Always', delaySeconds:0, date:'', time:'', daysOfWeek:[], deleteAfterSuccess:false
  });
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const exactKeys = (value, keys) => value && typeof value === 'object' && !Array.isArray(value)
    && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value,key));
  const clean = (value, max) => typeof value === 'string' && value.length <= max
    && value.trim() === value && !/[\p{Cc}\p{Cf}\p{Cs}\p{Zl}\p{Zp}]/u.test(value);
  const dayTime = value => clean(value,5) && /^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/.test(value);
  function validDate(value) {
    if (!clean(value,10) || !/^\d{4}-\d\d-\d\d$/.test(value)) return false;
    const [y,m,d] = value.split('-').map(Number);
    return y >= 1601 && m >= 1 && m <= 12 && d >= 1 && d <= new Date(Date.UTC(y,m,0)).getUTCDate();
  }
  const reserved = /^(?:CON|PRN|AUX|NUL|COM[1-9¹²³]|LPT[1-9¹²³]) *(?:\.|$)/i;
  function localPath(value, executable) {
    if (!clean(value,259)) return false;
    const root = /^(?:[A-Z]:|%(?:SystemDrive|SystemRoot|windir|ProgramFiles(?:\(x86\))?|ProgramData)%)\\/i.exec(value);
    if (!root) return false;
    const parts = value.slice(root[0].length).split('\\');
    if (parts.some(part => !part || part !== part.trim() || part.endsWith('.') ||
          /[<>:"/|?*%]/.test(part) || reserved.test(part))) return false;
    if (!executable) return true;
    const file = parts.at(-1);
    if (!/^.+\.exe$/i.test(file)) return false;
    // The action is a directly launched application. Do not accept shells or script hosts.
    return !/^(?:cmd|powershell(?:_ise)?|pwsh|wscript|cscript|mshta|rundll32|regsvr32|reg|schtasks|wt|wsl|msiexec)\.exe$/i.test(file);
  }
  function validArguments(value) {
    if (!clean(value,1024) || /[|;&<>`$]/.test(value)) return false;
    // Keep this field to ordinary application options and quoted literal values.
    if (/(?:^|\s)[/-]{1,2}(?:password|passwd|token|secret|apikey|access_token)(?:\s|$|[:=])/i.test(value)) return false;
    return (value.match(/"/g) || []).length % 2 === 0;
  }

  function inspect(rows, kind, allowPendingStartup = false) {
    const task = kind === 'tasks', label = task ? 'Task' : 'Entry';
    const keys = Object.keys(task ? newTask() : newEntry());
    if (!Array.isArray(rows) || !rows.length || rows.length > maxRows)
      return [{text:'Configure between 1 and '+maxRows+' '+(task?'tasks.':'entries.')}];
    const problems = [], names = new Set();
    for (let index=0; index<rows.length; index++) {
      const row = rows[index];
      const fail = (field,text) => problems.push({index,field,text:label+' '+(index+1)+' · '+text});
      if (!exactKeys(row,keys) || keys.some(k => !['delaySeconds','daysOfWeek','deleteAfterSuccess'].includes(k) && typeof row[k] !== 'string')) {
        fail('name','The saved fields are incomplete or invalid.');
        continue;
      }
      if (!clean(row.name,128) || !row.name || /^[!*]/.test(row.name) || /[<>:"/\\|?*]/.test(row.name) ||
          row.name.endsWith('.') || (task && reserved.test(row.name))) {
        fail('name','Choose a name of 1–128 characters without path symbols or special prefixes.');
      } else {
        const id = row.name.normalize('NFC').toUpperCase();
        if (names.has(id)) fail('name',task ? 'Use a unique task name.' : 'Use a unique entry name.');
        names.add(id);
      }
      if (!localPath(row.target,true)) fail('target','Enter the full local path to an installed application (.exe).');
      if (!validArguments(row.arguments)) fail('arguments','Use application arguments with matching quotes. Omit commands and credentials.');

      if (!task) {
        if (row.scope !== 'Machine' || row.userSid !== '')
          fail('name','Run only supports all users. A profile-specific entry cannot be converted automatically.');
        const length = row.target.length + 2 + (row.arguments ? 1 + row.arguments.length : 0);
        if (length > 260) fail('arguments','The quoted application path and arguments together must fit in 260 characters.');
        continue;
      }
      if (row.workingDirectory !== '' && !localPath(row.workingDirectory,false))
        fail('workingDirectory','Enter a local folder without a trailing backslash.');
      if (!Object.hasOwn(triggers,row.trigger)) { fail('trigger','Choose a trigger.'); continue; }
      const event = recurring(row.trigger);
      if (row.trigger === 'AtStartup') {
        if (row.runAs !== 'System' && !(allowPendingStartup && row.runAs === '' && row.deleteAfterSuccess === false))
          fail('runAs','Select SYSTEM for startup or choose another trigger.');
      } else if (!Object.hasOwn(accounts,row.runAs)) {
        fail('runAs','Choose Signed-in user or SYSTEM.');
      }
      if (row.policy !== 'Always' && !(event && row.policy === 'OncePerDevice') &&
          !(row.trigger === 'AtLogon' && row.runAs === 'User' && row.policy === 'OncePerUser'))
        fail('policy','Choose a frequency supported by this trigger.');
      if (typeof row.deleteAfterSuccess !== 'boolean' || (row.deleteAfterSuccess && !canDelete(row)))
        fail('deleteAfterSuccess','Automatic deletion is only available for Once or Once per device.');
      if (!Number.isSafeInteger(row.delaySeconds) || row.delaySeconds < 0 || row.delaySeconds > 86400 ||
          (!event && row.delaySeconds !== 0))
        fail('delaySeconds','Use a whole number of seconds from 0 to 86400 for startup or sign-in.');
      if (row.trigger === 'Once' ? !validDate(row.date) : row.date !== '')
        fail('date','Choose a valid local date for a one-time task.');
      if (event ? row.time !== '' : !dayTime(row.time))
        fail('time','Choose a valid local time for the selected schedule.');
      const selected = row.daysOfWeek;
      if (!Array.isArray(selected) || selected.length > 7 ||
          (row.trigger === 'Weekly' ? !selected.length : selected.length > 0) ||
          new Set(selected).size !== selected.length || !Array.from(selected).every(d => days.includes(d)))
        fail('daysOfWeek','Choose one or more unique days for a weekly task.');
    }
    return problems;
  }

  function descriptor(kind,row) {
    const task = kind === 'tasks';
    const name = task ? 'Add-OSDStageScheduledTask' : 'Add-OSDStageRun';
    const params = {Name:row.name};
    if (task) {
      params.Trigger = row.trigger;
      params.RunAs = row.runAs;
      if (row.deleteAfterSuccess) params.DeleteAfterSuccess = true;
      if (recurring(row.trigger)) {
        params.Policy = row.policy;
        if (row.delaySeconds) params.DelaySeconds = row.delaySeconds;
      } else {
        params.At = row.trigger === 'Once' ? row.date+'T'+row.time : row.time;
        if (row.trigger === 'Weekly') params.DaysOfWeek = days.filter(day => row.daysOfWeek.includes(day));
      }
    } else {
      params.Scope = 'Machine';
    }
    params.Target = row.target;
    if (row.arguments) params.Arguments = row.arguments;
    if (task && row.workingDirectory) params.WorkingDirectory = row.workingDirectory;
    return {name,params,dest:true};
  }

  function fields(left,right) { return '<div class="fields">'+left+right+'</div>'; }
  function entry(kind,row,index,count) {
    const task = kind === 'tasks';
    const title = (task ? 'Task ' : 'Entry ')+(index+1), id = 'start-'+kind+'-'+index+'-';
    function field(key,label,control,hint='') {
      const help = hint && typeof FoundationHelp !== 'undefined' ? FoundationHelp.control(label,id+key,hint) : '';
      return '<div class="field component-help-field"><div class="component-list-label"><label for="'+id+key+'">'+label+
        '</label>'+help+'</div>'+control+'</div>';
    }
    const attrs = key => ' id="'+id+key+'" data-start-key="'+key+'" data-start-row="'+index+'"';
    function input(key,label,placeholder,hint='',type='text',extra='') {
      return field(key,label,'<input type="'+type+'"'+attrs(key)+' spellcheck="false" autocomplete="off" value="'+
        escape(row[key])+'" placeholder="'+escape(placeholder)+'" '+extra+'>',hint);
    }
    function select(key,label,items,hint='',disabled=[]) {
      return field(key,label,'<select'+attrs(key)+'>'+Object.entries(items).map(([keyValue,text]) =>
        '<option value="'+keyValue+'"'+(row[key] === keyValue ? ' selected':'')+
        (disabled.includes(keyValue) ? ' disabled':'')+'>'+text+'</option>').join('')+'</select>',hint);
    }
    const header = '<div class="registry-entry-heading"><strong id="'+id+'title">'+title+'</strong>'+
      (count > 1 ? '<button type="button" class="registry-remove" data-start-remove="'+index+'" aria-label="Remove '+
        title.toLowerCase()+'">Remove</button>' : '')+'</div>';
    const name = input('name',task ? 'Task name' : 'Entry name','Contoso Welcome','','text','maxlength="128"');
    let form = name;
    if (task) {
      const startup = row.trigger === 'AtStartup', perUser = row.policy === 'OncePerUser';
      const options = row.runAs === '' ? {'':'Select account',...accounts} : accounts;
      form += fields(select('trigger','Trigger',triggers,
        'Choose when the task starts. Calendar schedules use the device’s local clock.'),
        select('runAs','Run as',options,
          'Signed-in user runs with the user’s permissions. SYSTEM runs in the background without a user session. Neither option needs a password.',
          startup ? ['','User'] : perUser ? ['System'] : []));
      const caption = !row.runAs ? 'Startup runs before sign-in. Select SYSTEM or change the trigger.' :
        row.runAs === 'System' ? 'SYSTEM has high privileges. Use an app and working directory only administrators can change.' :
        perUser ? 'Once per user requires the signed-in user. Change Frequency to select SYSTEM.' :
        !recurring(row.trigger) ? 'A user must be signed in at the scheduled time.' : '';
      if (caption) form += '<p class="component-caption">'+caption+'</p>';
    }
    form += input('target','Application path','%ProgramFiles%\\Contoso\\Welcome.exe',
      'Enter an installed application on the device. Keep arguments in the separate field. Use a full local path or start with %ProgramFiles%, %ProgramFiles(x86)%, %ProgramData%, %SystemDrive%, %SystemRoot% or %windir%.');
    form += input('arguments','Arguments (optional)','--welcome',
      'Use plain application options. These values are included in saved projects and exported scripts. Omit credentials.');
    if (task) {
      form += input('workingDirectory','Working directory (optional)','%ProgramFiles%\\Contoso');
      if (recurring(row.trigger)) {
        const choices = {Always:row.trigger === 'AtLogon' ? 'Every sign-in' : 'Every startup',
          OncePerDevice:'Once per device'};
        if (row.trigger === 'AtLogon' && row.runAs === 'User') choices.OncePerUser = 'Once per user';
        form += fields(select('policy','Frequency',choices,
          'Once per device or user counts a successful exit (code 0). After a failure the next matching event allows another attempt.'),
          input('delaySeconds','Delay (seconds)','0','Wait up to 86400 seconds after the trigger. Set 0 for no delay.',
            'number','min="0" max="86400" step="1"'));
      } else {
        const time = input('time','Local time','','','time','step="60" required');
        form += row.trigger === 'Once' ? fields(input('date','Local date','','','date','min="1601-01-01" max="9999-12-31" required'),time) : time;
        if (row.trigger === 'Weekly') {
          form += '<fieldset class="startup-days" id="'+id+'daysOfWeek"><legend>Days of the week</legend><div class="component-driver-classes">'+
            days.map(day => '<label class="inlinecheck"><input type="checkbox" data-start-day="'+day+'" data-start-row="'+index+
              '"'+(row.daysOfWeek.includes(day) ? ' checked':'')+'>'+day+'</label>').join('')+'</div></fieldset>';
        }
      }
      if (canDelete(row)) {
        const label = 'Automatically delete task after success';
        const hint = 'Remove only the scheduled task when the app exits with code 0. Keep the task on failure. The app and its files stay on the device.';
        form += '<div class="component-help-field component-check-help"><label class="inlinecheck"><input type="checkbox"'+
          attrs('deleteAfterSuccess')+(row.deleteAfterSuccess?' checked':'')+'>'+label+'</label>'+
          (typeof FoundationHelp !== 'undefined' ? FoundationHelp.control(label,id+'deleteAfterSuccess',hint) : '')+'</div>';
      }
    }
    return '<section class="registry-entry" data-start-entry="'+index+'" aria-labelledby="'+id+'title">'+header+form+'</section>';
  }

  function define(kind,key,title,builderId,description) {
    const task = kind === 'tasks', fresh = task ? newTask : newEntry;
    const validate = s => exactKeys(s,[key]) ? inspect(s[key],kind).map(p => p.text) : ['Unsupported '+title+' settings.'];
    function commands(s) {
      const errors = validate(s);
      if (errors.length) throw Error(errors.join('\n'));
      return s[key].map(row => descriptor(kind,row));
    }
    function detail(s) {
      if (validate(s).length) return 'Review configuration';
      const rows = s[key];
      if (rows.length > 1) {
        if (!task) return rows.length+' entries';
        const system = rows.filter(row => row.runAs === 'System').length;
        const cleanup = rows.filter(row => row.deleteAfterSuccess).length;
        return rows.length+' tasks · '+system+' SYSTEM · '+(rows.length-system)+' signed-in user'+
          (cleanup ? ' · '+cleanup+' delete after success' : '');
      }
      const row = rows[0];
      return row.name+' · '+(task ? triggers[row.trigger]+' · '+accounts[row.runAs]+
        (row.deleteAfterSuccess ? ' · Delete after success' : '') : 'All users');
    }
    function form(s) {
      const rows = s[key];
      return rows.map((row,i) => entry(kind,row,i,rows.length)).join('')+
        '<button type="button" class="project-action registry-add" data-start-add'+(rows.length >= maxRows ? ' disabled':'')+
        '>+ Add '+(task ? 'task' : 'entry')+'</button>';
    }
    function mount(root,s,render,updateOutput) {
      const rows = s[key];
      function redraw(index,field) {
        render();
        root.querySelector('#start-'+kind+'-'+index+'-'+field)?.focus();
      }
      function edited() {
        const problems = inspect(rows,kind);
        root.querySelectorAll('[data-start-entry] [aria-invalid]').forEach(el => el.removeAttribute('aria-invalid'));
        for (const {index,field} of problems) {
          if (field) root.querySelector('#start-'+kind+'-'+index+'-'+field)?.setAttribute('aria-invalid','true');
        }
        updateOutput();
      }
      root.querySelector('[data-start-add]').onclick = () => {
        if (rows.length >= maxRows) return;
        rows.push(fresh());
        redraw(rows.length-1,'name');
      };
      root.querySelectorAll('[data-start-remove]').forEach(button => button.onclick = () => {
        const index = Number(button.dataset.startRemove);
        rows.splice(index,1);
        redraw(Math.min(index,rows.length-1),'name');
      });
      root.querySelectorAll('[data-start-day]').forEach(control => control.onchange = () => {
        const section = control.closest('[data-start-entry]');
        rows[Number(control.dataset.startRow)].daysOfWeek = Array.from(
          section.querySelectorAll('[data-start-day]:checked'), checkbox => checkbox.dataset.startDay);
        edited();
      });
      for (const control of root.querySelectorAll('[data-start-key]')) {
        const index = Number(control.dataset.startRow), row = rows[index], field = control.dataset.startKey;
        if (control.type === 'checkbox') {
          control.onchange = () => { row[field] = control.checked; edited(); };
        } else if (control.tagName === 'SELECT') {
          control.onchange = () => {
            row[field] = control.value;
            if (field === 'trigger') {
              // Never elevate an existing application just because the trigger changed.
              if (row.trigger === 'AtStartup' && row.runAs !== 'System') row.runAs = '';
              if (row.trigger !== 'AtStartup' && !row.runAs) row.runAs = 'User';
              if (!recurring(row.trigger)) { row.policy = 'Always'; row.delaySeconds = 0; }
              if (row.trigger !== 'AtLogon' && row.policy === 'OncePerUser') row.policy = 'Always';
              if (recurring(row.trigger)) row.time = '';
              if (row.trigger !== 'Once') row.date = '';
              if (row.trigger !== 'Weekly') row.daysOfWeek = [];
            }
            if (!canDelete(row)) row.deleteAfterSuccess = false;
            redraw(index,field);
          };
        } else {
          control.oninput = () => {
            row[field] = field === 'delaySeconds' ?
              (/^\d+$/.test(control.value) ? Number(control.value) : null) : control.value;
            edited();
          };
        }
      }
    }
    // Older projects can keep an unresolved startup account until edited. Export always uses strict validation.
    const saved = task ? {validateSaved:s=>inspect(s[key],kind,true).map(p=>p.text)} : {};
    return {title,builderId,icon:kind,description,defaults:{[key]:[fresh()]},validate,commands,detail,form,mount,...saved};
  }
  return {
    run:define('run','runEntries','Run','Run','Open installed apps for all users at every sign-in.'),
    tasks:define('tasks','scheduledTasks','Scheduled tasks','ScheduledTasks','Schedule apps as SYSTEM or the signed-in user.')
  };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = StartupSettings;
