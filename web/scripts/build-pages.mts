// Builds the GitHub Pages version of Wise AI: a static site in ../docs, made from
// the same Lessons/*.md files the web app reads. No accounts or database: quiz
// scores and finished lessons are kept in the visitor's own browser (localStorage).
//
// Run from web/:  npm run pages   (then commit ../docs; GitHub Pages serves main /docs)
import fs from "node:fs";
import path from "node:path";
import { getLessons, getLessonPlanHtml, belongs, covers, levelText, type Lesson } from "../lib/lessons.ts";
import { tracks, ladder, trackById } from "../lib/curriculum.ts";

const root = path.resolve(process.cwd(), "..");
process.env.WISE_CONTENT_DIR ||= root;
const out = path.join(root, "docs");

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// The web app's lesson HTML links to app routes; turn them into the static pages.
const relink = (html: string) =>
  html
    .replace(/href="\/lessons\/(\d+)(\?tab=quiz)?"/g, (_m, n, q) => `href="lesson-${Number(n)}.html${q ? "#quiz" : ""}"`)
    .replace(/href="\/plan"/g, 'href="plan.html"');

const css = fs.readFileSync(path.join(process.cwd(), "app", "globals.css"), "utf8");

function page(title: string, body: string, active = "") {
  const nav = [
    ["index.html", "Home"], ["lessons.html", "Lessons"], ["ladder.html", "Ladder"],
    ["track-A.html", "Tracks"], ["plan.html", "Lesson plan"],
  ].map(([h, t]) => `<a href="${h}"${active === h ? ' style="color:var(--accent)"' : ""}>${t}</a>`).join("");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | Wise AI</title>
<meta name="description" content="Wise AI: learn to use AI safely and well. Short lessons in plain words, four tracks, Levels 0 to 6.">
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="top"><div class="wrap row"><a class="brand" href="index.html">Wise <span>AI</span></a><nav>${nav}</nav></div></header>
<main>${body}</main>
<footer class="foot"><div class="wrap row"><span>Wise AI · Lessons from Thomas Perdana's webinars and talks</span><span>Progress is saved in this browser only.</span></div></footer>
<script src="progress.js"></script>
</body>
</html>
`;
}

function chips(l: Lesson) {
  const t = l.trackIds.length === 0
    ? `<span class="chip" style="--c:#138a8a">All tracks</span>`
    : l.trackIds.map((id) => { const tr = trackById(id)!; return `<span class="chip" style="--c:${tr.color}">${tr.id} · ${esc(tr.name)}</span>`; }).join("");
  return `${t}<span class="chip" style="--c:#5b4bd6">${levelText(l)}</span>${l.time ? `<span class="chip" style="--c:#777">${esc(l.time)}</span>` : ""}`;
}

const card = (l: Lesson) =>
  `<a href="lesson-${l.id}.html" class="card lessonrow" data-lesson="${l.id}"><span class="num">${l.id}</span>` +
  `<span style="flex:1"><b>Lesson ${l.id}: ${esc(l.title)}</b><br>${chips(l)}</span><span class="muted score"></span></a>`;

const lessons = getLessons();
if (lessons.length === 0) throw new Error("No lessons found in " + path.join(root, "Lessons"));

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const write = (name: string, text: string) => fs.writeFileSync(path.join(out, name), text);

write(".nojekyll", "");
write("style.css", css + `
.quiz textarea { margin-top: 8px; }
.hidden { display: none; }
.brand { white-space: nowrap; }
.reader > * { min-width: 0; }
.prose { overflow-wrap: anywhere; }
.prose pre { overflow-x: auto; }
@media (max-width: 700px) {
  .top .row { height: auto; padding: 10px 20px; flex-wrap: wrap; }
  nav { gap: 6px 14px; font-size: 15px; }
}
`);

// Browser-only progress: marks finished lessons and best quiz scores on any page.
write("progress.js", `(function () {
  var KEY = "wiseai.progress";
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } }
  function save(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} }
  var p = load();
  document.querySelectorAll("[data-lesson]").forEach(function (el) {
    var r = p[el.getAttribute("data-lesson")];
    if (!r) return;
    var num = el.querySelector(".num"); if (num) { num.classList.add("done"); num.textContent = "✓"; }
    var sc = el.querySelector(".score"); if (sc) sc.textContent = "Quiz " + r.best + "/" + r.total;
  });
  var done = Object.keys(p).length, el = document.getElementById("done-count");
  if (el) el.textContent = done;

  var quiz = document.querySelector(".quiz");
  if (!quiz) return;
  var id = quiz.getAttribute("data-id"), items = quiz.querySelectorAll(".q"), marks = {};
  var result = quiz.querySelector(".result");
  function update() {
    var n = Object.keys(marks).length; if (n < items.length) return;
    var score = 0; for (var k in marks) if (marks[k]) score++;
    var prev = p[id];
    p[id] = { best: Math.max(score, prev ? prev.best : 0), total: items.length };
    save(p);
    result.classList.remove("hidden");
    result.querySelector("b").textContent = (score === items.length ? "⭐ " : "") + "You got " + score + " of " + items.length + ".";
    result.querySelector("p").textContent = score === items.length
      ? "Well done. Lesson finished. Your score is saved in this browser."
      : "Lesson finished. Read the parts you missed again, then try once more. Your best score is saved in this browser.";
  }
  items.forEach(function (q, i) {
    q.querySelector(".show").addEventListener("click", function () {
      q.querySelector(".answer").classList.remove("hidden"); this.parentNode.classList.add("hidden");
    });
    q.querySelectorAll("[data-mark]").forEach(function (b) {
      b.addEventListener("click", function () {
        marks[i] = b.getAttribute("data-mark") === "1";
        q.querySelectorAll("[data-mark]").forEach(function (x) { x.classList.add("ghost"); });
        b.classList.remove("ghost"); update();
      });
    });
  });
  quiz.querySelector(".again").addEventListener("click", function () {
    marks = {}; result.classList.add("hidden");
    items.forEach(function (q) {
      q.querySelector(".answer").classList.add("hidden");
      q.querySelector(".showwrap").classList.remove("hidden");
      q.querySelectorAll("[data-mark]").forEach(function (x) { x.classList.add("ghost"); });
      q.querySelector("textarea").value = "";
    });
  });
})();
`);

// Home
write("index.html", page("Learn to use AI safely and well", `<div class="wrap">
<section class="hero">
<h1>Learn to use AI safely and well.</h1>
<p class="muted">Wise AI teaches judgment first (what AI is, what it gets wrong, how to check it, how to stay safe), then real tasks for your own life. Plain words. Short lessons. One engine, four doors.</p>
<p><a href="lesson-1.html" class="btn">Start with Lesson 1</a> <a href="lessons.html" class="btn ghost">See all ${lessons.length} lessons</a></p>
<p class="muted">Lessons finished in this browser: <b id="done-count">0</b> of ${lessons.length}</p>
<div class="verse">“And the LORD answered me, and said, Write the vision, and make it plain upon tables, that he may run that readeth it.” <span class="muted">Habakkuk 2:2 (KJV)</span></div>
</section>
<h2>Choose your track</h2>
<div class="grid g2">${tracks.map((t) => `<a href="track-${t.id}.html" class="card"><div class="row"><b style="font-size:20px">${t.icon} Track ${t.id}. ${esc(t.name)}</b><span class="muted">${lessons.filter((l) => belongs(l, t.id)).length} ready</span></div><p class="muted" style="margin:8px 0 0">${esc(t.who)}</p></a>`).join("")}</div>
<h2>How every lesson works</h2>
<div class="grid g4">${[["👀 See it", "A real example of AI doing the task, good and bad."], ["✍️ Try it", "Practice with Gemini, Google Docs and Google Drive."], ["✅ Check it", "A short quiz with the reason for each answer."], ["📁 Keep it", "Save your own result: a letter, a plan, a prompt card."]].map(([h, p]) => `<div class="card"><b>${h}</b><p class="muted" style="margin:6px 0 0">${p}</p></div>`).join("")}</div>
<h2>Climb the ladder: Levels 0 to 6</h2>
<div class="grid g4">${ladder.map((l) => `<a href="ladder.html" class="card"><b>Level ${l.id}</b><br>${esc(l.name)}</a>`).join("")}</div>
</div>`, "index.html"));

// Lessons list
write("lessons.html", page("Lessons", `<div class="wrap"><h1>Lessons</h1>
<p class="muted">Every lesson comes from Thomas's own webinars and talks.</p>
<div class="grid">${lessons.map(card).join("")}</div></div>`, "lessons.html"));

// Each lesson: reader, then the quiz on the same page
lessons.forEach((l, i) => {
  const prev = lessons[i - 1], next = lessons[i + 1];
  const quiz = l.quiz.length === 0 ? `<p class="muted">This lesson has no quiz yet.</p>` : `<div class="quiz grid" data-id="${l.id}">
