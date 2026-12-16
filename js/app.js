/* ============================================================
   DataDen console shell
   intro -> login (Connect) -> database opens -> tables (questions)
   Hint / progress share one strip. No scores, no answers shown.
   ============================================================ */
const ICON = {
  hint: '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.5 1 1.200 1 2.100h5c0-.9.4-1.600 1-2.100A6 6 0 0 0 12 3z"/></svg>',
  volOn: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/></svg>',
  volOff: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>',
  restart: '<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.700"/><path d="M3 4v5h5"/></svg>'
};
const TOTAL = QUESTIONS.length;
const FACTS = [
  "The word data comes from Latin and means 'something given'. Every record is a little gift of information.",
  "The first hard disk, built in 1956, was as big as two fridges and stored about 5 MB - roughly one song.",
  "Computers store a single letter in one byte - 8 tiny on/off switches. Your name is just a short row of them.",
  "A library card catalogue was the original database: every book was one card, filed in order so it could be found fast.",
  "Space telescopes send back so much data that scientists use databases to spot one new star among billions."
];
const BADGE_ICO = ["<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M15.5 8.5l-2 5-5 2 2-5z\"/>", "<ellipse cx=\"12\" cy=\"5\" rx=\"7\" ry=\"3\"/><path d=\"M5 5v7c0 1.7 3.1 3 7 3s7-1.3 7-3V5\"/><path d=\"M12 14v7M9 18l3 3 3-3\"/>", "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M9 4v16\"/>", "<path d=\"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>", "<path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/>"];
const BADGE_COL = ["#7c5cff", "#2ea043", "#1f9fd1", "#e08a2e", "#d6456f"];
const range = mi => { let s = 0; for (let k = 0; k < mi; k++) s += MILESTONES[k].count; return [s, s + MILESTONES[mi].count]; };
const S = { view: "intro", db: 0, i: 0, ans: [], dbDone: [], muted: false, hintOpen: false, msg: "", cur: null, busy: false, flash: -1, log: [] };
const $a = id => document.getElementById(id);
const hasQ = i => S.ans[i] !== undefined;

/* ---------- scale the 1920x1080 stage to the window ---------- */
function fit() { const s = Math.min(innerWidth / 1920, innerHeight / 1080); window.__scale = s; $a("app").style.transform = `translate(-50%,-50%) scale(${s})`; }
addEventListener("resize", fit); fit();

/* ---------- sound ---------- */
let ac;
function sfx(kind) {
  if (S.muted) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const seq = { click: [[520, .05]], drop: [[330, .06], [440, .06]], ok: [[523, .09], [784, .14]], ms: [[523, .12], [659, .12], [784, .12], [1047, .3]] }[kind] || [];
    let t = ac.currentTime;
    seq.forEach(([f, d]) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(.1, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d); t += d * .9; });
  } catch (e) {}
}

/* ---------- chrome ---------- */
function initChrome() {
  $a("btnHint").innerHTML = ICON.hint; $a("btnRestart").innerHTML = ICON.restart; setVol();
  $a("btnHint").onclick = () => { S.hintOpen = !S.hintOpen; renderStrip(); };
  $a("btnVol").onclick = () => { S.muted = !S.muted; setVol(); sfx("click"); };
  $a("btnRestart").onclick = confirmRestart;
  $a("btnBack").onclick = () => { if (S.view !== "work" || S.busy) return; if (S.i > 0) goTo(S.i - 1); else viewLogin(); };
  $a("btnNext").onclick = onCTA;
}
function setVol() { $a("btnVol").innerHTML = S.muted ? ICON.volOff : ICON.volOn; }

