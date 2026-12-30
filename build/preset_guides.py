"""Use the Builder's own Windows presets for the component pages."""
from html import escape
import json
import subprocess


def read_presets(root):
    script = "JSON.stringify(require('./site/builders/core.js').registryPresets)"
    return json.loads(subprocess.check_output(['node', '-p', script], cwd=root))


def preset_content(preset):
    row = preset['row']
    if row['type'] != 'DWord' or row['view'] != 'Registry64' or row['value'] not in ('0', '1'):
        raise ValueError(f'Unsupported Windows preset in {preset["id"]}')
    headings = [('builder-settings', 'Builder options'), ('powershell-example', 'PowerShell example')]
    note = f'<p>{escape(preset["note"])}</p>' if preset.get('note') else ''
    if preset.get('support'):
        note += f'<p><strong>Supported versions</strong> · {escape(preset["support"])}</p>'
    choices = ''.join(
        f'<li><strong>{label}</strong> ({value}) — {escape(preset["choices"][value])}.</li>'
        for value, label in [(1, 'Yes'), (0, 'No')])

    value = int(row['value'])
    path = row['path'].replace("'", "''")
    name = row['name'].replace("'", "''")
    example = (f"# {preset['comments'][value]}\n"
               f"Add-OSDStageRegistryValue -Path '{path}' `\n"
               f"    -Name '{name}' -Type DWord -Value {value} -Registry64")
    body = f'''
        {note}
        <h2 id="{headings[0][0]}">{headings[0][1]}</h2>
        <p>In <strong>Components</strong>, open <strong>{escape(preset["title"])}</strong>.
        Choose an option and select <strong>Add to deployment</strong>.</p>
        <p><strong>{escape(preset["question"])}</strong></p>
        <ul>{choices}</ul>
        <p>Leave this preset out to keep the current setting. Choosing <strong>No</strong>
        explicitly writes <code>0</code>.</p>
        <h2 id="{headings[1][0]}">{headings[1][1]}</h2>
        <p>To apply the <strong>{"Yes" if value else "No"}</strong> option with PowerShell,
        run this command in WinPE after applying the Windows image.</p>
        <div class="code-block"><div class="code-heading"><span>PowerShell</span>
          <button class="copy-code" type="button" hidden>Copy</button></div>
          <pre><code data-language="powershell">{escape(example, quote=False)}</code></pre></div>
        <p>SetupComplete writes <code>{escape(row["name"])}</code> as a DWORD in the
        64-bit registry view. See <a href="registry-staging.html">Registry settings</a>
        for details about staging and verification.</p>'''
    return body, headings