<p class="muted">Write your answer, then show the answer and mark yourself honestly.</p>
${l.quiz.map((q, n) => `<div class="card q"><b>${n + 1}. ${esc(q.question)}</b><textarea rows="2" placeholder="Your answer"></textarea>
<p class="showwrap" style="margin:8px 0 0"><button class="btn small ghost show">Show answer</button></p>
<div class="answer hidden">💡 ${esc(q.answer)}<div style="margin-top:8px;display:flex;gap:8px"><button class="btn small ghost" data-mark="1">✓ I got it</button><button class="btn small ghost" data-mark="0">↺ Not yet</button></div></div></div>`).join("\n")}
<div class="card result hidden"><b style="font-size:22px"></b><p class="muted" style="margin:6px 0 0"></p><p><button class="btn small ghost again">Try again</button></p></div>
</div>`;
  write(`lesson-${l.id}.html`, page(`Lesson ${l.id}: ${l.title}`, `<div class="wrap">
<p class="muted" style="margin:0">Lesson ${l.id}</p>
<h1>${esc(l.title)}</h1>
${chips(l)}
<div class="reader" style="margin-top:20px">
<aside class="toc">${l.sections.map((s) => `<a href="#${s.id}">${esc(s.title)}</a>`).join("")}<a href="#quiz"><b>Take the quiz →</b></a></aside>
<article class="prose">
<div class="intro">${relink(l.introHtml)}</div>
${l.sections.map((s) => `<section id="${s.id}"><h2>${esc(s.title)}</h2>${relink(s.html)}</section>`).join("\n")}
<section id="quiz"><h2>Quiz (${l.quiz.length})</h2>${quiz}</section>
</article>
</div>
<div class="row" style="margin-top:30px">${prev ? `<a href="lesson-${prev.id}.html">← Lesson ${prev.id}</a>` : "<span></span>"}${next ? `<a href="lesson-${next.id}.html">Lesson ${next.id} →</a>` : "<span></span>"}</div>
</div>`, "lessons.html"));
});

// Tracks
for (const t of tracks) {
  const ready = lessons.filter((l) => belongs(l, t.id));
  write(`track-${t.id}.html`, page(`Track ${t.id}. ${t.name}`, `<div class="wrap">
