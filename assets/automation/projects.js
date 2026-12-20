/* AI Automation Workflows — data-driven list.
   To add a workflow: copy its video + cover into assets/automation/,
   prepend one entry below (newest first), then redeploy. No HTML edit needed. */
window.AUTOMATION_PROJECTS = [
  {
    title: "Content Repurposer — 1 Article to LinkedIn + X + TikTok",
    badge: "BUILT & TESTED · n8n · GEMINI · DEMO VIDEO",
    video: "assets/automation/n8n-workflow-06-content-repurposer.mp4",
    poster: "assets/automation/n8n-workflow-06-poster.webp",
    description: "One article gets posted once and disappears; rewriting it for every platform takes hours. This workflow takes a single article and Gemini rewrites the same idea into three platform shapes — a LinkedIn post with a hook and question, a 3-post X thread, and a TikTok hook with a 3-line script. Drafts are saved to a sheet for approval — nothing auto-posts. Demo article is fictional and labelled.",
    metrics: ["1 article → 3 platforms", "Drafts saved for approval", "Nothing auto-posts"],
    stack: ["n8n", "Gemini AI Studio API", "Google Sheets", "Manual Trigger"],
    links: [{ label: "Workflow JSON", href: "assets/automation/n8n-workflow-06-content-repurposer.json" }]
  },
  {
    title: "Support Ticket Triage — Gemini Classify + Route",
    badge: "BUILT & TESTED · n8n · GEMINI · DEMO VIDEO",
    video: "assets/automation/n8n-workflow-05-support-ticket-triage.mp4",
    poster: "assets/automation/n8n-workflow-05-poster.webp",
    description: "An urgent ticket — checkout down — should never sit behind a dark-mode suggestion in the same queue. A webhook receives each new ticket, Gemini classifies category, priority and sentiment and drafts a polite reply, then routing takes over: urgent tickets alert the on-call instantly on Telegram, billing goes to the billing queue, the rest land in a sheet queue with the draft ready. Demo tickets are fictional and labelled.",
    metrics: ["Urgent → instant Telegram alert", "Category + priority + sentiment", "Reply pre-drafted"],
    stack: ["n8n", "Gemini AI Studio API", "Telegram", "Google Sheets", "Webhook"],
    links: [{ label: "Workflow JSON", href: "assets/automation/n8n-workflow-05-support-ticket-triage.json" }]
  },
  {
    title: "Invoice-to-Sheet — Gemini Extract + Total Validation",
    badge: "BUILT & TESTED · n8n · GEMINI · DEMO VIDEO",
    video: "assets/automation/n8n-workflow-04-invoice-to-sheet.mp4",
    poster: "assets/automation/n8n-workflow-04-poster.webp",
    description: "Typing invoice details into a spreadsheet by hand is slow — and a wrong total can go straight into payment. A webhook receives the invoice, Gemini extracts vendor, line items, tax and total as structured JSON, then code validates the maths: items must sum to the subtotal and subtotal + tax must equal the total. Clean invoices append to Google Sheets; a mismatch is flagged on Telegram and held before payment. In the demo run it caught a $20 mismatch on a fictional invoice and held it.",
    metrics: ["Totals validated in code", "$20 mismatch caught in demo", "Mismatch → Telegram hold"],
    stack: ["n8n", "Gemini AI Studio API", "Google Sheets", "Telegram", "Webhook"],
    links: [{ label: "Workflow JSON", href: "assets/automation/n8n-workflow-04-invoice-to-sheet.json" }]
  },
  {
    title: "Remote AI Jobs Digest — Fresh AI Roles Every Morning",
    badge: "BUILT & TESTED · n8n · GEMINI · DEMO VIDEO",
    video: "assets/automation/n8n-workflow-03-remote-ai-jobs-digest-v2.mp4",
    poster: "assets/automation/n8n-workflow-03-poster.webp",
    description: "Job hunting means opening ten tabs every morning and scrolling the same listings. Refined version: every morning at 8 AM PKT it pulls fresh remote roles from Remotive and Remote OK, merges and dedupes them, filters out everything that isn't AI or automation, has Gemini rank what remains, and sends one clean Telegram digest — title, company, link. One message instead of ten tabs.",
    metrics: ["Daily 8 AM PKT digest", "Remotive + Remote OK, deduped", "Gemini-ranked, Telegram-delivered"],
    stack: ["n8n", "Telegram", "Remotive", "Remote OK", "Gemini AI Studio API", "Schedule Trigger"],
    links: [{ label: "Workflow JSON", href: "assets/automation/n8n-workflow-03-remote-ai-jobs-digest-v2.json" }]
  },
  {
    title: "Site Uptime Monitor — Hourly Checks, Instant Telegram Alerts",
    badge: "BUILT & TESTED · n8n · GEMINI · DEMO VIDEO",
    video: "assets/automation/n8n-workflow-02-site-uptime-monitor-v2.mp4",
    poster: "assets/automation/n8n-workflow-02-poster.webp",
    description: "A website goes down at 2 AM and nobody notices until a customer complains the next morning. Refined version: it checks six live sites every hour, logs every result to a CSV uptime log, and the moment one goes down a Telegram alert names the site and the problem — with a short Gemini-written incident note. No more finding out from customers. No more silent downtime.",
    metrics: ["6 live sites checked hourly", "Telegram alert in seconds", "CSV uptime log + AI incident note"],
    stack: ["n8n", "Telegram", "HTTP Request", "Gemini AI Studio API", "Schedule Trigger"],
    links: [{ label: "Workflow JSON", href: "assets/automation/n8n-workflow-02-site-uptime-monitor-v2.json" }]
  },
  {
    title: "Lead Capture — Website Form to AI Triage + Telegram + Sheet",
    badge: "BUILT & TESTED · n8n · GEMINI · DEMO VIDEO",
    video: "assets/automation/n8n-workflow-01-lead-capture-v2.mp4",
    poster: "assets/automation/n8n-workflow-01-poster.webp",
    description: "A visitor fills in a website contact form — and the business finds out instantly. Refined version: the lead is validated and normalised, Gemini triages it, a Telegram alert lands the moment it arrives, and the lead is saved to a CSV log automatically (a Google Sheets node is included, pending its credential). No lead sits unread in an inbox.",
    metrics: ["Instant Telegram alert", "Gemini lead triage", "Lead saved automatically"],
    stack: ["n8n", "Telegram", "Gemini AI Studio API", "Form Trigger", "CSV"],
    links: [
      { label: "LinkedIn Post ↗", href: "https://www.linkedin.com/feed/update/urn:li:activity:7529780792143699968/", live: true },
      { label: "Workflow JSON", href: "assets/automation/n8n-workflow-01-lead-capture-v2.json" }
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
      : '<figure class="auto-media"><img src="' + esc(p.poster) + '" alt="' + esc(p.title) + '" loading="lazy" decoding="async" /></figure>';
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

/* Live search + category filter (redesigned 20 Dec 2026) */
(function () {
  var input = document.getElementById("autoSearch");
  var grid = document.getElementById("automationGrid");
  var count = document.getElementById("autoSearchCount");
  var empty = document.getElementById("autoEmpty");
  if (!input || !grid) return;
  var chipQ = "";
  var chips = document.querySelectorAll(".chip[data-q]");
  function apply() {
    var q = input.value.trim().toLowerCase(), shown = 0, total = 0;
    grid.querySelectorAll("article").forEach(function (card) {
      total++;
      var text = card.textContent.toLowerCase();
      var hit = (!q || text.indexOf(q) !== -1) && (!chipQ || text.indexOf(chipQ) !== -1);
      card.style.display = hit ? "" : "none";
      if (hit) shown++;
    });
    if (count) count.textContent = (q || chipQ)
      ? "Showing " + shown + " of " + total + " projects"
      : total + " projects — search or pick a category to filter";
    if (empty) empty.classList.toggle("show", shown === 0);
  }
  input.addEventListener("input", apply);
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
      chip.setAttribute("aria-pressed", "true");
      chipQ = chip.getAttribute("data-q") || "";
      apply();
    });
  });
  apply();
})();
