/* College lesson pages (#/college/<course>/<lesson>): text blocks, worked examples, interactive widgets, and a quiz.
   A lesson is { id, title, summary, minutes, goals:[], blocks:[], takeaways:[], quiz:[[q, [choices], 0, explanation]] }.
   Block types: p, h, ul, ol, ex, code, math, note, warn, table, fig, widget. */
(function () {
  "use strict";
  const D = window.COLLEGE;
  const SKEY = "littleLearner.college.v1";

  // ---------- progress (separate from the K-12 scores; stored per learner profile) ----------
  function who() { try { return (JSON.parse(localStorage.getItem("littleLearner.v1")) || {}).current || "Guest"; } catch (e) { return "Guest"; } }
  function loadP() { try { return JSON.parse(localStorage.getItem(SKEY)) || {}; } catch (e) { return {}; } }
  function getProgress(key) { const p = loadP(); return (p[who()] || {})[key] || null; }
  function saveProgress(key, correct, total) {
    const p = loadP(), me = (p[who()] = p[who()] || {});
    const pct = Math.round((correct / total) * 100), s = me[key] || { best: 0, attempts: 0 };
    s.best = Math.max(s.best, pct); s.last = pct; s.attempts += 1; me[key] = s;
    try { localStorage.setItem(SKEY, JSON.stringify(p)); } catch (e) { /* ignore */ }
  }

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // inline formatting: **bold**, *italic*, `code`
  const fmt = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<i>$2</i>");
  const shuffle = (a) => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

  // ---------- blocks ----------
  let wid = 0;
  function block(b) {
    if (b.widget) return `<div class="lwidget" data-widget="${esc(b.widget)}" data-id="w${++wid}" data-spec='${esc(JSON.stringify(b))}'></div>`;
    if (b.h) return `<h2>${fmt(b.h)}</h2>`;
    if (b.p) return `<p>${fmt(b.p)}</p>`;
    if (b.ul) return `<ul>${b.ul.map((x) => `<li>${fmt(x)}</li>`).join("")}</ul>`;
    if (b.ol) return `<ol>${b.ol.map((x) => `<li>${fmt(x)}</li>`).join("")}</ol>`;
    if (b.note) return `<div class="lnote">💡 ${fmt(b.note)}</div>`;
    if (b.warn) return `<div class="lwarn">⚠️ <b>Common mistake:</b> ${fmt(b.warn)}</div>`;
    if (b.math) return `<div class="lmath">${esc(b.math).replace(/\n/g, "<br>")}</div>`;
    if (b.fig) return `<pre class="lfig">${esc(b.fig)}</pre>`;
    if (b.code) return `<div class="lcode"><div class="lcode-head">${esc(b.lang || "python")}</div><pre>${esc(b.code)}</pre>${b.out !== undefined ? `<div class="lcode-out"><span>Output</span><pre>${esc(b.out)}</pre></div>` : ""}</div>`;
    if (b.table) return `<div class="table-wrap"><table class="prog ltable"><thead><tr>${b.table.head.map((h) => `<th>${fmt(h)}</th>`).join("")}</tr></thead><tbody>${b.table.rows.map((r) => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row">${fmt(c)}</th>` : `<td>${fmt(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    if (b.ex) return `<div class="lex"><div class="lex-q"><b>Worked example${b.ex.title ? ": " + fmt(b.ex.title) : ""}</b><div>${fmt(b.ex.q)}</div></div>
      <details><summary>Try it first, then show the steps</summary><ol class="lex-steps">${b.ex.steps.map((s) => `<li>${fmt(s)}</li>`).join("")}</ol><div class="lex-a">Answer: <b>${fmt(b.ex.a)}</b></div></details></div>`;
    return "";
  }

  // ---------- quiz ----------
  function quizHTML(c, l) {
    if (!l.quiz || !l.quiz.length) return "";
    return `<section class="lquiz" data-key="${c.id}/${l.id}">
      <h2>✏️ Check your understanding</h2>
      <p class="muted">${l.quiz.length} questions. Pick an answer to see the explanation right away.</p>
      ${l.quiz.map((q, i) => {
        const order = shuffle(q[1].map((t, k) => [t, k === q[2]]));
        return `<div class="lq" data-i="${i}"><div class="question">${i + 1}. ${fmt(q[0])}</div>
          <div class="choices">${order.map(([t, ok]) => `<button class="choice" type="button" data-ok="${ok ? 1 : 0}">${fmt(t)}</button>`).join("")}</div>
          <div class="feedback" hidden></div></div>`;
      }).join("")}
      <div class="lresult card" hidden></div>
    </section>`;
  }
  function wireQuiz(root, l) {
    const sec = root.querySelector(".lquiz"); if (!sec) return;
    let answered = 0, right = 0;
    sec.querySelectorAll(".lq").forEach((qEl) => {
      qEl.querySelectorAll(".choice").forEach((btn) => btn.addEventListener("click", () => {
        if (qEl.dataset.done) return;
        qEl.dataset.done = "1"; answered++;
        const ok = btn.dataset.ok === "1"; if (ok) right++;
        qEl.querySelectorAll(".choice").forEach((b) => { b.disabled = true; if (b.dataset.ok === "1") b.classList.add("correct"); });
        if (!ok) btn.classList.add("wrong");
        const fb = qEl.querySelector(".feedback"); fb.hidden = false; fb.className = "feedback " + (ok ? "good" : "bad");
        fb.innerHTML = `${ok ? "✅ Correct." : "❌ Not quite."} ${fmt(l.quiz[+qEl.dataset.i][3] || "")}`;
        if (answered === l.quiz.length) {
          saveProgress(sec.dataset.key, right, l.quiz.length);
          const r = sec.querySelector(".lresult"); r.hidden = false;
          r.innerHTML = `<h3>${right === l.quiz.length ? "🌟 Perfect!" : right >= l.quiz.length * 0.7 ? "👍 Nice work" : "📖 Keep studying"}</h3><p>You got ${right} of ${l.quiz.length} (${Math.round((right / l.quiz.length) * 100)}%). <a href="#" data-retry>Try again</a></p>`;
          r.querySelector("[data-retry]").addEventListener("click", (e) => { e.preventDefault(); window.dispatchEvent(new HashChangeEvent("hashchange")); });
        }
      }));
    });
  }

  // ---------- widgets ----------
  const W = {};
  const el = (tag, attrs, html) => { const e = document.createElement(tag); Object.entries(attrs || {}).forEach(([k, v]) => e.setAttribute(k, v)); if (html !== undefined) e.innerHTML = html; return e; };
  const num = (x, d) => (Math.round(x * Math.pow(10, d == null ? 2 : d)) / Math.pow(10, d == null ? 2 : d)).toLocaleString("en-US");

  // Supply and demand with shifts. Price on the y-axis, quantity on the x-axis.
  W["supply-demand"] = function (root, spec) {
    let d = 0, s = 0;
    root.innerHTML = `<div class="wtitle">📈 Supply &amp; demand explorer</div>
      <svg viewBox="0 0 340 250" class="wsvg" role="img" aria-label="Supply and demand graph"></svg>
      <div class="wctl"><label>Demand <span class="muted">(left = falls, right = rises)</span><input type="range" min="-40" max="40" step="2" value="0" data-k="d"></label>
      <label>Supply <span class="muted">(left = falls, right = rises)</span><input type="range" min="-40" max="40" step="2" value="0" data-k="s"></label></div>
      <div class="wbtns"><button class="chip" type="button" data-sc="income">Incomes rise (normal good)</button><button class="chip" type="button" data-sc="tech">Cost-cutting technology</button><button class="chip" type="button" data-sc="frost">Frost destroys the crop</button><button class="chip" type="button" data-sc="reset">Reset</button></div>
      <div class="wout" aria-live="polite"></div>`;
    const svg = root.querySelector("svg"), out = root.querySelector(".wout");
    const X0 = 40, X1 = 320, Y0 = 215, Y1 = 15, QMAX = 160, PMAX = 50;
    const px = (q) => X0 + (q / QMAX) * (X1 - X0), py = (p) => Y0 - (p / PMAX) * (Y0 - Y1);
    const eq = (D_, S_) => { const P = (90 + D_ - S_) / 4; return { P, Q: 100 + D_ - 2 * P }; };
    function draw() {
      const e0 = eq(0, 0), e1 = eq(d, s);
      const line = (f, color, dash) => `<line x1="${px(f(0))}" y1="${py(0)}" x2="${px(f(PMAX))}" y2="${py(PMAX)}" stroke="${color}" stroke-width="${dash ? 1.5 : 3}" ${dash ? 'stroke-dasharray="5 4" opacity="0.55"' : ""} clip-path="url(#pc)"/>`;
      const Qd = (D_) => (p) => 100 + D_ - 2 * p, Qs = (S_) => (p) => 10 + S_ + 2 * p;
      svg.innerHTML = `<defs><clipPath id="pc"><rect x="${X0}" y="${Y1}" width="${X1 - X0}" height="${Y0 - Y1}"/></clipPath></defs>
        <line x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}" stroke="currentColor"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1}" stroke="currentColor"/>
        <text x="${(X0 + X1) / 2}" y="245" text-anchor="middle" font-size="12" fill="currentColor">Quantity</text>
        <text x="12" y="${(Y0 + Y1) / 2}" font-size="12" fill="currentColor" transform="rotate(-90 12 ${(Y0 + Y1) / 2})" text-anchor="middle">Price ($)</text>
        ${line(Qd(0), "#e07b00", true)}${line(Qs(0), "#2a7fff", true)}${line(Qd(d), "#e07b00")}${line(Qs(s), "#2a7fff")}
        <circle cx="${px(e0.Q)}" cy="${py(e0.P)}" r="4" fill="none" stroke="currentColor" stroke-dasharray="2 2"/>
        <circle cx="${px(e1.Q)}" cy="${py(e1.P)}" r="6" fill="#d11f6b"/>
        <line x1="${X0}" y1="${py(e1.P)}" x2="${px(e1.Q)}" y2="${py(e1.P)}" stroke="#d11f6b" stroke-dasharray="3 3"/><line x1="${px(e1.Q)}" y1="${Y0}" x2="${px(e1.Q)}" y2="${py(e1.P)}" stroke="#d11f6b" stroke-dasharray="3 3"/>
        <text x="${X1 - 4}" y="${py(Qd(d)(PMAX)) < 20 ? 28 : py(PMAX) + 14}" text-anchor="end" font-size="12" fill="#e07b00" font-weight="700">Demand</text>
        <text x="${X1 - 4}" y="${py(40)}" text-anchor="end" font-size="12" fill="#2a7fff" font-weight="700">Supply</text>`;
      const dir = (a, b) => (Math.abs(a - b) < 0.05 ? "unchanged" : a > b ? "higher" : "lower");
      out.innerHTML = `<b>Equilibrium:</b> price <b>$${num(e1.P, 2)}</b>, quantity <b>${num(e1.Q, 1)}</b> units. Compared with the starting point ($${num(e0.P, 2)}, ${num(e0.Q, 1)}): price is <b>${dir(e1.P, e0.P)}</b> and quantity is <b>${dir(e1.Q, e0.Q)}</b>.`;
    }
    root.querySelectorAll("input[type=range]").forEach((r) => r.addEventListener("input", () => { if (r.dataset.k === "d") d = +r.value; else s = +r.value; draw(); }));
    const set = (nd, ns) => { d = nd; s = ns; root.querySelector('[data-k="d"]').value = d; root.querySelector('[data-k="s"]').value = s; draw(); };
    root.querySelectorAll("[data-sc]").forEach((b) => b.addEventListener("click", () => ({ income: () => set(24, 0), tech: () => set(0, 24), frost: () => set(0, -24), reset: () => set(0, 0) })[b.dataset.sc]()));
    draw();
  };

  // Small calculators.
  const CALCS = {
    elasticity: { title: "Price elasticity of demand (midpoint method)", inputs: [["p1", "Old price ($)", 10, 1, 100, 1], ["q1", "Old quantity", 100, 1, 1000, 1], ["p2", "New price ($)", 12, 1, 100, 1], ["q2", "New quantity", 90, 1, 1000, 1]],
      out: (v) => {
        const dq = (v.q2 - v.q1) / ((v.q1 + v.q2) / 2), dp = (v.p2 - v.p1) / ((v.p1 + v.p2) / 2);
        if (!dp) return "Change the price to see an elasticity.";
        const e = Math.abs(dq / dp), tr1 = v.p1 * v.q1, tr2 = v.p2 * v.q2;
        const kind = Math.abs(e - 1) < 0.01 ? "unit elastic" : e > 1 ? "elastic (buyers are sensitive to price)" : "inelastic (buyers are not very sensitive)";
        return `% change in quantity = ${num(dq * 100, 1)}%<br>% change in price = ${num(dp * 100, 1)}%<br><b>Elasticity = ${num(e, 2)}</b>: ${kind}<br>Total revenue: $${num(tr1, 0)} → $${num(tr2, 0)} (${tr2 > tr1 ? "up" : tr2 < tr1 ? "down" : "no change"})`;
      } },
    multiplier: { title: "The spending multiplier", inputs: [["mpc", "Marginal propensity to consume (MPC)", 0.8, 0.1, 0.95, 0.05], ["g", "Increase in government spending ($ billions)", 100, 10, 500, 10]],
      out: (v) => { const m = 1 / (1 - v.mpc); return `Multiplier = 1 ÷ (1 − MPC) = 1 ÷ ${num(1 - v.mpc, 2)} = <b>${num(m, 2)}</b><br>A $${num(v.g, 0)} billion increase in spending raises GDP by up to <b>$${num(v.g * m, 0)} billion</b>.`; } },
    rule70: { title: "The Rule of 70: how long to double?", inputs: [["g", "Growth rate per year (%)", 3, 0.5, 15, 0.5]],
      out: (v) => `Rule of 70: 70 ÷ ${num(v.g, 1)} ≈ <b>${num(70 / v.g, 1)} years</b> to double.<br>Exact: ln 2 ÷ ln(1 + ${num(v.g / 100, 3)}) = ${num(Math.log(2) / Math.log(1 + v.g / 100), 1)} years.` },
    moneymult: { title: "The money multiplier", inputs: [["rr", "Required reserve ratio (%)", 10, 1, 50, 1], ["dep", "New deposit ($)", 1000, 100, 10000, 100]],
      out: (v) => { const m = 100 / v.rr; return `Money multiplier = 1 ÷ ${num(v.rr / 100, 2)} = <b>${num(m, 1)}</b><br>A $${num(v.dep, 0)} deposit can support up to <b>$${num(v.dep * m, 0)}</b> in total deposits (it can add up to $${num(v.dep * (m - 1), 0)} in new loans).`; } },
    compound: { title: "Compound growth", inputs: [["pv", "Starting amount ($)", 1000, 100, 10000, 100], ["r", "Interest or growth rate (%)", 5, 0.5, 20, 0.5], ["t", "Years", 10, 1, 50, 1]],
      out: (v) => `After ${v.t} years: $${num(v.pv, 0)} × (1 + ${num(v.r / 100, 3)})<sup>${v.t}</sup> = <b>$${num(v.pv * Math.pow(1 + v.r / 100, v.t), 2)}</b>` },
    breakeven: { title: "Profit and break-even", inputs: [["fc", "Fixed costs ($)", 500, 0, 5000, 50], ["vc", "Variable cost per unit ($)", 4, 0, 50, 0.5], ["pr", "Price per unit ($)", 10, 1, 100, 0.5], ["q", "Units sold", 120, 0, 2000, 10]],
      out: (v) => { const unit = v.pr - v.vc, be = unit > 0 ? v.fc / unit : Infinity; const profit = v.pr * v.q - v.fc - v.vc * v.q; return `Revenue $${num(v.pr * v.q, 0)} − total cost $${num(v.fc + v.vc * v.q, 0)} = <b>profit $${num(profit, 0)}</b><br>Break-even quantity = ${unit > 0 ? num(be, 1) + " units" : "never (price is not above variable cost)"}`; } },
  };
  W.calc = function (root, spec) {
    const c = CALCS[spec.name]; if (!c) return;
    root.innerHTML = `<div class="wtitle">🧮 ${esc(c.title)}</div><div class="wctl">${c.inputs.map(([id, label, val, mn, mx, st]) => `<label>${esc(label)}: <b data-v="${id}">${val}</b><input type="range" min="${mn}" max="${mx}" step="${st}" value="${val}" data-id="${id}"></label>`).join("")}</div><div class="wout" aria-live="polite"></div>`;
    const vals = () => Object.fromEntries([...root.querySelectorAll("input")].map((i) => [i.dataset.id, +i.value]));
    const upd = () => { const v = vals(); root.querySelectorAll("[data-v]").forEach((b) => (b.textContent = v[b.dataset.v])); root.querySelector(".wout").innerHTML = c.out(v); };
    root.querySelectorAll("input").forEach((i) => i.addEventListener("input", upd)); upd();
  };

  // Stack (LIFO) or queue (FIFO).
  W.stackqueue = function (root, spec) {
    const isStack = spec.kind === "stack"; let items = [], n = 0, msg = "";
    root.innerHTML = `<div class="wtitle">${isStack ? "📚 Stack (last in, first out)" : "🚶 Queue (first in, first out)"}</div>
      <div class="wbtns"><button class="chip" type="button" data-a="add">${isStack ? "push" : "enqueue"} next item</button><button class="chip" type="button" data-a="rem">${isStack ? "pop" : "dequeue"}</button><button class="chip" type="button" data-a="peek">${isStack ? "peek (top)" : "peek (front)"}</button><button class="chip" type="button" data-a="clear">clear</button></div>
      <div class="wviz ${isStack ? "stackviz" : "queueviz"}"></div><div class="wout" aria-live="polite"></div>`;
    const viz = root.querySelector(".wviz"), out = root.querySelector(".wout");
    function draw() {
      const cells = items.map((x, i) => `<div class="cell ${(isStack ? i === items.length - 1 : i === 0) ? "hot" : ""}">${x}${(isStack ? i === items.length - 1 : i === 0) ? `<small>${isStack ? "top" : "front"}</small>` : ""}${!isStack && i === items.length - 1 ? "<small class=\"back\">back</small>" : ""}</div>`);
      viz.innerHTML = items.length ? (isStack ? cells.reverse().join("") : cells.join("")) : `<span class="muted">empty</span>`;
      out.innerHTML = `${msg} <span class="muted">Size: ${items.length}</span>`;
    }
    root.addEventListener("click", (e) => {
      const a = e.target.closest("[data-a]"); if (!a) return;
      const k = a.dataset.a;
      if (k === "add") { if (items.length >= 8) { msg = "Full for this demo (8 items)."; } else { const v = String.fromCharCode(65 + (n++ % 26)); items.push(v); msg = `${isStack ? "push" : "enqueue"}(${v})`; } }
      if (k === "rem") { if (!items.length) msg = `Cannot ${isStack ? "pop" : "dequeue"}: it is empty (an error in real code)!`; else { const v = isStack ? items.pop() : items.shift(); msg = `${isStack ? "pop" : "dequeue"}() returned ${v}`; } }
      if (k === "peek") msg = items.length ? `peek() = ${isStack ? items[items.length - 1] : items[0]} (nothing removed)` : "Nothing to peek at.";
      if (k === "clear") { items = []; msg = "Cleared."; }
      draw();
    });
    draw();
  };

  // Binary search tree.
  W.bst = function (root) {
    let tree = null;
    root.innerHTML = `<div class="wtitle">🌳 Binary search tree builder</div>
      <div class="wbtns"><input type="number" class="wnum" min="1" max="99" placeholder="1-99" aria-label="Number to insert or find"><button class="chip" type="button" data-a="ins">Insert</button><button class="chip" type="button" data-a="find">Search</button><button class="chip" type="button" data-a="rand">Random 7</button><button class="chip" type="button" data-a="sorted">Insert 1..6 in order</button><button class="chip" type="button" data-a="clear">Clear</button></div>
      <svg viewBox="0 0 400 220" class="wsvg" role="img" aria-label="Binary search tree"></svg><div class="wout" aria-live="polite"></div>`;
    const svg = root.querySelector("svg"), out = root.querySelector(".wout"), inp = root.querySelector(".wnum");
    let path = [], msg = "Insert numbers to build the tree. Smaller values go left; larger go right.";
    const ins = (node, v) => { if (!node) return { v, l: null, r: null }; if (v < node.v) node.l = ins(node.l, v); else if (v > node.v) node.r = ins(node.r, v); return node; };
    const height = (n) => (n ? 1 + Math.max(height(n.l), height(n.r)) : 0);
    const inorder = (n, a = []) => { if (n) { inorder(n.l, a); a.push(n.v); inorder(n.r, a); } return a; };
    function draw() {
      const order = inorder(tree), pos = {}; order.forEach((v, i) => (pos[v] = i));
      const maxD = Math.max(1, height(tree)), W_ = 380, xs = (v) => 10 + (order.length > 1 ? (pos[v] / (order.length - 1)) * W_ : W_ / 2), ys = (d) => 22 + d * Math.min(44, 170 / Math.max(1, maxD - 1 || 1));
      let lines = "", nodes = "";
      (function walk(n, d) { if (!n) return; [n.l, n.r].forEach((c) => { if (c) lines += `<line x1="${xs(n.v)}" y1="${ys(d)}" x2="${xs(c.v)}" y2="${ys(d + 1)}" stroke="currentColor" opacity="0.5"/>`; });
        nodes += `<circle cx="${xs(n.v)}" cy="${ys(d)}" r="14" fill="${path.includes(n.v) ? "#d11f6b" : "#5b4bdb"}"/><text x="${xs(n.v)}" y="${ys(d) + 4}" text-anchor="middle" font-size="12" fill="#fff" font-weight="700">${n.v}</text>`;
        walk(n.l, d + 1); walk(n.r, d + 1); })(tree, 0);
      svg.innerHTML = lines + nodes;
      out.innerHTML = `${msg}<br><span class="muted">In-order (sorted!): ${order.join(", ") || "empty"} · Height: ${height(tree)} · Nodes: ${order.length}</span>`;
    }
    root.addEventListener("click", (e) => {
      const b = e.target.closest("[data-a]"); if (!b) return; const k = b.dataset.a; path = [];
      const v = parseInt(inp.value, 10);
      if (k === "ins") { if (!(v >= 1 && v <= 99)) msg = "Type a number from 1 to 99 first."; else if (inorder(tree).includes(v)) msg = `${v} is already in the tree (a BST here keeps no duplicates).`; else { tree = ins(tree, v); msg = `Inserted ${v}.`; } }
      if (k === "find") { if (!(v >= 1 && v <= 99)) msg = "Type a number from 1 to 99 first."; else { let n = tree, steps = 0; while (n) { path.push(n.v); steps++; if (v === n.v) break; n = v < n.v ? n.l : n.r; } const found = path[path.length - 1] === v; msg = found ? `Found ${v} after checking ${steps} node${steps > 1 ? "s" : ""}: ${path.join(" → ")}.` : `${v} is not in the tree (checked ${steps}: ${path.join(" → ") || "nothing"}).`; if (!found) path = []; } }
      if (k === "rand") { tree = null; const s = new Set(); while (s.size < 7) s.add(1 + Math.floor(Math.random() * 99)); s.forEach((x) => (tree = ins(tree, x))); msg = "Random tree built."; }
      if (k === "sorted") { tree = null; [1, 2, 3, 4, 5, 6].forEach((x) => (tree = ins(tree, x))); msg = "Inserting already-sorted values makes a long skinny tree (height 6). Searching it is as slow as a list!"; }
      if (k === "clear") { tree = null; msg = "Cleared."; }
      draw();
    });
    draw();
  };

  // Hash table with chaining.
  W.hash = function (root) {
    const N = 5; let table = Array.from({ length: N }, () => []), msg = "Type a word and press insert. The hash is the sum of its letter codes, mod 5.";
    root.innerHTML = `<div class="wtitle">#️⃣ Hash table (5 buckets, chaining)</div>
      <div class="wbtns"><input type="text" class="wtxt" maxlength="12" placeholder="word" aria-label="Key to insert"><button class="chip" type="button" data-a="ins">Insert</button><button class="chip" type="button" data-a="find">Look up</button><button class="chip" type="button" data-a="demo">Add cat, dog, bird, fish, owl, ant</button><button class="chip" type="button" data-a="clear">Clear</button></div>
      <div class="wviz hashviz"></div><div class="wout" aria-live="polite"></div>`;
    const viz = root.querySelector(".wviz"), out = root.querySelector(".wout"), inp = root.querySelector(".wtxt");
    const h = (s) => [...s].reduce((a, c) => a + c.charCodeAt(0), 0) % N;
    function draw(hot) { viz.innerHTML = table.map((b, i) => `<div class="hrow ${hot === i ? "hot" : ""}"><span class="hidx">${i}</span>${b.length ? b.map((k) => `<span class="cell">${esc(k)}</span>`).join('<span class="arr">→</span>') : '<span class="muted">empty</span>'}</div>`).join(""); out.innerHTML = msg; }
    root.addEventListener("click", (e) => {
      const a = e.target.closest("[data-a]"); if (!a) return; const k = a.dataset.a, key = inp.value.trim().toLowerCase(); let hot = -1;
      if (k === "ins") { if (!key) msg = "Type a word first."; else { const i = h(key); hot = i; if (table[i].includes(key)) msg = `"${key}" is already stored in bucket ${i}.`; else { const col = table[i].length > 0; table[i].push(key); msg = `hash("${key}") = ${i}. ${col ? "<b>Collision!</b> The bucket already had an entry, so we chain it on." : "Bucket was empty."}`; } } }
      if (k === "find") { if (!key) msg = "Type a word first."; else { const i = h(key); hot = i; const idx = table[i].indexOf(key); msg = idx >= 0 ? `hash("${key}") = ${i}. Found after checking ${idx + 1} item${idx ? "s" : ""} in that bucket.` : `hash("${key}") = ${i}. Not found (we only had to look at ${table[i].length} item${table[i].length === 1 ? "" : "s"}).`; } }
      if (k === "demo") { table = Array.from({ length: N }, () => []); ["cat", "dog", "bird", "fish", "owl", "ant"].forEach((w) => table[h(w)].push(w)); msg = "Six words in five buckets, so at least one bucket must hold two or more (pigeonhole principle)."; }
      if (k === "clear") { table = Array.from({ length: N }, () => []); msg = "Cleared."; }
      draw(hot);
    });
    draw();
  };

  // Big-O growth table.
  W.bigo = function (root) {
    root.innerHTML = `<div class="wtitle">⏱️ How fast do operation counts grow?</div><div class="wctl"><label>Input size n: <b data-v="n">10</b><input type="range" min="1" max="100" step="1" value="10"></label></div><div class="table-wrap"><table class="prog ltable"><thead><tr><th>Growth</th><th>Steps for this n</th><th>If each step takes 1 microsecond</th></tr></thead><tbody></tbody></table></div><div class="wout"></div>`;
    const tb = root.querySelector("tbody"), inp = root.querySelector("input");
    const time = (s) => { const us = s; if (us < 1e3) return num(us, 0) + " µs"; if (us < 1e6) return num(us / 1e3, 1) + " ms"; if (us < 6e7) return num(us / 1e6, 1) + " seconds"; if (us < 3.6e9) return num(us / 6e7, 1) + " minutes"; if (us < 8.64e10) return num(us / 3.6e9, 1) + " hours"; if (us < 3.15e13) return num(us / 8.64e10, 1) + " days"; if (us < 3.15e16) return num(us / 3.15e13, 1) + " years"; return "longer than the age of the universe"; };
    const big = (x) => (x > 1e15 ? x.toExponential(2).replace("e+", " × 10^") : num(x, 0));
    function upd() { const n = +inp.value; root.querySelector("[data-v]").textContent = n;
      const rows = [["O(1), constant", 1], ["O(log n), logarithmic", Math.max(1, Math.log2(n))], ["O(n), linear", n], ["O(n log n)", n * Math.max(1, Math.log2(n))], ["O(n²), quadratic", n * n], ["O(2ⁿ), exponential", Math.pow(2, n)]];
      tb.innerHTML = rows.map(([l, v]) => `<tr><th scope="row">${l}</th><td>${big(v)}</td><td>${time(v)}</td></tr>`).join("");
      root.querySelector(".wout").textContent = n >= 60 ? "Notice how exponential growth explodes while log n barely moves." : "Slide n up to 100 and watch the bottom rows."; }
    inp.addEventListener("input", upd); upd();
  };

  // Step-through trace of code: spec.code = lines, spec.steps = [{ line, vars, note }].
  W.trace = function (root, spec) {
    let i = 0;
    root.innerHTML = `<div class="wtitle">🔍 ${esc(spec.title || "Step through the code")}</div><div class="trace"><pre class="tcode">${spec.code.map((l, k) => `<span class="tl" data-l="${k}"><i>${k + 1}</i>${esc(l)}</span>`).join("")}</pre><div class="tvars"></div></div>
      <div class="wbtns"><button class="chip" type="button" data-a="prev">◀ Back</button><button class="chip" type="button" data-a="next">Next ▶</button><button class="chip" type="button" data-a="reset">Restart</button><span class="muted tstep"></span></div><div class="wout" aria-live="polite"></div>`;
    function draw() {
      const s = spec.steps[i];
      root.querySelectorAll(".tl").forEach((e) => e.classList.toggle("on", +e.dataset.l === s.line));
      const names = [...new Set(spec.steps.flatMap((x) => Object.keys(x.vars || {})))];
      root.querySelector(".tvars").innerHTML = `<table class="prog ltable"><thead><tr><th colspan="2">Variables now</th></tr></thead><tbody>${names.map((n) => `<tr><th scope="row">${esc(n)}</th><td>${s.vars && n in s.vars ? esc(String(s.vars[n])) : '<span class="muted">not set yet</span>'}</td></tr>`).join("")}</tbody></table>`;
      root.querySelector(".tstep").textContent = `Step ${i + 1} of ${spec.steps.length}`;
      root.querySelector(".wout").innerHTML = fmt(s.note || "") + (s.out ? `<div class="lcode-out"><span>Printed so far</span><pre>${esc(s.out)}</pre></div>` : "");
    }
    root.addEventListener("click", (e) => { const a = e.target.closest("[data-a]"); if (!a) return; if (a.dataset.a === "next") i = Math.min(spec.steps.length - 1, i + 1); if (a.dataset.a === "prev") i = Math.max(0, i - 1); if (a.dataset.a === "reset") i = 0; draw(); });
    draw();
  };

  function mountWidgets(root) {
    root.querySelectorAll(".lwidget").forEach((w) => {
      let spec = {}; try { spec = JSON.parse(w.dataset.spec); } catch (e) { /* ignore */ }
      const fn = W[spec.widget]; if (fn) fn(w, spec);
    });
  }

  // ---------- page ----------
  function render(h, courseId, lessonId) {
    const c = D.courses.find((x) => x.id === courseId);
    const lessons = (c && c.lessons) || [];
    const i = lessons.findIndex((x) => x.id === lessonId);
    if (!c || i < 0) { location.hash = "#/college/" + (c ? c.id : ""); return; }
    const l = lessons[i], prev = lessons[i - 1], next = lessons[i + 1], k = D.categories.find((x) => x.id === c.cat);
    wid = 0;
    h.render(`
      ${h.crumbs([["Home", "#/"], ["College Courses", "#/college"], [c.title, "#/college/" + c.id], [l.title]])}
      <p class="muted lesson-kicker">${k.icon} ${esc(c.title)} · Lesson ${i + 1} of ${lessons.length}${l.minutes ? " · about " + l.minutes + " min" : ""}</p>
      <h1>${esc(l.title)}</h1>
      <p class="lead">${fmt(l.summary)}</p>
      ${l.goals && l.goals.length ? `<div class="card lgoals"><h3>🎯 By the end of this lesson you can…</h3><ul>${l.goals.map((g) => `<li>${fmt(g)}</li>`).join("")}</ul></div>` : ""}
      <article class="lesson">${l.blocks.map(block).join("")}</article>
      ${l.takeaways && l.takeaways.length ? `<section class="card ltake"><h3>📌 Key takeaways</h3><ul>${l.takeaways.map((t) => `<li>${fmt(t)}</li>`).join("")}</ul></section>` : ""}
      ${quizHTML(c, l)}
      <nav class="course-nav">
        ${prev ? `<a class="btn secondary" href="#/college/${c.id}/${prev.id}">← ${esc(prev.title)}</a>` : `<a class="btn secondary" href="#/college/${c.id}">← Course overview</a>`}
        ${next ? `<a class="btn" href="#/college/${c.id}/${next.id}">Next: ${esc(next.title)} →</a>` : `<a class="btn" href="#/college/${c.id}">Finish: course overview</a>`}
      </nav>`);
    const root = document.getElementById("app");
    mountWidgets(root); wireQuiz(root, l);
  }

  window.CollegeLesson = { render, getProgress };
})();
