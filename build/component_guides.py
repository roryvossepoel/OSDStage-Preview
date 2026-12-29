"""Generate a local guide per source document and connect it to the catalog and help."""
from html import escape
import json
import re
from typing import NamedTuple

from command_builder import catalog_key
from component_markdown import render_markdown


class Guide(NamedTuple):
    slug: str
    title: str
    summary: str
    icon: str
    cards: tuple[str, ...]


# Only navigation and short search descriptions live here. The article, command
# help and examples come from the same reviewed module revision at build time.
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
    'Device settings': [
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
        Guide('windows-update', 'Windows Update', 'Scan for updates or install them during SetupComplete. Choose which drivers to include.', 'windowsupdate', ('WindowsUpdate',)),
    ],
    'Repository packages': [
        Guide('certificate-staging', 'Certificates', 'Stage public root or intermediate CA certificates for the local machine.', 'certificates', ('Certificate',)),
        Guide('driver-packages', 'Driver packages', 'Prepare a driver package and check the installation result.', 'drivers', ('Driver',)),
        Guide('repository', 'Repository packages', 'Publish fonts, scripts and apps with a catalog, manifests and package archives.', 'script', ('Font', 'Script')),
    ],
}
GUIDES = [guide for group in GROUPS.values() for guide in group]
ROUTES = {guide.slug + '.md': 'components/' + guide.slug + '.html' for guide in GUIDES}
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


def catalog_links(guide):
    single = len(guide.cards) == 1
    links = ''.join(
        f'<a class="button {"primary" if single else "secondary"}" href="../builder/#/browse/{key}">'
        f'{"View in catalog" if single else escape(CARD_LABELS[key])}'
        '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></a>'
        for key in guide.cards)
    caption = '' if single else '<span>View in catalog</span>'
    return f'<nav class="guide-catalog" aria-label="View in catalog">{caption}{links}</nav>'


def article(guide, category, commands, body, headings):
    links = ''.join(f'<a href="../commands.html#{name}"><code>{name.replace("OSDStage", "OSDStage<wbr>")}</code></a>'
                    for name in commands)
    toc = ''.join(f'<a href="#{escape(key)}">{escape(label)}</a>' for key, label in headings)
    return f'''
    <div class="component-heading">
      <div class="page-intro">
        <p class="eyebrow"><a href="./">Component guides</a><span class="guide-group">/ &nbsp;{escape(category)}</span></p>
        <h1><img src="../metadata/icons/{guide.icon}.svg" width="48" height="48" alt="">{escape(guide.title)}</h1>
        <p class="lead">{escape(guide.summary)}</p>
      </div>
      {catalog_links(guide)}
    </div>
    <div class="docs-layout">
      <aside class="docs-sidebar">
        <nav class="component-toc" aria-label="On this page">
          <h2>On this page</h2>
          <a href="#overview">Overview</a>{toc}
        </nav>
        <nav class="documentation-links" aria-label="Related resources">
          <a class="text-link" href="./">All component guides</a>
          <a class="text-link" href="../troubleshooting.html">Troubleshooting</a>
          <a class="text-link" href="https://github.com/roryvossepoel/OSDStage/blob/main/docs/{guide.slug}.md">Source on GitHub</a>
        </nav>
      </aside>
      <article class="component-article" id="overview">
        <nav class="component-commands" aria-label="PowerShell commands">
          <h2>PowerShell commands</h2>
          <div>{links}</div>
        </nav>
        <div class="component-prose">{body}</div>
        <div class="component-end"><a class="text-link" href="./">All component guides</a><a href="#main">Back to top</a></div>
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
    sections = []
    topics = []
    for group, guides in GROUPS.items():
        anchor = group.lower().replace(' ', '-')
        topics.append(f'<a href="#{anchor}">{escape(group)}<span class="docs-topic-count">{len(guides)}</span></a>')
        cards = []
        for guide in guides:
            commands = reference[guide]
            if not commands or not (root / 'metadata/icons' / (guide.icon + '.svg')).is_file():
                raise ValueError(f'Missing command or icon for {guide.slug}')
            body, headings = docs[guide.slug + '.md']
            page = (header.replace('component-index', 'component-page')
                    .replace('Component guides · OSDStage', escape(guide.title) + ' · OSDStage'))
            page = re.sub(r'<meta name="description" content="[^"]+">',
                          f'<meta name="description" content="{escape(guide.summary)}">', page, count=1)
            page += article(guide, group, commands, body, headings) + footer
            (folder / (guide.slug + '.html')).write_text(page, encoding='utf-8')
            keywords = ' '.join([*commands, *guide.cards, *(label for _, label in headings)])
            cards.append(f'''<a class="component-entry" href="{guide.slug}.html" data-keywords="{escape(keywords)}">
              <img src="../metadata/icons/{guide.icon}.svg" width="36" height="36" alt="">
              <span><strong>{escape(guide.title)}</strong><small>{escape(guide.summary)}</small></span></a>''')
        sections.append(f'<section class="component-group" aria-labelledby="{anchor}">'
                        f'<h2 id="{anchor}">{escape(group)}</h2><div>{"".join(cards)}</div></section>')
    index.write_text(template.replace('<!-- topics -->', ''.join(topics))
                     .replace('<!-- guides -->', '\n'.join(sections)), encoding='utf-8')
    print(f'Built {len(GUIDES)} component guides for {len(BY_CARD)} catalog cards.')
