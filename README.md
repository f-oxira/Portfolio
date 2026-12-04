# Foxira — Portfolio

A freelance portfolio for **Foxira ([f-oxira](https://github.com/f-oxira))**, covering **Software Development** and **Minecraft Mods**. Pure static HTML/CSS/JS — no build step, no dependencies — hosted on GitHub Pages.

**Live:** https://f-oxira.github.io/Portfolio/

## Pages

| Page | File | Contents |
|---|---|---|
| Home | `index.html` | Intro, selected work, category links |
| Software | `software.html` | Rivet |
| Mods | `mods.html` | This Is You · Foxs Foxy Cosmetics · Foxs Kitty Cosmetics · Foxs Anti Afk |

## Projects

| Project | Category | Status |
|---|---|---|
| Rivet — Rust-native Discord server architect | Software | In development (v0.1.0) |
| This Is You | Minecraft mod | Released (v1.0.0) |
| Foxs Foxy Cosmetics | Minecraft mod | Released (v1.25.0) |
| Foxs Kitty Cosmetics | Minecraft mod | Released |
| Foxs Anti Afk | Minecraft mod | Released |

Every project links to its public CurseForge page (or GitHub for Rivet). Descriptions and feature lists come from the owner's project files and published CurseForge pages. **No project source code is stored here** — images and factual metadata only. No fictional projects, statistics, clients or testimonials.

## Structure

```
index.html / software.html / mods.html   The three pages (shared header + footer)
404.html                                 GitHub Pages not-found page
.nojekyll                                Serve files as-is on GitHub Pages
assets/
  css/style.css                          Editorial dark theme, responsive
  js/main.js                             Renderer — builds each page from the data file
  data/portfolio.js                      ★ All site content lives here (single source of truth)
  img/favicon.svg                        Brand mark
  img/projects/                          Screenshots and brand assets
```

Most screenshots are self-hosted in `assets/img/projects/`. The Kitty Cosmetics and Anti Afk galleries are served from the public CurseForge CDN (`media.forgecdn.net`), since those captures live only on CurseForge.

## Editing content

1. Open `assets/data/portfolio.js` and edit the `software` / `mods` arrays. Each project has `name`, `version` (or `null`), `meta`, `tagline`, `description`, `features`, `tech`, `images` and a `curseforge` or `links` URL.
2. Add real screenshots to `assets/img/projects/` and reference them in `images` (never mockups, never code).
3. `featured` on the home page lists project `id`s to highlight.

Pages, galleries and cards all render from this file automatically.

## Deploying

The site deploys from `main` (root folder) via GitHub Pages. Merge changes into `main` and Pages rebuilds automatically at https://f-oxira.github.io/Portfolio/. All asset paths are relative, so it works at the Pages subpath and locally.

## Local preview

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Any static file server works — there is nothing to build.
