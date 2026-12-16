/* ============================================================
   Interaction engines.  A question = scene (data task) + control
   (where the three sheet options live).  Each returns
     ready()  -> true once the learner has answered enough to submit
     ok()     -> boolean (never shown to the learner)
   api.touch() = the learner did something (hides the hint, refreshes the button)
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const IX = {}, SC = {}, CTL = {};
const txt = (c, id) => c.items.find(i => i[0] === id)[1];
const sameSet = (set, arr) => set.size === arr.length && arr.every(x => set.has(x));

/* =================== CONTROLS (options live here) =================== */
CTL.dropdown = (el, c, api) => {
  let v = null, open = false;
  const draw = () => { el.innerHTML = `<div class="dd"><button class="dd-b ${v ? "has" : ""}">${v ? txt(c, v) : "-- select --"}<span>&#9662;</span></button>${open ? `<div class="dd-l">${c.items.map(i => `<div class="dd-i ${v === i[0] ? "on" : ""}" data-id="${i[0]}">${i[1]}</div>`).join("")}</div>` : ""}</div>`; };
  draw();
  el.addEventListener("click", e => { const o = e.target.closest(".dd-i"); if (o) { v = o.dataset.id; open = false; api.sfx("click"); api.touch(); draw(); return; } if (e.target.closest(".dd-b")) { open = !open; draw(); } });
  return { ready: () => !!v, ok: () => v === c.best };
};

CTL.diagram = (el, c, api) => {
  let v = null;
  const draw = () => { el.innerHTML = `<div class="flow"><div class="node start">START</div><span class="arrow">&gt;&gt;</span><div class="node ${v ? "has" : ""}">${v ? txt(c, v) : "stage 1 : not connected"}</div><span class="arrow">&gt;&gt;</span><div class="node dim">stage 2</div><span class="arrow">&gt;&gt;</span><div class="node dim">stage 3</div></div>
    <div class="muted" style="margin-bottom:10px">Click a step to connect it to START.</div><div class="cards">${c.items.map(i => `<button class="card ${v === i[0] ? "sel" : ""}" data-id="${i[0]}"><span class="tag">step</span>${i[1]}<span class="radio"></span></button>`).join("")}</div>`; };
  draw();
  el.addEventListener("click", e => { const b = e.target.closest(".card"); if (!b) return; v = b.dataset.id; api.sfx("click"); api.touch(); draw(); });
  return { ready: () => !!v, ok: () => v === c.best };
};

CTL.seg = (el, c, api) => {
  let v = null;
  const draw = () => { el.innerHTML = `<div class="segw">${c.items.map(i => `<button class="btn ${v === i[0] ? "on" : ""}" data-id="${i[0]}">${i[1]}</button>`).join("")}</div>`; };
  draw();
  el.addEventListener("click", e => { const b = e.target.closest(".btn"); if (!b) return; v = b.dataset.id; api.sfx("click"); api.touch(); draw(); });
  return { ready: () => !!v, ok: () => v === c.best };
};

CTL.radiocards = (el, c, api) => {
  let v = null;
  const draw = () => { el.innerHTML = `<div class="cards">${c.items.map((i, k) => `<button class="card ${v === i[0] ? "sel" : ""}" data-id="${i[0]}"><span class="tag">tool ${k + 1}</span>${i[1]}<span class="radio"></span></button>`).join("")}</div>`; };
  draw();
  el.addEventListener("click", e => { const b = e.target.closest(".card"); if (!b) return; v = b.dataset.id; api.sfx("click"); api.touch(); draw(); });
  return { ready: () => !!v, ok: () => v === c.best };
};

CTL.radio = (el, c, api) => {
  let v = null;
  const draw = () => { el.innerHTML = c.items.map(i => `<div class="rl-row ${v === i[0] ? "on" : ""}" data-id="${i[0]}"><span class="dot"></span>${i[1]}</div>`).join(""); };
  draw();
  el.addEventListener("click", e => { const b = e.target.closest(".rl-row"); if (!b) return; v = b.dataset.id; api.sfx("click"); api.touch(); draw(); });
  return { ready: () => !!v, ok: () => v === c.best };
};

