/* =========================================================================
   Foxira — portfolio renderer
   Reads window.SITE and renders the current page (home / software / mods).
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

  function categoryOf(p) {
    return SITE.software.indexOf(p) !== -1 ? "Software" : "Minecraft mod";
  }

  function pageOf(p) {
    return SITE.software.indexOf(p) !== -1 ? "software.html" : "mods.html";
  }

  function extAttrs(url) {
    return ' href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"';
  }

  /* ---- Navigation ---------------------------------------------------- */
  function markNav() {
    var page = document.body.getAttribute("data-page");
    var links = document.querySelectorAll(".nav-links a[data-nav]");
    for (var i = 0; i < links.length; i++) {
      if (links[i].getAttribute("data-nav") === page) {
        links[i].setAttribute("aria-current", "page");
      }
    }
  }

  /* ---- Featured cards (home) ----------------------------------------- */
  function renderFeatured() {
    var host = document.getElementById("featured");
    if (!host) return;
    var html = "";
    SITE.featured.forEach(function (id) {
      var p = byId(id);
      if (!p) return;
      var img = p.images[0];
      html +=
        '<a class="card reveal" href="' + pageOf(p) + '#' + esc(p.id) + '">' +
          '<div class="card-media"><img src="' + esc(img.src) + '" alt="' + esc(img.alt) + '" loading="lazy"></div>' +
          '<div class="card-body">' +
            '<div class="card-cat">' + esc(categoryOf(p)) + '</div>' +
            '<h3>' + esc(p.name) + '</h3>' +
            '<p>' + esc(p.tagline) + '</p>' +
            '<span class="card-link">View project <span class="arrow">&rarr;</span></span>' +
          '</div>' +
        '</a>';
    });
    host.innerHTML = html;
  }

  /* ---- Gallery ------------------------------------------------------- */
  function galleryHTML(p) {
    var imgs = p.images;
    var multi = imgs.length > 1;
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
    h += '</div>';
    return h;
  }

  function wireGalleries(root) {
    var galleries = root.querySelectorAll("[data-gallery]");
    Array.prototype.forEach.call(galleries, function (g) {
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
          main.src = im.src;
          main.alt = im.alt;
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
    if (p.curseforge) {
      links += '<a class="btn primary"' + extAttrs(p.curseforge) + '>CurseForge <span class="arrow">&rarr;</span></a>';
    }
    if (p.links) {
      p.links.forEach(function (l) {
        links += '<a class="btn"' + extAttrs(l.url) + '>' + esc(l.label) + ' <span class="arrow">&rarr;</span></a>';
      });
    }

    var feats = "";
    p.features.forEach(function (f) { feats += "<li>" + esc(f) + "</li>"; });

    var tech = "";
    p.tech.forEach(function (t) { tech += "<span>" + esc(t) + "</span>"; });

    return (
      '<article class="project reveal" id="' + esc(p.id) + '">' +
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
      "</article>"
    );
  }

  function renderProjects(list, hostId) {
    var host = document.getElementById(hostId);
    if (!host) return;
    host.innerHTML = list.map(projectHTML).join("");
    wireGalleries(host);
  }

  /* ---- Reveal on scroll ---------------------------------------------- */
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
    if (page === "home") renderFeatured();
    if (page === "software") renderProjects(SITE.software, "projects");
    if (page === "mods") renderProjects(SITE.mods, "projects");
    reveal();

    // Deep-link: scroll to a project anchor after render.
    if (location.hash) {
      var target = document.getElementById(location.hash.slice(1));
      if (target) setTimeout(function () { target.scrollIntoView(); }, 60);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
