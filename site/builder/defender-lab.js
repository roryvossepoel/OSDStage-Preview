// Test 13 reads its own local settings. Never stage this draft as a module command.
(() => {
  'use strict';
  const byName = name => document.getElementById('defender-' + name);
  const dialog = byName('lab'), action = byName('action'), age = byName('age');
  const timeout = byName('timeout'), strict = byName('strict'), save = byName('export');

  function refresh() {
    const check = action.value === 'check';
    timeout.disabled = check;
    timeout.closest('label').hidden = check;
    byName('behaviour').textContent = check
      ? 'Read local status without an update or administrator prompt.'
      : 'Request definitions from Windows Update only. Without confirmed internet access, skip the request and continue.';
    byName('age-help').textContent = check
      ? 'Set a limit of 1–720 hours to flag older definitions. Use 0 for no age limit.'
      : 'Use 0 to always request an update when online, or 1–720 hours to skip recent definitions unless Defender marks them out of date.';
    const error = !age.validity.valid ? 'Enter a whole number from 0 to 720 hours.'
      : !check && !timeout.validity.valid ? 'Enter a whole number from 15 to 600 seconds.' : '';
    byName('error').textContent = error;
    save.disabled = Boolean(error);
    const example = byName('command');
    if (error) {
      example.textContent = 'Check advanced options.';
      return null;
    }
    const settings = {
      format: 'OSDStage.Test13.Defender.2',
      MaxAgeHours: age.valueAsNumber,
      TimeoutSeconds: check ? 120 : timeout.valueAsNumber,
      CheckOnly: check,
      FailOnError: strict.checked
    };
    const tokens = ['Add-OSDStageDefenderUpdate'];
    if (check) tokens.push('-CheckOnly');
    if (settings.MaxAgeHours) tokens.push('-MaxAgeHours', settings.MaxAgeHours);
    if (settings.TimeoutSeconds !== 120) tokens.push('-TimeoutSeconds', settings.TimeoutSeconds);
    if (strict.checked) tokens.push('-FailOnError');
    example.textContent = tokens.join(' ');
    return settings;
  }

  document.addEventListener('click', event => {
    if (!event.target.closest('[data-defender-lab]')) return;
    refresh();
    dialog.showModal();
    byName('heading').focus();
  });
  window.addEventListener('hashchange', () => { if (dialog.open) dialog.close(); });
  dialog.addEventListener('input', refresh);
  dialog.querySelector('.dialog-close').onclick = byName('close').onclick = () => dialog.close();
  save.onclick = () => {
    const settings = refresh();
    if (!settings) return;
    const blob = new Blob([JSON.stringify(settings, null, 2)], {type:'application/json'});
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'Defender.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1500);
  };
})();
