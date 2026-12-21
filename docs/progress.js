(function () {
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