/* ---------- pointing hand : shows WHERE to act when the hint is open (never the answer) ---------- */
const HAND_SVG = '<svg viewBox="0 0 24 24"><path d="M22 14a8 8 0 0 1-8 8"/><path d="M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1"/><path d="M10 9.500V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10"/><path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.800 0-4.500-.86-5.990-2.340l-3.600-3.600a2 2 0 0 1 2.830-2.820L7 15"/></svg>';
function handPlan() {
  if (S.view === "login") return { to: "#gConnect" };
  const q = QUESTIONS[S.i], k = q.scene && q.scene.kind;
  if (q.type === "effect") return { to: "#rng", span: [0.03, 0.97] };
  const sceneFirst = { clean: ".dbt thead th:last-child", rows: ".dbt thead", sort: "#th", query: "#sc .panel-h", chart: "#sc .btns", redact: ".rec" };
  if (sceneFirst[k]) return { to: sceneFirst[k] };
  if (q.ctl.kind === "dnd") return { from: ".pool .chip", to: ".slot" };
  if (q.ctl.kind === "dropdown") return { to: ".dd-b", fx: .5 };
  return { to: ".ctlp .panel-h", fx: .12 };
}
function hideHand() { const h = document.getElementById("hand"); if (h) h.remove(); }
function showHand() {
  const p = handPlan(), root = S.view === "login" ? $a("gate") : $a("scene"); if (!p) return;
  const find = sel => (root.querySelector(sel) || document.querySelector(sel)); const tEl = find(p.to); if (!tEl) return;
  const app = $a("app"), s = window.__scale || 1;
  const pos = (el, fx = .5, fy = .5) => { if (el.scrollIntoView) el.scrollIntoView({ block: "nearest" }); const r = el.getBoundingClientRect(), a = app.getBoundingClientRect(); return [(r.left - a.left + r.width * fx) / s, (r.top - a.top + r.height * fy) / s]; };
  const h = document.createElement("div"); h.id = "hand"; h.className = "hand"; h.innerHTML = HAND_SVG + '<i class="tapring"></i>'; app.appendChild(h);
  let from = null, to;
  if (p.span) { from = pos(tEl, p.span[0]); to = pos(tEl, p.span[1]); }
  else if (p.from && find(p.from)) { from = pos(find(p.from), .4); to = pos(tEl, .5); }
  else to = pos(tEl, p.fx == null ? .5 : p.fx);
  if (from) h.animate([{ transform: `translate(${from[0]}px,${from[1]}px)` }, { transform: `translate(${from[0]}px,${from[1]}px)`, offset: .18 }, { transform: `translate(${to[0]}px,${to[1]}px)`, offset: .78 }, { transform: `translate(${to[0]}px,${to[1]}px)` }], { duration: 2600, iterations: Infinity, easing: "ease-in-out" });
  else h.style.transform = `translate(${to[0]}px,${to[1]}px)`;
}

/* ---------- strip: hint | message | progress ---------- */
function renderStrip() {
  const st = $a("strip"); $a("btnHint").classList.toggle("on", S.hintOpen); hideHand();
  if (S.hintOpen) { const h = S.view === "work" ? QUESTIONS[S.i].hint : "Press the Connect button to log in. The first database opens automatically."; st.className = "strip hint"; st.innerHTML = `<div class="t"><b>HINT &gt;</b> ${h}</div>`; showHand(); return; }
  if (S.msg) { st.className = "strip msg"; st.innerHTML = `<div class="t">${S.msg}</div>`; return; }
  st.className = "strip";
  const ends = []; let acc = 0; MILESTONES.forEach(m => { acc += m.count; ends.push(acc - 1); });
  const segs = QUESTIONS.map((_, k) => { const m = ends.indexOf(k); const got = m >= 0 && S.dbDone[m]; return `<span class="${hasQ(k) ? "done" : ""} ${S.view === "work" && k === S.i ? "cur" : ""}"></span>` + (m >= 0 ? `<em class="bdg ${got ? "got" : ""}" style="--c:${BADGE_COL[m]}" title="${MILESTONES[m].name}"><svg viewBox="0 0 24 24">${BADGE_ICO[m]}</svg></em>` : ""); }).join("");
  const left = S.view === "work" ? `${MILESTONES[S.db].db} : question ${S.i + 1} of ${TOTAL}` : "not connected";
  const n = S.ans.filter(x => x !== undefined).length, pct = Math.round(n / TOTAL * 100);
  st.innerHTML = `<div class="prog"><div class="prog-txt"><span>${left}</span><span>${n} of ${TOTAL} submitted</span></div><div class="prog-row"><div class="prog-bar">${segs}</div><span class="pct-pill">${pct}%</span></div></div>`;
}
function flash(m, ms = 800) { S.msg = m; renderStrip(); setTimeout(() => { S.msg = ""; renderStrip(); }, ms); }
function touch() { if (S.hintOpen) { S.hintOpen = false; renderStrip(); } setTimeout(refreshCTA, 0); }

