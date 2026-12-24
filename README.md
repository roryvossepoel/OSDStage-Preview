# OSDStage Preview

[preview.osdstage.com](https://preview.osdstage.com/) mirrors the website built from [OSDStage main](https://github.com/roryvossepoel/OSDStage/tree/main). The site uses the same page titles, documentation links and assets as [osdstage.com](https://osdstage.com/).

Work on [preview/platform-navigation](https://github.com/roryvossepoel/OSDStage/tree/preview/platform-navigation) stays on that branch. Pushing changes there does not update either website.

## How the mirror works

The [Publish OSDStage preview](.github/workflows/preview.yml) workflow checks out the latest commit on OSDStage main, runs `build/build_pages.py` with `OSDSTAGE_DOCS_REF=main` and tests the result. It deploys to this repository's GitHub Pages environment and verifies the published files. The [source revision](https://preview.osdstage.com/preview-source-revision.txt) identifies the commit used for the last preview deployment.

The workflow runs on a schedule, on manual dispatch and when the workflow file changes on this repository's main branch. The preview domain can lag behind production until the next successful run. Website content is maintained in the OSDStage source repository.

GitHub Pages uses **GitHub Actions** and the custom domain **preview.osdstage.com**. The CNAME record points to `roryvossepoel.github.io`.
