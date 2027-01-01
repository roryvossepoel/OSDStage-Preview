"""Generate a local guide per source document and connect it to the catalog and help."""
from html import escape
import json
import re
from typing import NamedTuple

from command_builder import catalog_key
from component_markdown import render_markdown
from preset_guides import read_presets, preset_content


class Guide(NamedTuple):
    slug: str
    title: str
    summary: str
    icon: str
    cards: tuple[str, ...]


# New Builder components have examples, but no entry in the released module's
# command reference. Keep their guides separate from the pinned Markdown sources.
class PreviewGuide(NamedTuple):
    command: str
    options: str
    example: str
    verify: str


PREVIEW_GUIDES = {
    'regional-settings': PreviewGuide(
        'Add-OSDStageRegionalSettings',
        """<p>Choose only the settings to change. To adjust the clock and daylight saving rules,
        select <strong>Time zone</strong> and leave the other fields set to <strong>Not configured</strong>.
        For Windows Autopilot or device preparation, limit this component to the time zone.</p>
        <p>Open any list and start typing. Find a time zone by city, UTC offset or Windows ID.
        Search the other lists by name or code. Press Enter to select a result or Escape to
        keep the current value.</p>
        <ul><li><strong>Country or region</strong> sets the home location for local content and services.</li>
        <li><strong>Regional format</strong> determines how dates, times, numbers and currency appear.</li>
        <li><strong>Display language</strong> sets the language of Windows menus and dialogs.
        Its language pack must already be in the Windows image.</li>
        <li><strong>Keyboard layout</strong> determines which characters the keys type. Select a display
        language to use its default keyboard, or choose up to 16 distinct language and keyboard
        combinations. The first is the default.</li></ul>
        <p>Under <strong>Advanced settings</strong>, <strong>System locale</strong> controls the code page
        used by older, non-Unicode programs. The default, <strong>Not configured</strong>, leaves it unchanged.
        Choose a display language first to enable <strong>Match display language</strong>. The Builder
        then uses the selected language for the system locale and remembers the link in the project.
        Clearing the display language resets a linked locale to <strong>Not configured</strong>.
        A manually selected locale stays fixed.</p>""",
        "Add-OSDStageRegionalSettings -TimeZone 'W. Europe Standard Time' -CountryOrRegion 'BE' "
        "-RegionalFormat 'en-US' -SystemLocale 'nl-NL' -DisplayLanguage 'nl-NL' -InputLocale @('nl-NL')",
        """Compare the country, display language and preferred keyboard at first sign-in and
        after a restart. In this example, the system locale and keyboard follow the Dutch
        display language. The home location is Belgium and the format is US English."""),
    'computer-name': PreviewGuide(
        'Add-OSDStageComputerName',
        """<p>Choose <strong>Generate computer name</strong> to build a name from a serial number,
        random digits or both. The prefix starts as <code>PC-</code>. Leave the suffix empty or add text such as
        <code>-LAB</code>. Include any hyphens in the prefix and suffix.
        When combining both sources, choose whether to put a hyphen between them. The example
        highlights the selected serial characters and shows the final length.</p>
        <p>Use <strong>Fixed computer name</strong> for a single device or <strong>Ask in WinPE</strong>
        for an operator prompt. The final name may contain up to 15 letters, digits and internal
        hyphens. A name made up entirely of digits is invalid.</p>
        <ul><li><code>%SERIAL%</code> keeps the last characters that fit after reserving the
        fixed text and random digits.</li>
        <li><code>%SERIAL:FIRST:6%</code> and <code>%SERIAL:LAST:6%</code> select six characters.
        <code>%SERIAL:3-8%</code> takes positions 3 through 8 in the cleaned serial number.</li>
        <li><code>%RAND:4%</code> adds four digits. A template can include one serial token and
        one random token. Random digits do not guarantee a unique computer name.</li></ul>
        <p>Use this option on devices outside Windows Autopilot and device preparation.</p>""",
        "Add-OSDStageComputerName -ComputerName 'PC-%SERIAL:LAST:6%'",
        """Try <code>DEMO004193HH</code> as the example serial. The result should be
        <code>PC-4193HH</code>. Check the actual name in Settings after setup and a restart.
        The example serial is only used in the editor."""),
    'oobe': PreviewGuide(
        'Add-OSDStageOOBE',
        """<p>Select <strong>Skip privacy questions during Windows setup</strong> to turn off
        Windows Express settings as a group. Windows Setup reads
        <a href="https://learn.microsoft.com/en-us/windows-hardware/customize/desktop/unattend/microsoft-windows-shell-setup-oobe-protectyourpc"><code>ProtectYourPC</code></a>
        with value <code>3</code> from <code>unattend.xml</code> during the <code>oobeSystem</code> pass.
        Leave the component out to keep the image defaults.</p>
        <p>Microsoft lists input personalization, location, advertising ID, web protection,
        page preloading, suggested network connections and error reporting. Some items apply
        to older versions of Windows. Skipping the questions does not tell you which settings
        are active after setup.</p>
        <p>Use this option on devices outside Windows Autopilot and device preparation.
        Configure <a href="oobe-updates.html">OOBE updates</a> and
        <a href="regional-settings.html">Regional settings</a> separately.</p>
        <p id="privacy-choices"><strong>Individual privacy choices</strong></p>
        <p>Windows offers separate policies for many of these choices. The OOBE checkbox
        does not set those policies or let you hide individual questions. Check which policies
        apply to the Windows version and edition you deploy.</p>
        <ul><li><strong>Location.</strong> Control whether apps can use the device location.
        <a href="https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-system#allowlocation">AllowLocation</a>
        can force access on or off or leave the choice to the user.</li>
        <li><strong>Find my device.</strong> Use
        <a href="https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-experience#allowfindmydevice">AllowFindMyDevice</a>
        to allow or block registration of the device and its location for remote tracking.</li>
        <li><strong>Diagnostic data.</strong> Limit the data Windows sends to Microsoft with
        <a href="https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-system#allowtelemetry">AllowTelemetry</a>.
        Required data and optional data are distinct levels.</li>
        <li><strong>Inking and typing.</strong>
        <a href="https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-textinput#allowlinguisticdatacollection">AllowLinguisticDataCollection</a>
        controls whether Windows sends input samples to improve recognition and suggestions.</li>
        <li><strong>Online speech recognition.</strong> Block cloud-based speech recognition
        or let the user decide with
        <a href="https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-privacy#allowinputpersonalization">AllowInputPersonalization</a>.</li>
        <li><strong>Advertising ID.</strong> Prevent apps from using a shared advertising
        identifier or let the user decide with
        <a href="https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-privacy#disableadvertisingid">DisableAdvertisingId</a>.</li>
        <li><strong>Personalized offers.</strong> Windows can use diagnostic and other data
        to personalize tips, ads and recommendations. Check the
        <a href="https://support.microsoft.com/en-us/windows/privacy/privacy-settings-for-recommendations-offers-in-windows-11">offers setting</a>
        for the signed-in user on the target Windows version.</li></ul>
        <p>To control privacy prompts at first sign-in or after certain upgrades, review
        <a href="https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-privacy#disableprivacyexperience">DisablePrivacyExperience</a>
        separately. This component leaves that policy unchanged.</p>""",
        "Add-OSDStageOOBE -DisableExpressSettings",
        """Record which privacy questions appear during setup. After sign-in, check the
        actual values in Settings under Privacy &amp; security. Verify SmartScreen separately
        in Windows Security under App &amp; browser control. Compare with the same Windows
        build and policies without the OOBE component."""),
    'shortcuts': PreviewGuide(
        'Add-OSDStageShortcut',
        """<p>Choose <strong>Desktop</strong> or <strong>Start menu</strong>. Both locations
        are shared by all users. Start menu entries appear in the program list. To pin an app,
        see <a href="desktop-settings.html">Start menu and taskbar</a>.</p>
        <p>Enter a unique name for the location without a file extension. A local or UNC path
        creates a <code>.lnk</code> shortcut. Enter arguments, a working directory, a description
        and a window style separately. The application or file must exist on the device or share.</p>
        <p>An HTTP or HTTPS address creates a <code>.url</code> shortcut for the default browser.
        The Builder does not visit the address.</p>
        <ul><li><strong>Website favicon</strong> requests the icon during deployment. The browser
        icon is the fallback when the site is unavailable.</li>
        <li><strong>Custom icon</strong> uses a local ICO, DLL or EXE accessible to all users.
        For DLL and EXE files, select an icon index starting at zero.</li>
        <li><strong>Default browser icon</strong> skips website icon retrieval.</li></ul>""",
        "Add-OSDStageShortcut -Name 'Intranet' -TargetPath 'https://intranet.example.com/' "
        "-Location 'Desktop' -IconSource 'Favicon'",
        """Replace the example address with your intranet address. Check the shortcut from a
        second account and confirm that it opens in that account’s default browser. Test the
        fallback icon while offline."""),
    'run': PreviewGuide(
        'Add-OSDStageRun',
        """<p>Choose <strong>All users</strong> for every interactive sign-in, or
        <strong>Specific user profile</strong> and supply the existing account’s SID.
        Use a unique entry name within each scope.</p>
        <p>Enter the local path of an installed application and put its options in
        <strong>Arguments</strong>. The quoted path and options together must fit within
        260 characters. Credentials would be visible in saved projects and scripts.</p>
        <p>For a single launch, see <a href="run-once.html">RunOnce</a>. For a delay
        or a calendar schedule, see <a href="scheduled-tasks.html">Scheduled tasks</a>.</p>""",
        r"Add-OSDStageRun -Name 'Contoso tray' -Scope 'Machine' -Target '%ProgramFiles%\Contoso\Tray.exe'",
        """Replace the example path with an installed app. Sign in twice with a test account
        and check that the app opens each time. For a profile-specific entry, check that a
        second account is unaffected."""),
    'run-once': PreviewGuide(
        'Add-OSDStageRunOnce',
        """<p>Choose <strong>First administrator after restart</strong> for the device or
        <strong>Specific user profile</strong> for a single existing account. A profile
        requires the account SID.</p>
        <p>Use a unique entry name and a local application path. Keep arguments separate and
        omit secrets. The quoted path and arguments must fit within 260 characters.</p>
        <p>Windows removes the entry before launch. A failed launch does not automatically retry.
        Use <a href="run.html">Run</a> for every sign-in or
        <a href="scheduled-tasks.html">Scheduled tasks</a> for a delayed launch.</p>""",
        r"Add-OSDStageRunOnce -Name 'Welcome' -Scope 'Machine' -Target '%ProgramFiles%\Contoso\Welcome.exe'",
        """Use an installed test app. Restart and sign in as an administrator. Confirm that the
        app opens once and stays closed at the next sign-in. Check the app’s own result
        separately from the removal of the entry."""),
    'scheduled-tasks': PreviewGuide(
        'Add-OSDStageScheduledTask',
        """<p>Give each task a unique name. Enter a local application path, optional arguments
        and, if needed, a working directory. Keep credentials out of the project.</p>
        <ul><li><strong>At startup</strong> runs before sign-in. Choose every startup or
        once per device.</li>
        <li><strong>At sign-in</strong> supports every sign-in, once per user or once per
        device. Both event triggers allow a delay of 0 to 86400 seconds.</li>
        <li><strong>Once</strong> requires a local date and time. <strong>Daily</strong>
        requires a time. <strong>Weekly</strong> also requires one or more weekdays.</li></ul>
        <p>Use <a href="run.html">Run</a> when the application only needs to open on each sign-in.</p>""",
        r"Add-OSDStageScheduledTask -Name 'Welcome' -Trigger 'AtLogon' -Policy 'OncePerUser' "
        r"-DelaySeconds 30 -Target '%ProgramFiles%\Contoso\Welcome.exe'",
        """Check the trigger and last result in Task Scheduler. With the example policy, sign in
        twice as one user and once as another. After the delay, each account should see the
        installed app once."""),
    'defender-update': PreviewGuide(
        'Add-OSDStageDefenderUpdate',
        """<p>Use this component for Microsoft Defender security intelligence. Choose
        <strong>Check only</strong> to inspect the installed intelligence without downloading
        anything. Update mode uses Windows Update as the only source.</p>
        <p><strong>Maximum age</strong> is a freshness threshold in hours, from 0 to 720.
        For example, a 24-hour limit lets update mode skip a download when the installed
        intelligence is only six hours old. Check mode reports older intelligence as out of date.
        Zero disables the age limit and lets update mode always request an update when online.</p>
        <p>Update mode accepts a timeout of 15 to 600 seconds. The default is 120 seconds.
        <strong>Fail deployment on error</strong> turns a Defender error into a deployment
        failure. It is off by default. An offline device always skips the update and continues.</p>
        <p>Review the separate <a href="windows-update.html">Windows Update</a> component
        for broader servicing at the end of SetupComplete. This Defender check is intended
        to run before other components, so it reports the starting state.</p>""",
        "Add-OSDStageDefenderUpdate -CheckOnly -MaxAgeHours 24",
        """Compare the security intelligence version and update time in Windows Security.
        Check mode should leave the version unchanged. Test update mode without a network
        connection and confirm that deployment continues."""),
}


