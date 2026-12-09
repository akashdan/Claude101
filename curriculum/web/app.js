(function () {
  "use strict";
  var D = window.ACADEMY_DATA;
  var TRACKS = D.tracks, COURSES = D.courses, GLOSSARY = D.glossary, LABS = window.CAIRN_LABS || [];
  var labById = {}; LABS.forEach(function (l) { labById[l.id] = l; });
  var byId = {}; COURSES.forEach(function (c) { byId[c.id] = c; });
  var $app = document.getElementById("app");

  /* ---------- storage (offline, localStorage with memory fallback) ---------- */
  var KEY = "cairn_v1", OLD_KEY = "claude_academy_v1", mem = null;
  function blank() {
    return { done: {}, quiz: {}, labs: {}, onboarded: false, xp: 0, streak: { n: 0, last: "" }, bookmarks: [], notes: {}, cards: {}, activity: {}, last: null,
      settings: { theme: "dark", fs: 16, goal: 40 } };
  }
  function load() {
    try { if (window.AndroidBridge && AndroidBridge.load) { var n = AndroidBridge.load(); if (n) return Object.assign(blank(), JSON.parse(n)); } } catch (e) {}
    try { var s = JSON.parse(localStorage.getItem(KEY) || localStorage.getItem(OLD_KEY)); if (s) return Object.assign(blank(), s); } catch (e) {}
    return mem || blank();
  }
  var S = load();
  function save() {
    var j = JSON.stringify(S); mem = S;
    try { if (window.AndroidBridge && AndroidBridge.save) AndroidBridge.save(j); } catch (e) {}
    try { localStorage.setItem(KEY, j); } catch (e) {}
  }

  function today(d) { d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function addXP(n) {
    S.xp += n; var t = today(); S.activity[t] = (S.activity[t] || 0) + n;
    if (S.streak.last !== t) {
      var y = new Date(); y.setDate(y.getDate() - 1);
      S.streak.n = S.streak.last === today(y) ? S.streak.n + 1 : 1; S.streak.last = t;
    }
    save();
  }
  function streakNow() {
    var y = new Date(); y.setDate(y.getDate() - 1);
    return (S.streak.last === today() || S.streak.last === today(y)) ? S.streak.n : 0;
  }

  /* ---------- helpers ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function lk(c, l) { return c + "/" + l; }
  function courseProgress(c) { var n = c.lessons.filter(function (l) { return S.done[lk(c.id, l.id)]; }).length; return { n: n, total: c.lessons.length, pct: Math.round(100 * n / c.lessons.length) }; }
  function quizPassed(c) { var q = S.quiz[c.id]; return q && q.best >= 70; }
  function courseComplete(c) { return courseProgress(c).n === c.lessons.length && quizPassed(c); }
  function trackCourses(t) { return COURSES.filter(function (c) { return c.track === t; }); }
  function trackProgress(t) {
    var cs = trackCourses(t), tot = 0, n = 0;
    cs.forEach(function (c) { var p = courseProgress(c); tot += p.total + 1; n += p.n + (quizPassed(c) ? 1 : 0); });
    return { pct: tot ? Math.round(100 * n / tot) : 0, done: cs.filter(courseComplete).length, total: cs.length };
  }
  function totals() {
    var L = 0, Ld = 0, Q = 0; COURSES.forEach(function (c) { L += c.lessons.length; Ld += courseProgress(c).n; Q += c.quiz.length; });
    return { lessons: L, done: Ld, questions: Q, mins: COURSES.reduce(function (a, c) { return a + c.minutes; }, 0) };
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function toast(m) { var t = document.createElement("div"); t.className = "toast"; t.textContent = m; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 1800); }
  function ring(pct, size, stroke) {
    size = size || 56; stroke = stroke || 6; var r = (size - stroke) / 2, c = 2 * Math.PI * r;
    return '<svg width="' + size + '" height="' + size + '"><circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="var(--surface2)" stroke-width="' + stroke + '"/>' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="url(#g)" stroke-linecap="round" stroke-width="' + stroke + '" stroke-dasharray="' + c + '" stroke-dashoffset="' + (c * (1 - Math.min(pct, 100) / 100)) + '"/>' +
      '<defs><linearGradient id="g"><stop offset="0" stop-color="#2ec4b6"/><stop offset="1" stop-color="#7aa2ff"/></linearGradient></defs></svg>';
  }
  function confetti() {
    var w = document.createElement("div"); w.className = "confetti"; var cols = ["#2ec4b6", "#7aa2ff", "#5fc79a", "#a78bfa", "#f2c94c"];
    for (var i = 0; i < 60; i++) { var p = document.createElement("i"); p.style.left = Math.random() * 100 + "%"; p.style.background = cols[i % 5]; p.style.animationDelay = Math.random() * .6 + "s"; p.style.transform = "rotate(" + Math.random() * 360 + "deg)"; w.appendChild(p); }
    document.body.appendChild(w); setTimeout(function () { w.remove(); }, 3200);
  }
  function copyText(txt) {
    var done = function () { toast("Copied"); };
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(txt).then(done, fallback); } else fallback();
    function fallback() { var ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); done(); } catch (e) {} ta.remove(); }
  }

  /* ---------- theme ---------- */
  function applySettings() {
    var th = S.settings.theme; if (th === "auto") th = window.matchMedia && matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", th);
    document.documentElement.style.setProperty("--fs", S.settings.fs + "px");
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = th === "light" ? "#f4f6f9" : "#0b0e13";
    if (window.AndroidBridge && AndroidBridge.setDark) try { AndroidBridge.setDark(th !== "light"); } catch (e) {}
  }

  var sv = function (d) { return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; };
  var ICON = {
    home: sv('<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>'),
    learn: sv('<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>'),
    practice: sv('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),
    progress: sv('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
    more: sv('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
    search: sv('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>')
  };
  var LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="25" rx="11" ry="4.2" fill="#fff" opacity=".95"/><ellipse cx="15" cy="17.6" rx="8" ry="3.6" fill="#fff" opacity=".85"/><ellipse cx="17" cy="11" rx="5.4" ry="3" fill="#fff" opacity=".75"/><circle cx="16.5" cy="5.4" r="2.4" fill="#fff" opacity=".65"/></svg>';
  /* ---------- router ---------- */
  var routes = {}, stack = [];
  function go(h) { location.hash = h; }
  function route() {
    var h = location.hash.replace(/^#\/?/, "") || "home"; var parts = h.split("/"); var name = parts[0];
    if (!S.onboarded && name !== "onboard") { name = "onboard"; parts = ["onboard"]; }
    var fn = routes[name] || routes.home; window.scrollTo(0, 0);
    var tab = { home: "home", learn: "learn", track: "learn", course: "learn", lesson: "learn", quiz: "practice", practice: "practice", flash: "practice", exam: "practice", glossary: "practice", labs: "practice", lab: "practice", progress: "progress", cert: "progress", more: "more", search: "more", bookmarks: "more" }[name] || "home";
    nav(tab);
    $app.innerHTML = ""; var v = document.createElement("div"); v.className = "fade"; $app.appendChild(v);
    fn(v, parts.slice(1).map(decodeURIComponent));
    stack.push(h);
  }
  window.appBack = function () {
    var h = location.hash.replace(/^#\/?/, "") || "home";
    if (h === "home") return false;
    history.back(); return true;
  };
  function nav(active) {
    var n = document.getElementById("nav");
    var items = [["home", ICON.home, "Home"], ["learn", ICON.learn, "Learn"], ["practice", ICON.practice, "Practice"], ["progress", ICON.progress, "Progress"], ["more", ICON.more, "More"]];
    n.innerHTML = items.map(function (i) { return '<button class="' + (i[0] === active ? "on" : "") + '" data-go="' + i[0] + '"' + (i[0] === active ? ' aria-current="page"' : "") + ' aria-label="' + i[2] + '"><span class="ni" aria-hidden="true">' + i[1] + '</span>' + i[2] + '</button>'; }).join("");
  }
  function top(title, back, extra) {
    return '<div class="topbar">' + (back ? '<button class="iconbtn" data-back aria-label="Back">←</button>' : '') + '<h1>' + esc(title) + '</h1>' + (extra || "") + '</div>';
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-go],[data-back],[data-copy]"); if (!t) return;
    if (t.hasAttribute("data-back")) { if (history.length > 1) history.back(); else go("home"); }
    else if (t.hasAttribute("data-copy")) { copyText(t.parentNode.querySelector("pre").innerText); }
    else go(t.getAttribute("data-go"));
  });


  /* ---------- onboarding ---------- */
  var GOALS = [
    ["use", "🌱", "Use Claude well at work", "Prompting, AI fluency, Cowork and Claude Tag", "foundations"],
    ["build", "🔧", "Build apps and agents", "API, tool use, MCP, Claude Code, agents", "builder"],
    ["cert", "🎓", "Pass a Claude certification", "Developer and Architect exam prep with timed mocks", "dev-cert"],
    ["fde", "🚀", "Become a Forward Deployed Engineer", "Architecture, production and customer delivery", "fde"]
  ];
  routes.onboard = function (v) {
    document.getElementById("nav").style.display = "none";
    var pick = S.goal || "use";
    function draw() {
      v.innerHTML = '<div class="onb"><div class="logo big-logo">' + LOGO + '</div><h1>Cairn</h1><p class="s">A guided, offline path to mastering Claude — from your first prompt to shipping production agents.</p>' +
        '<div class="sec"><h3>What brings you here?</h3></div>' + GOALS.map(function (g) {
          return '<button class="card tap goal ' + (pick === g[0] ? "sel" : "") + '" data-g="' + g[0] + '" aria-pressed="' + (pick === g[0]) + '"><div class="row"><div class="ico">' + g[1] + '</div><div class="grow"><div class="t">' + g[2] + '</div><div class="s">' + g[3] + '</div></div><span class="radio"></span></div></button>'; }).join("") +
        '<label class="sl" style="margin-top:16px"><span>Your name (optional, for certificates)</span></label><input class="input" id="nm" maxlength="40" value="' + esc(S.settings.name || "") + '" placeholder="e.g. Priya">' +
        '<button class="btn" id="go" style="margin-top:16px">Start learning</button><p class="disclaimer">Independent study companion · not affiliated with Anthropic · works fully offline</p></div>';
      v.querySelectorAll(".goal").forEach(function (b) { b.onclick = function () { pick = b.getAttribute("data-g"); draw(); }; });
      v.querySelector("#go").onclick = function () {
        S.goal = pick; S.onboarded = true; S.settings.name = v.querySelector("#nm").value.trim(); save();
        document.getElementById("nav").style.display = ""; go("home");
      };
    }
    draw();
  };
  function goalTrack() { var g = GOALS.filter(function (x) { return x[0] === S.goal; })[0]; return g ? TRACKS.filter(function (t) { return t.id === g[4]; })[0] : null; }
  /* ---------- views ---------- */
  routes.home = function (v) {
    var tt = totals(), hr = new Date().getHours();
    var greet = hr < 5 ? "Burning the midnight oil" : hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening";
    var todayXP = S.activity[today()] || 0, goalPct = Math.round(100 * todayXP / S.settings.goal);
    var cont = nextLesson();
    var h = '<div class="topbar"><div class="logo">' + LOGO + '</div><h1>Cairn</h1><button class="iconbtn" data-go="search" aria-label="Search">' + ICON.search + '</button></div>';
    h += '<div class="hero"><p class="hi">' + greet + '</p><h2>Master Claude, from first prompt to forward deployed.</h2>' +
      '<div class="statrow"><div class="stat"><b>🔥 ' + streakNow() + '</b><span>Day streak</span></div><div class="stat"><b>' + S.xp + '</b><span>Total XP</span></div><div class="stat"><b>' + tt.done + '/' + tt.lessons + '</b><span>Lessons</span></div></div></div>';
    h += '<div class="card" style="margin-top:12px"><div class="row"><div class="ring">' + ring(goalPct) + '</div><div class="grow"><div class="t">Daily goal</div><div class="s">' + todayXP + ' / ' + S.settings.goal + ' XP today' + (goalPct >= 100 ? ' · Goal met ✓' : '') + '</div></div></div></div>';
    var gt = goalTrack();
    if (gt) { var gp = trackProgress(gt.id); h += '<div class="sec"><h3>Your plan</h3><button data-go="onboard">Change</button></div><button class="card track-card tap" style="--glow:' + gt.glow + '" data-go="track/' + gt.id + '"><div class="row"><div class="ico">' + gt.icon + '</div><div class="grow"><div class="t">' + esc(gt.title) + '</div><div class="s">' + gp.done + '/' + gp.total + ' courses · ' + esc(gt.level) + '</div></div><span class="chip acc">' + gp.pct + '%</span></div><div class="bar"><i style="width:' + gp.pct + '%"></i></div></button>'; }
    if (cont) {
      h += '<div class="sec"><h3>' + (Object.keys(S.done).length ? "Continue learning" : "Start here") + '</h3></div>' +
        '<button class="card continue tap" data-go="lesson/' + cont.c.id + '/' + cont.l.id + '"><div class="row"><div class="ico">' + cont.c.icon + '</div><div class="grow"><div class="s">' + esc(cont.c.title) + '</div><div class="t">' + esc(cont.l.title) + '</div><div class="s">' + cont.l.minutes + ' min read</div></div><b style="font-size:1.4rem">→</b></div></button>';
    }
    h += '<div class="sec"><h3>Learning paths</h3><button data-go="learn">See all</button></div>';
    TRACKS.forEach(function (t) {
      var p = trackProgress(t.id);
      h += '<button class="card track-card tap" style="--glow:' + t.glow + '" data-go="track/' + t.id + '"><div class="row"><div class="ico">' + t.icon + '</div><div class="grow"><div class="t">' + esc(t.title) + '</div><div class="s">' + p.done + '/' + p.total + ' courses · ' + esc(t.level) + '</div></div><span class="chip acc">' + p.pct + '%</span></div><div class="bar"><i style="width:' + p.pct + '%"></i></div></button>';
    });
    h += '<div class="sec"><h3>Practice</h3></div><div class="grid2">' +
      '<button class="card tap" data-go="flash/all"><div class="ico">🃏</div><div class="t" style="margin-top:10px">Flashcards</div><div class="s">' + dueCards("all").length + ' due</div></button>' +
      '<button class="card tap" data-go="exam/all"><div class="ico">🎯</div><div class="t" style="margin-top:10px">Mock exam</div><div class="s">30 mixed questions</div></button>' +
      '<button class="card tap" data-go="glossary"><div class="ico">📖</div><div class="t" style="margin-top:10px">Glossary</div><div class="s">' + GLOSSARY.length + ' terms</div></button>' +
      '<button class="card tap" data-go="labs"><div class="ico">🧪</div><div class="t" style="margin-top:10px">Labs</div><div class="s">' + LABS.length + ' simulations</div></button></div>';
    h += '<p class="disclaimer">✈︎ Works fully offline · ' + COURSES.length + ' courses · ' + tt.lessons + ' lessons · ' + tt.questions + ' quiz questions</p>';
    v.innerHTML = h;
  };

  function nextLesson() {
    if (S.last) { var p = S.last.split("/"); var c = byId[p[0]]; if (c) { var i = c.lessons.findIndex(function (l) { return l.id === p[1]; }); if (i >= 0 && !S.done[S.last]) return { c: c, l: c.lessons[i] }; } }
    for (var i2 = 0; i2 < COURSES.length; i2++) { var c2 = COURSES[i2]; for (var j = 0; j < c2.lessons.length; j++) if (!S.done[lk(c2.id, c2.lessons[j].id)]) return { c: c2, l: c2.lessons[j] }; }
    return null;
  }

  routes.learn = function (v) {
    var h = top("Learning paths");
    h += '<p class="s" style="margin-top:-6px">A guided route from your first chat with Claude to shipping enterprise systems as a Forward Deployed Engineer.</p>';
    TRACKS.forEach(function (t, i) {
      var p = trackProgress(t.id);
      h += '<div class="sec"><h3>Stage ' + (i + 1) + ' · ' + esc(t.level) + '</h3><button data-go="track/' + t.id + '">Open</button></div>';
      h += '<button class="card track-card tap" style="--glow:' + t.glow + '" data-go="track/' + t.id + '"><div class="row"><div class="ico">' + t.icon + '</div><div class="grow"><div class="t">' + esc(t.title) + '</div><div class="s">' + esc(t.subtitle) + '</div></div></div><div class="bar"><i style="width:' + p.pct + '%"></i></div></button>';
      trackCourses(t.id).forEach(function (c) { h += courseCard(c); });
    });
    v.innerHTML = h;
  };
  function courseCard(c) {
    var p = courseProgress(c), done = courseComplete(c);
    return '<button class="card tap" data-go="course/' + c.id + '"><div class="row"><div class="ico">' + c.icon + '</div><div class="grow"><div class="t">' + esc(c.title) + '</div><div class="s">' + c.lessons.length + ' lessons · ' + c.minutes + ' min · ' + c.quiz.length + ' Qs</div></div>' +
      (done ? '<span class="chip good">✓ Done</span>' : '<span class="chip">' + p.pct + '%</span>') + '</div><div class="bar"><i style="width:' + p.pct + '%"></i></div></button>';
  }

  routes.track = function (v, a) {
    var t = TRACKS.find(function (x) { return x.id === a[0]; }) || TRACKS[0], p = trackProgress(t.id);
    var h = top(t.title, true);
    h += '<div class="chead"><div class="big">' + t.icon + '</div><h2>' + esc(t.title) + '</h2><p>' + esc(t.subtitle) + '</p><span class="chip acc">' + esc(t.level) + '</span> <span class="chip">' + p.done + '/' + p.total + ' complete</span><div class="bar"><i style="width:' + p.pct + '%"></i></div></div>';
    h += '<div class="sec"><h3>Courses</h3></div>';
    trackCourses(t.id).forEach(function (c) { h += courseCard(c); });
    h += '<div class="btnrow"><button class="btn ghost" data-go="flash/' + t.id + '">🃏 Flashcards</button><button class="btn" data-go="exam/' + t.id + '">🎯 Path exam</button></div>';
    if (p.done === p.total) h += '<button class="btn" style="margin-top:10px" data-go="cert/' + t.id + '">🏅 View certificate</button>';
    v.innerHTML = h;
  };

  routes.course = function (v, a) {
    var c = byId[a[0]]; if (!c) return go("learn");
    var p = courseProgress(c), q = S.quiz[c.id];
    var h = top(c.title, true);
    h += '<div class="chead"><div class="big">' + c.icon + '</div><h2>' + esc(c.title) + '</h2><p>' + esc(c.summary) + '</p><span class="chip acc">' + esc(c.level) + '</span> <span class="chip">⏱ ' + c.minutes + ' min</span> <span class="chip">' + p.n + '/' + p.total + ' lessons</span>' +
      (q ? ' <span class="chip ' + (q.best >= 70 ? "good" : "") + '">Quiz best ' + q.best + '%</span>' : '') + '<div class="bar"><i style="width:' + p.pct + '%"></i></div></div>';
    h += '<div class="sec"><h3>Lessons</h3></div>';
    c.lessons.forEach(function (l, i) {
      var d = S.done[lk(c.id, l.id)];
      h += '<button class="card lesson-item tap ' + (d ? "done" : "") + '" data-go="lesson/' + c.id + '/' + l.id + '"><div class="row"><div class="num">' + (d ? "✓" : i + 1) + '</div><div class="grow"><div class="t">' + esc(l.title) + '</div><div class="s">' + l.minutes + ' min read</div></div><span style="color:var(--faint)">›</span></div></button>';
    });
    var cl = labsFor(c.id);
    if (cl.length) h += '<div class="sec"><h3>Hands-on labs</h3></div>' + cl.map(labCard).join("");
    h += '<div class="sec"><h3>Assess</h3></div><button class="card tap" data-go="quiz/' + c.id + '"><div class="row"><div class="ico">📝</div><div class="grow"><div class="t">Course quiz</div><div class="s">' + c.quiz.length + ' questions · pass at 70% · +' + c.quiz.length * 5 + ' XP</div></div><span style="color:var(--faint)">›</span></div></button>';
    h += '<button class="card tap" data-go="flash/' + c.id + '"><div class="row"><div class="ico">🃏</div><div class="grow"><div class="t">Flashcards</div><div class="s">Spaced repetition for this course</div></div><span style="color:var(--faint)">›</span></div></button>';
    if (c.link || c.resources.length) {
      h += '<div class="sec"><h3>Go deeper (online)</h3></div>';
      if (c.link) h += '<a class="card tap" style="text-decoration:none;color:inherit" href="' + esc(c.link) + '" target="_blank" rel="noopener"><div class="row"><div class="ico">🎓</div><div class="grow"><div class="t">Official course on Claude Academy</div><div class="s">Videos, exercises & certificate · opens in browser</div></div><span style="color:var(--faint)">↗</span></div></a>';
      c.resources.forEach(function (r) { h += '<a class="card tap" style="text-decoration:none;color:inherit" href="' + esc(r[1]) + '" target="_blank" rel="noopener"><div class="row"><div class="ico">🔗</div><div class="grow"><div class="t">' + esc(r[0]) + '</div><div class="s">' + esc(r[1].replace(/^https?:\/\/(www\.)?/, "").split("/")[0]) + '</div></div><span style="color:var(--faint)">↗</span></div></a>'; });
    }
    h += '<div class="takeaways"><h4>What you\'ll learn</h4><ul>' + c.takeaways.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul></div>';
    v.innerHTML = h;
  };

  routes.lesson = function (v, a) {
    var c = byId[a[0]]; if (!c) return go("learn");
    var i = c.lessons.findIndex(function (l) { return l.id === a[1]; }); if (i < 0) i = 0;
    var l = c.lessons[i], key = lk(c.id, l.id); S.last = key; save();
    var bm = S.bookmarks.indexOf(key) >= 0, done = !!S.done[key], nxt = c.lessons[i + 1];
    var h = '<div class="progress-top"><i id="rp"></i></div>' + top(c.title, true, '<button class="iconbtn ' + (bm ? "on" : "") + '" id="bm" aria-label="Bookmark">' + (bm ? "★" : "☆") + '</button>');
    h += '<span class="chip acc">Lesson ' + (i + 1) + ' of ' + c.lessons.length + '</span> <span class="chip">⏱ ' + l.minutes + ' min</span>';
    h += '<h2 style="font-family:var(--serif);font-size:1.75rem;line-height:1.2;margin:12px 0 4px">' + esc(l.title) + '</h2>';
    h += '<article class="prose">' + l.html + '</article>';
    h += '<div class="sec"><h3>My notes</h3></div><textarea class="notes" id="notes" placeholder="Jot down ideas, questions, code snippets… saved on this device.">' + esc(S.notes[key] || "") + '</textarea>';
    h += '<div class="btnrow">' + (i > 0 ? '<button class="btn ghost" data-go="lesson/' + c.id + '/' + c.lessons[i - 1].id + '">← Prev</button>' : '') +
      '<button class="btn" id="complete">' + (nxt ? (done ? "Next lesson →" : "Complete & continue →") : (done ? "Take the quiz →" : "Complete & take quiz →")) + '</button></div>';
    v.innerHTML = h;
    fillLabCards(v);
    v.querySelectorAll("article pre").forEach(function (pre) {
      var wrap = pre.parentNode.classList.contains("hl") ? pre.parentNode : pre;
      var w = document.createElement("div"); w.className = "codewrap"; wrap.parentNode.insertBefore(w, wrap); w.appendChild(wrap);
      var b = document.createElement("button"); b.className = "copy"; b.textContent = "Copy"; b.setAttribute("data-copy", ""); w.appendChild(b);
    });
    var notes = v.querySelector("#notes"), tmr;
    notes.addEventListener("input", function () { clearTimeout(tmr); tmr = setTimeout(function () { if (notes.value.trim()) S.notes[key] = notes.value; else delete S.notes[key]; save(); }, 400); });
    v.querySelector("#bm").onclick = function () {
      var k = S.bookmarks.indexOf(key); if (k >= 0) S.bookmarks.splice(k, 1); else S.bookmarks.push(key); save();
      this.classList.toggle("on"); this.textContent = k >= 0 ? "☆" : "★"; toast(k >= 0 ? "Bookmark removed" : "Bookmarked");
    };
    v.querySelector("#complete").onclick = function () {
      if (!S.done[key]) { S.done[key] = Date.now(); addXP(10); toast("+10 XP · lesson complete"); }
      go(nxt ? "lesson/" + c.id + "/" + nxt.id : "quiz/" + c.id);
    };
    var rp = document.getElementById("rp");
    var onScroll = function () { if (!document.body.contains(rp)) return window.removeEventListener("scroll", onScroll); var m = document.documentElement.scrollHeight - innerHeight; rp.style.width = (m > 0 ? Math.min(100, 100 * scrollY / m) : 100) + "%"; };
    window.addEventListener("scroll", onScroll, { passive: true });
  };


  /* ---------- labs ---------- */
  function labsFor(cid) { return LABS.filter(function (l) { return l.courses.indexOf(cid) >= 0; }); }
  function labCard(l) {
    var done = S.labs[l.id];
    return '<button class="card tap" data-go="lab/' + l.id + '"><div class="row"><div class="ico">' + l.icon + '</div><div class="grow"><div class="t">' + esc(l.title) + '</div><div class="s">Simulation lab · ~' + l.mins + ' min</div></div>' + (done ? '<span class="chip good">✓ Done</span>' : '<span class="chip acc">+15 XP</span>') + '</div></button>';
  }
  routes.labs = function (v) {
    var n = LABS.filter(function (l) { return S.labs[l.id]; }).length;
    var h = top("Simulation labs", true);
    h += '<div class="chead"><div class="big">🧪</div><h2>Learn by doing</h2><p>Interactive simulations of the systems you study: agent loops, retrieval, context budgets, retries, injection defenses, Claude Code permissions, MCP messages and model selection. Everything runs offline.</p><span class="chip">' + n + " / " + LABS.length + ' completed</span>' + '<div class="bar"><i style="width:' + Math.round(100 * n / Math.max(1, LABS.length)) + '%"></i></div></div>';
    h += '<div class="sec"><h3>All labs</h3></div>' + LABS.map(labCard).join("");
    v.innerHTML = h;
  };
  routes.lab = function (v, a) {
    var l = labById[a[0]]; if (!l) return go("labs");
    v.innerHTML = top(l.title, true) + '<p class="s" style="margin-top:-6px">' + esc(l.summary) + '</p><div id="labroot" class="lab"></div>' +
      '<div class="sec"><h3>Related courses</h3></div>' + l.courses.filter(function (c) { return byId[c]; }).map(function (c) { var cc = byId[c]; return '<button class="card tap" data-go="course/' + cc.id + '"><div class="row"><div class="ico">' + cc.icon + '</div><div class="grow"><div class="t">' + esc(cc.title) + '</div><div class="s">' + esc(cc.level) + '</div></div></div></button>'; }).join("") +
      '<p class="disclaimer">Lab figures are illustrative teaching values, not benchmarks or prices.</p>';
    try {
      l.render(v.querySelector("#labroot"), { esc: esc, toast: toast, go: go,
        isDone: function () { return !!S.labs[l.id]; },
        complete: function () { if (!S.labs[l.id]) { S.labs[l.id] = Date.now(); addXP(15); toast("Lab complete · +15 XP"); confetti(); } } });
    } catch (e) { v.querySelector("#labroot").innerHTML = '<div class="empty">This lab failed to load.</div>'; }
  };
  function fillLabCards(root) {
    root.querySelectorAll(".labcard[data-lab]").forEach(function (d) { var l = labById[d.getAttribute("data-lab")]; if (l) d.innerHTML = '<div class="labcard-in">' + labCard(l) + '</div>'; });
  }
  /* ---------- quiz engine (course quiz + exams) ---------- */
  function runQuiz(v, opts) {
    var qs = opts.questions, idx = 0, score = 0, answers = [], deadline = opts.minutes ? Date.now() + opts.minutes * 60000 : 0, timer = null, done = false;
    var passMark = opts.pass || 70;
    function tick() {
      var el = document.getElementById("tm"); if (!deadline) return;
      var left = Math.max(0, deadline - Date.now());
      if (el) { var m = Math.floor(left / 60000), sec = Math.floor(left % 60000 / 1000); el.textContent = "⏱ " + m + ":" + String(sec).padStart(2, "0"); if (left < 300000) el.style.color = "var(--bad)"; }
      if (left <= 0 && !done) { toast("Time's up — exam submitted"); finish(); }
    }
    if (deadline) timer = setInterval(function () { if (!document.body.contains(v)) { clearInterval(timer); return; } tick(); }, 1000);
    function render() {
      if (idx >= qs.length) return finish();
      var q = qs[idx], order = shuffle(q.options.map(function (_, i) { return i; }));
      var h = top(opts.title, true);
      h += '<div class="qhead"><span>Question ' + (idx + 1) + ' / ' + qs.length + '</span><span id="tm">' + (opts.examMode ? "" : "✓ " + score) + '</span></div><div class="bar" style="margin:0"><i style="width:' + (100 * idx / qs.length) + '%"></i></div>';
      if (q._course) h += '<p class="s" style="margin:14px 0 0">' + q._course.icon + ' ' + esc(q._course.title) + '</p>';
      h += '<div class="qtext">' + esc(q.q) + '</div><div id="opts">' + order.map(function (oi, n) { return '<button class="opt" data-i="' + oi + '"><span class="k">' + "ABCDEF"[n] + '</span><span>' + esc(q.options[oi]) + '</span></button>'; }).join("") + '</div><div id="after"></div>';
      v.innerHTML = h; tick();
      v.querySelectorAll(".opt").forEach(function (b) {
        b.onclick = function () {
          if (v.querySelector(".opt.right") || v.querySelector(".opt.sel")) return;
          var pick = +b.getAttribute("data-i"), ok = pick === q.answer; if (ok) score++;
          answers.push({ q: q, pick: pick, ok: ok });
          if (opts.examMode) { b.classList.add("sel"); setTimeout(function () { idx++; render(); }, 220); return; }
          v.querySelectorAll(".opt").forEach(function (o) { var i = +o.getAttribute("data-i"); if (i === q.answer) o.classList.add("right"); else if (i === pick) o.classList.add("wrong"); });
          v.querySelector("#after").innerHTML = '<div class="explain"><b style="color:' + (ok ? "var(--good)" : "var(--bad)") + '">' + (ok ? "Correct!" : "Not quite.") + '</b>' + esc(q.explain || "") + '</div><button class="btn" style="margin-top:14px" id="nx">' + (idx + 1 < qs.length ? "Next question →" : "See results") + '</button>';
          v.querySelector("#nx").onclick = function () { idx++; render(); };
          v.querySelector("#nx").scrollIntoView({ behavior: "smooth", block: "nearest" });
        };
      });
    }
    function finish() {
      if (done) return; done = true; if (timer) clearInterval(timer);
      var unanswered = qs.length - answers.length;
      var pct = Math.round(100 * score / qs.length), pass = pct >= passMark, xp = score * 5;
      addXP(xp); if (opts.onDone) opts.onDone(pct);
      if (pass) confetti();
      var h = top(opts.title, true);
      h += '<div class="center"><div class="score-ring">' + ring(pct, 170, 12) + '<div class="lbl"><div><b>' + pct + '%</b><span class="s">' + score + ' of ' + qs.length + '</span></div></div></div>' +
        '<h2 style="font-family:var(--serif);margin:0">' + (pct === 100 ? "Flawless! 🏆" : pass ? "You passed! 🎉" : "Keep going 💪") + '</h2><p class="s">' + (pass ? "+" + xp + " XP earned" : passMark + "% needed to pass · +" + xp + " XP for effort") + (unanswered > 0 ? " · " + unanswered + " unanswered" : "") + '</p></div>';
      if (opts.examMode) {
        var dom = {}; answers.forEach(function (a) { var c = a.q._course; if (!c) return; var d = dom[c.id] || (dom[c.id] = { c: c, n: 0, ok: 0 }); d.n++; if (a.ok) d.ok++; });
        h += '<div class="sec"><h3>Score by domain</h3></div>' + Object.keys(dom).sort(function (a, b) { return COURSES.indexOf(dom[a].c) - COURSES.indexOf(dom[b].c); }).map(function (k) { var d = dom[k], p = Math.round(100 * d.ok / d.n);
          return '<button class="card tap" data-go="course/' + d.c.id + '"><div class="row"><div class="ico">' + d.c.icon + '</div><div class="grow"><div class="t">' + esc(d.c.title) + '</div><div class="s">' + d.ok + ' / ' + d.n + ' correct</div></div><span class="chip ' + (p >= passMark ? "good" : "") + '">' + p + '%</span></div><div class="bar"><i style="width:' + p + '%"></i></div></button>'; }).join("");
      }
      var wrong = answers.filter(function (a) { return !a.ok; });
      if (wrong.length) {
        h += '<div class="sec"><h3>Review mistakes</h3></div>';
        wrong.forEach(function (a) { h += '<div class="card"><div class="t">' + esc(a.q.q) + '</div><div class="s" style="margin-top:6px;color:var(--bad)">✗ ' + esc(a.q.options[a.pick]) + '</div><div class="s" style="color:var(--good)">✓ ' + esc(a.q.options[a.q.answer]) + '</div><div class="s" style="margin-top:6px">' + esc(a.q.explain || "") + '</div></div>'; });
      }
      h += '<div class="btnrow"><button class="btn ghost" id="retry">↻ Retry</button><button class="btn" data-go="' + opts.after + '">Continue</button></div>';
      v.innerHTML = h; v.querySelector("#retry").onclick = function () { idx = 0; score = 0; answers = []; done = false; qs = opts.reshuffle ? opts.reshuffle() : shuffle(qs);
        if (opts.minutes) { deadline = Date.now() + opts.minutes * 60000; timer = setInterval(function () { if (!document.body.contains(v)) { clearInterval(timer); return; } tick(); }, 1000); } render(); };
    }
    render();
  }
  routes.quiz = function (v, a) {
    var c = byId[a[0]]; if (!c) return go("learn");
    runQuiz(v, { title: c.title + " · Quiz", questions: shuffle(c.quiz), after: "course/" + c.id,
      onDone: function (pct) { var q = S.quiz[c.id] || { best: 0, attempts: 0 }; q.best = Math.max(q.best, pct); q.attempts++; S.quiz[c.id] = q; save(); } });
  };
  function pool(scope) {
    var cs = scope === "all" ? COURSES : byId[scope] ? [byId[scope]] : trackCourses(scope);
    var out = []; cs.forEach(function (c) { c.quiz.forEach(function (q) { out.push(Object.assign({ _course: c }, q)); }); }); return out;
  }
  routes.exam = function (v, a) {
    var scope = a[0] || "all", t = TRACKS.find(function (x) { return x.id === scope; });
    var n = scope === "all" ? 30 : 20, full = t && t.examSize, mk = function () { return shuffle(pool(scope)).slice(0, n); };
    var mkFull = function () {
      // Stratified by exam-guide domain weight (parsed from the course's level label)
      var cs = trackCourses(scope), ws = cs.map(function (c) { var m = /(\d+)%/.exec(c.level); return m ? +m[1] : 3; });
      var tot = ws.reduce(function (a, b) { return a + b; }, 0), out = [];
      cs.forEach(function (c, i) { var k = Math.max(1, Math.round(t.examSize * ws[i] / tot));
        shuffle(c.quiz).slice(0, k).forEach(function (q) { out.push(Object.assign({ _course: c }, q)); }); });
      var rest = shuffle(pool(scope).filter(function (q) { return !out.some(function (o) { return o.q === q.q; }); }));
      while (out.length < t.examSize && rest.length) out.push(rest.pop());
      return shuffle(out).slice(0, t.examSize);
    };
    var h = top(scope === "all" ? "Mock exam" : t.title + " exam", true);
    h += '<div class="chead"><div class="big">🎯</div><h2>' + (scope === "all" ? "Full-curriculum mock exam" : esc(t.title) + " path exam") + '</h2><p>' + Math.min(n, pool(scope).length) + ' random questions drawn from ' + (scope === "all" ? "every course" : "this path") + '. Explanations after each answer. Pass mark: 70%.</p>' +
      (S.quiz["exam:" + scope] ? '<span class="chip good">Best ' + S.quiz["exam:" + scope].best + '%</span>' : '') + (full && S.quiz["mock:" + scope] ? ' <span class="chip acc">Mock best ' + S.quiz["mock:" + scope].best + '%</span>' : '') + '</div>' +
      (full ? '<button class="btn" style="margin-top:16px" id="mock">⏱ Full mock: ' + Math.min(t.examSize, pool(scope).length) + ' questions · ' + t.minutes + ' min</button><p class="s center" style="margin:8px 0 0">Exam conditions: no feedback until the end, auto-submits when time runs out. Pass mark 72%.</p>' : '') +
      '<button class="btn ' + (full ? "ghost" : "") + '" style="margin-top:12px" id="start">' + (full ? "Practice set: " + n + " questions with explanations" : "Start exam") + '</button>';
    v.innerHTML = h;
    if (full) v.querySelector("#mock").onclick = function () {
      runQuiz(v, { title: t.examName, questions: mkFull(), reshuffle: mkFull, after: "track/" + t.id, examMode: true, minutes: t.minutes, pass: 72,
        onDone: function (pct) { var k = "mock:" + scope, q = S.quiz[k] || { best: 0, attempts: 0 }; q.best = Math.max(q.best, pct); q.attempts++; S.quiz[k] = q; save(); } });
    };
    v.querySelector("#start").onclick = function () {
      runQuiz(v, { title: scope === "all" ? "Mock exam" : t.title, questions: mk(), reshuffle: mk, after: "practice",
        onDone: function (pct) { var k = "exam:" + scope, q = S.quiz[k] || { best: 0, attempts: 0 }; q.best = Math.max(q.best, pct); q.attempts++; S.quiz[k] = q; save(); } });
    };
  };

  /* ---------- flashcards with Leitner spaced repetition ---------- */
  function allCards(scope) {
    var cards = [];
    var cs = scope === "all" ? COURSES : byId[scope] ? [byId[scope]] : scope === "glossary" ? [] : trackCourses(scope);
    cs.forEach(function (c) { c.quiz.forEach(function (q, i) { cards.push({ id: "q:" + c.id + ":" + i, front: q.q, back: q.options[q.answer], more: q.explain, tag: c.icon + " " + c.title }); }); });
    if (scope === "all" || scope === "glossary") GLOSSARY.forEach(function (g) { cards.push({ id: "g:" + g[0], front: "What is “" + g[0] + "”?", back: g[1], tag: "📖 Glossary" }); });
    return cards;
  }
  function dueCards(scope) { var now = Date.now(); return allCards(scope).filter(function (c) { var s = S.cards[c.id]; return !s || s.due <= now; }); }
  routes.flash = function (v, a) {
    var scope = a[0] || "all", deck = shuffle(dueCards(scope)), i = 0, reviewed = 0;
    var label = scope === "all" ? "All flashcards" : scope === "glossary" ? "Glossary cards" : byId[scope] ? byId[scope].title : (TRACKS.find(function (t) { return t.id === scope; }) || {}).title;
    function render() {
      if (i >= deck.length) {
        var total = allCards(scope).length, mastered = allCards(scope).filter(function (c) { return S.cards[c.id] && S.cards[c.id].box >= 4; }).length;
        v.innerHTML = top(label, true) + '<div class="empty"><div style="font-size:3rem">🌿</div><h2 style="font-family:var(--serif)">' + (reviewed ? "Session complete!" : "All caught up!") + '</h2><p>' + (reviewed ? "You reviewed " + reviewed + " cards. " : "") + mastered + ' of ' + total + ' cards mastered.<br>Cards you know come back less often.</p></div>' +
          '<button class="btn ghost" id="cram">Cram all ' + total + ' anyway</button>';
        v.querySelector("#cram").onclick = function () { deck = shuffle(allCards(scope)); i = 0; render(); };
        return;
      }
      var c = deck[i];
      v.innerHTML = top(label, true) + '<div class="qhead"><span>' + (i + 1) + ' / ' + deck.length + '</span><span>' + esc(c.tag) + '</span></div>' +
        '<div class="flash tap" id="fc"><div class="inner"><div class="face front"><span class="lab">Question · tap to flip</span><div class="txt">' + esc(c.front) + '</div></div><div class="face back"><span class="lab">Answer</span><div class="txt"><b>' + esc(c.back) + '</b>' + (c.more ? '<p class="s" style="margin-top:12px">' + esc(c.more) + '</p>' : '') + '</div></div></div></div>' +
        '<div class="rate" id="rate" style="visibility:hidden"><button class="again" data-r="0">Again</button><button class="good" data-r="1">Good</button><button class="easy" data-r="2">Easy</button></div>';
      var fc = v.querySelector("#fc"); fc.onclick = function () { fc.classList.toggle("flip"); v.querySelector("#rate").style.visibility = "visible"; };
      v.querySelectorAll("[data-r]").forEach(function (b) {
        b.onclick = function () {
          var r = +b.getAttribute("data-r"), s = S.cards[c.id] || { box: 0, due: 0 };
          s.box = r === 0 ? 0 : Math.min(5, s.box + r); var days = [0, 1, 3, 7, 14, 30][s.box];
          s.due = r === 0 ? Date.now() + 60000 : Date.now() + days * 864e5; S.cards[c.id] = s; reviewed++; addXP(1);
          if (r === 0) deck.push(c); i++; render();
        };
      });
    }
    render();
  };

  routes.practice = function (v) {
    var h = top("Practice");
    var nl = LABS.filter(function (l) { return S.labs[l.id]; }).length;
    h += '<button class="card continue tap" data-go="labs" style="margin-bottom:10px"><div class="row"><div class="ico">🧪</div><div class="grow"><div class="t">Simulation labs</div><div class="s">' + LABS.length + ' interactive labs · ' + nl + ' completed</div></div><b style="font-size:1.4rem">→</b></div></button>';
    h += '<div class="grid2"><button class="card tap" data-go="flash/all"><div class="ico">🃏</div><div class="t" style="margin-top:10px">Daily review</div><div class="s">' + dueCards("all").length + ' cards due</div></button>' +
      '<button class="card tap" data-go="exam/all"><div class="ico">🎯</div><div class="t" style="margin-top:10px">Mock exam</div><div class="s">' + (S.quiz["exam:all"] ? "Best " + S.quiz["exam:all"].best + "%" : "30 questions") + '</div></button></div>';
    h += '<div class="sec"><h3>Path exams</h3></div>';
    TRACKS.forEach(function (t) { var b = S.quiz["exam:" + t.id]; h += '<button class="card tap" data-go="exam/' + t.id + '"><div class="row"><div class="ico">' + t.icon + '</div><div class="grow"><div class="t">' + esc(t.title) + '</div><div class="s">' + pool(t.id).length + ' question bank</div></div>' + (b ? '<span class="chip ' + (b.best >= 70 ? "good" : "") + '">' + b.best + '%</span>' : '') + '</div></button>'; });
    h += '<div class="sec"><h3>Course quizzes</h3></div>';
    COURSES.forEach(function (c) { var q = S.quiz[c.id]; h += '<button class="card tap" data-go="quiz/' + c.id + '"><div class="row"><div class="ico">' + c.icon + '</div><div class="grow"><div class="t">' + esc(c.title) + '</div><div class="s">' + c.quiz.length + ' questions' + (q ? ' · ' + q.attempts + ' attempt' + (q.attempts > 1 ? "s" : "") : '') + '</div></div>' + (q ? '<span class="chip ' + (q.best >= 70 ? "good" : "") + '">' + q.best + '%</span>' : '<span class="chip">New</span>') + '</div></button>'; });
    h += '<div class="sec"><h3>Reference</h3></div><button class="card tap" data-go="glossary"><div class="row"><div class="ico">📖</div><div class="grow"><div class="t">Glossary</div><div class="s">' + GLOSSARY.length + ' key terms · searchable</div></div></div></button>' +
      '<button class="card tap" data-go="flash/glossary"><div class="row"><div class="ico">🧠</div><div class="grow"><div class="t">Glossary flashcards</div><div class="s">Learn the vocabulary</div></div></div></button>';
    v.innerHTML = h;
  };

  routes.glossary = function (v) {
    v.innerHTML = top("Glossary", true) + '<input class="input" id="gq" placeholder="Filter ' + GLOSSARY.length + ' terms…"><div id="gl" style="margin-top:12px"></div>';
    var gl = v.querySelector("#gl"), gq = v.querySelector("#gq");
    function draw() { var q = gq.value.toLowerCase(); gl.innerHTML = GLOSSARY.filter(function (g) { return !q || (g[0] + g[1]).toLowerCase().indexOf(q) >= 0; }).map(function (g) { return '<div class="card"><div class="term">' + esc(g[0]) + '</div><div class="s" style="color:var(--text);margin-top:4px">' + esc(g[1]) + '</div></div>'; }).join("") || '<div class="empty">No matches</div>'; }
    gq.oninput = draw; draw();
  };

  routes.search = function (v) {
    v.innerHTML = top("Search", true) + '<input class="input" id="sq" placeholder="Search lessons, e.g. hooks, caching, MCP…" autofocus><div id="sr" style="margin-top:12px"></div>';
    var sq = v.querySelector("#sq"), sr = v.querySelector("#sr");
    function draw() {
      var q = sq.value.trim().toLowerCase(); if (q.length < 2) { sr.innerHTML = '<div class="empty">Type at least 2 characters.<br>Everything is searched offline.</div>'; return; }
      var res = [];
      COURSES.forEach(function (c) { c.lessons.forEach(function (l) {
        var txt = l.text.toLowerCase(), i = txt.indexOf(q), inTitle = l.title.toLowerCase().indexOf(q) >= 0;
        if (i >= 0 || inTitle) { var s = Math.max(0, i - 50), snip = i >= 0 ? (s ? "…" : "") + l.text.substr(s, 140) + "…" : l.text.substr(0, 120) + "…";
          res.push({ c: c, l: l, score: inTitle ? 2 : 1, snip: snip }); }
      }); });
      res.sort(function (a, b) { return b.score - a.score; });
      var re = new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
      sr.innerHTML = res.length ? '<p class="s">' + res.length + ' result' + (res.length > 1 ? "s" : "") + '</p>' + res.slice(0, 40).map(function (r) {
        return '<button class="card tap" data-go="lesson/' + r.c.id + '/' + r.l.id + '"><div class="s">' + r.c.icon + ' ' + esc(r.c.title) + '</div><div class="t">' + esc(r.l.title).replace(re, "<mark>$1</mark>") + '</div><div class="s" style="margin-top:4px">' + esc(r.snip).replace(re, "<mark>$1</mark>") + '</div></button>';
      }).join("") : '<div class="empty">No lessons match “' + esc(q) + '”.</div>';
    }
    sq.oninput = draw; draw(); setTimeout(function () { sq.focus(); }, 100);
  };

  routes.bookmarks = function (v) {
    var h = top("Saved", true);
    var items = S.bookmarks.map(function (k) { var p = k.split("/"), c = byId[p[0]]; var l = c && c.lessons.find(function (x) { return x.id === p[1]; }); return l ? { c: c, l: l } : null; }).filter(Boolean);
    h += '<div class="sec"><h3>Bookmarked lessons</h3></div>' + (items.length ? items.map(function (r) { return '<button class="card tap" data-go="lesson/' + r.c.id + '/' + r.l.id + '"><div class="row"><div class="ico">' + r.c.icon + '</div><div class="grow"><div class="t">' + esc(r.l.title) + '</div><div class="s">' + esc(r.c.title) + '</div></div></div></button>'; }).join("") : '<div class="card s">Tap ☆ on any lesson to save it here.</div>');
    var notes = Object.keys(S.notes);
    h += '<div class="sec"><h3>My notes</h3></div>' + (notes.length ? notes.map(function (k) { var p = k.split("/"), c = byId[p[0]]; var l = c && c.lessons.find(function (x) { return x.id === p[1]; }); if (!l) return ""; return '<button class="card tap" data-go="lesson/' + c.id + '/' + l.id + '"><div class="s">' + c.icon + ' ' + esc(l.title) + '</div><div style="white-space:pre-wrap;margin-top:6px">' + esc(S.notes[k].slice(0, 280)) + '</div></button>'; }).join("") : '<div class="card s">Notes you write inside lessons appear here.</div>');
    v.innerHTML = h;
  };

  routes.progress = function (v) {
    var tt = totals(), h = top("Progress");
    var overall = Math.round(100 * tt.done / tt.lessons);
    h += '<div class="card"><div class="row"><div class="ring" style="width:84px;height:84px">' + ring(overall, 84, 9) + '</div><div class="grow"><div class="t" style="font-size:1.4rem;font-family:var(--serif)">' + overall + '% complete</div><div class="s">' + tt.done + ' of ' + tt.lessons + ' lessons · ' + S.xp + ' XP · 🔥 ' + streakNow() + ' day streak</div></div></div></div>';
    var days = []; for (var i = 13; i >= 0; i--) { var d = new Date(); d.setDate(d.getDate() - i); days.push({ k: today(d), lab: "SMTWTFS"[d.getDay()] }); }
    var mx = Math.max.apply(null, days.map(function (d) { return S.activity[d.k] || 0; }).concat([S.settings.goal]));
    h += '<div class="sec"><h3>Last 14 days (XP)</h3></div><div class="card"><div class="bars">' + days.map(function (d) { var x = S.activity[d.k] || 0; return '<div><i style="height:' + Math.max(3, 100 * x / mx) + '%;opacity:' + (x ? 1 : .25) + '"></i><span>' + d.lab + '</span></div>'; }).join("") + '</div></div>';
    h += '<div class="sec"><h3>Paths</h3></div>';
    TRACKS.forEach(function (t) { var p = trackProgress(t.id); h += '<button class="card tap" data-go="' + (p.done === p.total ? "cert/" : "track/") + t.id + '"><div class="row"><div class="ico">' + t.icon + '</div><div class="grow"><div class="t">' + esc(t.title) + '</div><div class="s">' + p.done + '/' + p.total + ' courses complete</div></div>' + (p.done === p.total ? '<span class="chip good">🏅 Certified</span>' : '<span class="chip">' + p.pct + '%</span>') + '</div><div class="bar"><i style="width:' + p.pct + '%"></i></div></button>'; });
    var badges = [
      ["🌱", "First lesson", tt.done >= 1], ["📚", "10 lessons", tt.done >= 10], ["🧠", "Halfway", tt.done >= tt.lessons / 2],
      ["🔥", "3-day streak", S.streak.n >= 3], ["⚡", "7-day streak", S.streak.n >= 7], ["💯", "Perfect quiz", Object.keys(S.quiz).some(function (k) { return S.quiz[k].best === 100; })],
      ["🎯", "Mock exam pass", S.quiz["exam:all"] && S.quiz["exam:all"].best >= 70], ["🃏", "50 cards", Object.keys(S.cards).length >= 50], ["✍️", "Note taker", Object.keys(S.notes).length >= 5], ["🧪", "Lab explorer", Object.keys(S.labs).length >= 3], ["🔬", "Lab master", LABS.length > 0 && Object.keys(S.labs).length >= LABS.length]
    ].concat(TRACKS.map(function (t) { var p = trackProgress(t.id); return [t.icon, t.short, p.done === p.total]; }));
    h += '<div class="sec"><h3>Badges</h3></div><div class="badges">' + badges.map(function (b) { return '<div class="badge ' + (b[2] ? "on" : "") + '"><span class="e">' + b[0] + '</span>' + esc(b[1]) + '</div>'; }).join("") + '</div>';
    v.innerHTML = h;
  };

  routes.cert = function (v, a) {
    var t = TRACKS.find(function (x) { return x.id === a[0]; }); if (!t) return go("progress");
    var p = trackProgress(t.id), name = S.settings.name || "Claude Learner";
    var h = top("Certificate", true);
    if (p.done !== p.total) { v.innerHTML = h + '<div class="empty">Complete every lesson and pass every quiz in <b>' + esc(t.title) + '</b> to unlock this certificate.<br><br>' + p.done + '/' + p.total + ' courses done.</div>'; return; }
    h += '<div class="cert"><div class="seal">🏅</div><p class="s">Certificate of completion</p><h2>' + esc(name) + '</h2><p class="s">has completed the</p><h3 style="margin:.2em 0">' + esc(t.title) + '</h3><p class="s">' + trackCourses(t.id).map(function (c) { return esc(c.title); }).join(" · ") + '</p><p class="s" style="margin-top:16px">Cairn — offline study companion · ' + new Date().toLocaleDateString() + '</p></div>' +
      '<p class="disclaimer">Personal study milestone — not an official Anthropic credential. Earn official certificates through Anthropic\'s learning platform.</p>';
    v.innerHTML = h;
  };

  routes.more = function (v) {
    var st = S.settings, h = top("More");
    h += '<button class="card tap" data-go="search"><div class="row"><div class="ico">' + ICON.search + '</div><div class="grow"><div class="t">Search lessons</div><div class="s">Full-text, offline</div></div></div></button>' +
      '<button class="card tap" data-go="bookmarks"><div class="row"><div class="ico">🔖</div><div class="grow"><div class="t">Bookmarks & notes</div><div class="s">' + S.bookmarks.length + ' saved · ' + Object.keys(S.notes).length + ' notes</div></div></div></button>';
    h += '<div class="sec"><h3>Settings</h3></div><div class="card">' +
      '<div class="setting"><div><div class="t">Your name</div><div class="s">Shown on certificates</div></div><input class="input" id="nm" style="max-width:170px;padding:10px 12px" value="' + esc(st.name || "") + '" placeholder="Name"></div>' +
      '<div class="setting" style="display:block"><div class="t" style="margin-bottom:8px">Theme</div><div class="seg" id="th">' + ["dark", "light", "auto"].map(function (x) { return '<button data-v="' + x + '" class="' + (st.theme === x ? "on" : "") + '">' + x[0].toUpperCase() + x.slice(1) + '</button>'; }).join("") + '</div></div>' +
      '<div class="setting" style="display:block"><div class="t" style="margin-bottom:8px">Reading size</div><div class="seg" id="fs">' + [[14, "Small"], [16, "Medium"], [18, "Large"], [20, "XL"]].map(function (x) { return '<button data-v="' + x[0] + '" class="' + (st.fs === x[0] ? "on" : "") + '">' + x[1] + '</button>'; }).join("") + '</div></div>' +
      '<div class="setting" style="display:block"><div class="t" style="margin-bottom:8px">Daily XP goal</div><div class="seg" id="goal">' + [20, 40, 80, 120].map(function (x) { return '<button data-v="' + x + '" class="' + (st.goal === x ? "on" : "") + '">' + x + '</button>'; }).join("") + '</div></div></div>';
    h += '<button class="card tap" data-go="onboard" style="margin-top:10px"><div class="row"><div class="ico">🎯</div><div class="grow"><div class="t">Change learning goal</div><div class="s">Re-pick the path recommended on Home</div></div></div></button>';
    h += '<div class="sec"><h3>Your data</h3></div><div class="card"><p class="s" style="margin-top:0">Progress lives only on this device. Back it up by copying the code below, and paste it back to restore (e.g. on a new phone).</p>' +
      '<div class="btnrow" style="margin-top:0"><button class="btn ghost small" id="exp">Copy backup</button><button class="btn ghost small" id="imp">Restore</button><button class="btn ghost small" id="rst" style="color:var(--bad)">Reset</button></div><textarea class="notes" id="io" style="display:none;margin-top:10px;min-height:90px" placeholder="Paste backup code here, then tap Restore again"></textarea></div>';
    h += '<div class="sec"><h3>About</h3></div><div class="card"><div class="row"><div class="logo">' + LOGO + '</div><div class="grow"><div class="t">Cairn</div><div class="s">v' + esc(D.version || "dev") + ' · Content updated Dec 2026 · 100% offline</div></div></div><p class="s">An independent study companion covering Claude 101 through the Forward Deployed Engineer path and certification prep. Not affiliated with or endorsed by Anthropic; "Claude" is a trademark of Anthropic, PBC, used here only to describe the subject. Code: MIT · Content: CC BY 4.0. Product details change fast — confirm specifics against the official docs at docs.claude.com before relying on them in production.</p></div>';
    v.innerHTML = h;
    v.querySelector("#nm").onchange = function () { st.name = this.value.trim(); save(); toast("Saved"); };
    function seg(id, k, num) { v.querySelectorAll("#" + id + " button").forEach(function (b) { b.onclick = function () { st[k] = num ? +b.getAttribute("data-v") : b.getAttribute("data-v"); save(); applySettings(); routes.more(v); }; }); }
    seg("th", "theme"); seg("fs", "fs", true); seg("goal", "goal", true);
    var io = v.querySelector("#io");
    v.querySelector("#exp").onclick = function () { var code = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); io.style.display = "block"; io.value = code; copyText(code); };
    v.querySelector("#imp").onclick = function () {
      if (io.style.display === "none" || !io.value.trim()) { io.style.display = "block"; io.value = ""; io.focus(); toast("Paste your backup, then tap Restore"); return; }
      try { var data = JSON.parse(decodeURIComponent(escape(atob(io.value.trim())))); S = Object.assign(blank(), data); save(); applySettings(); toast("Progress restored"); go("home"); }
      catch (e) { toast("That backup code isn't valid"); }
    };
    v.querySelector("#rst").onclick = function () {
      if (this.dataset.armed) { S = blank(); save(); applySettings(); toast("Progress reset"); go("home"); }
      else { this.dataset.armed = 1; this.textContent = "Tap again to confirm"; }
    };
  };

  window.addEventListener("hashchange", route);
  applySettings();
  route();
})();
