# VRRPI Bench project page

Static, buildless website for GitHub Pages. The page is in `index.html`; styles and the small citation-copy interaction are in `styles.css` and `script.js`. The camera scene illustration is an inline, original SVG, so no build tools or external image assets are needed.

## Publish with GitHub Pages

1. Put the contents of this `site` folder at the root of your GitHub Pages project repository (so `index.html` is at the repository root).
2. Push the files to GitHub.
3. In the repository, open **Settings → Pages**.
4. Choose **Deploy from a branch**, select the branch you pushed (usually `main`) and the `/(root)` folder, then save.
5. Wait for the Pages deployment to finish. GitHub will show the published URL in the Pages settings.

The page uses a Google Fonts stylesheet when network access is available and falls back to system fonts otherwise. The page, quiz and example images are local files.

## Example image terms

The sample pairs are from the 7-Scenes portion of VRRPI-Bench-V2. The
Microsoft Research License Agreement in `assets/7-scenes/LICENSE.rtf`
applies to these images and permits non-commercial use subject to its terms.
Keep the license and `assets/7-scenes/NOTICE.txt` with the images.
No ScanNet or ScanNet++ frames are included here. The terms governing the
full Hugging Face releases should be checked with the dataset maintainers
and original data providers.

## Quiz comparison

The quiz uses eight selected 7-Scenes pairs and their zero-shot labels.
Its optional macro F1 comparison uses the arithmetic mean of the 15 VLM
scores in the 7-Scenes average column of Table 2 in the benchmark paper
(`45.4%`, calculated from the rounded table values). The quiz and paper
use different samples and answer orders, so the comparison is informal.

## Research links

- Benchmark paper: https://arxiv.org/abs/2601.22228
- Benchmark code: https://github.com/kdeng03/lost-in-space
- VRRPI-Bench: https://huggingface.co/datasets/kdeng03/VRRPI-Bench-V2
- VRRPI-Diag: https://huggingface.co/datasets/kdeng03/VRRPI-Diag-V1
- SKR-ID paper: https://arxiv.org/abs/2611.10483

The source collections have separate terms. Check them before downloading or reusing their data.
