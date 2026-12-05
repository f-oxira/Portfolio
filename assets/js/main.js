/* =========================================================================
   Foxira Portfolio renderer.
   Reads window.SITE and renders the current page:
   home / software / mods / experience / rdmc.
   ========================================================================= */
(function () {
  "use strict";

  var SITE = window.SITE;
  if (!SITE) return;

  var ALL = SITE.software.concat(SITE.mods);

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
    return SITE.software.indexOf(p) !== -1 ? "software.html" : "mods.html";
  }
  function ext(url) {
    return ' href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"';
  }
  function arrow() { return ' <span class="arrow">&rarr;</span>'; }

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
    var p = SITE.profile, a = SITE.about;
    var h = "";

    h += '<section class="hero about-hero wrap">' +
      '<img class="avatar" src="' + esc(p.avatar) + '" alt="Foxira avatar" width="148" height="148">' +
      '<div class="hero-text">' +
        '<p class="eyebrow">' + esc(p.role) + '</p>' +
        '<h1>' + esc(p.name) + '</h1>' +
        '<p class="alias">also known as ' + esc(p.alias) + ' &middot; ' + esc(p.location) + '</p>' +
        '<p class="lede">' + esc(p.intro) + '</p>' +
        '<div class="hero-actions">' +
          '<a class="btn primary" href="experience.html">Experience' + arrow() + '</a>' +
          '<a class="btn" href="rdmc.html">RDMC Studio' + arrow() + '</a>' +
        '</div>' +
      '</div>' +
    '</section>';

    h += '<section class="section wrap"><div class="prose reveal">' +
      '<h2>About me</h2>' +
      '<p>' + esc(a.intro) + '</p>' +
      '<div class="fact-grid">' +
        '<div class="fact"><h3>Minecraft IGN</h3><p>' + a.ign.map(esc).join(" &middot; ") + '</p></div>' +
        '<div class="fact"><h3>Interests</h3><ul class="plain">' +
          a.interests.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") +
        '</ul></div>' +
      '</div>' +
    '</div></section>';

    h += '<section class="section wrap"><div class="prose reveal">' +
      '<h2>Why choose me</h2><p>' + esc(a.why) + '</p>' +
      '<h3>I build my own tools</h3><p>' + esc(a.tools) + '</p>' +
    '</div></section>';

    h += '<section class="section wrap"><div class="reveal">' +
      '<h2 class="block-title">Find me online</h2>' +
      '<div class="links-grid">' +
        a.links.map(function (l) {
          return '<a class="link-pill"' + ext(l.url) + '>' + esc(l.label) + '</a>';
        }).join("") +
      '</div>' +
    '</div></section>';

    h += '<section class="section wrap"><div class="tiles reveal">' +
      '<a class="tile" href="software.html"><div class="tile-top"><h3>Software</h3><span class="arrow">&rarr;</span></div>' +
        '<p>Native desktop tools, including Rivet.</p></a>' +
      '<a class="tile" href="mods.html"><div class="tile-top"><h3>Minecraft Mods</h3><span class="arrow">&rarr;</span></div>' +
        '<p>Client-side Fabric mods, published on CurseForge.</p></a>' +
    '</div></section>';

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
      '<h2>Professional experience</h2><p>' + esc(e.professional) + '</p>' +
      '<h3>Key skills</h3><ul class="check-list">' +
        e.skills.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") +
      '</ul>' +
    '</div></section>';

    h += '<section class="section wrap"><div class="reveal">' +
      '<h2 class="block-title">Server history</h2>' +
      '<div class="history-cols">' +
        '<div><h3 class="sub">General</h3>' + historyList(e.servers) + '</div>' +
        '<div><h3 class="sub">Building</h3>' + historyList(e.building) + '</div>' +
      '</div>' +
    '</div></section>';

    h += '<section class="section wrap"><div class="prose reveal">' +
      '<h2>Why choose me</h2><p>' + esc(e.why) + '</p>' +
      '<h3>I build my own tools</h3><p>' + esc(e.tools) + '</p>' +
    '</div></section>';

    h += '<section class="section wrap"><div class="reveal">' +
      '<h2 class="block-title">Vouches</h2>' +
      '<p class="muted-note">' + esc(e.vouchesNote) + '</p>' +
      '<div class="vouches">' +
        SITE.vouches.map(function (v) {
          return '<figure class="vouch">' +
            '<img src="' + esc(v.img) + '" alt="Vouch from ' + esc(v.who) + ', ' + esc(v.role) + '" loading="lazy">' +
            '<figcaption>' + esc(v.who) + ' &middot; ' + esc(v.role) + '</figcaption>' +
          '</figure>';
        }).join("") +
      '</div>' +
    '</div></section>';

    host.innerHTML = h;
  }

  /* ---- RDMC ---------------------------------------------------------- */
  function renderRdmc() {
    var host = document.getElementById("rdmc");
    if (!host) return;
    var r = SITE.rdmc;
    var h = '<section class="section wrap"><div class="prose reveal">' +
      '<p class="tagline">' + esc(r.intro) + '</p>' +
      '<p>' + esc(r.about) + '</p>' +
      '<h3>Services include</h3><ul class="check-list">' +
        r.services.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") +
      '</ul>' +
      '<h3>Ownership</h3><p>' + esc(r.ownership) + '</p>' +
      '<div class="project-links"><a class="btn primary"' + ext(r.url) + '>Visit RDMC Studios' + arrow() + '</a></div>' +
    '</div></section>';
    host.innerHTML = h;
  }

  /* ---- Gallery ------------------------------------------------------- */
  function galleryHTML(p) {
    var imgs = p.images, multi = imgs.length > 1;
    var h = '<div class="gallery" data-gallery="' + esc(p.id) + '">';
    h += '<div class="gallery-main">' +
      '<img class="gallery-img" src="' + esc(imgs[0].src) + '" alt="' + esc(imgs[0].alt) + '">' +
      (multi ? '<span class="gallery-count"><span class="g-cur">1</span> / ' + imgs.length + '</span>' : '') +
    '</div>';
    if (multi) {
      h += '<div class="gallery-thumbs" role="tablist" aria-label="' + esc(p.name) + ' screenshots">';
      imgs.forEach(function (im, i) {
        h += '<button class="thumb" type="button" role="tab" data-i="' + i + '"' +
          ' aria-current="' + (i === 0 ? 'true' : 'false') + '"' +
          ' aria-label="Show image ' + (i + 1) + ' of ' + imgs.length + '">' +
          '<img src="' + esc(im.src) + '" alt="" loading="lazy"></button>';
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
          main.src = im.src; main.alt = im.alt;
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
    if (p.curseforge) links += '<a class="btn primary"' + ext(p.curseforge) + '>CurseForge' + arrow() + '</a>';
    if (p.links) p.links.forEach(function (l) {
      links += '<a class="btn"' + ext(l.url) + '>' + esc(l.label) + arrow() + '</a>';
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

  /* ---- Boot ---------------------------------------------------------- */
  function boot() {
    markNav();
    var page = document.body.getAttribute("data-page");
    if (page === "home") renderHome();
    else if (page === "software") renderProjects(SITE.software, "projects");
    else if (page === "mods") renderProjects(SITE.mods, "projects");
    else if (page === "experience") renderExperience();
    else if (page === "rdmc") renderRdmc();
    reveal();
    if (location.hash) {
      var t = document.getElementById(location.hash.slice(1));
      if (t) setTimeout(function () { t.scrollIntoView(); }, 60);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