def preview_content(preview):
    headings = [('builder-settings', 'Builder options'), ('powershell-example', 'PowerShell example'),
                ('verification', 'What to check')]
    body = f"""
        <p><strong>Preview.</strong> You can edit and export these settings in the Builder.
        The released module does not include this command.</p>
        <h2 id="builder-settings">Builder options</h2>
        {preview.options}
        <h2 id="powershell-example">PowerShell example</h2>
        <div class="code-block"><div class="code-heading"><span>PowerShell</span>
          <button class="copy-code" type="button" hidden>Copy</button></div>
          <pre><code data-language="powershell">{escape(preview.example, quote=False)}</code></pre></div>
        <h2 id="verification">What to check</h2>
        <p>{preview.verify}</p>"""
    return body, headings


GROUPS = {
    'Apps and runtimes': [
        Guide('7zip', '7-Zip', 'Choose the installer architecture and prepare the USB cache.', '7zip', ('7Zip',)),
        Guide('adobe-acrobat', 'Adobe Acrobat Unified', 'Stage Acrobat and check the cached installer files.', 'acrobatunified', ('AdobeAcrobatUnified',)),
        Guide('cisco-webex', 'Cisco Webex', 'Select a Webex installer and prepare it for offline use.', 'ciscowebex', ('CiscoWebex',)),
        Guide('cmtrace-open', 'CMTrace Open', 'Stage the log viewer and verify the download.', 'cmtraceopen', ('CMTraceOpen',)),
        Guide('google-chrome', 'Google Chrome Enterprise', 'Stage the enterprise MSI for the target architecture.', 'chrome', ('GoogleChromeEnterprise',)),
        Guide('microsoft-365-apps', 'Microsoft 365 Apps', 'Configure Office apps, languages, licensing and update channels.', 'microsoft365', ('Microsoft365Apps',)),
        Guide('microsoft-company-portal', 'Microsoft Company Portal', 'Prepare the preinstall kit and stage the app in WinPE.', 'companyportal', ('MicrosoftCompanyPortal',)),
        Guide('microsoft-teams', 'Microsoft Teams', 'Prepare the Teams bootstrapper and MSIX for deployment.', 'microsoftteams', ('MicrosoftTeams',)),
        Guide('mozilla-firefox', 'Mozilla Firefox Enterprise', 'Choose a language and architecture for the Firefox MSI.', 'firefox', ('MozillaFirefoxEnterprise',)),
        Guide('runtime-prerequisites', 'Visual C++ and .NET runtimes', 'Compare Visual C++ Redistributable, .NET Runtime and .NET Desktop Runtime.', 'dotnet', ('VisualCRedist', 'DotNetStandaloneRuntime', 'DotNetDesktopRuntime')),
        Guide('visual-studio-code', 'Visual Studio Code', 'Stage the editor and check the installation on a test device.', 'vscode', ('VisualStudioCode',)),
        Guide('zoom-workplace', 'Zoom Workplace', 'Choose a Zoom installer and prepare the download cache.', 'zoom', ('ZoomWorkplace',)),
    ],
    'Windows Updates': [
        Guide('windows-update', 'Windows Update', 'Scan for updates or install them during SetupComplete. Choose which drivers to include.', 'windowsupdate', ('WindowsUpdate',)),
        Guide('defender-update', 'Microsoft Defender Update', 'Check Microsoft Defender security intelligence or refresh it through Windows Update.', 'defender', ('DefenderUpdate',)),
    ],
    'Device settings': [
        Guide('computer-name', 'Computer name', 'Choose a name, build a template from a serial number or prompt in WinPE.', 'computername', ('ComputerName',)),
        Guide('oobe', 'OOBE', 'Skip privacy questions during Windows setup.', 'oobe', ('OOBE',)),
        Guide('regional-settings', 'Regional settings', 'Choose a time zone, country, format, languages and keyboard layouts.', 'regional', ('RegionalSettings',)),
        Guide('run', 'Run', 'Open an installed app at every sign-in.', 'run', ('Run',)),
        Guide('run-once', 'RunOnce', 'Open an installed app once for a profile or the first administrator after restart.', 'runonce', ('RunOnce',)),
        Guide('scheduled-tasks', 'Scheduled tasks', 'Schedule a local application at startup, at sign-in or by date and time.', 'tasks', ('ScheduledTasks',)),
        Guide('shortcuts', 'Shortcuts', 'Create desktop or Start menu shortcuts for all users, including URLs and website favicons.', 'shortcuts', ('Shortcuts',)),
        Guide('default-associations', 'Default associations', 'Set initial apps for file types and protocols, including the browser and PDF reader.', 'associations', ('DefaultAssociations',)),
        Guide('environment-variables', 'Environment variables', 'Set machine variables or extend PATH with additional directories.', 'variables', ('EnvironmentVariables', 'ExtendPath')),
        Guide('file-system', 'Files and folders', 'Copy, create or remove files and directories on the target device.', 'filesystem', ('Files', 'Folders')),
        Guide('registry-staging', 'Registry settings', 'Apply Builder presets or specify registry keys and values.', 'registry', ('RegistrySettings',)),
        Guide('desktop-settings', 'Start menu and taskbar', 'Choose app pins and decide when to apply the Start layout.', 'desktop', ('StartMenu', 'Taskbar')),
        Guide('personalization', 'Wallpaper and lock screen', 'Package images and check the backgrounds applied to Windows.', 'wallpaper', ('Wallpaper', 'LockScreen')),
        Guide('wifi-staging', 'Wi-Fi profiles', 'Stage a wireless profile and review how credentials are handled.', 'wifi', ('WiFiProfiles',)),
        Guide('services', 'Windows services', 'Set the startup type and state of an existing service.', 'services', ('Services',)),
    ],
    'Windows servicing': [
        Guide('windows-capabilities', 'Windows capabilities', 'Add or remove Features on Demand and check the source requirements.', 'capabilities', ('WindowsCapabilities',)),
        Guide('windows-inbox-cleanup', 'Windows Inbox App Cleanup', 'Inspect or remove the inbox apps selected for cleanup.', 'inboxcleanup', ('WindowsInboxCleanup',)),
        Guide('windows-features', 'Windows optional features', 'Enable or disable optional features by name.', 'windowsfeatures', ('WindowsFeatures',)),
    ],
    'Repository packages': [
        Guide('certificate-staging', 'Certificates', 'Stage public root or intermediate CA certificates for the local machine.', 'certificates', ('Certificate',)),
        Guide('driver-packages', 'Driver packages', 'Prepare a driver package and check the installation result.', 'drivers', ('Driver',)),
        Guide('repository', 'Repository packages', 'Publish fonts, scripts and apps with a catalog, manifests and package archives.', 'script', ('Font', 'Script')),
    ],
}
GUIDES = [guide for group in GROUPS.values() for guide in group]
ROUTES = {guide.slug + '.md': 'components/' + guide.slug + '.html' for guide in GUIDES
          if guide.slug not in PREVIEW_GUIDES}
