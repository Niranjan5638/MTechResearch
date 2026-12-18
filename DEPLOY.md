# DEPLOY.md — finishing the publication

## What is already done

- The complete site is **committed and pushed** to `https://github.com/Niranjan5638/MTechResearch` on `main`.
  Latest content commit before this file: `64d01f9` (site), `b9c4627` (Pages workflow).
- The repository contains everything the site needs: `index.html`, `modules/` (14 pages), `glossary.html`, `sources.html`, `reading-order.html`, `assets/` (css, js, quiz data, 14 SVG diagrams), `TOPIC_MAP.md`, `SOURCES.md`, `README.md`, `.nojekyll`.
- The site has been tested locally: no console errors, no missing files, no horizontal scroll at 360 px or 1440 px, every module has a diagram, an interactive element, a 5–7 question quiz and citations (see `README.md` and `tools/`).

## What is NOT done, and why

**GitHub Pages is not enabled yet, so `https://niranjan5638.github.io/MTechResearch/` returns HTTP 404.**

The push worked, but enabling Pages did not. Every attempt through the API was refused:

```
gh api -X POST repos/Niranjan5638/MTechResearch/pages -f source[branch]=main -f source[path]=/
→ 403 {"message":"Resource not accessible by integration"}
```

The GitHub App that this session uses has write access to repository contents but not the **Pages** permission, so it can push files and cannot change repository settings. That is a permission limit, not a failure of the site.

## Finish it — pick one of three routes

### Route A — the website interface (30 seconds, no tools)

1. Open <https://github.com/Niranjan5638/MTechResearch/settings/pages>.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Branch: **main**. Folder: **/ (root)**. Press **Save**.
4. Wait 1–2 minutes. The page will show “Your site is live at https://niranjan5638.github.io/MTechResearch/”.

### Route B — GitHub CLI, from a machine where you are signed in

```bash
gh auth login                                     # if not already signed in
gh api -X POST repos/Niranjan5638/MTechResearch/pages \
  -f 'source[branch]=main' -f 'source[path]=/'
gh api repos/Niranjan5638/MTechResearch/pages       # check: status should be "built"
```

### Route C — the workflow already in the repository

`.github/workflows/pages.yml` was pushed with the site. It deploys the repository root to Pages on every push to `main`, and its `actions/configure-pages` step is set to `enablement: true`, which turns Pages on if the run is permitted to.

- Check it at <https://github.com/Niranjan5638/MTechResearch/actions>.
- If the run fails with a permissions error, use Route A or B once; after that the workflow keeps the site up to date on every push.

## Verify the publication

```bash
curl -s -o /dev/null -w "%{http_code}\n" https://niranjan5638.github.io/MTechResearch/
# expect: 200
curl -s https://niranjan5638.github.io/MTechResearch/ | head -5
# expect: <!doctype html> ... <title>IC Verification &amp; Security: a beginner's course</title>
```

Then check three pages by hand, because these are the ones that prove the assets resolved:

- `https://niranjan5638.github.io/MTechResearch/` — landing page, curriculum map, module cards with study times.
- `https://niranjan5638.github.io/MTechResearch/modules/m11-cnn-watermarking.html` — a diagram, two widgets, a 7-question quiz.
- `https://niranjan5638.github.io/MTechResearch/sources.html` — the source table with page ranges and URLs.

## Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| URL still 404 after 5 minutes | Pages was saved but the first build has not run | Check the **Actions** tab for a `pages build and deployment` run; check **Settings → Pages** for the live URL it reports |
| Pages shows the README instead of the site | Source folder set to `/docs` | Set it back to `/ (root)` |
| CSS or JS missing (unstyled page) | Jekyll processing of the asset paths | `.nojekyll` is already in the repository root; confirm it is present at the top level, not inside a folder |
| 404 on a module page | A file was not pushed | `git ls-tree -r origin/main --name-only | grep modules/` should list 14 files |

## Re-publishing after an edit

```bash
git clone https://github.com/Niranjan5638/MTechResearch.git
cd MTechResearch
# edit the page, or edit tools/src/*.html and run: python3 tools/build.py
git add -A && git commit -m "Update ..." && git push
```

Pages rebuilds automatically on every push to `main` once it is enabled.
