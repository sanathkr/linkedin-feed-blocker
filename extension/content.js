// Calm Feed for LinkedIn: hides the home feed, keeps messaging and notifications.
(() => {
  const ROOT = document.documentElement;
  let enabled = true;

  // Home feed lives at /, /feed/, /feed/foryou/, /feed/following/ ...
  // Single shared posts (/feed/update/...) stay viewable.
  const isFeed = () => {
    const p = location.pathname;
    return p === "/" || (/^\/feed(\/|$)/.test(p) && !p.startsWith("/feed/update"));
  };

  // Calm lake at dawn, drawn inline so LinkedIn's page rules can't block it.
  const CALM_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 260\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" aria-label=\"Calm lake at dawn\"> <defs> <linearGradient id=\"lfb-sky\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"> <stop offset=\"0\" stop-color=\"#b9cbe6\"/> <stop offset=\"0.55\" stop-color=\"#f3d9cf\"/> <stop offset=\"1\" stop-color=\"#fbe8d6\"/> </linearGradient> <linearGradient id=\"lfb-lake\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"> <stop offset=\"0\" stop-color=\"#e9d6d2\"/> <stop offset=\"1\" stop-color=\"#9fb4d3\"/> </linearGradient> <radialGradient id=\"lfb-glow\" cx=\"0.5\" cy=\"0.5\" r=\"0.5\"> <stop offset=\"0\" stop-color=\"#fff6e6\" stop-opacity=\"0.9\"/> <stop offset=\"1\" stop-color=\"#fff6e6\" stop-opacity=\"0\"/> </radialGradient> </defs> <rect width=\"560\" height=\"170\" fill=\"url(#lfb-sky)\"/> <circle cx=\"300\" cy=\"100\" r=\"80\" fill=\"url(#lfb-glow)\"/> <circle cx=\"300\" cy=\"102\" r=\"20\" fill=\"#fff3e0\"/> <path d=\"M0 122 Q70 98 140 112 Q210 126 280 112 Q350 98 420 116 Q490 132 560 110 V170 H0Z\" fill=\"#a9b8d4\" opacity=\"0.7\"/> <path d=\"M0 142 Q90 120 180 136 Q270 150 360 132 Q450 116 560 138 V170 H0Z\" fill=\"#8199bd\" opacity=\"0.85\"/> <path d=\"M0 160 Q100 146 200 156 Q300 166 400 152 Q480 142 560 156 V170 H0Z\" fill=\"#5f7aa3\"/> <rect y=\"170\" width=\"560\" height=\"90\" fill=\"url(#lfb-lake)\"/> <ellipse cx=\"300\" cy=\"190\" rx=\"40\" ry=\"5\" fill=\"#fff3e0\" opacity=\"0.55\"/> <ellipse cx=\"300\" cy=\"204\" rx=\"26\" ry=\"3\" fill=\"#fff3e0\" opacity=\"0.4\"/> <ellipse cx=\"300\" cy=\"216\" rx=\"14\" ry=\"2\" fill=\"#fff3e0\" opacity=\"0.3\"/> <g stroke=\"#ffffff\" stroke-opacity=\"0.35\" stroke-width=\"1.5\" stroke-linecap=\"round\"> <line x1=\"60\" y1=\"196\" x2=\"130\" y2=\"196\"/> <line x1=\"420\" y1=\"206\" x2=\"500\" y2=\"206\"/> <line x1=\"150\" y1=\"226\" x2=\"250\" y2=\"226\"/> <line x1=\"380\" y1=\"240\" x2=\"450\" y2=\"240\"/> </g> <path d=\"M120 70 q5 -4 10 0 q5 -4 10 0\" fill=\"none\" stroke=\"#6b7c99\" stroke-width=\"1.5\" stroke-linecap=\"round\"/> <path d=\"M150 58 q4 -3 8 0 q4 -3 8 0\" fill=\"none\" stroke=\"#6b7c99\" stroke-width=\"1.3\" stroke-linecap=\"round\"/> </svg>";

  const FEED_SEL = '[data-testid="mainFeed"], [componentkey*="mainFeed"], ' +
    '[data-finite-scroll-hotkey-context="FEED"], .scaffold-finite-scroll';

  function findHost() {
    const feed = document.querySelector(FEED_SEL);
    if (feed) return feed.closest('section, main') || feed.parentElement;
    return document.querySelector('main section[aria-label="Primary content"]');
  }

  function addBanner() {
    if (document.querySelector(".lfb-banner")) return;
    const host = findHost();
    if (!host) return;
    const b = document.createElement("div");
    b.className = "lfb-banner";
    b.innerHTML = '<div class="lfb-art">' + CALM_SVG + '</div>' +
      '<div class="lfb-text"><div class="lfb-stats" aria-live="polite"></div><h2 class="lfb-head">Breathe. The feed can wait.</h2><p class="lfb-msg">Go do what you came for.</p>' +
      '<a href="/messaging/">Messages</a><a href="/notifications/">Notifications</a>' +
      '<a href="/mynetwork/">Network</a><a href="/jobs/">Jobs</a></div>';
    host.prepend(b);
    renderStats();
  }

  // ---- Return-visit timer ----
  // Each arrival on the feed is logged locally (chrome.storage.local, never synced
  // or sent anywhere). Reloads within a minute count as the same visit.
  const SAME_VISIT_MS = 60 * 1000;
  const KEEP_MS = 7 * 24 * 60 * 60 * 1000;
  const TOO_SOON_MS = 4 * 60 * 60 * 1000;
  const TOO_SOON_COPY = [
    ["Back already?", "Nothing here has changed that can't wait until tonight. Close the tab."],
    ["You were just here.", "This is the itch, not a reason. Go back to what you were doing."],
    ["Same feed, fewer hours left.", "Whatever you're avoiding is still waiting. Go do that instead."],
    ["Not yet.", "Give it four hours. If it mattered, someone would message you."],
  ];
  let stats = null; // { gap: ms since previous visit or null, today: visits today }

  const startOfToday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };

  function recordVisit() {
    const now = Date.now();
    chrome.storage.local.get({ visits: [] }, ({ visits }) => {
      visits = visits.filter(t => now - t < KEEP_MS);
      const last = visits[visits.length - 1];
      if (last === undefined || now - last > SAME_VISIT_MS) visits.push(now);
      chrome.storage.local.set({ visits });
      const n = visits.length;
      const today0 = startOfToday();
      stats = {
        gap: n >= 2 ? visits[n - 1] - visits[n - 2] : null,
        today: visits.filter(t => t >= today0).length,
      };
      renderStats();
    });
  }

  function formatGap(ms) {
    const min = Math.floor(ms / 60000);
    if (min < 1) return ["<1", "min"];
    if (min < 60) return [String(min), "min"];
    const h = Math.floor(min / 60), m = min % 60;
    if (h < 24) return m ? [h + "h " + m, "min"] : [String(h), h === 1 ? "hour" : "hours"];
    const d = Math.floor(h / 24);
    return [String(d), d === 1 ? "day" : "days"];
  }

  const ordinal = (n) => n + (["th", "st", "nd", "rd"][(n % 100 > 10 && n % 100 < 14) ? 0 : (n % 10 < 4 ? n % 10 : 0)]);

  function renderStats() {
    const el = document.querySelector(".lfb-stats");
    if (!el || !stats) return;
    if (stats.gap === null) {
      el.innerHTML = '<div class="lfb-label">First visit on record</div>' +
        '<div class="lfb-sub">Next time you\'ll see how long you stayed away.</div>';
      return;
    }
    const [num, unit] = formatGap(stats.gap);
    const soon = stats.gap < TOO_SOON_MS;
    el.classList.toggle("lfb-soon", soon);
    el.innerHTML = '<div class="lfb-label">Since your last visit</div>' +
      '<div class="lfb-timer">' + num + '<span>' + unit + '</span></div>' +
      '<div class="lfb-sub">' + ordinal(stats.today) + ' visit today.</div>';
    // Back within 4 hours: swap the gentle copy for something that talks you out of it.
    const [head, msg] = soon ? TOO_SOON_COPY[stats.today % TOO_SOON_COPY.length]
                             : ["Breathe. The feed can wait.", "Go do what you came for."];
    const h = document.querySelector(".lfb-head"), m = document.querySelector(".lfb-msg");
    if (h) h.textContent = head;
    if (m) m.textContent = msg;
  }

  let wasOn = false, ready = false;
  function apply() {
    const on = enabled && isFeed();
    if (ready) { // wait for the on/off setting so a disabled extension logs nothing
      if (on && !wasOn) recordVisit();
      wasOn = on;
    }
    if (ROOT.classList.contains("lfb-feed") !== on) ROOT.classList.toggle("lfb-feed", on);
    if (on) addBanner();
    else document.querySelectorAll(".lfb-banner").forEach(el => el.remove());
  }

  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; apply(); });
  };

  // SPA navigation: content scripts can't see the page's history calls,
  // so poll the URL and react to DOM changes and back/forward.
  let lastPath = location.pathname;
  setInterval(() => { if (location.pathname !== lastPath) { lastPath = location.pathname; schedule(); } }, 300);
  window.addEventListener("popstate", schedule);
  new MutationObserver(schedule).observe(ROOT, { childList: true, subtree: true });

  chrome.storage.sync.get({ enabled: true }, (v) => { enabled = v.enabled; ready = true; apply(); });
  chrome.storage.onChanged.addListener((c) => { if (c.enabled) { enabled = c.enabled.newValue; apply(); } });

  // Hide immediately at document_start to avoid a flash of posts.
  if (isFeed()) ROOT.classList.add("lfb-feed");
})();
