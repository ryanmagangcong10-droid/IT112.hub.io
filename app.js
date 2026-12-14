/* IT112 Study — app logic. No libraries, no network. */
(function () {
  "use strict";

  var DATA = window.MODULE_DATA || {};
  var MODULE_NUMS = [1, 2, 3, 4, 5, 6, 7];
  var modules = MODULE_NUMS.filter(function (n) { return DATA[n]; }).map(function (n) { return DATA[n]; });
  var allConcepts = [];
  var conceptById = {};

  modules.forEach(function (m) {
    m.concepts.forEach(function (c) {
      c.module = m.n;
      allConcepts.push(c);
      conceptById[c.id] = c;
    });
  });

  var app = document.getElementById("app");
  var KEY_REVIEWED = "it112.reviewed.v1";
  var KEY_QUIZZES = "it112.quizzes.v1";
  var searchText = "";
  var quiz = null;
  var lastQuizItems = null;

  /* ---------- storage ---------- */
  function read(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage full or blocked */ }
  }
  function reviewedSet() {
    var arr = read(KEY_REVIEWED, []);
    var s = {};
    if (Array.isArray(arr)) arr.forEach(function (id) { s[id] = true; });
    return s;
  }
  function setReviewed(id, on) {
    var s = reviewedSet();
    if (on) s[id] = true; else delete s[id];
    write(KEY_REVIEWED, Object.keys(s));
  }
  function quizzes() {
    var q = read(KEY_QUIZZES, []);
    return Array.isArray(q) ? q : [];
  }

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function shuffle(a) {
    var arr = a.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function normalise(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
  function smallDiff(a, b) {
    a = normalise(a); b = normalise(b);
    if (a === b) return true;
    if (a.length < 5 || b.length < 5) return false;
    if (Math.abs(a.length - b.length) > 2) return false;
    var prev = [], i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      var cur = [i];
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[b.length] <= 1;
  }
  function conceptTitle(id) {
    return conceptById[id] ? conceptById[id].title : "Concept";
  }
  function moduleOfConcept(id) {
    return conceptById[id] ? conceptById[id].module : 0;
  }
function L(x) {
    var key = typeof x === "number" ? x : (x && x.n !== undefined ? x.n : (x && x.module !== undefined ? x.module : 0));
    var m = DATA[key];
    return m && m.label ? m.label : ("Week " + key);
  }
  function moduleLabel(n) {
    var m = DATA[n];
    return m ? (L(n) + ": " + m.title) : ("Week " + n);
  }
  function pct(a, b) { return b > 0 ? Math.round((a / b) * 100) : 0; }
  function fmtTime(sec) {
    sec = Math.max(0, Math.round(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return m + "m " + (s < 10 ? "0" : "") + s + "s";
  }

  /* ---------- router ---------- */
  function route() {
    var hash = (location.hash || "#home").replace(/^#/, "");
    var parts = hash.split("/");
    var page = parts[0] || "home";
    var param = parts.slice(1).join("/");

    if (page === "concepts") {
      searchText = "";
      renderConcepts(param ? decodeURIComponent(param) : null);
    } else if (page === "quiz") {
      renderQuizSetup();
    } else if (page === "progress") {
      renderProgress();
    } else {
      renderHome();
    }
    setNav(page);
    window.scrollTo(0, 0);
    if (page === "concepts" && param && window.innerWidth <= 860) {
      setTimeout(function () {
        var article = document.getElementById("conceptContent");
        if (article) window.scrollTo(0, article.offsetTop - 70);
      }, 60);
    }
  }
  function setNav(page) {
    var links = document.querySelectorAll("[data-nav]");
    for (var i = 0; i < links.length; i++) {
      links[i].classList.toggle("active", links[i].getAttribute("data-nav") === page);
    }
  }

  /* ---------- HOME ---------- */
  function renderHome() {
    var cards = modules.map(function (m) {
      var rev = reviewedSet();
      var done = m.concepts.filter(function (c) { return rev[c.id]; }).length;
      return '<a class="card module-card" href="#concepts/' + esc(m.concepts[0].id) + '">' +
        '<div class="num">' + L(m) + "</div>" +
        "<h3>" + esc(m.title) + "</h3>" +
        "<p>" + esc(m.blurb) + "</p>" +
        '<span class="chip">' + m.concepts.length + " concepts</span> " +
        '<span class="chip">' + done + " reviewed</span>" +
        "</a>";
    }).join("");

    var total = allConcepts.length;
    var q = quizzes();
    var bestAll = q.filter(function (x) { return x.module === 0; })
      .reduce(function (b, x) { return Math.max(b, pct(x.correct, x.total)); }, 0);

    app.innerHTML =
      '<section class="hero">' +
        '<div class="eyebrow">IT112 · Study site</div>' +
        "<h1>Computer Programming 1 in one place</h1>" +
        '<p class="lead">This site covers programming basics, flowcharts and algorithms, C syntax, selection, strings and file handling. ' + total + " concepts to read, plus practice quizzes with instant feedback.</p>" +
      "</section>" +
      '<div class="big-actions">' +
        '<a class="btn" href="#concepts">Review Concepts</a>' +
        '<a class="btn" href="#quiz">Take a Quiz</a>' +
        '<a class="btn ghost" href="#progress">View Progress</a>' +
      "</div>" +
      '<div class="grid">' + cards + "</div>" +
      '<div class="card" style="margin-top:1.2rem">' +
        "<h3>At a glance</h3>" +
        '<div class="stat-grid">' +
          '<div class="stat"><div class="k">Concepts</div><div class="v">' + total + "</div></div>" +
          '<div class="stat"><div class="k">Quizzes taken</div><div class="v">' + q.length + "</div></div>" +
          '<div class="stat"><div class="k">Best all-week score</div><div class="v">' + bestAll + "%</div></div>" +
        "</div>" +
      "</div>";
  }

  /* ---------- CONCEPTS ---------- */
  function conceptMatches(c, needle) {
    if (!needle) return true;
    var hay = [c.title, c.def, c.example, c.mistake, c.topic].join(" ");
    (c.terms || []).forEach(function (t) { hay += " " + t[0] + " " + t[1]; });
    if (c.subs) c.subs.forEach(function (s) { hay += " " + s.h + " " + s.p; });
    return hay.toLowerCase().indexOf(needle) !== -1;
  }

  function renderConcepts(id) {
    var current = id && conceptById[id] ? conceptById[id] : allConcepts[0];

    var groups = modules.map(function (m) {
      var visible = m.concepts.filter(function (c) { return conceptMatches(c, searchText.toLowerCase()); });
      if (!visible.length) return "";
      var seen = {};
      var topics = [];
      visible.forEach(function (c) {
        if (!seen[c.topic]) { seen[c.topic] = []; topics.push(c.topic); }
        seen[c.topic].push(c);
      });
      var rev = reviewedSet();
      return '<div class="side-group">' +
        '<div class="side-title">' + L(m) + " · " + m.concepts.length + " concepts</div>" +
        topics.map(function (t) {
          return '<div style="margin:.3rem 0 .5rem"><div class="muted" style="font-size:.78rem;padding:0 .55rem .15rem">' + esc(t) + "</div>" +
            seen[t].map(function (c) {
              return '<a href="#concepts/' + esc(c.id) + '" class="' + (c.id === current.id ? "active" : "") + '">' +
                esc(c.title) + (rev[c.id] ? '<span class="done">✓</span>' : "") + "</a>";
            }).join("") + "</div>";
        }).join("") +
        "</div>";
    }).join("");

    if (!groups) groups = '<p class="side-empty">No concept matches that word.</p>';

    var idx = allConcepts.indexOf(current);
    var prev = allConcepts[idx - 1];
    var nxt = allConcepts[idx + 1];
    var rev = reviewedSet();

    var content = '<article class="card">' +
      '<div class="eyebrow">' + L(current.module) + " · " + esc(current.topic) + "</div>" +
      "<h1>" + esc(current.title) + "</h1>" +
      '<p class="definition">' + esc(current.def) + "</p>" +
      '<div class="concept-body">' + current.body.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>" +
      (current.subs || []).map(function (s) {
        return '<div class="sub-block"><h3>' + esc(s.h) + "</h3><p>" + esc(s.p) + "</p></div>";
      }).join("") +
      '<div class="block-title">Key terms</div>' +
      '<dl class="terms">' + (current.terms || []).map(function (t) {
        return "<div><dt>" + esc(t[0]) + "</dt><dd>" + esc(t[1]) + "</dd></div>";
      }).join("") + "</dl>" +
      '<div class="example-box"><p><strong>Example: </strong>' + esc(current.example) + "</p></div>" +
      '<div class="mistake-box"><p><strong>Common mistake: </strong>' + esc(current.mistake) + "</p></div>" +
      '<div class="review-row">' +
        '<label class="check"><input type="checkbox" id="reviewedBox" ' + (rev[current.id] ? "checked" : "") + "> Mark as reviewed</label>" +
        '<span class="muted" style="font-size:.9rem">' + (idx + 1) + " of " + allConcepts.length + "</span>" +
      "</div>" +
      '<div class="pager">' +
        (prev ? '<a class="btn ghost" href="#concepts/' + esc(prev.id) + '">← Previous</a>' : "<span></span>") +
        (nxt ? '<a class="btn" href="#concepts/' + esc(nxt.id) + '">Next →</a>' : "<span></span>") +
      "</div>" +
      "</article>";

    app.innerHTML = '<div class="concept-wrap">' +
      '<aside class="side" aria-label="Concept menu">' +
        '<input class="search-input" id="conceptSearch" type="search" placeholder="Search concepts…" value="' + esc(searchText) + '" aria-label="Search concepts">' +
        '<div id="sideList">' + groups + "</div>" +
      "</aside>" +
      '<section id="conceptContent">' + content + "</section>" +
      "</div>";

    var box = document.getElementById("reviewedBox");
    if (box) box.addEventListener("change", function () {
      setReviewed(current.id, box.checked);
      var link = document.querySelector('.side a[href="#concepts/' + current.id + '"]');
      if (link) {
        var mark = link.querySelector(".done");
        if (box.checked && !mark) link.insertAdjacentHTML("beforeend", '<span class="done">✓</span>');
        if (!box.checked && mark) mark.remove();
      }
    });

    var search = document.getElementById("conceptSearch");
    if (search) {
      search.addEventListener("input", function () {
        searchText = search.value;
        var list = document.getElementById("sideList");
        if (!list) return;
        var needle = searchText.toLowerCase();
        var html = modules.map(function (m) {
          var visible = m.concepts.filter(function (c) { return conceptMatches(c, needle); });
          if (!visible.length) return "";
          var seen = {}, topics = [];
          visible.forEach(function (c) {
            if (!seen[c.topic]) { seen[c.topic] = []; topics.push(c.topic); }
            seen[c.topic].push(c);
          });
          return '<div class="side-group"><div class="side-title">' + L(m) + " · " + visible.length + " shown</div>" +
            topics.map(function (t) {
              return '<div style="margin:.3rem 0 .5rem"><div class="muted" style="font-size:.78rem;padding:0 .55rem .15rem">' + esc(t) + "</div>" +
                seen[t].map(function (c) {
                  var rv = reviewedSet();
                  return '<a href="#concepts/' + esc(c.id) + '" class="' + (c.id === current.id ? "active" : "") + '">' + esc(c.title) + (rv[c.id] ? '<span class="done">✓</span>' : "") + "</a>";
                }).join("") + "</div>";
            }).join("") + "</div>";
        }).join("");
        list.innerHTML = html || '<p class="side-empty">No concept matches that word.</p>';
      });
    }
  }

  /* ---------- QUIZ: setup ---------- */
  function poolFor(type, modNum) {
    var out = [];
    modules.forEach(function (m) {
      if (modNum && m.n !== modNum) return;
      var list = (m.questions && m.questions[type]) || [];
      list.forEach(function (item) { out.push({ item: item, module: m.n }); });
    });
    return out;
  }

  function renderQuizSetup() {
    var counts = {};
    ["mc", "id"].forEach(function (t) {
      counts[t] = poolFor(t, 0).length;
    });
    var moduleOptions = modules.map(function (m) {
      return '<option value="' + m.n + '">' + L(m) + " — " + esc(m.title) + "</option>";
    }).join("");
    var last = quizzes();
    last = last.slice(-1)[0];

    app.innerHTML =
      '<section class="hero"><div class="eyebrow">Quiz</div><h1>Test yourself</h1>' +
      '<p class="lead">Pick a week and a question type. You get the answer and a short reason right after each item.</p></section>' +
      '<div class="card setup">' +
        '<label class="field"><span class="field-label">Week</span>' +
          '<select id="qModule">' +
            '<option value="0">All weeks</option>' +
            moduleOptions +
          "</select></label>" +
        '<label class="field"><span class="field-label">Question type</span>' +
          '<select id="qType">' +
            '<option value="mc">Multiple choice (' + counts.mc + ' available)</option>' +
            '<option value="id">Identification (' + counts.id + ' available)</option>' +
          "</select></label>" +
        '<label class="field"><span class="field-label">Number of items</span>' +
          '<select id="qCount"><option value="10">10</option><option value="20">20</option><option value="0">All</option></select>' +
        "</label>" +
        '<p class="muted" style="font-size:.9rem">Each multiple-choice or identification item is counted as one item.</p>' +
        '<div class="btn-row"><button class="btn" id="startQuiz">Start quiz</button></div>' +
      "</div>" +
      (last ? '<div class="card"><h3>Last quiz</h3><p class="muted">' +
        esc(new Date(last.date).toLocaleString()) + " · " + pct(last.correct, last.total) + "% · " + last.correct + "/" + last.total +
        ' · <a href="#progress">See progress</a></p></div>' : "");

    document.getElementById("startQuiz").addEventListener("click", function () {
      var mod = parseInt(document.getElementById("qModule").value, 10) || 0;
      var type = document.getElementById("qType").value;
      var count = parseInt(document.getElementById("qCount").value, 10) || 0;
      startQuiz(mod, type, count);
    });
  }

  function startQuiz(mod, type, count) {
    var pool = poolFor(type, mod);
    if (!pool.length) { alert("No questions available for that choice."); return; }
    var chosen = shuffle(pool).slice(0, count > 0 ? Math.min(count, pool.length) : pool.length);
    var items = chosen.map(function (x) { return makeItem(type, x.item, x.module); });
    quiz = {
      module: mod,
      type: type,
      label: typeName(type),
      items: items,
      index: 0,
      answers: [],
      startedAt: Date.now(),
      checked: false,
      selection: null,
      pairs: null
    };
    renderQuizItem();
  }

  function typeName(t) {
    return { mc: "Multiple choice", id: "Identification", match: "Matching", bank: "Word bank" }[t] || t;
  }

  function makeItem(type, raw, moduleNum) {
    var base = { kind: type, module: moduleNum, raw: raw, conceptIds: [], prompt: "", correctText: "", answered: false, correct: false };
    if (type === "mc") {
      var opts = shuffle(raw.o.map(function (text, i) { return { text: text, ok: i === raw.a }; }));
      base.conceptIds = [raw.c];
      base.prompt = raw.q;
      base.options = opts;
      base.correctText = raw.o[raw.a];
    } else if (type === "id") {
      base.conceptIds = [raw.c];
      base.prompt = raw.q;
      base.correctText = raw.a;
    } else if (type === "match") {
      base.prompt = raw.t;
      base.correctText = "All pairs matched";
      var left = shuffle(raw.pairs.map(function (p, i) { return { text: p[0], key: i }; }));
      var right = shuffle(raw.pairs.map(function (p, i) { return { text: p[1], key: i }; }));
      base.left = left;
      base.right = right;
      base.pairTotal = raw.pairs.length;
      base.conceptIds = [];
    } else if (type === "bank") {
      base.prompt = raw.t;
      base.words = shuffle(raw.words.slice());
      base.blanks = raw.items.map(function (it) { return { s: it.s, a: it.a, value: "", correct: false }; });
      base.conceptIds = [];
      base.correctText = "See answers below";
    }
    return base;
  }

  function findConceptIdsForItem(item, correctText) {
    if (item.conceptIds && item.conceptIds.length) return item.conceptIds;
    var found = [];
    allConcepts.forEach(function (c) {
      if (normalise(c.title) === normalise(correctText)) found.push(c.id);
    });
    if (!found.length) {
      allConcepts.forEach(function (c) {
        (c.terms || []).forEach(function (t) {
          if (normalise(t[0]) === normalise(correctText) || normalise(t[1]) === normalise(correctText)) {
            if (found.indexOf(c.id) === -1) found.push(c.id);
          }
        });
      });
    }
    if (!found.length) {
      var words = normalise(correctText).split(" ").filter(function (w) { return w.length > 4; });
      allConcepts.forEach(function (c) {
        if (found.indexOf(c.id) !== -1) return;
        var hay = normalise(c.title + " " + c.def);
        if (words.length && words.every(function (w) { return hay.indexOf(w) !== -1; })) found.push(c.id);
      });
    }
    return found.slice(0, 1);
  }

  /* ---------- QUIZ: run ---------- */
  function renderQuizItem() {
    var item = quiz.items[quiz.index];
    var total = quiz.items.length;
    var num = quiz.index + 1;
    var head = '<div class="quiz-head"><span>Item ' + num + " of " + total + "</span><span>" +
      (quiz.module ? L(quiz.module) : "All weeks") + " · " + quiz.label + "</span></div>" +
      '<div class="progress-line"><span style="width:' + ((quiz.index / total) * 100) + '%"></span></div>';

    var bodyHtml = "";

    if (item.kind === "mc") {
      bodyHtml = '<p class="question-text">' + esc(item.prompt) + "</p>" +
        '<div class="options" id="options">' +
        item.options.map(function (o, i) {
          return '<button class="option" data-i="' + i + '"><span class="key">' + String.fromCharCode(65 + i) + ".</span><span>" + esc(o.text) + "</span></button>";
        }).join("") + "</div>";
    } else if (item.kind === "id") {
      bodyHtml = '<p class="question-text">' + esc(item.prompt) + "</p>" +
        '<div class="btn-row" style="align-items:center">' +
          '<input type="text" id="idInput" autocomplete="off" style="flex:1;min-width:220px" placeholder="Type your answer">' +
          '<button class="btn" id="idSubmit">Check answer</button>' +
        "</div>";
    } else if (item.kind === "match") {
      bodyHtml = '<p class="question-text">Choose one item on the left, then its match on the right.</p>' +
        '<p class="question-sub">' + esc(item.prompt) + "</p>" +
        '<div class="match-grid">' +
          '<div class="match-col"><h3>Items</h3>' +
            item.left.map(function (l, i) {
              var partner = quiz.pairs && quiz.pairs[i];
              return '<button class="match-item ' + (quiz.selection && quiz.selection.side === "l" && quiz.selection.pos === i ? "selected" : "") + (partner ? " paired" : "") + '" data-side="l" data-pos="' + i + '">' +
                "<span>" + esc(l.text) + "</span>" + (partner ? '<span class="tag">' + esc(partner.text.slice(0, 18)) + (partner.text.length > 18 ? "…" : "") + "</span>" : "") + "</button>";
            }).join("") + "</div>" +
          '<div class="match-col"><h3>Answers</h3>' +
            item.right.map(function (r, i) {
              var used = quiz.pairs && Object.keys(quiz.pairs).some(function (k) { return quiz.pairs[k].key === r.key; });
              return '<button class="match-item ' + (used ? "paired" : "") + '" data-side="r" data-pos="' + i + '">' + esc(r.text) + "</button>";
            }).join("") + "</div>" +
        "</div>" +
        '<div class="btn-row" style="margin-top:1rem"><button class="btn" id="matchCheck">Check answers</button><button class="btn ghost" id="matchReset">Clear pairs</button></div>';
    } else if (item.kind === "bank") {
      bodyHtml = '<p class="question-text">' + esc(item.prompt) + "</p>" +
        '<div class="bank" id="bank">' + item.words.map(function (w) {
          var used = item.blanks.some(function (b) { return b.value === w; });
          return '<span class="word ' + (used ? "used" : "") + '">' + esc(w) + "</span>";
        }).join("") + "</div>" +
        item.blanks.map(function (b, i) {
          return '<div class="bank-item"><p>' + esc(b.s).replace(/_____/g, "____") + "</p>" +
            '<select data-blank="' + i + '"><option value="">Choose a word…</option>' +
            item.words.map(function (w) { return '<option value="' + esc(w) + '"' + (b.value === w ? " selected" : "") + ">" + esc(w) + "</option>"; }).join("") +
            "</select></div>";
        }).join("") +
        '<div class="btn-row" style="margin-top:.6rem"><button class="btn" id="bankCheck">Check answers</button></div>';
    }

    app.innerHTML = '<section class="card">' + head + bodyHtml + '<div id="feedback"></div></section>';

    if (item.kind === "mc") {
      document.getElementById("options").addEventListener("click", function (e) {
        var btn = e.target.closest(".option");
        if (!btn || item.answered) return;
        var picked = item.options[parseInt(btn.getAttribute("data-i"), 10)];
        item.userAnswer = picked.text;
        item.correct = picked.ok;
        item.answered = true;
        Array.prototype.forEach.call(document.querySelectorAll(".option"), function (el, i) {
          el.disabled = true;
          if (item.options[i].ok) el.classList.add("correct");
        });
        if (!picked.ok) btn.classList.add("wrong");
        finishItemFeedback(item);
      });
    } else if (item.kind === "id") {
      var input = document.getElementById("idInput");
      var submit = function () {
        if (item.answered) return;
        var val = input.value;
        if (!val.trim()) { input.focus(); return; }
        var ok = smallDiff(val, item.raw.a) || (item.raw.alt || []).some(function (x) { return smallDiff(val, x); });
        item.userAnswer = val;
        item.correct = ok;
        item.answered = true;
        input.disabled = true;
        submitBtn.disabled = true;
        finishItemFeedback(item);
      };
      var submitBtn = document.getElementById("idSubmit");
      submitBtn.addEventListener("click", submit);
      input.addEventListener("keydown", function (e) { if (e.key === "Enter") submit(); });
      input.focus();
    } else if (item.kind === "match") {
      bindMatch(item);
    } else if (item.kind === "bank") {
      bindBank(item);
    }
  }

  function bindMatch(item) {
    if (!quiz.pairs) quiz.pairs = {};
    if (!quiz.selection) quiz.selection = null;

    Array.prototype.forEach.call(document.querySelectorAll(".match-item"), function (el) {
      el.addEventListener("click", function () {
        if (item.answered) return;
        var side = el.getAttribute("data-side");
        var pos = parseInt(el.getAttribute("data-pos"), 10);
        if (side === "l") {
          if (quiz.pairs[pos]) {
            delete quiz.pairs[pos];
            quiz.selection = null;
            renderQuizItem();
            return;
          }
          quiz.selection = { side: "l", pos: pos };
          renderQuizItem();
          return;
        }
        if (!quiz.selection) return;
        var leftPos = quiz.selection.pos;
        var rightItem = item.right[pos];
        Object.keys(quiz.pairs).forEach(function (k) {
          if (quiz.pairs[k].key === rightItem.key) delete quiz.pairs[k];
        });
        quiz.pairs[leftPos] = rightItem;
        quiz.selection = null;
        renderQuizItem();
      });
    });

    var reset = document.getElementById("matchReset");
    if (reset) reset.addEventListener("click", function () {
      if (item.answered) return;
      quiz.pairs = {};
      quiz.selection = null;
      renderQuizItem();
    });

    var check = document.getElementById("matchCheck");
    if (check) check.addEventListener("click", function () {
      if (item.answered) return;
      var pairsDone = Object.keys(quiz.pairs).length;
      if (pairsDone < item.pairTotal) {
        alert("Match all " + item.pairTotal + " items first. You have " + pairsDone + ".");
        return;
      }
      var right = 0;
      Object.keys(quiz.pairs).forEach(function (k) {
        var leftItem = item.left[parseInt(k, 10)];
        if (quiz.pairs[k].key === leftItem.key) right++;
      });
      item.correct = right === item.pairTotal;
      item.answered = true;
      item.userAnswer = right + " of " + item.pairTotal + " pairs correct";
      Array.prototype.forEach.call(document.querySelectorAll(".match-item"), function (el) {
        if (el.getAttribute("data-side") !== "l") return;
        var pos = parseInt(el.getAttribute("data-pos"), 10);
        var pick = quiz.pairs[pos];
        el.classList.add(pick && pick.key === item.left[pos].key ? "correct" : "wrong");
      });
      finishItemFeedback(item, right + " of " + item.pairTotal + " pairs correct.");
    });
  }

  function bindBank(item) {
    Array.prototype.forEach.call(document.querySelectorAll("select[data-blank]"), function (sel) {
      sel.addEventListener("change", function () {
        var i = parseInt(sel.getAttribute("data-blank"), 10);
        item.blanks[i].value = sel.value;
        var used = {};
        item.blanks.forEach(function (b) { if (b.value) used[b.value] = true; });
        Array.prototype.forEach.call(document.querySelectorAll("#bank .word"), function (w) {
          w.classList.toggle("used", !!used[w.textContent]);
        });
      });
    });
    var check = document.getElementById("bankCheck");
    if (!check) return;
    check.addEventListener("click", function () {
      if (item.answered) return;
      var empty = item.blanks.filter(function (b) { return !b.value; }).length;
      if (empty) { alert("Choose a word for all " + item.blanks.length + " blanks. " + empty + " left."); return; }
      var right = 0;
      item.blanks.forEach(function (b, i) {
        b.correct = normalise(b.value) === normalise(b.a);
        if (b.correct) right++;
        var wrap = document.querySelector('select[data-blank="' + i + '"]');
        if (wrap) wrap.parentElement.classList.add(b.correct ? "correct" : "wrong");
      });
      item.correct = right === item.blanks.length;
      item.answered = true;
      item.userAnswer = right + " of " + item.blanks.length + " correct";
      finishItemFeedback(item, right + " of " + item.blanks.length + " blanks correct." + (right < item.blanks.length ? " The correct words are shown in the answer list." : ""));
      if (item.blanks.some(function (b) { return !b.correct; })) {
        var fb = document.getElementById("feedback");
        var list = document.createElement("div");
        list.className = "block-title";
        list.textContent = "Correct words";
        var ul = document.createElement("ul");
        item.blanks.forEach(function (b, i) {
          if (!b.correct) {
            var li = document.createElement("li");
            li.textContent = "Blank " + (i + 1) + ": " + b.a;
            ul.appendChild(li);
          }
        });
        fb.appendChild(list);
        fb.appendChild(ul);
      }
    });
  }

  function finishItemFeedback(item, extra) {
    quiz.answers.push({ item: item, correct: item.correct });
    var ids = item.kind === "match" || item.kind === "bank" ? [] : item.conceptIds;
    var conceptLinks = ids.filter(function (id) { return conceptById[id]; }).map(function (id) {
      return '<a class="concept-link" href="#concepts/' + esc(id) + '">' + esc(conceptTitle(id)) + "</a>";
    }).join(", ");

    var reason = "";
    if (item.kind === "mc" || item.kind === "id") reason = (item.raw && item.raw.r) ? item.raw.r : "";
    if (item.kind === "match") reason = "Every pair must be correct to score this item.";
    if (item.kind === "bank") reason = "Each blank is scored separately. Fill all blanks before checking.";

    var html = '<div class="feedback ' + (item.correct ? "good" : "bad") + '">' +
      '<p class="verdict">' + (item.correct ? "Correct" : "Not correct") + "</p>" +
      (reason ? "<p>" + esc(reason) + "</p>" : "") +
      (item.kind === "id" ? '<p class="muted">Accepted answer: ' + esc(item.raw.a) + "</p>" : "") +
      (item.kind === "match" && extra ? "<p>" + esc(extra) + "</p>" : "") +
      (conceptLinks ? '<p class="muted">Concept: ' + conceptLinks + "</p>" : "") +
      '<div class="btn-row" style="margin-top:.4rem"><button class="btn" id="nextItem">' + (quiz.index === quiz.items.length - 1 ? "See results" : "Next question") + "</button></div>" +
      "</div>";

    var fb = document.getElementById("feedback");
    if (fb) fb.innerHTML = html;
    var btn = document.getElementById("nextItem");
    if (btn) btn.addEventListener("click", function () {
      if (quiz.index === quiz.items.length - 1) finishQuiz();
      else { quiz.index++; quiz.selection = null; quiz.pairs = null; renderQuizItem(); }
    });
  }

  function finishQuiz() {
    if (lastQuizItems) lastQuizItems = null;

    var totalItems = 0, correctItems = 0;
    var wrong = [];
    var conceptWrong = {};

    quiz.items.forEach(function (item) {
      if (item.kind === "bank") {
        item.blanks.forEach(function (b, i) {
          totalItems++;
          if (b.correct) correctItems++;
          else {
            wrong.push({ q: item.prompt + " — blank " + (i + 1) + ": " + b.s.replace(/_____/g, "____"), a: b.a, c: "" });
            var idsB = findConceptIdsForItem({ conceptIds: [] }, b.a);
            conceptWrong[idsB[0] || "bank"] = (conceptWrong[idsB[0] || "bank"] || 0) + 1;
          }
        });
      } else if (item.kind === "match") {
        totalItems++;
        if (item.correct) correctItems++;
        else {
          Object.keys(quiz.pairs || {}).forEach(function (k) {
            var leftPos = parseInt(k, 10);
            if (quiz.pairs[k].key !== item.left[leftPos].key) {
              var leftText = item.left[leftPos].text;
              var correctRight = item.raw.pairs[item.left[leftPos].key][1];
              var idsM = findConceptIdsForItem({ conceptIds: [] }, correctRight);
              wrong.push({ q: "Matching: " + leftText, a: correctRight, c: idsM[0] || "" });
              if (idsM[0]) conceptWrong[idsM[0]] = (conceptWrong[idsM[0]] || 0) + 1;
            }
          });
        }
      } else {
        totalItems++;
        if (item.correct) correctItems++;
        else {
          wrong.push({ q: item.prompt, a: item.raw.a !== undefined ? item.raw.a : item.correctText, c: item.conceptIds[0] || "" });
          if (item.conceptIds[0]) conceptWrong[item.conceptIds[0]] = (conceptWrong[item.conceptIds[0]] || 0) + 1;
        }
      }
    });

    var seconds = (Date.now() - quiz.startedAt) / 1000;
    var rec = {
      date: new Date().toISOString(),
      module: quiz.module,
      type: quiz.type,
      total: totalItems,
      correct: correctItems,
      seconds: Math.round(seconds),
      wrongConcepts: conceptWrong
    };
    var all = quizzes();
    all.push(rec);
    write(KEY_QUIZZES, all.slice(-100));

    lastQuizItems = quiz.items.filter(function (i) { return !i.correct; });

    var scorePct = pct(correctItems, totalItems);
    var wrongHtml = wrong.length ? '<div class="block-title">Items to review</div><ul class="wrong-list">' +
      wrong.map(function (w) {
        return "<li><div class=\"q\">" + esc(w.q) + "</div>" +
          '<div class="ans">Correct answer: ' + esc(w.a) + "</div>" +
          (w.c && conceptById[w.c] ? '<a href="#concepts/' + esc(w.c) + '">Read ' + esc(conceptTitle(w.c)) + "</a>" : "") +
          "</li>";
      }).join("") + "</ul>" : '<p class="empty">No wrong items.</p>';

    app.innerHTML = '<section class="card">' +
      '<div class="eyebrow">Result</div>' +
      "<h1>Quiz complete</h1>" +
      '<p class="result-score">' + scorePct + "%</p>" +
      '<div class="stat-grid">' +
        '<div class="stat"><div class="k">Score</div><div class="v">' + correctItems + "/" + totalItems + "</div></div>" +
        '<div class="stat"><div class="k">Percent</div><div class="v">' + scorePct + "%</div></div>" +
        '<div class="stat"><div class="k">Time taken</div><div class="v">' + fmtTime(seconds) + "</div></div>" +
      "</div>" +
      '<div style="margin-top:1.3rem">' + wrongHtml + "</div>" +
      '<div class="btn-row" style="margin-top:1.2rem">' +
        (wrong.length ? '<button class="btn" id="retryWrong">Retry wrong items only</button>' : "") +
        '<a class="btn ghost" href="#quiz">New quiz</a>' +
        '<a class="btn ghost" href="#progress">View progress</a>' +
      "</div></section>";

    var retry = document.getElementById("retryWrong");
    if (retry) retry.addEventListener("click", function () {
      var retryItems = lastQuizItems.map(function (item) {
        item.answered = false;
        item.correct = false;
        item.userAnswer = null;
        if (item.kind === "bank") item.blanks.forEach(function (b) { b.value = ""; b.correct = false; });
        return item;
      });
      quiz = {
        module: quiz.module,
        type: quiz.type,
        label: quiz.label,
        items: retryItems,
        index: 0,
        answers: [],
        startedAt: Date.now(),
        checked: false,
        selection: null,
        pairs: null
      };
      lastQuizItems = null;
      renderQuizItem();
    });
  }

  /* ---------- PROGRESS ---------- */
  function renderProgress() {
    var q = quizzes();
    var rev = reviewedSet();
    var totalConcepts = allConcepts.length;
    var reviewedCount = allConcepts.filter(function (c) { return rev[c.id]; }).length;

    var moduleRows = modules.map(function (m) {
      var best = 0, attempts = 0;
      q.forEach(function (x) {
        if (x.module === m.n) { attempts++; best = Math.max(best, pct(x.correct, x.total)); }
      });
      var done = m.concepts.filter(function (c) { return rev[c.id]; }).length;
      return '<div class="bar-row"><div class="bar-label"><span>' + L(m) + " best score</span><span>" +
        (attempts ? best + "% · " + attempts + " quiz" + (attempts > 1 ? "zes" : "") : "No quizzes yet") + "</span></div>" +
        '<div class="bar"><span style="width:' + best + '%"></span></div></div>' +
        '<div class="bar-row"><div class="bar-label"><span>' + esc(m.title) + " — reviewed</span><span>" + done + "/" + m.concepts.length + "</span></div>" +
        '<div class="bar"><span style="width:' + pct(done, m.concepts.length) + '%"></span></div></div>';
    }).join("");

    var allAttempts = q.filter(function (x) { return x.module === 0; });
    var bestAll = allAttempts.reduce(function (b, x) { return Math.max(b, pct(x.correct, x.total)); }, 0);

    var wrongCount = {};
    var attemptsCount = {};
    q.forEach(function (x) {
      Object.keys(x.wrongConcepts || {}).forEach(function (id) {
        wrongCount[id] = (wrongCount[id] || 0) + (x.wrongConcepts[id] || 0);
      });
    });
    allConcepts.forEach(function (c) { attemptsCount[c.id] = 0; });

    var weak = Object.keys(wrongCount).filter(function (id) { return conceptById[id]; })
      .sort(function (a, b) { return wrongCount[b] - wrongCount[a]; })
      .slice(0, 8);

    var weakHtml = weak.length ? weak.map(function (id) {
      var c = conceptById[id];
      var maxWrong = wrongCount[weak[0]] || 1;
      return '<div class="bar-row"><div class="bar-label"><a href="#concepts/' + esc(id) + '">' + esc(c.title) + "</a><span>" +
        wrongCount[id] + " wrong</span></div><div class=\"bar\"><span style=\"width:" + pct(wrongCount[id], maxWrong) + '%"></span></div></div>';
    }).join("") : '<p class="empty">Take a quiz to see your weakest concepts.</p>';

    var reviewedByWeek = modules.map(function (m) {
      var list = m.concepts.filter(function (c) { return rev[c.id]; });
      return '<div style="margin-bottom:.8rem"><div class="bar-label"><span>' + L(m) + "</span><span>" + list.length + "</span></div>" +
        (list.length ? '<ul style="margin:.3rem 0 0">' + list.map(function (c) {
          return '<li><a href="#concepts/' + esc(c.id) + '">' + esc(c.title) + "</a></li>";
        }).join("") + "</ul>" : '<p class="empty">None yet.</p>') + "</div>";
    }).join("");

    var history = q.slice().reverse().slice(0, 8);

    app.innerHTML =
      '<section class="hero"><div class="eyebrow">Progress</div><h1>Your study record</h1>' +
      '<p class="lead">Saved in this browser only. It stays after you close the page.</p></section>' +
      '<div class="stat-grid" style="margin-bottom:1.2rem">' +
        '<div class="stat"><div class="k">Quizzes taken</div><div class="v">' + q.length + "</div></div>" +
        '<div class="stat"><div class="k">Concepts reviewed</div><div class="v">' + reviewedCount + "/" + totalConcepts + "</div></div>" +
        '<div class="stat"><div class="k">Best all-week score</div><div class="v">' + (allAttempts.length ? bestAll + "%" : "—") + "</div></div>" +
      "</div>" +
      '<div class="card"><h3>Best score per week</h3>' + moduleRows + "</div>" +
      '<div class="card"><h3>Weakest concepts</h3>' + weakHtml + "</div>" +
      '<div class="card"><h3>Concepts reviewed</h3>' + reviewedByWeek + "</div>" +
      '<div class="card"><h3>Recent quizzes</h3>' +
        (history.length ? '<ul class="wrong-list">' + history.map(function (x) {
          return "<li><span class=\"q\">" + (x.module ? L(x.module) : "All weeks") + " · " + esc(typeName(x.type)) + "</span>" +
            '<div class="ans">' + x.correct + "/" + x.total + " · " + pct(x.correct, x.total) + "% · " + fmtTime(x.seconds) + " · " + esc(new Date(x.date).toLocaleString()) + "</div></li>";
        }).join("") + "</ul>" : '<p class="empty">No quizzes yet.</p>') +
      "</div>" +
      '<div class="btn-row"><a class="btn" href="#quiz">Take a quiz</a><a class="btn ghost" href="#concepts">Review concepts</a></div>';
  }

  window.addEventListener("hashchange", route);
  route();
})();