function refreshCTA() {
  const b = $a("btnNext"), back = $a("btnBack");
  b.style.visibility = back.style.visibility = S.view === "login" ? "hidden" : "visible";
  if (S.view === "work") { b.textContent = QUESTIONS[S.i].cta; b.disabled = S.busy || !(S.cur && S.cur.ready()); back.disabled = S.busy; }
  else if (S.view === "login") { b.textContent = "Connect"; b.disabled = S.busy; back.disabled = true; }
  else { b.disabled = true; back.disabled = true; }
}

/* ---------- login ---------- */
function showGate(html) { $a("gate").classList.remove("hidden"); $a("gate").innerHTML = html; }
function viewLogin() {
  S.view = "login"; S.hintOpen = false; S.busy = false;
  $a("sidebar").innerHTML = ""; $a("workspace").style.visibility = "hidden";
  const m = MILESTONES[nextDb()];
  showGate(`<div class="gbox"><div class="gh">DataDen  &gt;  Log in</div><div class="gb">
    <div class="field"><label>Server</label><input value="dataden-server:3306" readonly></div>
    <div class="field"><label>Username</label><input value="data_explorer" readonly></div>
    <div class="field"><label>Password</label><input type="password" value="********" readonly></div>
    <div class="field"><label>Database</label><input value="${m.db}" readonly></div>
    <div class="logbox" id="log"><span class="muted">Press Connect to open ${m.db}.</span></div>
    <div style="text-align:center;margin-top:22px"><button class="cta primary" id="gConnect">Connect</button></div></div></div>`);
  $a("gConnect").onclick = onCTA; refreshCTA(); renderStrip();
}
const nextDb = () => { const k = MILESTONES.findIndex((_, i) => !S.dbDone[i]); return k < 0 ? 0 : k; };
async function doConnect() {
  S.busy = true; refreshCTA(); const log = $a("log"), db = MILESTONES[nextDb()].db; log.innerHTML = "";
  for (const l of ["Connecting to dataden-server:3306 ...", "Authenticating data_explorer ... OK", `USE ${db};  -- database selected`]) { log.innerHTML += l + "<br>"; sfx("click"); await new Promise(r => setTimeout(r, 380)); }
  S.log.push("CONNECT dataden-server ... OK"); sfx("ok"); openDb(nextDb());
}
function openDb(mi) {
  S.db = mi; S.busy = false; const [a, z] = range(mi); let i = a; for (let k = a; k < z; k++) if (!hasQ(k)) { i = k; break; }
  S.log.push("USE " + MILESTONES[mi].db + ";"); S.view = "work"; $a("gate").classList.add("hidden"); $a("workspace").style.visibility = "visible"; goTo(i);
}

