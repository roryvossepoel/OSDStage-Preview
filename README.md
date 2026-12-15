# OSDStage Preview

This repository publishes the isolated website preview at **https://preview.osdstage.com/**.

The source of truth is [`roryvossepoel/OSDStage`](https://github.com/roryvossepoel/OSDStage), branch [`preview/platform-navigation`](https://github.com/roryvossepoel/OSDStage/tree/preview/platform-navigation), reviewed in [PR #251](https://github.com/roryvossepoel/OSDStage/pull/251).

Only generated website files are published here. The production branch and PowerShell module are unaffected. Generated content must not be edited here; update the source preview branch instead.

## Publishing

The `Sync preview website` GitHub Actions workflow runs when triggered manually or on a schedule. It downloads the exact source-branch commit, builds with `build/build_pages.py`, runs static/unit checks, then publishes `dist/site` through GitHub Pages.

GitHub Pages source should be configured as **GitHub Actions** and its custom domain set to **preview.osdstage.com**. CNAME DNS should point to `roryvossepoel.github.io`.