BY_CARD = {card: guide for guide in GUIDES for card in guide.cards}
# Commands that span several cards or don't have a dedicated catalog filter.
RELATED = {
    'DotNetRuntime': 'DotNetStandaloneRuntime',
    'Add-OSDStage': 'Script',
    'Sync-OSDStageRepository': 'Script',
}
CARD_LABELS = {
    'VisualCRedist': 'Visual C++', 'DotNetStandaloneRuntime': '.NET Runtime',
    'DotNetDesktopRuntime': '.NET Desktop Runtime', 'EnvironmentVariables': 'Variables',
    'ExtendPath': 'Extend PATH', 'Files': 'Files', 'Folders': 'Folders',
    'StartMenu': 'Start menu', 'Taskbar': 'Taskbar', 'Wallpaper': 'Wallpaper',
    'LockScreen': 'Lock screen', 'Font': 'Fonts', 'Script': 'Scripts',
}


def guide_for_command(name):
    key = catalog_key(name)
    return BY_CARD.get(RELATED.get(key or name, key))


def catalog_links(guide, back):
    choice = ''
    if len(guide.cards) > 1:
        options = ''.join(f'<option value="{key}">{escape(CARD_LABELS[key])}</option>'
                          for key in guide.cards)
        choice = f'<select class="guide-choice" aria-label="Component to open in Builder">{options}</select>'
    return f"""
      <nav class="guide-catalog" aria-label="Component actions">
        {choice}
        <a class="button primary" href="../builder/#/start/{guide.cards[0]}">Open in Builder
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></a>
        <a class="button secondary" href="{back}">Back to catalog</a>
      </nav>"""


