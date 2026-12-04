/* =========================================================================
   Portfolio renderer — reads window.PORTFOLIO (assets/data/portfolio.js)
   and renders both pages. No external dependencies.
   ========================================================================= */
(function () {
  "use strict";

  var DATA = window.PORTFOLIO;
  if (!DATA) return;

  /* ------------------------------------------------------------- helpers */
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  var ICONS = {
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m4.5 12.5 5 5 10-11"/></svg>',
    shield:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3 5 5.8v5.4c0 4.4 3 8.1 7 9.8 4-1.7 7-5.4 7-9.8V5.8L12 3Z"/><path d="m9 11.8 2.2 2.2L15.5 9.5"/></svg>',
    drive:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M8.8 4.5h6.4l5.3 9.2-3.2 5.8H6.7l-3.2-5.8 5.3-9.2Z"/><path d="M8.8 4.5 14 13.7m1.2-9.2L9.9 13.7m10.6 0H9.9m-6.4 0 3.2 5.8"/></svg>',
    search:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>',
    code:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16"/></svg>',
    cube:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M12 2.8 20.5 7v10L12 21.2 3.5 17V7L12 2.8Z"/><path d="M3.7 7.2 12 11.5l8.3-4.3M12 11.5v9.4"/></svg>',
    clock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>'
  };

  function categoryById(id) {
    for (var i = 0; i < DATA.categories.length; i++) {
      if (DATA.categories[i].id === id) return DATA.categories[i];
    }
    return null;
  }

  function categoryIcon(id) { return id === "minecraft" ? ICONS.cube : ICONS.code; }

  function slotLabel(p) {
    return categoryById(p.category).prefix + "-" + String(p.slot).padStart(2, "0");
  }

  function isReleased(p) { return p.status === "verified"; }

  function statusBadge(p) {
    return isReleased(p)
      ? '<span class="badge badge-verified">Verified · Released</span>'
      : '<span class="badge badge-dev">In development</span>';
  }

  function counts() {
    var out = { all: DATA.projects.length, released: 0, inDev: 0 };
    DATA.categories.forEach(function (c) { out[c.id] = 0; });
    DATA.projects.forEach(function (p) {
      out[p.category] = (out[p.category] || 0) + 1;
      if (isReleased(p)) out.released++;
      else out.inDev++;
    });
    return out;
  }

  /* -------------------------------------------------------- card rendering */
  function projectCard(project) {
    var cat = categoryById(project.category);
    var media = project.media || [];
    var mainImg = media.length
      ? '<div class="media-frame"><img class="card-media" src="' + esc(media[0].src) + '" alt="' + esc(media[0].alt) + '" loading="lazy" width="854" height="480"></div>'
      : "";
    var thumbs = media.length > 1
      ? '<div class="media-thumbs" role="group" aria-label="Screenshots for ' + esc(project.name) + '">' +
        media.map(function (m, i) {
          return (
            '<button type="button" class="media-thumb' + (i === 0 ? " active" : "") +
            '" data-src="' + esc(m.src) + '" data-alt="' + esc(m.alt) +
            '" aria-label="Show screenshot ' + (i + 1) + ': ' + esc(m.alt) + '">' +
            '<img src="' + esc(m.src) + '" alt="" loading="lazy"></button>'
          );
        }).join("") + "</div>"
      : "";
    var tech = (project.technologies || [])
      .map(function (t) { return '<span class="tech-chip">' + esc(t) + "</span>"; })
      .join("");
    var features = (project.features || [])
      .map(function (f) { return "<li>" + esc(f) + "</li>"; })
      .join("");
    var footRight = project.repository
      ? '<a class="card-link" href="' + esc(project.repository) + '" target="_blank" rel="noopener noreferrer">GitHub ↗</a>'
      : '<span class="card-license">' + esc(project.license || "") + "</span>";
    var versionChip = project.version
      ? ' <span class="version-chip mono' + (isReleased(project) ? "" : " dev") + '">v' + esc(project.version) + "</span>"
      : "";
    var metaLine = (project.completed || "In development") + " · " + project.platforms;

    return (
      '<article class="card card-verified reveal" data-category="' + esc(project.category) + '" data-status="' + esc(project.status) + '" aria-label="' + esc(project.name) + '">' +
        '<div class="card-top">' +
          '<span class="slot-id">ENTRY ' + slotLabel(project) + "</span>" +
          statusBadge(project) +
        "</div>" +
        '<div class="card-body">' +
          '<h3 class="card-title">' + esc(project.name) + versionChip + "</h3>" +
          '<p class="card-meta mono">' + esc(metaLine) + "</p>" +
          mainImg + thumbs +
          '<p class="card-text">' + esc(project.summary) + "</p>" +
          (tech ? '<div class="tech-chips">' + tech + "</div>" : "") +
          (features ? '<p class="needs-label">Key features</p><ul class="feature-list">' + features + "</ul>" : "") +
          '<div class="card-foot">' +
            '<span class="cat-chip cat-' + esc(project.category) + '">' + categoryIcon(project.category) + esc(cat.name) + "</span>" +
            footRight +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  /* ------------------------------------------------------- shared renderers */
  function renderSteps(el) {
    if (!el) return;
    el.innerHTML = DATA.verification.steps
      .map(function (s, i) {
        return (
          '<div class="step-card reveal"><span class="step-num">0' + (i + 1) + "</span>" +
          "<h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></div>"
        );
      })
      .join("");
  }

  function renderPolicy(el) {
    if (!el) return;
    el.innerHTML = DATA.verification.policy
      .map(function (p) { return "<li>" + ICONS.check + "<span>" + esc(p) + "</span></li>"; })
      .join("");
  }

  function renderDriveAudit() {
    var driveSummary = $("#drive-audit-summary");
    if (driveSummary) driveSummary.textContent = DATA.driveAudit.summary;
    var driveStats = $("#drive-audit-stats");
    if (driveStats) {
      driveStats.innerHTML =
        '<div class="audit-stat"><span class="audit-num">' + DATA.driveAudit.reviewed + '</span><span class="audit-label">projects reviewed</span></div>' +
        '<div class="audit-stat"><span class="audit-num ok">' + DATA.driveAudit.included + '</span><span class="audit-label">listed on portfolio</span></div>' +
        '<div class="audit-stat"><span class="audit-num pending">' + DATA.driveAudit.excluded + '</span><span class="audit-label">excluded (owner request)</span></div>';
    }
    var evidenceTypes = $("#evidence-types");
    if (evidenceTypes) {
      evidenceTypes.innerHTML = DATA.driveAudit.evidenceTypes
        .map(function (t) { return "<li>" + ICONS.check + "<span>" + esc(t) + "</span></li>"; })
        .join("");
    }
  }

  function renderRepoTable(tbody) {
    if (!tbody) return;
    tbody.innerHTML = DATA.repositories
      .map(function (r) {
        var badge = r.canVerifyProject
          ? '<span class="badge badge-verified">Project evidence</span>'
          : '<span class="badge badge-neutral">' + esc(r.statusLabel || "Repository") + "</span>";
        return (
          "<tr>" +
          '<td><strong>' + esc(r.name) + '</strong><br><a class="mono" href="' + esc(r.url) +
          '" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a></td>' +
          "<td>" + esc(r.visibility) + "</td>" +
          "<td>" + esc(r.finding) + "</td>" +
          "<td>" + badge + "</td>" +
          "</tr>"
        );
      })
      .join("");
  }

  /* ------------------------------------------------------------ index page */
  function initIndex() {
    var c = counts();

    /* Hero status panel — real numbers only. */
    var statusRows = $("#status-rows");
    if (statusRows) {
      statusRows.innerHTML =
        '<div class="status-row"><dt>Projects listed</dt><dd>' + c.all + "</dd></div>" +
        '<div class="status-row"><dt>Released</dt><dd class="ok">' + c.released + "</dd></div>" +
        '<div class="status-row"><dt>In development</dt><dd class="dev">' + c.inDev + "</dd></div>" +
        '<div class="status-row"><dt>Work categories</dt><dd>' + DATA.categories.length + "</dd></div>";
    }
    var statusDate = $("#status-date");
    if (statusDate) statusDate.textContent = DATA.meta.lastUpdated;

    /* Tabs */
    var tabs = $("#tabs");
    if (tabs) {
      var tabDefs = [{ id: "all", name: "All projects", count: c.all }].concat(
        DATA.categories.map(function (cat) {
          return { id: cat.id, name: cat.name, count: c[cat.id] || 0 };
        })
      );
      tabs.innerHTML = tabDefs
        .map(function (t, i) {
          return (
            '<button class="tab" role="tab" id="tab-' + t.id + '" data-filter="' + t.id +
            '" aria-selected="' + (i === 0 ? "true" : "false") + '" aria-controls="project-grid">' +
            esc(t.name) + '<span class="count">' + t.count + "</span></button>"
          );
        })
        .join("");
    }

    /* Scope chips */
    var scopes = $("#scope-chips");
    function renderScopes(filter) {
      if (!scopes) return;
      var chips = [];
      DATA.categories.forEach(function (cat) {
        if (filter !== "all" && filter !== cat.id) return;
        cat.scopes.forEach(function (s) { chips.push(s); });
      });
      scopes.innerHTML = chips.length
        ? chips.map(function (s) { return '<span class="scope-chip">' + esc(s) + "</span>"; }).join("")
        : "";
      scopes.style.display = chips.length ? "" : "none";
    }

    /* Project grid */
    var grid = $("#project-grid");
    var tabMeta = $("#tab-meta");

    function renderGrid(filter) {
      var items = DATA.projects.filter(function (p) {
        return filter === "all" || p.category === filter;
      });
      if (grid) grid.innerHTML = items.map(projectCard).join("");
      if (tabMeta) {
        var released = items.filter(isReleased).length;
        var inDev = items.length - released;
        var label = filter === "all" ? "all categories" : categoryById(filter).name.toLowerCase();
        tabMeta.textContent =
          "// " + label + " · " + items.length + (items.length === 1 ? " project" : " projects") +
          " · " + released + " released · " + inDev + " in development";
      }
      renderScopes(filter);
      observeReveals(grid || document);
    }

    if (tabs) {
      tabs.addEventListener("click", function (e) {
        var btn = e.target.closest(".tab");
        if (!btn) return;
        $all(".tab", tabs).forEach(function (t) { t.setAttribute("aria-selected", "false"); });
        btn.setAttribute("aria-selected", "true");
        renderGrid(btn.getAttribute("data-filter"));
      });
      tabs.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        var btns = $all(".tab", tabs);
        var idx = btns.indexOf(document.activeElement);
        if (idx === -1) return;
        var next = e.key === "ArrowRight" ? (idx + 1) % btns.length : (idx - 1 + btns.length) % btns.length;
        btns[next].focus();
        btns[next].click();
        e.preventDefault();
      });
    }

    /* Screenshot thumbnail switching (delegated) */
    if (grid) {
      grid.addEventListener("click", function (e) {
        var thumb = e.target.closest(".media-thumb");
        if (!thumb) return;
        var body = thumb.closest(".card-body");
        var main = body && body.querySelector(".card-media");
        if (!main) return;
        main.src = thumb.getAttribute("data-src");
        main.alt = thumb.getAttribute("data-alt");
        $all(".media-thumb", body).forEach(function (t) { t.classList.remove("active"); });
        thumb.classList.add("active");
      });
    }

    renderGrid("all");
    renderSteps($("#steps-grid"));
    renderDriveAudit();
    renderRepoTable($("#repo-table-body"));
    renderPolicy($("#policy-list"));

    var contactNote = $("#contact-note");
    if (contactNote) contactNote.textContent = DATA.profile.contactNote;
  }

  /* ------------------------------------------------------ verification page */
  function initVerification() {
    var c = counts();

    var metaLine = $("#verify-meta");
    if (metaLine) {
      metaLine.innerHTML =
        "<span>" + ICONS.clock + "Analysis date: " + esc(DATA.meta.analysisDate) + "</span>" +
        "<span>" + ICONS.shield + "Projects listed: " + c.all + "</span>" +
        "<span>" + ICONS.check + "Released: " + c.released + "</span>" +
        "<span>" + ICONS.drive + "Drive projects reviewed: " + DATA.driveAudit.reviewed + "</span>";
    }

    var scanList = $("#scan-list");
    if (scanList) {
      scanList.innerHTML = DATA.verification.scanned
        .map(function (s) { return "<li>" + ICONS.search + "<span>" + esc(s) + "</span></li>"; })
        .join("");
    }

    renderDriveAudit();
    renderRepoTable($("#repo-table-body"));

    var ledger = $("#ledger-body");
    if (ledger) {
      ledger.innerHTML = DATA.projects
        .map(function (p) {
          var cat = categoryById(p.category);
          return (
            "<tr>" +
            '<td class="mono">' + slotLabel(p) + "</td>" +
            "<td><strong>" + esc(p.name) + "</strong><br><span class=\"mono\">" +
              (p.version ? "v" + esc(p.version) + " · " : "") +
              esc(p.completed || "in development") + "</span></td>" +
            '<td><span class="cat-chip cat-' + esc(p.category) + '">' + categoryIcon(p.category) + esc(cat.name) + "</span></td>" +
            "<td>" + statusBadge(p) + "</td>" +
            "<td>" + esc(p.evidence) + "</td>" +
            "</tr>"
          );
        })
        .join("");
    }

    renderPolicy($("#policy-list"));
    renderSteps($("#steps-grid"));
  }

  /* ------------------------------------------------------- reveal on scroll */
  var observer = null;
  function observeReveals(root) {
    var els = $all(".reveal", root || document);
    var reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("visible"); });
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      );
    }
    els.forEach(function (el) {
      if (!el.classList.contains("visible")) observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------- boot */
  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.getAttribute("data-page");
    if (page === "verification") initVerification();
    else initIndex();

    $all("[data-year]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
    observeReveals(document);
  });
})();