/* ---------- sidebar : fixed navigation tree (databases > tables) ---------- */
function renderSidebar() {
  const m = MILESTONES[S.db], [s, z] = range(S.db), saved = S.ans.slice(s, z).filter(x => x !== undefined).length;
  const fl = S.flash; S.flash = -1; const n = m.count, H = 106, W = 280, cx = 140, rx = 112, ry = 26, bh = 46;
  const disks = QUESTIONS.slice(s, z).map((qq, j) => {
    const idx = s + j, done = hasQ(idx), cur = idx === S.i, y = 36 + j * H, cls = done ? "done" : cur ? "cur" : "pend";
    const name = qq.table.length > 17 ? qq.table.slice(0, 16) + "…" : qq.table;
    const mark = done ? `<path class="tick" d="M${cx - 12} ${y + 2} l8 8 l16 -17"/>` : `<text class="num" x="${cx}" y="${y + 8}" text-anchor="middle">${j + 1}</text>`;
    return `<g class="disk ${cls} ${idx === fl ? "flash" : ""}" data-i="${idx}"><title>${qq.table} - question ${idx + 1} (${qq.tab})</title>
      <path class="side" d="M${cx - rx} ${y} v${bh} a${rx} ${ry} 0 0 0 ${rx * 2} 0 v-${bh}"/>
      <ellipse class="top" cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}"/><ellipse class="inner" cx="${cx}" cy="${y}" rx="${rx - 16}" ry="${ry - 6}"/>${cur ? `<ellipse class="spin" cx="${cx}" cy="${y}" rx="${rx - 16}" ry="${ry - 6}"/>` : ""}<path class="rib" d="M${cx - rx + 8} ${y + 14} a${rx - 8} ${ry - 4} 0 0 0 ${(rx - 8) * 2} 0"/>${mark}
      <text class="nm" x="${cx - 78}" y="${y + bh + 9}">${name}</text><circle class="led" cx="${cx + 92}" cy="${y + bh + 5}" r="6"/>
      ${idx === fl ? `<ellipse class="ripple" cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}"/><ellipse class="ripple r2" cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}"/>` : ""}</g>`;
  }).join("");
  const curJ = Math.max(0, S.i - s), pk = [70, 140, 210].map((x, k) => `<circle class="pkt" cx="${x}" cy="8" r="4.500" style="--d:${36 + curJ * H - 20}px;animation-delay:${k * .45}s"/>`).join("");
  const dbs = MILESTONES.map((x, mi) => `<div class="dbi2 ${mi === S.db ? "cur" : ""} ${S.dbDone[mi] ? "done" : ""}" style="--c:${BADGE_COL[mi]}" title="${x.db}"><svg viewBox="0 0 24 24">${BADGE_ICO[mi]}</svg>${S.dbDone[mi] ? '<em><svg viewBox="0 0 24 24"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg></em>' : ""}</div>`).join("");
  $a("sidebar").innerHTML = `<div class="core"><svg viewBox="0 0 ${W} ${36 + (n - 1) * H + bh + ry + 16}" class="coresvg">${saved && saved < n ? "" : ""}${S.dbDone[S.db] ? "" : pk}${disks}</svg><div class="core-pct">${Math.round(saved / n * 100)}%</div></div><div class="dbrow">${dbs}</div>
    <div class="slog"><b>CONSOLE</b><div class="path"><span>dataden-server</span> &raquo; <span>${m.db}</span> &raquo; <span>${QUESTIONS[S.i].table}</span></div>${S.log.slice(-4).map((l, k, a) => `<div class="${k === a.length - 1 ? "last" : ""}">&gt; ${l}</div>`).join("") || "<div>&gt; waiting for input<i></i></div>"}</div>`;
  $a("sidebar").querySelectorAll(".disk").forEach(e => e.onclick = () => { if (!S.busy) goTo(+e.dataset.i); });
}

/* ---------- question ---------- */
function goTo(i) {
  S.i = i; const q = QUESTIONS[i], m = MILESTONES[q.ms]; S.db = q.ms; S.hintOpen = false; S.msg = ""; S.busy = false;
  S.tab = q.tab;
  $a("tabs").innerHTML = ["Browse", "Structure", "SQL", "Insert", "Chart"].map(t => `<span data-t="${t}" class="${t === q.tab ? "act" : ""}">${t}</span>`).join("");
  $a("tabs").querySelectorAll("span").forEach(e => e.onclick = () => { sfx("click"); setTab(e.dataset.t); });
  $a("mission").innerHTML = `<div><h2>${q.text}</h2><p class="task"><b>TASK &gt;</b> ${q.task}</p></div>`;
  const sc = $a("scene"), fresh = sc.cloneNode(false); sc.replaceWith(fresh); fresh.className = "scene"; fresh.id = "scene";
  const raw = IX[q.type](fresh, q.type === "effect" ? q : q, { touch, sfx });
  S.cur = { ready: raw.ready, answer: raw.answer || (() => ({ ok: raw.ok() })) };
  fresh.addEventListener("pointerdown", touch);
  renderSidebar(); refreshCTA(); renderStrip();
}

