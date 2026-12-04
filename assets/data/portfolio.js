/* =========================================================================
   PORTFOLIO DATA — single source of truth for the entire site.
   -------------------------------------------------------------------------
   POLICY (owner-confirmed):
   - Projects are listed at the owner's discretion, each backed by real
     artifacts (release builds, source archives, READMEs, screenshots)
     reviewed in Google Drive. Release status is shown honestly:
     "verified" = finished release · "in-development" = active project.
   - No project source code is stored in this repository — images only.
   - Never invent names, technologies, clients, statistics or testimonials.

   AUDIT RESULT (2026-12-04): 12 Drive projects reviewed → 3 listed
   (Rivet, Fox's Foxy Cosmetics, This Is You), 9 excluded at owner request.
   ========================================================================= */

window.PORTFOLIO = {
  meta: {
    lastUpdated: "2026-12-04",
    analysisDate: "2026-12-04"
  },

  profile: {
    name: "Fox",
    handle: "f-oxira",
    authorName: "Foxira",
    role: "Freelance Developer",
    github: "https://github.com/f-oxira",
    tagline: "Software Development & Minecraft Mods",
    contactNote:
      "Additional contact channels (email, Discord, etc.) have not been " +
      "provided yet and will be listed here once confirmed."
  },

  categories: [
    {
      id: "software",
      name: "Software Development",
      prefix: "SW",
      description:
        "Applications, bots, and backend systems, verified against real artifacts.",
      scopes: [
        "Discord Bots",
        "Automation Tools",
        "Web Applications",
        "APIs",
        "Backend Systems",
        "Desktop Applications",
        "Utilities"
      ]
    },
    {
      id: "minecraft",
      name: "Minecraft Mods",
      prefix: "MC",
      description:
        "Released Minecraft mods, checked against release JARs, source " +
        "archives, documentation and in-game screenshots.",
      scopes: ["Fabric", "Client-side", "Java"]
    }
  ],

  /* -----------------------------------------------------------------------
     PROJECT ENTRIES — 3 owner-approved projects.
     ----------------------------------------------------------------------- */
  projects: [
    {
      id: "sw-01",
      slot: 1,
      category: "software",
      status: "in-development",
      name: "Rivet",
      version: "0.1.0",
      completed: null,
      platforms: "Windows-first desktop · native Rust / egui",
      license: null,
      summary:
        "A Discord server architect: describe your community once and Rivet's AI " +
        "writes the channels, categories, roles and rules — checked against " +
        "Discord's real limits — then keeps everything in one place. A native " +
        "Rust rewrite of the original single-file HTML app, with Firebase " +
        "accounts and Supabase-synced projects and documents.",
      technologies: ["Rust", "egui / eframe (OpenGL)", "Firebase Auth", "Supabase", "Anthropic / Groq APIs", "Windows Credential Manager"],
      features: [
        "AI server architecture: describe your server and pick a size — generates a full channel list and role hierarchy, validated against Discord's limits",
        "Visual layout editor for categories, text/voice channels and roles — with undo, JSON import/copy and save-to-Library",
        "Role editing: colours, hoisting, mentionability and common permissions",
        "Library and Gallery of saved layouts and documents, synced from Supabase after sign-in",
        "AI chat and generation through your own Anthropic or Groq API key, stored in Windows Credential Manager",
        "Firebase email/password accounts with in-app email verification and opt-in saved login"
      ],
      media: [
        { src: "assets/img/projects/rivet-logo.png",
          alt: "Rivet logo — a black aperture-style mark with a pink outline" }
      ],
      evidence:
        "23 Windows release builds (latest Rivet-9bbebe2.exe, 2026-11-18) and 60 " +
        "source archives in Drive; native README, Cargo manifest, release notes, " +
        "design docs and brand assets reviewed on 2026-12-04. Public repository " +
        "f-oxira/Rivet-Public exists (currently empty).",
      repository: "https://github.com/f-oxira/Rivet-Public"
    },
    {
      id: "mc-01",
      slot: 1,
      category: "minecraft",
      status: "verified",
      name: "Fox's Foxy Cosmetics",
      version: "1.25.0",
      completed: "2026-11",
      platforms: "Minecraft 26.1–26.3 · Fabric · client-side",
      license: "All Rights Reserved",
      summary:
        "A client-side cosmetic mod that gives your Minecraft character a fully " +
        "customisable fox-inspired look — ears, animated tails, capes, kitsune " +
        "masks and emotes — personalised through a sleek in-game GUI with live " +
        "previews. No server installation required.",
      technologies: ["Java 25", "Fabric Loader 0.19.0+", "Fabric API", "Minecraft 26.x"],
      features: [
        "Fox ears: 40 colours, 6 sculpted styles, top/side placement and 4 angles, with independent idle and movement animation",
        "Animated tails, 20-colour capes, kitsune masks, collars with a fox-head charm, paw gloves and paw shoes",
        "18 full-set variants — one pick recolours every cosmetic piece together",
        "10 particle auras (Flame, Frost, Foxfire, Cherry Petals…) at three intensity levels",
        "8 fox emotes from a radial popup wheel — Howl, Curled Sleep, Sit, Play Bow, Tail Wag, Ear Flick, Groom, Sniff — with first-person camera follow",
        "Draggable click GUI (K) with live front-and-back preview, 6 accent themes, and settings that migrate across every update"
      ],
      media: [
        { src: "assets/img/projects/foxy-emote-wheel.png",
          alt: "Foxy Cosmetics emote wheel in-game, with the Curled Sleep slice highlighted" },
        { src: "assets/img/projects/foxy-emote-sleep.png",
          alt: "A Minecraft character with fox ears and tail performing the Curled Sleep emote" }
      ],
      evidence:
        "Release JARs 1.24.0 and 1.25.0 (plus mc26.3 copies), the 201-file source " +
        "tree, CurseForge description and changelog, QA report and exact-JAR " +
        "gameplay screenshots reviewed in Google Drive on 2026-12-04.",
      repository: null
    },
    {
      id: "mc-02",
      slot: 2,
      category: "minecraft",
      status: "verified",
      name: "This Is You",
      version: "1.0.0",
      completed: "2026-12",
      platforms: "Minecraft 26.2 · Fabric · client-side",
      license: "Proprietary (All Rights Reserved)",
      summary:
        "Show up as yourself: an identity mod inspired by pronouns.page. Set your " +
        "names and pronouns, pick your flags, wear pride capes and tags, and share " +
        "a profile card anyone can open with one key — backed by a privacy-aware " +
        "cloud profile with live sync. Servers never need the mod installed.",
      technologies: ["Java 25", "Fabric Loader / API", "Supabase (Postgres, Realtime, Edge Functions)", "Web admin dashboard"],
      features: [
        "Profiles with names and pronoun sets (each with an opinion), tagline, mood, bio, interests and links — one-click import from pronouns.page",
        "297 searchable flags (42 pride flags plus countries and regions) shown above the name tag with smooth cross-fade cycling",
        "Pride capes and identity tags anyone can wear, plus granted role tags (Founder, Early supporter, Bug reporter, Tester…)",
        "Per-field privacy enforced server-side, full profile hiding, and separate personas per server",
        "Live sync via Supabase Realtime with polling fallback; name-based lookup supports offline-mode servers",
        "Friends, guestbook and reports with an admin dashboard, read-only web profiles, and 6 languages (EN, ES, DE, FR, PT, PL)"
      ],
      media: [
        { src: "assets/img/projects/tiy-profile-card.png",
          alt: "This Is You profile card showing names, pronouns, flags, role tags and a guestbook entry" },
        { src: "assets/img/projects/tiy-pride-capes.png",
          alt: "This Is You pride capes screen with cape options" }
      ],
      evidence:
        "Release JARs this-is-you-1.0.0 and this-is-you-admin-1.0.0, the full " +
        "source archive, the 25 KB project README, licence and an eight-image " +
        "CurseForge gallery reviewed in Google Drive on 2026-12-04.",
      repository: null
    }
  ],

  /* -----------------------------------------------------------------------
     AUDIT FINDINGS — factual results, safe for public display.
     ----------------------------------------------------------------------- */
  repositories: [
    {
      name: "f-oxira/Portfolio",
      url: "https://github.com/f-oxira/Portfolio",
      visibility: "Private",
      statusLabel: "Site repository",
      finding:
        "Holds this portfolio site only. No project source code is stored or " +
        "published here — images and factual metadata only.",
      canVerifyProject: false
    },
    {
      name: "f-oxira/Rivet-Public",
      url: "https://github.com/f-oxira/Rivet-Public",
      visibility: "Public",
      statusLabel: "Project repository",
      finding:
        "Public repository for the Rivet desktop app (created 2026-11-16), " +
        "currently empty while the app is in active development.",
      canVerifyProject: false
    }
  ],

  driveAudit: {
    date: "2026-12-04",
    reviewed: 12,
    included: 3,
    excluded: 9,
    summary:
      "The owner's Google Drive was audited folder by folder: release builds " +
      "and JARs, source archives (read in place, never copied into this site), " +
      "READMEs, QA reports, changelogs, real screenshots and brand assets. " +
      "12 projects were reviewed; 3 are listed — two finished releases and one " +
      "active development project (Rivet). 9 were excluded at the owner's " +
      "request, including Discord bots, Linux builds and apps, and unfinished mods.",
    evidenceTypes: [
      "Release binaries / mod JARs with version numbers and dates",
      "Source archives inspected read-only for stack and feature facts",
      "Project READMEs, design notes, QA reports and changelogs",
      "Real screenshots and brand assets used on the project cards"
    ]
  },

  verification: {
    scanned: [
      "Google Drive: Apps & Projects and Minecraft Mods folders, file by file",
      "Release folders, source archives, docs, previews and screenshot galleries",
      "Connected GitHub account: repositories, contents, releases and profile",
      "Workspace files and git history of the portfolio repository",
      "Owner instructions on which projects to list"
    ],
    steps: [
      {
        title: "Scan",
        text: "Every project folder in the owner's Drive is inventoried, and the connected GitHub account is audited via the GitHub API."
      },
      {
        title: "Verify",
        text: "A project's stack, features and status are read from real artifacts — release builds, source archives and documentation — never assumed."
      },
      {
        title: "Publish",
        text: "Owner-approved projects go live with real media, an evidence record and an honest status label: released, or in development."
      }
    ],
    policy: [
      "Every project is owner-approved and backed by real artifacts.",
      "Release status is shown honestly — released vs in development.",
      "No fictional projects, clients, reviews, or testimonials.",
      "No invented statistics, metrics, or experience claims.",
      "Screenshots and logos are real assets from the owner's files.",
      "No project source code is stored in this repository."
    ]
  }
};