<div class="tabs">${tracks.map((x) => `<a href="track-${x.id}.html"${x.id === t.id ? ' class="on"' : ""}>${x.icon} ${esc(x.name)}</a>`).join("")}</div>
<h1>${t.icon} Track ${t.id}. ${esc(t.name)}</h1>
<p class="muted">${esc(t.size)}</p>
<div class="card"><p><b>Who:</b> ${esc(t.who)}</p><p><b>What they want:</b> ${esc(t.wants)}</p><p><b>Reading level:</b> ${esc(t.readingLevel)}</p><p style="margin:0"><b>Device:</b> ${esc(t.device)}</p></div>
${t.rules.length ? `<h2>Ground rules</h2><ul>${t.rules.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}
<h2>Lessons ready now</h2>
${ready.length ? `<div class="grid">${ready.map(card).join("")}</div>` : `<p class="muted">No finished lessons for this track yet.</p>`}
<h2>The plan, level by level</h2>
<div class="grid">${t.units.map((u, i) => `<div class="card lessonrow"><span class="num" style="background:color-mix(in srgb, ${t.color} 20%, transparent)">${i}</span><span><b>${esc(ladder[i].name)}</b><br><span class="muted">${esc(u)}</span></span></div>`).join("")}</div>
</div>`, "track-A.html"));
}

// Ladder
write("ladder.html", page("The Level 0-6 ladder", `<div class="wrap ladder"><h1>The Level 0-6 ladder</h1>
<p class="muted">The same ladder in every track. Finish lessons to climb.</p>
<div class="grid">${[...ladder].reverse().map((lv) => {
  const ls = lessons.filter((l) => covers(l, lv.id));
  return `<div class="card step" style="margin-left:${lv.id * 12}px"><span class="lv">${lv.id}</span><span><b style="font-size:19px">${esc(lv.name)}</b><br><span class="muted">${esc(lv.summary)}</span><br>${ls.length ? ls.map((l) => `<a href="lesson-${l.id}.html" class="chip">Lesson ${l.id}</a>`).join("") : `<span class="muted">No lessons yet</span>`}</span></div>`;
}).join("")}</div></div>`, "ladder.html"));

// Lesson plan
write("plan.html", page("Lesson plan", `<div class="wrap"><article class="prose">${relink(getLessonPlanHtml())}</article></div>`, "plan.html"));

write("404.html", page("Page not found", `<div class="wrap"><h1>That page isn't here.</h1><p><a href="index.html">Go to the home page</a></p></div>`));

console.log(`GitHub Pages site written to ${out}: ${lessons.length} lessons, ${tracks.length} tracks.`);