function onCTA() {
  if (S.view === "login") { if (!S.busy) doConnect(); return; }
  if (S.view !== "work" || S.busy || !S.cur.ready()) return;
  S.ans[S.i] = !!S.cur.answer().ok; window.__results = S.ans.slice(); sfx("ok");
  S.log.push("SAVE " + QUESTIONS[S.i].table + " ... OK"); S.flash = S.i; renderSidebar();
  const [a, z] = range(S.db); let nxt = -1;
  for (let k = S.i + 1; k < z; k++) if (!hasQ(k)) { nxt = k; break; }
  if (nxt < 0) for (let k = a; k < S.i; k++) if (!hasQ(k)) { nxt = k; break; }
  S.busy = true; refreshCTA();
  if (nxt >= 0) { flash("Response saved."); setTimeout(() => goTo(nxt), 600); }
  else if (S.dbDone[S.db]) { const k = QUESTIONS.findIndex((_, x) => !hasQ(x)); flash("Response saved."); setTimeout(() => k >= 0 ? goTo(k) : showResults(), 600); }
  else { S.dbDone[S.db] = true; showMilestone(S.db, () => MILESTONES.every((_, k) => S.dbDone[k]) ? showResults() : autoNext()); }
}
function autoNext() { const mi = nextDb(); S.busy = true; flash(`USE ${MILESTONES[mi].db};`, 700); setTimeout(() => openDb(mi), 700); }

/* ---------- overlays ---------- */
function modal(html) { const o = $a("overlay"); o.innerHTML = `<div class="modal">${html}</div>`; o.classList.remove("hidden"); }
function closeModal() { $a("overlay").classList.add("hidden"); $a("overlay").innerHTML = ""; }
function confetti() {
  const c = document.createElement("div"); c.className = "confetti"; const cols = ["#3fb950", "#4cc9f0", "#f5b942", "#a78bfa", "#ff6b6b", "#f0883e"];
  for (let k = 0; k < 50; k++) { const i = document.createElement("i"); i.style.left = Math.random() * 100 + "%"; i.style.background = cols[k % 6]; i.style.animationDelay = Math.random() * .8 + "s"; c.appendChild(i); }
  $a("app").appendChild(c); setTimeout(() => c.remove(), 3500);
}
function showIntro() {
  S.view = "intro"; refreshCTA(); renderStrip();
  modal(`<h1>${INTRO.title}</h1><p>${INTRO.text}</p><div class="row"><button class="cta primary" id="go">Start</button></div>`);
  $a("go").onclick = () => { closeModal(); sfx("click"); viewLogin(); };
}
function showMilestone(mi, cont) {
  const m = MILESTONES[mi]; sfx("ms"); confetti(); renderStrip(); renderSidebar();
  modal(`<img class="m" src="Assets/${m.badge}" alt=""><h1>Milestone ${mi + 1} completed</h1><p><b>${m.name}</b> - ${m.sub}</p><div class="stat">${m.count} of ${m.count} tables submitted</div><div class="row"><button class="cta primary" id="go">Continue</button></div>`);
  $a("go").onclick = () => { closeModal(); cont(); };
}
function showResults() {
  S.view = "done"; sfx("ms"); confetti(); refreshCTA(); renderStrip();
  modal(`<h1>${OUTRO.title}</h1><p>${OUTRO.text}</p>
    <div class="badges">${MILESTONES.map(m => `<div><img src="Assets/${m.badge}" alt=""><br>${m.name}</div>`).join("")}</div>
    <div class="stat">${TOTAL} of ${TOTAL} questions submitted</div>
    <div class="row"><button class="cta primary" id="again">Start again</button></div>`);
  $a("again").onclick = () => { closeModal(); restart(); };
}
function confirmRestart() {
  modal(`<h1>Start again?</h1><p>This takes you back to the very beginning. All answers will be cleared.</p><div class="row"><button class="cta" id="no">Keep going</button><button class="cta primary" id="yes">Restart</button></div>`);
  $a("no").onclick = closeModal; $a("yes").onclick = () => { closeModal(); restart(); };
}
function restart() {
  Object.assign(S, { view: "intro", db: 0, i: 0, ans: [], dbDone: [], hintOpen: false, msg: "", cur: null, busy: false, log: [] });
  window.__results = []; $a("sidebar").innerHTML = ""; $a("workspace").style.visibility = "hidden"; showGate(""); showIntro();
}

initChrome(); restart();

