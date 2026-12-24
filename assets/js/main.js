/* =========================================================================
   Foxira Portfolio renderer.
   Reads window.SITE and renders the current page:
   home / about / software / mods / experience / rdmc.
   ========================================================================= */
(function () {
  "use strict";

  var SITE = window.SITE;
  if (!SITE) return;
  if (('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (window.matchMedia && window.matchMedia('(pointer: coarse)').matches)) {
    document.documentElement.classList.add('touch-device');
  }

  var ALL = SITE.software.concat(SITE.mods);

  /* Project pages live two folders deep (software/<id>/, mods/<id>/), so
     root-relative asset paths from the data file need ../../ up there.
     Listing pages sit at the root and don't need it. */
  var ROOT = document.body.getAttribute("data-root") || (document.body.getAttribute("data-project") ? "../../" : "/Portfolio/");
  function asset(src) { return /^https?:\/\//.test(src) ? src : ROOT + src; }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function byId(id) {
    for (var i = 0; i < ALL.length; i++) if (ALL[i].id === id) return ALL[i];
    return null;
  }
  function pageOf(p) {
    return SITE.software.indexOf(p) !== -1 ? "software" : "mods";
  }
  function ext(url) {
    return ' href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"';
  }



  /* ---- Navigation ---------------------------------------------------- */
  function markNav() {
    var page = document.body.getAttribute("data-page");
    var links = document.querySelectorAll(".nav-links a[data-nav]");
    Array.prototype.forEach.call(links, function (a) {
      if (a.getAttribute("data-nav") === page) a.setAttribute("aria-current", "page");
    });
  }

  /* ---- Home (about me) ----------------------------------------------- */
  function renderHome() {
    var host = document.getElementById("home");
    if (!host) return;
    var p = SITE.profile;
    var h = "";

    h += '<div class="welcome-modal-backdrop" id="welcome-modal" role="dialog" aria-modal="true" aria-labelledby="welcome-title">' +
      '<section class="welcome-modal">' +
        '<div class="welcome-modal-copy">' +
          '<h2 id="welcome-title">Hey, I\'m ' + esc(p.name) + '<span class="hero-period">.</span></h2>' +
          '<p class="welcome-meta">' + esc(p.alias) + ' &middot; 16 · UK</p>' +
          '<p class="welcome-meta welcome-role">' + esc(p.role) + '</p>' +
          '<p class="welcome-description">I enjoy creating software and Minecraft mods, working with communities, and turning ideas into practical projects.</p>' +
          '<button class="btn primary welcome-continue" id="welcome-continue" type="button">Continue <span aria-hidden="true">&rarr;</span></button>' +
        '</div>' +
        '<div class="welcome-modal-visual">' +
          '<img class="welcome-modal-avatar" src="' + esc(p.avatar) + '" alt="Foxira profile picture" width="220" height="275">' +
          '<img class="welcome-modal-skin" src="https://render.namemc.com/skin/3d/body.png?skin=240868391c8deed5&model=slim&theta=35&phi=14&time=146&width=600&height=800" alt="Foxira Minecraft skin" width="220" height="330">' +
        '</div>' +
      '</section>' +
    '</div>';

    h += '<section class="hero about-hero wrap">' +
      '<div class="hero-portrait">' +
        '<img class="avatar" src="' + esc(p.avatar) + '" alt="Foxira avatar" width="270" height="338">' +
        '<p class="portrait-note">Thanks Aya for the pfp</p>' +
      '</div>' +
      '<div class="hero-text">' +
        '<h1>' + esc(p.name) + '<span class="hero-period">.</span></h1>' +
        '<p class="alias">also known as ' + esc(p.alias) + ' &middot; ' + esc(p.location) + '</p>' +
        '<p class="lede">' + esc(p.intro) + '</p>' +
        '<div class="hero-actions">' +
          '<a class="btn" href="/Portfolio/software/">Explore software</a>' +
          '<a class="btn" href="/Portfolio/mods/">Explore mods</a>' +
          '<a class="btn hero-experience" href="/Portfolio/experience/">See my experience</a>' +
        '</div>' +
      '</div>' +
    '</section>';

    var vCount = SITE.vouches.length;
    h += '<section class="section wrap"><div class="reveal proof">' +
      '<div class="proof-num">' + vCount + '</div>' +
      '<div class="proof-body">' +
        '<h2>Vouches</h2>' +
        '<a class="btn" href="/Portfolio/experience/#vouches">See all ' + vCount + ' vouches</a>' +
      '</div>' +
    '</div></section>';

    var featured = [byId("bypasser"), byId("rivet"), byId("this-is-you")].filter(Boolean);
    h += '<section class="section wrap"><div class="reveal">' +
      '<div class="section-head"><h2>Selected work</h2><p class="section-note">Software & modding</p></div>' +
      '<div class="featured-grid">' + featured.map(function (p) {
        var image = p.images && p.images.length ? p.images[0] : null;
        var destination = pageOf(p) + "/" + p.id + "/";
        return '<a class="featured-card" href="' + esc(destination) + '">' +
          '<div class="featured-media' + (p.id === "rivet" ? " featured-media-logo" : "") + '">' + (image ? '<img src="' + esc(asset(image.src)) + '" alt="' + esc(image.alt) + '" loading="lazy">' : '') + '</div>' +
          '<div class="featured-copy"><div class="featured-title"><h3>' + esc(p.name) + '</h3>' +
          (p.status ? '<span class="chip dev">' + esc(p.status) + '</span>' : '') + '</div>' +
          '<p>' + esc(p.tagline) + '</p><span class="featured-link">View project &rarr;</span></div></a>';
      }).join("") + '</div></div></section>';

    host.innerHTML = h;
    var welcome = document.getElementById("welcome-modal");
    var continueButton = document.getElementById("welcome-continue");
    if (continueButton && welcome) {
      document.body.classList.add("welcome-open");
      continueButton.addEventListener("click", function () {
        welcome.classList.add("is-closing");
        document.body.classList.remove("welcome-open");
        window.setTimeout(function () { welcome.remove(); }, 220);
      });
    }
  }

  /* ---- About --------------------------------------------------------- */
  function renderAbout() {
    var host = document.getElementById("about");
    if (!host) return;
    var a = SITE.about;
    var h = "";

    h += '<section class="section wrap"><div class="prose reveal">' +
      '<div class="section-head"><h2>About me</h2></div>' +
      '<p>' + esc(a.intro) + '</p>' +
      '<div class="fact-grid">' +
        '<div class="fact"><h3>Minecraft IGN</h3><p>' + a.ign.map(esc).join(" &middot; ") + '</p></div>' +
        '<div class="fact"><h3>Interests</h3><ul class="plain">' +
          a.interests.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") +
        '</ul></div>' +
      '</div></div></section>';

    h += '<section class="section wrap"><div class="reveal">' +
      '<div class="section-head"><h2>Find me online</h2></div>' +
      '<div class="links-grid">' +
        a.links.map(function (l) {
          var isEmail = l.url.indexOf("mailto:") === 0;
          var isDiscord = l.url.indexOf("https://discord.com/") === 0;
          var label = isEmail ? "Email" : (isDiscord ? "Discord" : l.label);
          return '<a class="btn online-link' + (isEmail ? ' email-link' : '') + '"' + ext(l.url) + '>' +
            esc(label) +
          '</a>';
        }).join("") +
      '</div></div></section>';
    host.innerHTML = h;
  }

  /* ---- Experience ---------------------------------------------------- */
  function historyList(items) {
    return '<ul class="history">' + items.map(function (s) {
      return '<li><span class="h-name">' + esc(s.name) + '</span><span class="h-role">' + esc(s.role) + '</span></li>';
    }).join("") + '</ul>';
  }
  function renderExperience() {
    var host = document.getElementById("experience");
    if (!host) return;
    var e = SITE.experience;
    var h = "";

    h += '<section class="section wrap"><div class="prose reveal">' +
      '<div class="section-head"><h2>Professional experience</h2></div>' +
      '<p>' + esc(e.professional) + '</p>' +
      '<h3>Key skills</h3><ul class="check-list">' +
        e.skills.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") +
      '</ul>' +
    '</div></section>';

    h += '<section class="section wrap"><div class="reveal">' +
      '<div class="section-head"><h2>Server history</h2></div>' +
      '<div class="history-cols">' +
        '<div><h3 class="sub">General</h3>' + historyList(e.servers) + '</div>' +
        '<div><h3 class="sub">Building</h3>' + historyList(e.building) + '</div>' +
      '</div>' +
    '</div></section>';

    h += '<section class="section wrap" id="vouches"><div class="reveal vouch-carousel-wrap">' +
      '<div class="section-head">' +
        '<h2 class="block-title">Vouches</h2>' +
      '</div>' +
      '<div class="vouch-carousel" aria-label="Vouch screenshot carousel">' +
        '<button class="vouch-slide" type="button" data-v="0" aria-label="Open current vouch screenshot">' +
          '<img class="vouch-slide-img" src="' + esc(asset(SITE.vouches[0].img)) + '" alt="Vouch screenshot 1" loading="lazy">' +
        '</button>' +
        '<div class="vouch-progress" aria-hidden="true"><span></span></div>' +
      '</div>' +
    '</div></section>';

    host.innerHTML = h;
    wireVouchViewer(host);
  }

  /* ---- Vouch viewer --------------------------------------------------- */
  function wireVouchViewer(root) {
    var cards = root.querySelectorAll("[data-v]");
    if (!cards.length) return;
    var slide = root.querySelector(".vouch-slide");
    var carousel = root.querySelector(".vouch-carousel");
    var progress = root.querySelector(".vouch-progress span");
    var current = 0, rotation = null, changing = false;
    function showSlide(next) {
      if (changing) return;
      changing = true;
      var nextIndex = (next + SITE.vouches.length) % SITE.vouches.length;
      var item = SITE.vouches[nextIndex];
      var slideImg = slide.querySelector("img");
      slide.classList.add("changing");
      window.setTimeout(function () {
        slideImg.onload = function () {
          slideImg.onload = null;
          current = nextIndex;
          slideImg.alt = "Vouch screenshot " + (current + 1);
          slide.setAttribute("data-v", String(current));
          window.requestAnimationFrame(function () {
            window.requestAnimationFrame(function () {
              slide.classList.remove("changing");
              changing = false;
            });
          });
        };
        slideImg.onerror = function () {
          slideImg.onload = slideImg.onerror = null;
          slide.classList.remove("changing");
          changing = false;
        };
        slideImg.src = asset(item.img);
        if (slideImg.complete && slideImg.naturalWidth) slideImg.onload();
      }, 420);
      if (progress) {
        progress.style.animation = "none";
        void progress.offsetWidth;
        progress.style.animation = "";
      }
    }
    function startRotation() {
      if (rotation) window.clearInterval(rotation);
      rotation = window.setInterval(function () { showSlide(current + 1); }, 5200);
    }
    if (carousel) startRotation();
    var viewer = document.createElement("div");
    viewer.className = "viewer";
    viewer.setAttribute("role", "dialog");
    viewer.setAttribute("aria-modal", "true");
    viewer.setAttribute("aria-label", "Vouch screenshots");
    viewer.innerHTML =
      '<button class="viewer-close" type="button" aria-label="Close">&times;</button>' +
      '<button class="viewer-nav prev" type="button" aria-label="Previous vouch">&larr;</button>' +
      '<button class="viewer-nav next" type="button" aria-label="Next vouch">&rarr;</button>' +
      '<figure class="viewer-stage"><img class="viewer-img" alt=""></figure>';
    document.body.appendChild(viewer);

    var img = viewer.querySelector(".viewer-img");
    var idx = 0, last = null;

    function paint() {
      var v = SITE.vouches[idx];
      img.src = asset(v.img);
      img.alt = "Vouch screenshot";
    }
    function open(i) {
      idx = i; last = document.activeElement; paint();
      viewer.classList.add("open");
      document.body.style.overflow = "hidden";
      viewer.querySelector(".viewer-close").focus();
    }
    function close() {
      viewer.classList.remove("open");
      document.body.style.overflow = "";
      if (last && last.focus) last.focus();
      startRotation();
    }
    function step(d) {
      idx = (idx + d + SITE.vouches.length) % SITE.vouches.length;
      paint();
    }

    Array.prototype.forEach.call(cards, function (c) {
      c.addEventListener("click", function () { open(parseInt(c.getAttribute("data-v"), 10)); });
    });
    viewer.querySelector(".viewer-close").addEventListener("click", close);
    viewer.querySelector(".prev").addEventListener("click", function () { step(-1); });
    viewer.querySelector(".next").addEventListener("click", function () { step(1); });
    viewer.addEventListener("click", function (ev) {
      if (ev.target === viewer) close();
    });
    document.addEventListener("keydown", function (ev) {
      if (!viewer.classList.contains("open")) return;
      if (ev.key === "Escape") close();
      else if (ev.key === "ArrowLeft") step(-1);
      else if (ev.key === "ArrowRight") step(1);
      else if (ev.key === "Tab") {
        var focusable = viewer.querySelectorAll("button:not([disabled])");
        var first = focusable[0], lastButton = focusable[focusable.length - 1];
        if (ev.shiftKey && document.activeElement === first) {
          ev.preventDefault(); lastButton.focus();
        } else if (!ev.shiftKey && document.activeElement === lastButton) {
          ev.preventDefault(); first.focus();
        }
      }
    });
  }

  /* ---- RDMC ---------------------------------------------------------- */
  function renderRdmc() {
    var host = document.getElementById("rdmc");
    if (!host) return;
    var r = SITE.rdmc;
    var h = '<section class="section wrap"><div class="prose reveal">' +
      '<p class="tagline">' + esc(r.intro) + '</p>' +
      '<p>' + esc(r.about) + '</p>' +
      '<h3>Services include</h3><div class="service-grid">' +
        r.services.map(function (s) { return '<div class="service-card"><h4>' + esc(s) + '</h4></div>'; }).join("") +
      '</div>' +
      '<h3>How the handover works</h3><p>' + esc(r.ownership) + '</p>' +
      '<div class="project-links"><a class="btn primary"' + ext(r.url) + '>Visit RDMC Studios</a></div>' +
    '</div></section>';
    host.innerHTML = h;
  }

  /* ---- Gallery ------------------------------------------------------- */
  function galleryHTML(p) {
    var imgs = p.images, multi = imgs.length > 1;
    var h = '<div class="gallery" data-gallery="' + esc(p.id) + '">';
    h += '<div class="gallery-main">' +
      '<img class="gallery-img" src="' + esc(asset(imgs[0].src)) + '" alt="' + esc(imgs[0].alt) + '">' +
      (multi ? '<span class="gallery-count"><span class="g-cur">1</span> / ' + imgs.length + '</span>' : '') +
    '</div>';
    if (multi) {
      h += '<div class="gallery-thumbs" role="tablist" aria-label="' + esc(p.name) + ' screenshots">';
      imgs.forEach(function (im, i) {
        h += '<button class="thumb" type="button" role="tab" data-i="' + i + '"' +
          ' aria-current="' + (i === 0 ? 'true' : 'false') + '"' +
          ' aria-label="Show image ' + (i + 1) + ' of ' + imgs.length + '">' +
          '<img src="' + esc(asset(im.src)) + '" alt="" loading="lazy"></button>';
      });
      h += '</div>';
    }
    return h + '</div>';
  }
  function wireGalleries(root) {
    Array.prototype.forEach.call(root.querySelectorAll("[data-gallery]"), function (g) {
      var p = byId(g.getAttribute("data-gallery"));
      if (!p || p.images.length < 2) return;
      var main = g.querySelector(".gallery-img");
      var cur = g.querySelector(".g-cur");
      var thumbs = g.querySelectorAll(".thumb");
      Array.prototype.forEach.call(thumbs, function (t) {
        t.addEventListener("click", function () {
          var i = parseInt(t.getAttribute("data-i"), 10);
          var im = p.images[i];
          if (!im) return;
          main.src = asset(im.src); main.alt = im.alt;
          if (cur) cur.textContent = String(i + 1);
          Array.prototype.forEach.call(thumbs, function (o) {
            o.setAttribute("aria-current", o === t ? "true" : "false");
          });
        });
      });
    });
  }

  /* ---- Project article ----------------------------------------------- */
  function projectHTML(p) {
    var chips = "";
    if (p.version) chips += '<span class="chip version">v' + esc(p.version) + '</span>';
    if (p.status) chips += '<span class="chip dev">' + esc(p.status) + '</span>';

    var links = "";
    if (p.curseforge) links += '<a class="btn primary"' + ext(p.curseforge) + '>CurseForge</a>';
    if (p.links) p.links.forEach(function (l) {
      links += '<a class="btn"' + ext(l.url) + '>' + esc(l.label) + '</a>';
    });

    var feats = p.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("");
    var tech = p.tech.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");

    return '<article class="project reveal" id="' + esc(p.id) + '">' +
      '<div class="project-head"><h2>' + esc(p.name) + "</h2>" + chips + "</div>" +
      '<p class="project-meta">' + esc(p.meta) + "</p>" +
      '<div class="project-body">' +
        galleryHTML(p) +
        '<div class="project-info">' +
          '<p class="tagline">' + esc(p.tagline) + "</p>" +
          '<p class="desc">' + esc(p.description) + "</p>" +
          '<ul class="features">' + feats + "</ul>" +
          '<div class="tech">' + tech + "</div>" +
          '<div class="project-links">' + links + "</div>" +
        "</div>" +
      "</div>" +
    "</article>";
  }
  function renderProjects(list, hostId) {
    var host = document.getElementById(hostId);
    if (!host) return;
    host.innerHTML = list.map(projectHTML).join("");
    wireGalleries(host);
  }

  /* ---- Preview cards (listing pages) --------------------------------- */
  function previewHTML(p, base) {
    var chips = "";
    if (p.version) chips += '<span class="chip version">v' + esc(p.version) + '</span>';
    if (p.status) chips += '<span class="chip dev">' + esc(p.status) + '</span>';

    var links = "";
    if (p.curseforge) links += '<a class="plink"' + ext(p.curseforge) + '>CurseForge</a>';
    if (p.links) p.links.forEach(function (l) {
      links += '<a class="plink"' + ext(l.url) + '>' + esc(l.label) + '</a>';
    });

    var href = base === "software" ? "/Portfolio/software/" + p.id + "/" : ROOT + base + "/" + p.id + "/";
    var img = p.images && p.images.length ? p.images[0] : null;

    return '<article class="preview reveal" id="' + esc(p.id) + '">' +
      '<a class="preview-media" href="' + esc(href) + '" tabindex="-1" aria-hidden="true">' +
        (img ? '<img src="' + esc(asset(img.src)) + '" alt="" loading="lazy">' : '') +
      '</a>' +
      '<div class="preview-body">' +
        '<div class="preview-head"><h2><a href="' + esc(href) + '">' + esc(p.name) + '</a></h2>' + chips + '</div>' +
        '<p class="project-meta">' + esc(p.meta) + '</p>' +
        '<p class="preview-tag">' + esc(p.tagline) + '</p>' +
        '<p class="preview-desc">' + esc(p.description) + '</p>' +
        '<div class="preview-foot">' +
          '<div class="preview-links">' + links + '</div>' +
          '<a class="btn primary" href="' + esc(href) + '">View project</a>' +
        '</div>' +
      '</div>' +
    '</article>';
  }
  function renderPreviews(list, hostId, base) {
    var host = document.getElementById(hostId);
    if (!host) return;
    host.innerHTML = list.map(function (p) { return previewHTML(p, base); }).join("");
  }

  /* ---- Full project page (software/<id>/ and mods/<id>/) ------------- */
  function renderProjectPage() {
    var host = document.getElementById("project");
    if (!host) return;
    var p = byId(document.body.getAttribute("data-project"));
    if (!p) {
      host.innerHTML = '<section class="section wrap"><p>That project doesn\'t exist.</p>' +
        '<div class="hero-actions"><a class="btn primary" href="/Portfolio/">Back to home</a></div></section>';
      return;
    }
    var isSoft = SITE.software.indexOf(p) !== -1;
    var crumb = '<nav class="crumb"><a href="../../' + (isSoft ? "software" : "mods") +
      '/">&larr; ' + (isSoft ? "Software" : "Mods") + '</a></nav>';
    host.innerHTML = crumb + projectHTML(p);
    wireGalleries(host);
  }

  /* ---- Reveal -------------------------------------------------------- */
  function reveal() {
    var els = document.querySelectorAll(".reveal");
    var reduce = typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof window.IntersectionObserver !== "function") {
      Array.prototype.forEach.call(els, function (e) { e.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    Array.prototype.forEach.call(els, function (e) { io.observe(e); });
  }

  /* ---- Shared footer ------------------------------------------------- */
  function renderFooter() {
    var prefix = "/Portfolio/";
    var footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="wrap footer-inner">' +
        '<div class="footer-brand"><a class="brand" href="' + prefix + '"><span class="mark"></span>Foxira</a>' +
          '<p>Projects · Software · Community</p></div>' +
        '<nav class="footer-links" aria-label="Footer">' +
          '<a href="' + prefix + 'about/">About</a>' +
          '<a href="' + prefix + 'software/">Software</a>' +
          '<a href="' + prefix + 'mods/">Mods</a>' +
          '<a href="' + prefix + 'experience/">Experience</a>' +
          '<a href="' + prefix + 'rdmc/">RDMC Studio</a>' +
          '<a href="https://github.com/f-oxira" target="_blank" rel="noopener noreferrer">GitHub</a>' +
          '<a href="https://www.curseforge.com/members/foxira/projects" target="_blank" rel="noopener noreferrer">CurseForge</a>' +
        '</nav>' +
        '<div class="footer-bottom"><small>© ' + new Date().getFullYear() + ' Foxira</small>' +
          '<a href="#" class="back-top">Back to top ↑</a></div>' +
      '</div>';
    document.body.appendChild(footer);
  }

  /* ---- Boot ---------------------------------------------------------- */
  function boot() {
    markNav();
    var page = document.body.getAttribute("data-page");
    if (page === "home") renderHome();
    else if (document.body.getAttribute("data-project")) renderProjectPage();
    else if (page === "about") renderAbout();
    else if (page === "software") renderPreviews(SITE.software, "projects", "software");
    else if (page === "mods") renderPreviews(SITE.mods, "projects", "mods");
    else if (page === "experience") renderExperience();
    else if (page === "rdmc") renderRdmc();
    renderFooter();
    reveal();
    if (location.hash) {
      var t = document.getElementById(location.hash.slice(1));
      if (t) setTimeout(function () { t.scrollIntoView(); }, 60);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
