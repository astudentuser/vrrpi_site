# VRRPI Bench project page

Static, buildless website for GitHub Pages. The page is in `index.html`; styles and the small citation-copy interaction are in `styles.css` and `script.js`. The camera scene illustration is an inline, original SVG, so no build tools or external image assets are needed.

## Publish with GitHub Pages

1. Put the contents of this `site` folder at the root of your GitHub Pages project repository (so `index.html` is at the repository root).
2. Push the files to GitHub.
3. In the repository, open **Settings → Pages**.
4. Choose **Deploy from a branch**, select the branch you pushed (usually `main`) and the `/(root)` folder, then save.
5. Wait for the Pages deployment to finish. GitHub will show the published URL in the Pages settings.

The page uses a Google Fonts stylesheet when network access is available and falls back to system fonts otherwise. All page structure, styling, and interaction are local files.

## Research links

- Benchmark paper: https://arxiv.org/abs/2601.22228
- Benchmark code: https://github.com/kdeng03/lost-in-space
- VRRPI-Bench: https://huggingface.co/datasets/kdeng03/VRRPI-Bench-V2
- VRRPI-Diag: https://huggingface.co/datasets/kdeng03/VRRPI-Diag
- SKR-ID paper: https://arxiv.org/abs/2611.10483

The website describes the source data collections at a high level and does not redistribute sample frames. Check the licenses and terms for each underlying dataset before downloading or reusing its data.