/* clickable phpMyAdmin-style tabs: switch the highlighted view and log it in the console */
function setTab(t) {
  S.tab = t; $a("tabs").querySelectorAll("span").forEach(e => e.classList.toggle("act", e.dataset.t === t));
  S.log.push("VIEW " + QUESTIONS[S.i].table + " : " + t.toUpperCase()); if (S.log.length > 8) S.log.shift();
  flash(t + " view opened."); renderSidebar();
}

/* ---------- tab views : Structure / SQL / Insert / Chart show different (non-answer) views of the open table ---------- */
function tvSeed(s) { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 9973; return h; }
const TV_COLS = [["student_name", "VARCHAR(40)"], ["class", "INT"], ["score", "INT"], ["city", "VARCHAR(30)"], ["created_on", "DATE"], ["status", "VARCHAR(12)"], ["rating", "INT"], ["notes", "TEXT"]];
function tvCols(t) { const h = tvSeed(t); return [["id", "INT", "PRIMARY"], ...[0, 1, 2, 3].map(k => TV_COLS[(h + k * 3) % TV_COLS.length]).filter((c, i, a) => a.findIndex(x => x[0] === c[0]) === i)]; }
function tvHTML(tab, q) {
  const cols = tvCols(q.table), h = tvSeed(q.table);
  if (tab === "Structure") return `<div class="panel"><div class="panel-h">${q.table} &nbsp;&gt;&nbsp; structure</div><div class="panel-b"><table class="dbt"><thead><tr><th>#</th><th>Column</th><th>Type</th><th>Null</th><th>Key</th></tr></thead><tbody>${cols.map((c, i) => `<tr><td>${i + 1}</td><td>${c[0]}</td><td>${c[1]}</td><td>${c[2] ? "NO" : "YES"}</td><td>${c[2] ? '<span class="tvk">PRI</span>' : ""}</td></tr>`).join("")}</tbody></table></div></div><div class="tvnote">Table structure is read-only here. Switch to Browse to work on the question.</div>`;
  if (tab === "SQL") return `<div class="panel"><div class="panel-h">${q.table} &nbsp;&gt;&nbsp; SQL</div><div class="panel-b"><div class="sqlbox"><span class="k">SELECT</span> * <span class="k">FROM</span> ${q.table}<br><span class="k">ORDER BY</span> id <span class="k">LIMIT</span> 5;</div><div class="tvrun">Run query is disabled in this view</div><table class="dbt" style="margin-top:14px"><thead><tr>${cols.map(c => `<th>${c[0]}</th>`).join("")}</tr></thead><tbody>${[1, 2, 3].map(r => `<tr>${cols.map((c, i) => `<td>${i === 0 ? r : c[1].startsWith("INT") ? (h * r) % 90 + 10 : c[1] === "DATE" ? "2025-0" + r + "-1" + r : "..."}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`;
  if (tab === "Insert") return `<div class="panel"><div class="panel-h">${q.table} &nbsp;&gt;&nbsp; insert row</div><div class="panel-b"><div class="tvform">${cols.map(c => `<label>${c[0]}<span>${c[1]}</span></label><div class="tvin ${c[2] ? "auto" : ""}">${c[2] ? "AUTO_INCREMENT" : ""}</div>`).join("")}</div><div class="tvrun">Insert is disabled in this view</div></div></div>`;
  const bars = cols.slice(1).map((c, i) => [c[0], 30 + (h * (i + 3)) % 65]);
  return `<div class="panel"><div class="panel-h">${q.table} &nbsp;&gt;&nbsp; chart</div><div class="panel-b"><div class="tvchart">${bars.map(b => `<div class="tvb"><i style="height:${b[1] * 3}px"></i><span>${b[0]}</span></div>`).join("")}</div></div></div><div class="tvnote">Sample chart of table columns. Switch to Browse to work on the question.</div>`;
}
const _setTab = setTab;
setTab = function (t) {
  _setTab(t); const sc = $a("scene"), old = sc.querySelector("#tabview"); if (old) old.remove(); S.hand && 0;
  if (t === "Browse") return;
  const d = document.createElement("div"); d.id = "tabview"; d.className = "tabview"; d.innerHTML = tvHTML(t, QUESTIONS[S.i]); sc.appendChild(d);
};