def article(guide, category, commands, body, headings, preset=None):
    back = '../builder/#/browse' + ('/presets' if preset else '')
    source = 'registry-staging' if preset else guide.slug
    source_url = f'https://github.com/roryvossepoel/OSDStage/blob/main/docs/{source}.md'
    source_label = 'Source on GitHub'
    if preset and preset.get('policyUrl'):
        source_url = preset['policyUrl']
        source_label = 'Microsoft policy reference'
    preview = guide.slug in PREVIEW_GUIDES
    source_link = '' if preview else f'<a class="text-link" href="{escape(source_url)}">{source_label}</a>'
    related = ('<a class="text-link" href="oobe-updates.html#update-timing">Compare update stages</a>'
               if guide.slug == 'windows-update' else '')
    def command_link(name):
        target = '#powershell-example' if preview else '../commands.html#' + name
        label = escape(name).replace('OSDStage', 'OSDStage<wbr>')
        return f'<a href="{escape(target)}"><code>{label}</code></a>'

    links = ''.join(command_link(name) for name in commands)
    toc = ''.join(f'<a href="#{escape(key)}">{escape(label)}</a>' for key, label in headings)
    return f'''
    <div class="component-heading">
      <div class="page-intro">
        <p class="eyebrow"><a href="../builder/#/browse">Component catalog</a><span class="guide-group">/ &nbsp;{escape(category)}</span></p>
        <h1><img src="../metadata/icons/{guide.icon}.svg" width="48" height="48" alt="">{escape(guide.title)}</h1>
        <p class="lead">{escape(guide.summary)}</p>
      </div>
      {catalog_links(guide, back)}
    </div>
    <div class="docs-layout">
      <aside class="docs-sidebar">
        <nav class="component-toc" aria-label="On this page">
          <h2>On this page</h2>
          <a href="#overview">Overview</a>{toc}
        </nav>
        <nav class="documentation-links" aria-label="Related resources">
          {related}
          <a class="text-link" href="../troubleshooting.html">Troubleshooting</a>
          {source_link}
        </nav>
      </aside>
      <article class="component-article" id="overview">
        <nav class="component-commands" aria-label="PowerShell commands">
          <h2>PowerShell commands</h2>
          <div>{links}</div>
        </nav>
        <div class="component-prose">{body}</div>
        <div class="component-end"><a class="text-link" href="{back}">Back to catalog</a><a href="#main">Back to top</a></div>
      </article>
    </div>'''


