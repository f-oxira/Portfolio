# Fox — Freelance Portfolio

A professional, verification-first freelancer portfolio for **Fox ([f-oxira](https://github.com/f-oxira))**, covering **Software Development** and **Minecraft Mods**. Pure static HTML/CSS/JS — no build step, no dependencies — ready for GitHub Pages.

**Listed projects (owner-approved, evidence-backed):**

| Project | Category | Status |
|---|---|---|
| Rivet — Rust-native Discord server architect | Software Development | In development (v0.1.0) |
| Fox's Foxy Cosmetics | Minecraft Mods | Released (v1.25.0) |
| This Is You | Minecraft Mods | Released (v1.0.0) |

> **Policy:** every claim comes from real artifacts (release builds, source archives, READMEs, QA docs, screenshots) reviewed in the owner's Google Drive. Status labels are honest — *released* vs *in development*. **No project source code is stored in this repository** — images and factual metadata only. No fictional projects, statistics, clients or testimonials.

## Structure

```
index.html                  Main portfolio page (project showcase + verification)
verification.html           Verification report (Drive audit, evidence ledger, policy)
404.html                    GitHub Pages not-found page
.nojekyll                   Serve files as-is on GitHub Pages
assets/
  css/style.css             Design system (dark theme, responsive)
  js/main.js                Renderer — builds both pages from the data file
  data/portfolio.js         ★ ALL site content lives here (single source of truth)
  img/favicon.svg           Brand mark
  img/projects/             Real screenshots and brand assets from the owner's Drive
```

## Adding or updating a project

1. Open `assets/data/portfolio.js` and add/edit an entry following the schema of the three live projects (`name`, `version`, `completed`, `platforms`, `license`, `summary`, `technologies`, `features`, `media`, `evidence`, `repository`, `status`).
2. `status: "verified"` = finished release · `status: "in-development"` = active project. Label honestly.
3. Put **real** screenshots or brand assets in `assets/img/projects/` (never mockups, never code).
4. Update `meta.lastUpdated` and the `driveAudit` counts.

Cards, tabs, counters, the status panel and the verification ledger all update automatically.

## Deploying to GitHub Pages

1. Merge this branch into `main` (or deploy from the current branch).
2. **Settings → Pages → Build and deployment → Source: "Deploy from a branch"**.
3. Select the branch (`main`) and folder **`/ (root)`**, then Save.
4. The site will be served at `https://f-oxira.github.io/Portfolio/`.

Notes:
- The repository is currently **private**. Free GitHub Pages hosting requires making it public (which also lets visitors audit the site source).
- All asset paths are relative, so the site works at the Pages subpath and locally.
- `.nojekyll` is included; `google_drive/` (connector scratch space) is gitignored.

## Local preview

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Any static file server works — there is nothing to build.
