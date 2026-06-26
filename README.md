# Semantic-Aware, Physics-Informed, Geometry-Grounded Weather Synthesis

Project page for our **ECCV 2026** paper.

> A controllable weather synthesis framework that steers an off-the-shelf video editor
> with three structured priors — **semantics** (what it looks like), **dynamics** (how it
> evolves), and **geometry** (where it appears) — to produce diverse, physically realistic
> weather effects. The synthesized data improves autonomous-driving segmentation robustness
> by up to **+14.5% mIoU** under extreme weather.

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy on GitHub Pages

1. Create a repository (e.g. `weathersim-page`) and push these files to the `main` branch.
2. In **Settings → Pages**, set the source to `main` / `root`.
3. The site goes live at `https://<user>.github.io/<repo>/`.

No build step is required — the page is a single self-contained `index.html` plus static assets.

## Structure

```
index.html              # the page
static/css/index.css    # styling (dependency-free)
static/js/index.js      # snow background, copy-to-clipboard, scroll reveal
static/images/          # teaser, overview, semantics, physics, geometry, benchmark
static/videos/demo.mp4  # supplementary demo
static/paper.pdf        # camera-ready PDF
```

## TODO before going public

- Fill in the **arXiv** and **Code** button links in `index.html` (currently `#`).
- Optionally add per-author homepage links (author names currently link to `#`).
