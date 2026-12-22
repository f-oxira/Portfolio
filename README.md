# Foxira Portfolio

A personal portfolio for **Foxira (also known as Rings, [f-oxira](https://github.com/f-oxira))**: Minecraft staff member, builder, Discord configuration specialist (RDMC), and developer of an operating system, native software, websites and Fabric mods. Pure static HTML/CSS/JS, no build step, hosted on GitHub Pages.

**Live:** https://f-oxira.github.io/Portfolio/

## Pages

| Page | File | Contents |
|---|---|---|
| Home | `index.html` | About me, interests, why choose me, link cards |
| Software | `software.html` | Preview cards for Bypasser, FyLith, Rivet |
| Mods | `mods.html` | Preview cards for This Is You, Foxs Foxy Cosmetics, Foxs Kitty Cosmetics, Foxs Anti Afk |
| Project pages | `software/<id>/index.html`, `mods/<id>/index.html` | Full detail page for each project, linked from its preview card |
| Experience | `experience.html` | Staffing experience, skills, server history, all 41 vouch screenshots |
| RDMC | `rdmc.html` | RDMC Studio Discord configuration service |

The browser tab title is "Foxira Portfolio" on every page. There is no footer.

## Content sources

- About me, experience, server history, links and RDMC text come from the About profile in the owner's Rivet application. The why-choose-me results were written with the owner.
- The avatar (`assets/img/foxira.jpg`) and the 41 vouch screenshots (`assets/img/vouches/`) are real assets from Rivet, extracted from its embedded vouch archive. Every vouch in Rivet's data is included except `v7`, which has no screenshot. Captions were checked against the screenshots with OCR; names the screenshots themselves truncate are kept as-is.
- Project descriptions and feature lists come from the owner's project files and public CurseForge pages. Bypasser and FyLith come from the owner's `Bypasser` and `FyLith.Page` GitHub repositories.
- Most project screenshots are self-hosted in `assets/img/projects/`. The Kitty Cosmetics and Anti Afk galleries load from the public CurseForge CDN (`media.forgecdn.net`). Bypasser and FyLith screenshots are the preview artwork from the owner's repositories.

No project source code is stored here. No fictional projects, statistics, clients or testimonials. The site uses no em dashes.

## Structure

```
index.html / software.html / mods.html / experience.html / rdmc.html
404.html                          GitHub Pages not-found page
.nojekyll                         Serve files as-is on GitHub Pages
software/<id>/index.html          Full page per software project (bypasser, fylith, rivet)
mods/<id>/index.html              Full page per mod (this-is-you, foxy-cosmetics, kitty-cosmetics, anti-afk)
assets/
  css/style.css                   Editorial dark theme, responsive
  js/main.js                      Renderer, builds each page from the data file
  data/portfolio.js               All site content (single source of truth)
  img/favicon.svg                 Brand mark
  img/foxira.jpg                  Avatar
  img/projects/                   Project screenshots and brand assets
  img/vouches/                    All 41 real vouch screenshots
```

## Editing content

Open `assets/data/portfolio.js`. It holds `profile`, `about`, `experience`, `vouches`, `rdmc`, `software` and `mods`. Pages, preview cards, galleries and per-project detail pages render from this file automatically. Add real images to `assets/img/` and reference them; never add code or mockups.

## Deploying

The site deploys from `main` (root folder) via GitHub Pages. Merge changes into `main` and Pages rebuilds automatically. All asset paths are relative.

## Local preview

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```