def build_guides(root, out):
    folder = out / 'components'
    index = folder / 'index.html'
    template = index.read_text(encoding='utf-8')
    header = template.partition('<main id="main">')[0] + '<main id="main">'
    footer = '</main>' + template.partition('</main>')[2]
    data = json.loads((root / 'dist/command-reference.json').read_text(encoding='utf-8-sig'))
    reference = {guide: [] for guide in GUIDES}
    for cmd in data['commands']:
        guide = guide_for_command(cmd['name'])
        if guide:
            reference[guide].append(cmd['name'])
        elif catalog_key(cmd['name']):
            raise ValueError(f'No component guide for {cmd["name"]}')
    docs = render_markdown(root, ROUTES)
    presets = {item['id']: item for item in read_presets(root)}
    extra = [Guide(p['id'], p['title'], p['description'], p['id'], (p['row']['name'],))
             for p in presets.values()]
    fallback = []
    lookup = {}
    for group, guides in {**GROUPS, 'Windows presets': extra}.items():
        fallback.append(f'<h2>{escape(group)}</h2><ul>')
        for guide in guides:
            preset = presets.get(guide.slug)
            preview = PREVIEW_GUIDES.get(guide.slug)
            if preview:
                commands = [preview.command]
                body, headings = preview_content(preview)
            elif preset:
                commands = ['Add-OSDStageRegistryValue']
                body, headings = preset_content(preset)
            else:
                commands = reference[guide]
                body, headings = docs[guide.slug + '.md']
            icon = 'metadata/icons/' + guide.icon + '.svg'
            if not commands or not ((root / icon).is_file() or (out / icon).is_file()):
                raise ValueError(f'Missing command or icon for {guide.slug}')
            page = (header.replace('component-index', 'component-page')
                    .replace('Component guides · OSDStage', escape(guide.title) + ' · OSDStage'))
            page = re.sub(r'<meta name="description" content="[^"]+">',
                          f'<meta name="description" content="{escape(guide.summary)}">', page, count=1)
            page += article(guide, group, commands, body, headings, preset) + footer
            (folder / (guide.slug + '.html')).write_text(page, encoding='utf-8')
            fallback.append(f'<li><a href="{guide.slug}.html">{escape(guide.title)}</a></li>')
            # Keep task and cmdlet searches available in the catalog itself.
            terms = ' '.join([group, guide.title, guide.summary, *commands, *(label for _, label in headings)])
            for key in guide.cards:
                if key in lookup:
                    raise ValueError(f'Duplicate component key {key}')
                lookup[key] = {'terms': terms, 'shared': len(guide.cards) > 1}
        fallback.append('</ul>')
    index.write_text(template.replace('<!-- static guide links -->', ''.join(fallback)), encoding='utf-8')
    builder = out / 'builder/index.html'
    payload = json.dumps(lookup, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
    builder.write_text(builder.read_text(encoding='utf-8').replace(
        '<!-- guide index -->', f'<script type="application/json" id="guide-index">{payload}</script>'),
        encoding='utf-8')
    print(f'Built {len(GUIDES) + len(extra)} component guides for {len(lookup)} catalog cards.')