CTL.switch = (el, c, api) => {
  const on = new Set();
  const draw = () => { el.innerHTML = c.items.map(([id, t]) => `<div class="sw-row ${on.has(id) ? "on" : ""}" data-id="${id}"><div><small>${on.has(id) ? "ENABLED" : "DISABLED"}</small>${t}</div><div class="sw"></div></div>`).join(""); };
  draw();
  el.addEventListener("click", e => { const r = e.target.closest(".sw-row"); if (!r) return; const id = r.dataset.id; on.has(id) ? on.delete(id) : on.add(id); api.sfx("click"); api.touch(); draw(); });
  return { ready: () => on.size > 0, ok: () => sameSet(on, c.best) };
};

CTL.check = (el, c, api) => {
  const on = new Set();
  const draw = () => {
    let m = "";
    if (c.meter) { const ids = [...on]; const ins = ids.length ? Math.max(...ids.map(i => c.meter[i][0])) : 0, pri = ids.length ? Math.min(...ids.map(i => c.meter[i][1])) : 100;
      m = `<div class="kv"><span>Insights</span><div class="meter"><i class="c" style="width:${ins}%"></i></div><b>${ins}%</b></div><div class="kv"><span>User privacy</span><div class="meter"><i style="width:${pri}%"></i></div><b>${pri}%</b></div>`; }
    el.innerHTML = c.items.map(([id, t]) => `<div class="ckrow ${on.has(id) ? "on" : ""}" data-id="${id}"><span class="cb">${on.has(id) ? "x" : ""}</span>${t}</div>`).join("") + m;
  };
  draw();
  el.addEventListener("click", e => { const r = e.target.closest(".ckrow"); if (!r) return; const id = r.dataset.id; on.has(id) ? on.delete(id) : on.add(id); api.sfx("click"); api.touch(); draw(); });
  return { ready: () => on.size > 0, ok: () => sameSet(on, c.best) };
};

CTL.tags = (el, c, api) => {
  let v = null;
  const draw = () => { el.innerHTML = `<div class="tagwrap">${c.items.map(i => `<button class="tagc ${v === i[0] ? "on" : ""}" data-id="${i[0]}">${i[1]}</button>`).join("")}</div>`; };
  draw();
  el.addEventListener("click", e => { const b = e.target.closest(".tagc"); if (!b) return; v = b.dataset.id; api.sfx("click"); api.touch(); draw(); });
  return { ready: () => !!v, ok: () => v === c.best };
};

CTL.run = (el, c, api) => {
  let v = null;
  const draw = () => { el.innerHTML = c.items.map(i => `<div class="runrow ${v === i[0] ? "on" : ""}"><span>${i[1]}</span><button class="btn run" data-id="${i[0]}">&#9654; Run</button></div>`).join("") + `<div class="sqlbox" style="margin-top:12px">${v ? (c.items.find(i => i[0] === v)[3] || c.fx) : "No query has been run yet."}</div>`; };
  draw();
  el.addEventListener("click", e => { const b = e.target.closest(".run"); if (!b) return; v = b.dataset.id; api.sfx("click"); const it = c.items.find(i => i[0] === v); api.onRun && api.onRun(it); api.touch(); draw(); });
  return { ready: () => !!v, ok: () => v === c.best };
};

CTL.rowseg = (el, c, api) => {
  const m = {};
  const draw = () => { el.innerHTML = c.items.map(([id, t]) => `<div class="rl-row static"><span style="flex:1">${t}</span><span class="segw">${c.opts.map(o => `<button class="btn ${m[id] === o ? "on" : ""}" data-id="${id}" data-v="${o}">${o}</button>`).join("")}</span></div>`).join(""); };
  draw();
  el.addEventListener("click", e => { const b = e.target.closest(".btn"); if (!b) return; m[b.dataset.id] = b.dataset.v; api.sfx("click"); api.touch(); draw(); });
  return { ready: () => c.items.every(i => m[i[0]]), ok: () => c.items.every(i => (m[i[0]] === c.yes) === (i[0] === c.best)) };
};

