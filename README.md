# OSDStage Preview

Develop and review the website and Builder here. The `main` branch of this repository publishes to [preview.osdstage.com](https://preview.osdstage.com/). The [OSDStage repository](https://github.com/roryvossepoel/OSDStage) publishes [osdstage.com](https://osdstage.com/) separately.

## Preview a website change

1. Edit [site/](site/) and update the website checks in [build/](build/) as needed.
2. Push to `main` to build, test and deploy the preview. Pull requests run the same checks and provide an artifact for review. Only `main` can deploy.
3. Check the [workflow run](https://github.com/roryvossepoel/OSDStage-Preview/actions/workflows/preview.yml) and review the [live Builder](https://preview.osdstage.com/builder/). The [deployed revision](https://preview.osdstage.com/preview-source-revision.txt) identifies the exact commit in this repository.

The [preview workflow](.github/workflows/preview.yml) uses this repository's website files, build script and tests. It reads a pinned OSDStage revision for the module version, catalog metadata, icons and validation inputs. Update the checkout `ref` for `roryvossepoel/OSDStage` when testing a new set of module inputs. Links to the public guides and examples use OSDStage `main`.

Preview has its own GitHub Pages environment and domain. There is no scheduled sync. Changes in either repository stay on its own website until explicitly transferred.

## Maintain the deployment workflow

The [workflow page](site/deployment-workflow.html) is built as static HTML. Edit the short step explanations and local guide links in [workflow.json](build/workflow.json). The [renderer](build/workflow.py) reads the PowerShell examples and default locations from the reviewed module docs in the preview build. Change examples at the source. When the module input changes, check the handoffs against the end-to-end flow in its architecture guide.

Run the page tests and `node --test build/test_workflow_browser.cjs` on the built site. Check both views, the direct link to Windows Update and the printed guide. The public page needs no access to the repository to display the workflow.

## Maintain the command reference

The [command reference](site/commands.html) uses the pinned module inputs. The build runs [Export-CommandReference.ps1](build/Export-CommandReference.ps1) with PowerShell 7 (`pwsh`). It checks the public signatures against the module manifest, the task index in `docs/commands.md` and the help in `help/CommandHelp.psd1`. It parses the examples without running them. Update the source help and index alongside module changes, then review the pinned revision on preview.

[The renderer](build/command_reference.py) writes static HTML. Share a command with `commands.html#Add-OSDStageWindowsUpdate`. [Catalog links](build/command_builder.py) open a filtered view without adding the component. Run `node --test build/test_commands_browser.cjs build/test_command_builder.cjs` after the site build to check search, examples and catalog destinations.

## Maintain component guides

The [Component catalog](https://preview.osdstage.com/builder/#/browse) is the entry point for apps, settings and their guides. Old links to `components/` open the catalog. Direct links such as `components/windows-update.html` still open the article. The static index is available when JavaScript is disabled.

[The guide generator](build/component_guides.py) maps catalog cards to reviewed Markdown documents and adds their command names, headings and summaries to catalog search. Edit the source document in OSDStage and update the reviewed revision here to change an article. [The Markdown renderer](build/component_markdown.py) uses PowerShell 7 to convert documents and check the syntax of PowerShell examples without executing them.

[Windows presets](https://preview.osdstage.com/builder/#/browse/presets) use the existing registry package. [The preset generator](build/preset_guides.py) reads the names, values, descriptions and choices from [the Builder](site/builders/core.js). Each preset needs an icon matching its ID. Shared guides use `?component=Taskbar` to select the relevant choice. Links to `builder/#/start/Taskbar` keep the normal Builder steps and filter step 3 without adding a component.

Run the page tests and `node --test build/test_components_browser.cjs` after building the site. These check the generated examples against the source, follow links in both directions and verify that viewing documentation leaves the current deployment intact.

## Maintain troubleshooting

Edit [the symptom list](build/troubleshooting.json) to update the [troubleshooting page](site/troubleshooting.html). Keep symptom IDs stable for shared links. Each workflow step links to one primary symptom. Mark additional symptoms for the same step with `secondary: true`. The [renderer](build/troubleshooting.py) uses the workflow phases, documented paths and reviewed PowerShell checks. Keep diagnostics read-only and limit the recovery example to a plan preview.

After building the site, run the page tests and `node --test build/test_workflow_browser.cjs build/test_troubleshooting_browser.cjs`. Preview CI parses the generated PowerShell examples without executing them.

## Maintain project compatibility

The deployment Builder reads project formats 1, 2 and 3. Format 1 migrates to format 2. Saving uses format 2 unless package versions and hashes are included, in which case it uses format 3. Opening a file never overwrites it.

- Classify each new field as a saved choice or a transient value. Keep secrets and approvals out of project files.
- For a change to the stored structure, keep the existing readers in [project-file.js](site/builder/project-file.js). Give the new format its own reader and explicitly map older settings to the historical behavior. Reject unsupported fields and future formats before replacing the current deployment.
- Keep the [historical samples](build/fixtures/project-history/) and their expected scripts as regression inputs. Add a sample for a new format. Run `node --test build/test_project_files.cjs build/test_project_browser.cjs` against the built site and review any difference in generated PowerShell.

## Publish approved changes

After approval, start a short-lived branch from the latest `OSDStage/main`. Compare the approved preview commit with the last preview commit synchronized with production. Apply only the reviewed changes in `site/` and the relevant website build and test files in `build/`. Check additions, edits and deletions against any changes already made in production.

Open a pull request in [OSDStage](https://github.com/roryvossepoel/OSDStage/pulls) and include the approved preview revision. Keep the preview workflow, domain settings, generated output and module files out of the transfer. Review CI and the website artifact before merging. Verify the live production result and record which preview commit was published.

## Build a local copy

With Node.js and PowerShell 7 on the path and a full checkout of OSDStage next to this repository, run the following in Bash from the preview root. Use the same OSDStage revision as the workflow.

```bash
module_ref=$(awk '/^          ref: / {print $2}' .github/workflows/preview.yml)
work=$(mktemp -d)
cp -R site build LICENSE "$work/"
git -C ../OSDStage archive "$module_ref" OSDStage.psd1 CHANGELOG.md metadata Public help/CommandHelp.psd1 \
  Runtime/OSDStageDeliveryReport.ps1 Examples docs build/Test-DocumentationExamples.ps1 \
  | tar -xf - -C "$work"
cd "$work"
python3 build/build_pages.py
python3 -m unittest discover -s build -p test_pages.py -v
python3 -m http.server 8000 --directory dist/site
```

Open [localhost:8000](http://localhost:8000/). The workflow lists the additional Node.js, PowerShell and Chromium checks.
