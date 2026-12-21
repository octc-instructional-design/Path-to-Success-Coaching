/* Path to Success: An Appreciative Coaching Guide
   Chapter order, the contents menu, the six-brick road, previous/next links,
   outside links, and the "last updated" date. Edit CHAPTERS to add or reorder pages.
   Never rename a published file: Blackboard and bookmarks point to these paths. */
(function () {
  "use strict";

  var CHAPTERS = [
    { file: "about.html", title: "About Appreciative Advising" },
    { file: "getting-ready.html", title: "Getting Ready to Connect" },
    { file: "disarm.html", title: "Disarm", phase: 1 },
    { file: "discover.html", title: "Discover", phase: 2 },
    { file: "dream.html", title: "Dream", phase: 3 },
    { file: "design.html", title: "Design", phase: 4 },
    { file: "deliver.html", title: "Deliver", phase: 5 },
    { file: "dont-settle.html", title: "Don't Settle", phase: 6 },
    { file: "resources.html", title: "Resources and Referrals" },
    { file: "prep-sheet.html", title: "Appointment Prep Sheet" },
    { file: "my-path-plan.html", title: "My Path to Success Plan" }
  ];
  var REPO = "octc-instructional-design/Path-to-Success-Coaching";

  var here = location.pathname.split("/").pop() || "index.html";
  var ROOT = "";
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  }

  document.addEventListener("DOMContentLoaded", function () {
    ROOT = document.body.getAttribute("data-root") || "";
    var inSection = ROOT !== "";
    /* Contents menu */
    var slot = document.querySelector("[data-contents]");
    if (slot) {
      var det = el("details", { "class": "contents" });
      det.appendChild(el("summary", {}, "Contents"));
      var ul = el("ul", { "class": "contents-list" });
      var homeLi = el("li");
      var home = el("a", { href: ROOT + "index.html" });
      home.appendChild(el("span", { "class": "num" }, ""));
      home.appendChild(el("span", {}, "Cover and contents"));
      if (here === "index.html" && !inSection) home.setAttribute("aria-current", "page");
      homeLi.appendChild(home); ul.appendChild(homeLi);
      CHAPTERS.forEach(function (c, i) {
        var li = el("li"), a = el("a", { href: ROOT + c.file });
        a.appendChild(el("span", { "class": "num" }, ""));
        a.appendChild(el("span", {}, c.title));
        if (c.phase) {
          a.className = "is-phase";
          a.style.setProperty("--c", "var(--p" + c.phase + ")");
          a.style.setProperty("--cd", "var(--p" + c.phase + "-deep)");
          a.style.setProperty("--ct", "var(--p" + c.phase + "-tint)");
          a.querySelector(".num").textContent = String(c.phase);
        }
        if (c.file === here && !inSection) a.setAttribute("aria-current", "page");
        li.appendChild(a); ul.appendChild(li);
      });
      var sLi = el("li"), sA = el("a", { href: ROOT + "coaches/index.html" });
      sA.appendChild(el("span", { "class": "num" }, ""));
      sA.appendChild(el("span", {}, "For Success Coaches"));
      if (inSection) sA.setAttribute("aria-current", "page");
      sLi.appendChild(sA); ul.appendChild(sLi);
      det.appendChild(ul);
      slot.appendChild(det);
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && det.open) { det.open = false; det.querySelector("summary").focus(); } });
      document.addEventListener("click", function (e) { if (det.open && !det.contains(e.target)) det.open = false; });
    }

    /* The road: six phase bricks */
    document.querySelectorAll("[data-road]").forEach(function (road) {
      var nav = el("nav", { "aria-label": "The six phases" });
      var ol = el("ol", { "class": "road" });
      CHAPTERS.filter(function (c) { return c.phase; }).forEach(function (c) {
        var li = el("li"), a = el("a", { href: c.file });
        a.appendChild(el("span", { "class": "n" }, String(c.phase)));
        a.appendChild(document.createTextNode(" " + c.title));
        if (c.file === here) a.setAttribute("aria-current", "step");
        li.appendChild(a); ol.appendChild(li);
      });
      nav.appendChild(ol);
      road.replaceWith(nav);
    });

    /* Previous / next */
    var pager = document.querySelector("[data-pager]");
    var idx = -1;
    if (!inSection) CHAPTERS.forEach(function (c, i) { if (c.file === here) idx = i; });
    if (pager && idx > -1) {
      var nav2 = el("nav", { "class": "pager", "aria-label": "Previous and next pages" });
      var prev = idx === 0 ? { file: "index.html", title: "Cover and contents" } : CHAPTERS[idx - 1];
      var a1 = el("a", { href: prev.file, "class": "prev" });
      a1.appendChild(el("small", {}, "Previous"));
      a1.appendChild(document.createTextNode("← " + prev.title));
      nav2.appendChild(a1);
      if (idx < CHAPTERS.length - 1) {
        var next = CHAPTERS[idx + 1];
        var a2 = el("a", { href: next.file, "class": "next" });
        a2.appendChild(el("small", {}, "Next"));
        a2.appendChild(document.createTextNode(next.title + " →"));
        nav2.appendChild(a2);
      }
      pager.replaceWith(nav2);
    }

    /* Outside links open in a new tab and say so */
    document.querySelectorAll("main a[href^='http'], footer a[href^='http']").forEach(function (a) {
      if (a.hostname === location.hostname) return;
      a.target = "_blank";
      a.rel = "noopener";
      if (!a.querySelector(".sr-only")) a.appendChild(el("span", { "class": "sr-only" }, " (opens in a new tab)"));
    });

    /* Last updated: the date of this page's latest commit on GitHub.
       The date typed in the HTML is the fallback when GitHub can't be reached. */
    var time = document.querySelector("[data-last-updated] time");
    if (time && window.fetch) {
      var key = "pts-updated:" + here, fmt;
      try { fmt = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", year: "numeric", month: "long", day: "numeric" }); } catch (e) { return; }
      var show = function (v) { var d = new Date(v); if (!isNaN(d)) { time.dateTime = d.toISOString().slice(0, 10); time.textContent = fmt.format(d); } };
      try {
        var cached = JSON.parse(sessionStorage.getItem(key) || "null");
        if (cached && cached.date) { show(cached.date); if (Date.now() - cached.checked < 900000) return; }
      } catch (e) { /* storage blocked in some embeds */ }
      fetch("https://api.github.com/repos/" + REPO + "/commits?sha=main&per_page=1&path=" + encodeURIComponent((inSection ? "coaches/" : "") + here), { headers: { Accept: "application/vnd.github+json" } })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (c) {
          var d = c && c[0] && c[0].commit && c[0].commit.committer.date;
          if (!d) return;
          show(d);
          try { sessionStorage.setItem(key, JSON.stringify({ date: d, checked: Date.now() })); } catch (e) {}
        })
        .catch(function () {});
    }
  });
}());
