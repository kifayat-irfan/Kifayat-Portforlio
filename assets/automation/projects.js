/* AI Automation Workflows — data-driven list.
   To add a workflow: copy its video + cover into assets/automation/,
   prepend one entry below (newest first), then redeploy. No HTML edit needed. */
window.AUTOMATION_PROJECTS = [
  {
    title: "Remote AI Jobs Digest — Fresh AI Roles Every Morning",
    badge: "TESTED LIVE · n8n",
    video: "assets/automation/n8n-workflow-03-demo-video-final-v3.mp4",
    poster: "assets/automation/n8n-workflow-03-cover-landscape-1280x720.png",
    description: "Job hunting means opening ten tabs every morning and scrolling the same listings. Every morning at 8 AM, this workflow pulls fresh remote AI roles from Remotive, filters out everything that isn't AI or automation, and sends one clean Telegram digest — title, company, link. One clean message instead of ten tabs.",
    metrics: ["Daily 8 AM digest", "Remotive → AI filter", "Title, company, link"],
    stack: ["n8n", "Telegram", "Remotive", "Schedule Trigger"],
    links: [{ label: "Workflow JSON", href: "assets/automation/n8n-workflow-03-remote-ai-jobs-digest.json" }]
  },
  {
    title: "Site Uptime Monitor — Hourly Checks, Instant Telegram Alerts",
    badge: "TESTED LIVE · n8n",
    video: "assets/automation/n8n-workflow-02-demo-video-final-no-captions.mp4",
    poster: "assets/automation/n8n-workflow-02-cover-landscape-1280x720.png",
    description: "A website goes down at 2 AM and nobody notices until a customer complains the next morning. This workflow checks all six live sites every hour — portfolio, GTA 6 hub, MedVision, calling agent, WhatsApp shop assistant, Elumi — and the moment one goes down, a Telegram alert names the site and the problem within seconds. No more finding out from customers. No more silent downtime.",
    metrics: ["Hourly live-site checks", "Telegram alert in seconds", "Site + problem named"],
    stack: ["n8n", "Telegram", "HTTP Request", "Schedule Trigger"],
    links: [{ label: "Workflow JSON", href: "assets/automation/n8n-workflow-02-site-uptime-monitor.json" }]
  },
  {
    title: "Lead Capture — Website Form to Telegram + Sheet",
    badge: "TESTED LIVE · n8n",
    video: "assets/automation/n8n-workflow-01-demo-video-v4.mp4",
    poster: "assets/automation/n8n-workflow-01-thumbnail-landscape-1280x720.png",
    description: "A visitor fills in a website contact form — and the business finds out instantly. The workflow sends a Telegram alert the moment a lead arrives and saves the lead to a log automatically, so no lead is ever missed.",
    metrics: ["Instant Telegram alert", "Lead saved automatically", "Form → Telegram → CSV"],
    stack: ["n8n", "Telegram", "Form Trigger", "CSV"],
    links: [
      { label: "LinkedIn Post ↗", href: "https://www.linkedin.com/feed/update/urn:li:activity:7529780792143699968/", live: true },
      { label: "Workflow JSON", href: "assets/automation/n8n-workflow-01-lead-capture.json" }
    ]
  }
];

(function () {
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  document.querySelectorAll("[data-automation-count]").forEach(function (el) {
    el.textContent = window.AUTOMATION_PROJECTS.length + " workflows inside";
  });
  var count = document.getElementById("automationCount");
  if (count) count.textContent = window.AUTOMATION_PROJECTS.length + " automation workflows so far — new ones are added here as they are built, each with its video.";
  var grid = document.getElementById("automationGrid");
  if (!grid) return;
  grid.innerHTML = window.AUTOMATION_PROJECTS.map(function (p) {
    var media = p.video
      ? '<figure class="auto-media"><video controls preload="none" playsinline poster="' + esc(p.poster) + '" src="' + esc(p.video) + '"></video></figure>'
      : '<figure class="auto-media"><img src="' + esc(p.poster) + '" alt="' + esc(p.title) + '" loading="lazy" /></figure>';
    var links = (p.links || []).map(function (l) {
      return '<a class="' + (l.live ? "l-live" : "l-code") + '" href="' + esc(l.href) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>";
    }).join("");
    return '<article class="proj">' + media +
      '<div class="proj-body">' +
      '<span class="live-badge"><i></i> ' + esc(p.badge) + "</span>" +
      "<h3>" + esc(p.title) + "</h3>" +
      "<p>" + esc(p.description) + "</p>" +
      '<div class="metrics">' + p.metrics.map(function (m) { return "<span>" + esc(m) + "</span>"; }).join("") + "</div>" +
      '<div class="stack">' + p.stack.map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("") + "</div>" +
      (links ? '<div class="proj-links">' + links + "</div>" : "") +
      "</div></article>";
  }).join("");
})();

/* Live search filter (added 20 Dec 2026) */
(function () {
  var input = document.getElementById("autoSearch");
  var grid = document.getElementById("automationGrid");
  var count = document.getElementById("autoSearchCount");
  if (!input || !grid) return;
  function apply() {
    var q = input.value.trim().toLowerCase(), shown = 0;
    grid.querySelectorAll("article").forEach(function (card) {
      var hit = !q || card.textContent.toLowerCase().indexOf(q) !== -1;
      card.style.display = hit ? "" : "none";
      if (hit) shown++;
    });
    if (count) count.textContent = q ? shown + " matching project" + (shown === 1 ? "" : "s") : "";
  }
  input.addEventListener("input", apply);
})();
