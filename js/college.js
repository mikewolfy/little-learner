/* College Courses section: kept separate from the K-12 curriculum.
   Data lives in data/college.js. Routes: #/college (all courses) and #/college/<course-id> (one course). */
(function () {
  "use strict";
  const D = window.COLLEGE;
  const LEVELS = ["Intro", "Intermediate", "Advanced"];
  const LEVEL_HELP = {
    Intro: "Usually first-year courses. Few prerequisites.",
    Intermediate: "Usually second- and third-year courses that build on the intro courses.",
    Advanced: "Upper-level courses for majors, with proofs, theory, or heavy math.",
  };
  const byId = (id) => D.courses.find((c) => c.id === id);
  const cat = (id) => D.categories.find((c) => c.id === id);

  function courseCard(c, esc) {
    return `<a class="card course-card" href="#/college/${c.id}" data-level="${c.level}" data-search="${esc((c.title + " " + c.summary + " " + c.learn.join(" ")).toLowerCase())}">
      <div class="course-meta"><span class="lvl lvl-${c.level}">${c.level}</span><span class="muted">${esc(c.year)}</span></div>
      <h3>${esc(c.title)}</h3>
      <p>${esc(c.summary)}</p>
    </a>`;
  }

  function viewList(h) {
    const { esc } = h;
    h.render(`
      ${h.crumbs([["Home", "#/"], ["College Courses"]])}
      <h1>🎓 College Courses</h1>
      <p class="lead">Explore the courses commonly taught in college science, math, business, and related fields. Each course has a plain-English summary, what you learn, what you need first, and where it leads. In-depth lessons for each course are being built over time.</p>
      <div class="callout">📌 This section is separate from the grade 3 to 8 curriculum on the rest of the site. Course names and numbering vary by college, so treat the year and prerequisites as typical, not exact.</div>

      <section class="college-controls">
        <label class="visually-hidden" for="collegeSearch">Search courses</label>
        <input id="collegeSearch" class="college-search" type="search" placeholder="Search courses (for example: calculus, genetics, marketing)" autocomplete="off">
        <div class="chip-row" role="group" aria-label="Filter by level">
          <button class="chip active" type="button" data-level="all">All levels</button>
          ${LEVELS.map((l) => `<button class="chip" type="button" data-level="${l}" title="${esc(LEVEL_HELP[l])}">${l}</button>`).join("")}
        </div>
        <div class="chip-row" aria-label="Jump to a subject">
          ${D.categories.map((k) => `<a class="chip" href="#" data-jump="${k.id}">${k.icon} ${esc(k.name)}</a>`).join("")}
        </div>
        <p class="muted college-count" id="collegeCount" aria-live="polite"></p>
      </section>

      ${D.categories.map((k) => `<section class="college-cat" id="cat-${k.id}" data-cat="${k.id}">
        <h2>${k.icon} ${esc(k.name)} <span class="tag">${D.courses.filter((c) => c.cat === k.id).length} courses</span></h2>
        <p class="muted">${esc(k.blurb)}</p>
        <div class="grid">${D.courses.filter((c) => c.cat === k.id).map((c) => courseCard(c, esc)).join("")}</div>
      </section>`).join("")}
      <p class="muted college-empty" id="collegeEmpty" hidden>No courses match. Try a different word or level.</p>
    `);

    const root = document.getElementById("app");
    const input = root.querySelector("#collegeSearch");
    let level = "all";
    function apply() {
      const q = input.value.trim().toLowerCase();
      let shown = 0;
      root.querySelectorAll(".college-cat").forEach((sec) => {
        let n = 0;
        sec.querySelectorAll(".course-card").forEach((card) => {
          const ok = (level === "all" || card.dataset.level === level) && (!q || card.dataset.search.includes(q));
          card.hidden = !ok;
          if (ok) n++;
        });
        sec.hidden = n === 0;
        shown += n;
      });
      root.querySelector("#collegeCount").textContent = `Showing ${shown} of ${D.courses.length} courses`;
      root.querySelector("#collegeEmpty").hidden = shown !== 0;
    }
    input.addEventListener("input", apply);
    root.querySelectorAll("button[data-level]").forEach((b) => b.addEventListener("click", () => {
      level = b.dataset.level;
      root.querySelectorAll("button[data-level]").forEach((x) => x.classList.toggle("active", x === b));
      apply();
    }));
    root.querySelectorAll("[data-jump]").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      const t = root.querySelector("#cat-" + a.dataset.jump);
      if (t && !t.hidden) t.scrollIntoView({ behavior: "smooth", block: "start" });
    }));
    apply();
  }

  function viewCourse(h, id) {
    const { esc } = h;
    const c = byId(id);
    if (!c) return viewList(h);
    const k = cat(c.cat);
    const peers = D.courses.filter((x) => x.cat === c.cat);
    const i = peers.indexOf(c);
    const prev = peers[i - 1], next = peers[i + 1];
    const lessons = c.lessons || [];
    h.render(`
      ${h.crumbs([["Home", "#/"], ["College Courses", "#/college"], [k.name, "#/college"], [c.title]])}
      <h1>${k.icon} ${esc(c.title)}</h1>
      <p class="course-tags"><span class="lvl lvl-${c.level}">${c.level}</span> <span class="tag">${esc(k.name)}</span> <span class="tag">Typically ${esc(c.year)}</span></p>
      <p class="lead">${esc(c.summary)}</p>

      <div class="course-cols">
        <section class="card"><h3>📚 What you learn</h3><ul>${c.learn.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></section>
        <section class="card"><h3>✅ Before you take it</h3><p>${esc(c.prereq)}</p>
          <h3 style="margin-top:14px">🧭 Where it's used</h3><ul>${c.used.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></section>
      </div>

      ${c.related && c.related.length ? `<section class="card resources"><h3>🔗 Related on this site</h3><ul>${c.related.map((l) => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`).join("")}</ul></section>` : ""}

      <h2>Lessons</h2>
      ${lessons.length
        ? `<div class="grid">${lessons.map((l) => `<a class="card" href="${esc(l.href || "#/college/" + c.id + "/" + l.id)}"><h3>${esc(l.title)}</h3><p>${esc(l.summary || "")}</p></a>`).join("")}</div>`
        : `<div class="card lessons-soon"><div class="big">🛠️</div><h3>Lessons are coming soon</h3><p>This course page is the starting point. In-depth lessons, worked examples, and practice for ${esc(c.title)} will be added here.</p></div>`}

      <nav class="course-nav">
        ${prev ? `<a class="btn secondary" href="#/college/${prev.id}">← ${esc(prev.title)}</a>` : "<span></span>"}
        <a class="btn secondary" href="#/college">All courses</a>
        ${next ? `<a class="btn secondary" href="#/college/${next.id}">${esc(next.title)} →</a>` : "<span></span>"}
      </nav>
    `);
  }

  window.CollegeView = { render(h, id) { return id ? viewCourse(h, id) : viewList(h); } };
})();