/* drag-and-drop: cards from the pool into dashed boxes (a plain click also places a card) */
CTL.dnd = (el, c, api) => {
  const arrow = '<span class="arrow">&gt;&gt;</span>';
  el.innerHTML = `<div class="dnd-top">${c.start ? '<div class="node start">START</div>' : ""}${c.slots.map((l, i) => `${c.start ? arrow : ""}<div class="slot big" data-i="${i}"><span class="slot-label">${l}</span></div>`).join("")}</div>
    <div class="muted" style="margin:14px 0 8px">Drag a card into a dashed box. Drag it back out to change your mind.</div><div class="pool">${c.items.map(i => `<div class="chip big" data-id="${i[0]}">${i[1]}</div>`).join("")}</div>`;
  const pool = $(".pool", el), slots = $$(".slot", el); let ghost = null, d = null, over = null;
  const slotAt = e => { const x = document.elementFromPoint(e.clientX, e.clientY), s = x && x.closest(".slot"); return s && el.contains(s) ? s : null; };
  const place = (ch, s) => { if (s) { $$(".chip", s).filter(x => x !== ch).forEach(x => pool.appendChild(x)); s.appendChild(ch); api.sfx("drop"); } else pool.appendChild(ch); api.touch(); };
  el.addEventListener("pointerdown", e => {
    const ch = e.target.closest(".chip"); if (!ch) return; e.preventDefault();
    const sc = window.__scale || 1, r = ch.getBoundingClientRect();
    d = { ch, dx: e.clientX - r.left, dy: e.clientY - r.top, x0: e.clientX, y0: e.clientY, moved: false, sc, w: r.width };
    window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up, { once: true });
  });
  function mv(e) {
    if (!d.moved && Math.hypot(e.clientX - d.x0, e.clientY - d.y0) < 6) return;
    if (!d.moved) { d.moved = true; ghost = d.ch.cloneNode(true); ghost.classList.add("ghost"); ghost.style.width = d.w / d.sc + "px"; ghost.style.transform = `scale(${d.sc}) rotate(-2deg)`; document.body.appendChild(ghost); d.ch.classList.add("dragging"); api.sfx("click"); }
    ghost.style.left = e.clientX - d.dx + "px"; ghost.style.top = e.clientY - d.dy + "px";
    const s = slotAt(e); if (over && over !== s) over.classList.remove("over"); over = s; if (s) s.classList.add("over");
  }
  function up(e) {
    window.removeEventListener("pointermove", mv); const ch = d.ch;
    if (d.moved) { ghost.remove(); ghost = null; ch.classList.remove("dragging"); if (over) over.classList.remove("over"); over = null; place(ch, slotAt(e)); }
    else if (ch.closest(".slot")) place(ch, null);
    else place(ch, slots.find(s => !$(".chip", s)) || slots[0]);
    d = null;
  }
  const at = i => { const ch = $(".chip", slots[i]); return ch ? ch.dataset.id : null; };
  return { ready: () => slots.every((s, i) => at(i)), ok: () => at(0) === c.best };
};

/* =================== SCENES (the data task) =================== */
SC.none = el => { el.style.display = "none"; return { ready: () => true, ok: () => true }; };
SC.html = (el, s) => { el.innerHTML = s.html; return { ready: () => true, ok: () => true }; };

SC.clean = (el, s, api) => {
  const alive = new Set(s.rows.map(r => r[0]));
  el.innerHTML = `<div class="panel"><div class="panel-h">SELECT * FROM survey_raw;  -- ${s.rows.length} rows</div><table class="dbt"><thead><tr>${s.head.map(h => `<th>${h}</th>`).join("")}<th>Action</th></tr></thead><tbody>
    ${s.rows.map(r => `<tr data-id="${r[0]}">${r.map(v => `<td>${v}</td>`).join("")}<td><button class="btn del">Delete</button></td></tr>`).join("")}</tbody></table></div>`;
  el.addEventListener("click", e => { const b = e.target.closest(".del"); if (!b) return; const tr = b.closest("tr"); alive.delete(+tr.dataset.id); tr.classList.add("gone"); setTimeout(() => tr.style.display = "none", 300); api.sfx("drop"); api.touch(); });
  return { ready: () => alive.size < s.rows.length, ok: () => s.rows.every(r => alive.has(r[0]) !== s.bad.includes(r[0])) };
};

SC.rows = (el, s, api) => {
  const cnt = {}; s.rows.forEach(r => cnt[r[3]] = (cnt[r[3]] || 0) + 1);
  el.innerHTML = `<div class="panel"><div class="panel-h">SELECT * FROM customer_sales;  -- click rows to select</div><table class="dbt"><thead><tr><th>#</th>${s.head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>
    ${s.rows.map((r, i) => `<tr class="pick" data-i="${i}"><td>${i + 1}</td><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table></div>`;
  el.addEventListener("click", e => { const tr = e.target.closest("tr.pick"); if (!tr) return; tr.classList.toggle("sel"); api.sfx("click"); api.touch(); });
  return { ready: () => $$("tr.sel", el).length > 0, ok: () => { const sel = $$("tr.sel", el).map(t => +t.dataset.i); return s.rows.every((r, i) => (cnt[r[3]] > 1) === sel.includes(i)); } };
};

SC.nulls = (el, s, api) => {
  let ign = false;
  const draw = () => { const vals = s.rows.map(r => r[1]).filter(v => v != null), all = s.rows.map(r => r[1] == null ? 0 : r[1]); const avg = ign ? vals.reduce((a, b) => a + b, 0) / vals.length : all.reduce((a, b) => a + b, 0) / all.length;
    el.innerHTML = `<div class="two"><div class="panel"><div class="panel-h">SELECT * FROM class_scores;</div><table class="dbt"><thead><tr><th>student</th><th>maths</th></tr></thead><tbody>${s.rows.map(r => `<tr><td>${r[0]}</td><td>${r[1] == null ? '<span class="null">NULL</span>' : r[1]}</td></tr>`).join("")}</tbody></table></div>
    <div class="panel"><div class="panel-h">SELECT AVG(maths) FROM class_scores;</div><div class="panel-b"><div class="sw-row ${ign ? "on" : ""}" id="swi"><div><small>${ign ? "ENABLED" : "DISABLED"}</small>Ignore missing values</div><div class="sw"></div></div><div class="big">${avg.toFixed(1)}</div><div class="muted">calculated from ${ign ? vals.length : s.rows.length} rows</div></div></div></div>`; };
  draw();
  el.addEventListener("click", e => { if (e.target.closest("#swi")) { ign = !ign; api.sfx("click"); api.touch(); draw(); } });
  return { ready: () => true, ok: () => true };
};

SC.sort = (el, s, api) => {
  let dir = null; const max = Math.max(...s.rows.map(r => r[1]));
  const draw = () => { const rows = s.rows.slice(); if (dir) rows.sort((a, b) => dir === "asc" ? a[1] - b[1] : b[1] - a[1]);
    el.innerHTML = `<div class="two"><div class="panel"><div class="panel-h">SELECT * FROM test_scores${dir ? " ORDER BY score " + dir.toUpperCase() : ""};</div><table class="dbt"><thead><tr><th>student</th><th class="sortable" id="th">${s.unit} <span class="arr">${dir === "asc" ? "&#9650;" : dir === "desc" ? "&#9660;" : "&#8645;"}</span></th></tr></thead><tbody>${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</tbody></table></div>
    <div class="panel"><div class="panel-h">Quick look</div><div class="panel-b">${rows.map(r => `<div class="kv" style="margin:7px 0"><span style="width:90px">${r[0]}</span><div class="meter"><i class="c" style="width:${r[1] / max * 100}%"></i></div></div>`).join("")}</div></div></div>`; };
  draw();
  el.addEventListener("click", e => { if (e.target.closest("#th")) { dir = dir === "asc" ? "desc" : "asc"; api.sfx("click"); api.touch(); draw(); } });
  return { ready: () => !!dir, ok: () => dir === s.dir };
};

SC.query = (el, s, api) => {
  const st = { col: "student", dir: "ASC" }; let changed = false;
  const bt = (k, o) => `<button class="btn ${st[k] === o ? "on" : ""}" data-k="${k}" data-v="${o}">${o}</button>`;
  const draw = () => { const rows = s.rows.slice().sort((a, b) => { const k = st.col === "marks" ? 1 : 0; const r = a[k] > b[k] ? 1 : a[k] < b[k] ? -1 : 0; return st.dir === "ASC" ? r : -r; });
    el.innerHTML = `<div class="two"><div class="panel"><div class="panel-h">Query builder</div><div class="panel-b"><div class="kv"><span>ORDER BY</span><span class="segw">${bt("col", "student")}${bt("col", "marks")}</span></div><div class="kv"><span>Direction</span><span class="segw">${bt("dir", "ASC")}${bt("dir", "DESC")}</span></div>
    <div class="sqlbox"><span class="k">SELECT</span> * <span class="k">FROM</span> class_marks <span class="k">ORDER BY</span> ${st.col} ${st.dir};</div></div></div>
    <div class="panel"><div class="panel-h">Result</div>${`<table class="dbt"><thead><tr><th>student</th><th>marks</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</tbody></table>`}</div></div>`; };
  draw();
  el.addEventListener("click", e => { const b = e.target.closest("[data-k]"); if (!b) return; st[b.dataset.k] = b.dataset.v; changed = true; api.sfx("click"); api.touch(); draw(); });
  return { ready: () => changed, ok: () => st.col === s.col && st.dir === s.dir };
};

SC.chart = (el, s, api) => {
  const d = s.data, cols = ["#a78bfa", "#f0883e", "#3fb950", "#4cc9f0", "#ff6b9d"]; let type = "table";
  const draw = () => {
    let body = "";
    if (type === "table") body = tbl2(d);
    if (type === "bar") body = `<svg class="chart" viewBox="0 0 500 250" style="width:100%;max-height:300px"><line x1="20" y1="210" x2="490" y2="210" stroke="#4a5b73"/>${d.map((r, i) => `<rect x="${40 + i * 90}" y="${210 - r[1] * 2.1}" width="64" height="${r[1] * 2.1}" rx="6" fill="${cols[i]}"/><text x="${72 + i * 90}" y="${202 - r[1] * 2.1}" text-anchor="middle">${r[1]}</text><text x="${72 + i * 90}" y="232" text-anchor="middle">${r[0]}</text>`).join("")}</svg>`;
    if (type === "pie") { let a = 0; const tot = d.reduce((x, r) => x + r[1], 0); body = `<svg class="chart" viewBox="0 0 500 250" style="width:100%;max-height:300px">${d.map((r, i) => { const s0 = a / tot * 2 * Math.PI, e0 = (a += r[1]) / tot * 2 * Math.PI, p = t => [125 + 105 * Math.sin(t), 125 - 105 * Math.cos(t)]; const [x1, y1] = p(s0), [x2, y2] = p(e0); return `<path d="M125 125 L${x1} ${y1} A105 105 0 ${e0 - s0 > Math.PI ? 1 : 0} 1 ${x2} ${y2}Z" fill="${cols[i]}" stroke="#121821" stroke-width="3"/>`; }).join("")}${d.map((r, i) => `<text x="290" y="${60 + i * 32}"><tspan fill="${cols[i]}">#</tspan> ${r[0]} : ${r[1]}</text>`).join("")}</svg>`; }
    if (type === "line") body = `<svg class="chart" viewBox="0 0 500 250" style="width:100%;max-height:300px"><line x1="20" y1="210" x2="490" y2="210" stroke="#4a5b73"/><polyline fill="none" stroke="#4cc9f0" stroke-width="3" points="${d.map((r, i) => `${72 + i * 90},${210 - r[1] * 2.1}`).join(" ")}"/>${d.map((r, i) => `<circle cx="${72 + i * 90}" cy="${210 - r[1] * 2.1}" r="8" fill="#f0883e"/><text x="${72 + i * 90}" y="232" text-anchor="middle">${r[0]}</text>`).join("")}</svg>`;
    el.innerHTML = `<div class="panel"><div class="panel-h">Visualise  >  test_chart</div><div class="panel-b"><div class="btns">${[["table", "Table"], ["pie", "Pie chart"], ["line", "Line chart"], ["bar", "Bar chart"]].map(([k, l]) => `<button class="btn ${type === k ? "on" : ""}" data-type="${k}">${l}</button>`).join("")}</div><div style="text-align:center">${body}</div></div></div>`;
  };
  const tbl2 = d => `<table class="dbt"><thead><tr><th>student</th><th>score</th></tr></thead><tbody>${d.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</tbody></table>`;
  draw();
  el.addEventListener("click", e => { const b = e.target.closest("[data-type]"); if (!b) return; type = b.dataset.type; api.sfx("click"); api.touch(); draw(); });
  return { ready: () => type !== "table", ok: () => type === s.want };
};

SC.plot = (el, s) => {
  const W = 640, H = 290, bw = 62, gap = 28, x0 = 50, y = v => H - 40 - v / s.max * (H - 80), fx = x0 + s.values.length * (bw + gap);
  el.innerHTML = `<div class="panel"><div class="panel-h">sales_history  -- quarterly sales (Rs thousand)</div><div class="panel-b" style="text-align:center"><svg class="chart" viewBox="0 0 ${W + 90} ${H}" style="width:100%;max-height:330px"><line x1="40" y1="${H - 40}" x2="${W + 80}" y2="${H - 40}" stroke="#4a5b73"/>
    ${s.values.map((v, i) => `<rect x="${x0 + i * (bw + gap)}" y="${y(v)}" width="${bw}" height="${H - 40 - y(v)}" rx="5" fill="#4cc9f0"/><text x="${x0 + i * (bw + gap) + bw / 2}" y="${H - 20}" text-anchor="middle">${s.labels[i]}</text><text x="${x0 + i * (bw + gap) + bw / 2}" y="${y(v) - 6}" text-anchor="middle">${v}</text>`).join("")}
    <rect x="${fx - 8}" y="10" width="${bw + 16}" height="${H - 50}" rx="8" fill="#f5b94211" stroke="#f5b942" stroke-dasharray="6 5"/><rect id="fb" x="${fx}" y="${H - 40}" width="${bw}" height="0" rx="5" fill="#f5b942" opacity=".85"/><text x="${fx + bw / 2}" y="${H - 20}" text-anchor="middle" fill="#f5b942">Next Q</text><text id="fv" x="${fx + bw / 2}" text-anchor="middle" y="${H - 46}"></text></svg></div></div>`;
  return { ready: () => true, ok: () => true, onRun: it => { const v = it[2]; $("#fb", el).setAttribute("y", y(v)); $("#fb", el).setAttribute("height", H - 40 - y(v)); $("#fv", el).setAttribute("y", y(v) - 6); $("#fv", el).textContent = v; } };
};

SC.redact = (el, s, api) => {
  const on = new Set(); let id = 0;
  const html = s.parts.map(p => typeof p === "string" ? p : `<span class="w" data-k="${id++}" data-p="${p[1]}">${p[0]}</span>`).join("");
  el.innerHTML = `<div class="panel"><div class="panel-h">customer_survey  >  record #1042  (raw text)</div><div class="panel-b"><div class="rec">${html}</div></div></div>`;
  el.addEventListener("click", e => { const w = e.target.closest(".w"); if (!w) return; w.classList.toggle("red"); on.has(w.dataset.k) ? on.delete(w.dataset.k) : on.add(w.dataset.k); api.sfx("click"); api.touch(); });
  return { ready: () => on.size > 0, ok: () => $$(".w", el).every(w => (w.dataset.p === "1") === on.has(w.dataset.k)) };
};

/* =================== question types =================== */
IX.opts = (root, q, api) => {
  const side = ["html", "clean", "rows", "redact", "plot", "chart"].includes(q.scene.kind);
  root.innerHTML = `<div class="og ${side ? "side" : ""}"><div id="sc"></div><div class="panel ctlp"><div class="panel-h">${q.ctl.label}</div><div class="panel-b" id="ct"></div></div></div>`;
  let sc;
  const ct = CTL[q.ctl.kind]($("#ct", root), q.ctl, { ...api, onRun: it => sc && sc.onRun && sc.onRun(it) });
  sc = SC[q.scene.kind]($("#sc", root), q.scene, api);
  return { ready: () => sc.ready() && ct.ready(), answer: () => ({ ok: !!(sc.ok() && ct.ok()) }) };
};

/* Q7 : slider drives three readouts; click the readout that shows the effect */
IX.effect = (root, q, api) => {
  const c = q.cfg; let pick = null;
  root.innerHTML = `<div class="two"><div class="panel"><div class="panel-h">Responses collected</div><div class="panel-b"><div class="big"><span id="n">30</span> students</div><input type="range" id="rng" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.min}">
    <div class="dots" id="dots">${Array.from({ length: c.max }, (_, i) => `<i class="c${(i * 7 + (i >> 2)) % 4}"></i>`).join("")}</div></div></div>
    <div class="panel"><div class="panel-h">Readouts</div><div class="panel-b"><div class="cards" style="grid-template-columns:1fr">
      <button class="card" data-id="${c.cards[0][0]}"><span class="tag">readout 1 : margin of error <b id="moe"></b></span>${c.cards[0][1]}<div class="meter" style="margin-top:12px"><i id="m1"></i></div><span class="radio"></span></button>
      <button class="card" data-id="${c.cards[1][0]}"><span class="tag">readout 2 : variety of answers</span>${c.cards[1][1]}<div class="meter" style="margin-top:12px"><i class="a" style="width:6%"></i></div><span class="radio"></span></button>
      <button class="card" data-id="${c.cards[2][0]}"><span class="tag">readout 3 : rows to read <b id="rows"></b></span>${c.cards[2][1]}<div class="meter" style="margin-top:12px"><i class="r" id="m3"></i></div><span class="radio"></span></button></div></div></div></div>`;
  const dots = $$("#dots i", root);
  const upd = () => { const n = +$("#rng", root).value; $("#n", root).textContent = n; dots.forEach((d, i) => d.classList.toggle("on", i < n)); const moe = 100 / Math.sqrt(n); $("#moe", root).textContent = "+/- " + moe.toFixed(1) + "%"; $("#m1", root).style.width = (100 - moe) + "%"; $("#rows", root).textContent = n; $("#m3", root).style.width = (n / c.max * 100) + "%"; };
  upd(); $("#rng", root).addEventListener("input", () => { upd(); api.touch(); });
  root.addEventListener("click", e => { const b = e.target.closest(".card"); if (!b) return; pick = b.dataset.id; $$(".card", root).forEach(x => x.classList.toggle("sel", x === b)); api.sfx("click"); api.touch(); });
  return { ready: () => !!pick, answer: () => ({ ok: pick === c.best }) };
};
