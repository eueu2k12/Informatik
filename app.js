/* =====================================================================
   Lern-App Grundgerüst – app.js
   Allgemeine Logik. Fachinhalte stehen NUR in content.js.
   Aufbau: 1 Zustand/Speicher · 2 Auswahl (Units/Seiten) · 3 Quiz-Motor
           4 Ansichten · 5 Vorlesen · 6 Einstellungen/Theme · 7 Lernzeit
   ===================================================================== */

/* ---------- 1. Grundlagen & Zustand ---------- */
const C = window.CONTENT, A = C.app;
const K = "lernapp-" + (A.storageKey || "standard");      // Speicherschlüssel (pro App eindeutig!)
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const sh = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
const pad = x => String(x).padStart(2, "0");
const UN = C.topics.map(u => u.id), UNAME = {};
C.topics.forEach(u => { UNAME[u.id] = u.name; });
document.title = A.title;

const COL = {
  blau: ["#2f6fed", "#6b9bff", "Blau"], gruen: ["#1f9d55", "#43c47c", "Grün"],
  lila: ["#7c4dff", "#a98bff", "Lila"], pink: ["#e0409a", "#ff7cc4", "Pink"],
  orange: ["#e8720c", "#ffa14d", "Orange"]
};
const LOGO = `<svg width="60" height="60" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" aria-label="Logo"><rect width="512" height="512" rx="96" fill="#8fd0ff"/><rect x="96" y="110" width="320" height="220" rx="24" fill="#2f6fed" stroke="#1b1b1b" stroke-width="14"/><rect x="120" y="134" width="272" height="172" rx="8" fill="#e8f1ff"/><path d="M200 210l-30 30 30 30M312 210l30 30-30 30" fill="none" stroke="#1b1b1b" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><rect x="226" y="330" width="60" height="40" fill="#1b1b1b"/><rect x="176" y="368" width="160" height="22" rx="11" fill="#1b1b1b"/></svg>`;

function defS() {
  return { pts: 0, st: {}, t: {}, pg: {}, bad: {}, mine: [], err: [], sel: UN.slice(),
           set: { mode: "auto", color: "blau", voice: "", rate: 0.9, auto: false } };
}
let S = null;
try { S = JSON.parse(localStorage.getItem(K)); } catch (e) {}
S = Object.assign(defS(), S || {});
S.set = Object.assign(defS().set, S.set || {});
if (!S.sel || !S.sel.length) S.sel = UN.slice();
function save() { try { localStorage.setItem(K, JSON.stringify(S)); } catch (e) {} }

/* ---------- 2. Daten & Auswahl (Units + Seitenzahlen) ---------- */
const tkey = t => t.u + "|" + t.q;                          // eindeutiger Schlüssel eines Begriffs
const allT = () => C.terms.concat(S.mine);                  // Begriffe aus content.js + eigene
const inSel = x => S.sel.includes(x.u);
const T = () => allT().filter(inSel), QZ = () => C.quiz.filter(inSel), FL = () => C.fill.filter(inSel);
const ws = k => S.bad[k] || (S.bad[k] = { box: 0, ok: 0, bad: 0 });   // Lernstand je Begriff (Leitner-Fach)

/* Antworten prüfen: Groß/Klein, Umlaute (ä=ae), ß=ss, Satzzeichen und Artikel egal. Alternativen mit | */
const norm = t => String(t).toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
  .replace(/[’`´]/g, "'").replace(/[.,!?;:"„“()]/g, "").replace(/\s+/g, " ").trim();
const alts = a => String(a).split("|").map(s => s.trim()).filter(Boolean);
const noArt = s => s.replace(/^(der|die|das|ein|eine) /, "");
function accepts(list, v) {
  const L = list.map(norm), n = norm(v);
  return L.includes(n) || L.map(noArt).includes(noArt(n));
}

/* ---------- 3. Quiz-Motor (MC + Eingabe), Fehlerliste, Punkte ---------- */
let Q = null, V = { unit: "all", w: null, res: null, last: null };
function rec(keys, g) {                                     // Statistik je Unit/Thema + Punkte
  [].concat(keys).forEach(k => { S.st[k] = S.st[k] || [0, 0]; S.st[k][g ? 0 : 1]++; });
  if (g) { S.pts += 10; FD.record(10); }
  save();
}
const mcQ = x => ({ q: x.q, a: x.a, opts: sh([x.a].concat(x.wrong || [])), e: x.e || "",
  k: [x.u, "t:Quiz"], vis: x.ctx ? `<div class="txt">${x.ctx}</div>` : "", sp: x.q });
const fillQ = f => { const L = alts(f.a).concat(f.alt || []);
  return { q: f.q, ty: 1, a: L[0], acc: L, opts: [], e: `Richtig: ${L[0]}. ${f.e || ""}`, k: [f.u, "t:Lückentexte"], sp: f.q }; };
const termQ = t => { const L = alts(t.a).concat(t.alt || []);
  return { q: t.q, ty: 1, a: L[0], acc: L, opts: [], e: `Richtig: ${L[0]}. ${t.e || ""}`, k: [t.u, "t:Begriffe"], tk: tkey(t) }; };
function termMC(t, pool) {
  const c = alts(t.a)[0], wr = [...new Set(sh(pool.filter(x => x !== t)).map(x => alts(x.a)[0]))].filter(x => x != c).slice(0, 3);
  return { q: t.q, a: c, opts: sh([c].concat(wr)), e: t.e || "", k: [t.u, "t:Begriffe"], tk: tkey(t) };
}
function quiz() {
  if (!Q) return home();
  const q = Q.qs[Q.i];
  if (!q) return `<h1>Fertig! 🎉</h1><div class="card"><div class="big">${Q.ok} von ${Q.qs.length} richtig</div><p>${Q.ok == Q.qs.length ? "Perfekt!" : Q.ok >= Q.qs.length * .7 ? "Sehr gut gemacht!" : "Übung hilft – versuch es gleich noch einmal."}</p><button class="p" onclick="again()">Nochmal</button><button onclick="back()">Zurück</button></div>`;
  let h = `<h1>${esc(Q.t)}</h1><p class="mu">Frage ${Q.i + 1} von ${Q.qs.length} · <a href="#" onclick="back();return false">Beenden</a></p><div class="card">${q.vis || ""}<div class="big">${esc(q.q)}</div>`;
  q.opts.forEach((o, i) => {
    const c = Q.sel == null ? "" : o == q.a ? "ok" : o == Q.sel ? "bad" : "";
    h += `<button class="opt ${c}" onclick="ans(${i})">${esc(o)}</button>`;
  });
  if (q.ty && Q.sel == null) h += `<input id="qa" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Antwort schreiben" onkeydown="if(event.key=='Enter')tans()"><button class="p" onclick="tans()">Prüfen</button>`;
  if (Q.sel != null) h += `<p class="${Q.sel == q.a ? "good" : "badc"}">${Q.sel == q.a ? "Richtig! ✅" : "Nicht ganz."} ${esc(q.e || "")}</p><button class="p" onclick="nxt()">Weiter</button>`;
  return h + `</div>`;
}
function ans(i) {
  const q = Q.qs[Q.i]; if (Q.sel != null) return;
  Q.sel = q.opts[i]; const g = Q.sel == q.a; if (g) Q.ok++;
  rec(q.k, g); errRec(q, g); wsUp(q, g); render();
}
function tans() {
  const q = Q.qs[Q.i]; if (Q.sel != null) return;
  const r = $("#qa").value; if (!norm(r)) return;
  const g = accepts(q.acc, r); Q.sel = g ? q.a : "✗"; if (g) Q.ok++;
  rec(q.k, g); errRec(q, g); wsUp(q, g); render();
}
function nxt() { Q.i++; Q.sel = null; render(); }

/* Meine Fehler: falsch beantwortete Fragen merken, nach 2 richtigen Wiederholungen entfernen */
function errRec(q, g) {
  S.err = S.err || [];
  const key = (q.q || "") + "|" + q.a; const it = S.err.find(x => x.key == key);
  if (it) { if (g) { it.ok = (it.ok || 0) + 1; if (it.ok >= 2) S.err = S.err.filter(x => x !== it); } else it.ok = 0; }
  else if (!g && !Q.er) {
    S.err.push({ key, q: q.q, a: q.a, o: q.opts, e: q.e, k: q.k, ty: q.ty, acc: q.acc, vis: q.vis, tk: q.tk, ok: 0 });
    if (S.err.length > 150) S.err.shift();
  }
  save();
}
function errGo(n) { start(sh(S.err || []).slice(0, n).map(it => ({ ...it, opts: it.ty ? [] : sh(it.o || []) })), "Meine Fehler", { er: 1, back: "fortschritt" }); }

/* ---------- 4. Ansichten ---------- */

const TOP = C.topics, SUB = {}, ROUTE = {};
TOP.forEach(t => { ROUTE[t.route] = t; });
const NAV = [["home", "Start", "🏠"]].concat(TOP.map(t => [t.route, t.nav || esc(t.name), t.icon]), [["test", "Test", "🏆"], ["fortschritt", "Fortschritt", "📈"], ["einstellungen", "Einstel&shy;lungen", "⚙️"]]);
function render() {
  const v = location.hash.slice(1) || "home", cur = v == "quiz" && Q ? Q.o.back : v;
  $("#nav").innerHTML = NAV.map(n => `<a href="#${n[0]}" class="${n[0] == cur ? "on" : ""}"><b>${n[2]}</b>${n[1]}</a>`).join("");
  const f = ROUTE[v] ? () => topic(ROUTE[v]) : { home, test, fortschritt, einstellungen, quiz }[v] || home;
  $("#app").innerHTML = f();
  const a = $("#qa"); if (a) a.focus();
}
window.addEventListener("hashchange", () => { scrollTo(0, 0); render(); });
function start(qs, t, o) {
  o = o || {};
  if (!qs.length) { $("#app").innerHTML = `<h1>${esc(t)}</h1><div class="card">Dafür gibt es noch keine Aufgaben.</div><a class="btn p" href="#${o.back || "home"}">Zurück</a>`; return; }
  Q = { qs, t, i: 0, ok: 0, sel: null, o, er: !!o.er };
  scrollTo(0, 0); location.hash = "#quiz"; render();
}
function back() { if (Q && Q.o.u) SUB[Q.o.u] = "ueben"; location.hash = "#" + ((Q && Q.o.back) || "home"); }
function again() { if (Q && Q.o.redo) Q.o.redo(); else back(); }
function wsUp(q, g) { if (!q.tk) return; const s = ws(q.tk); s.box = g ? Math.min(s.box + 1, 4) : 0; g ? s.ok++ : s.bad++; save(); }
const wpick = (a, n) => a.map(t => [Math.pow(Math.random(), 1 / (5 - Math.min(ws(tkey(t)).box, 4))), t]).sort((p, q) => q[0] - p[0]).slice(0, n).map(x => x[1]);
function go(u, k) {
  const t = TOP.find(x => x.id == u), mk = {
    mc: () => sh(C.quiz.filter(x => x.u == u)).slice(0, 10).map(mcQ),
    tip: () => wpick(allT().filter(x => x.u == u), 10).map(termQ),
    fill: () => sh(C.fill.filter(x => x.u == u)).slice(0, 10).map(fillQ)
  };
  mk.all = () => sh([...mk.mc().slice(0, 4), ...mk.tip().slice(0, 3), ...mk.fill().slice(0, 3)]);
  start(mk[k](), t.name + " · " + { mc: "Quiz", tip: "Tippen", fill: "Lückentexte", all: "Gemischt" }[k], { back: t.route, u, redo: () => go(u, k) });
}
function hardGo() { start(wpick(allT().filter(t => ws(tkey(t)).bad > ws(tkey(t)).ok), 10).map(termQ), "Schwierige Begriffe", { back: "fortschritt" }); }
function toggleUnit(u) { S.sel = S.sel.includes(u) ? S.sel.filter(x => x != u) : [...S.sel, u]; if (!S.sel.length) S.sel = [u]; save(); render(); }
const block = b => b.kb ? kbBlock() : b.merke ? `<div class="card merke">💡 ${b.merke}</div>` : b.items
  ? `<h2>${b.h}</h2>` + b.items.map(i => `<div class="card item" style="margin-left:${(i.lvl || 0) * 16}px"><span class="ic">${i.icon}</span><div><b>${i.h}</b>${i.chip ? ` <span class="chip">${i.chip}</span>` : ""}<div>${i.p}</div></div></div>`).join("")
  : `<div class="card"><b>${b.h}</b><p>${b.p}</p></div>`;
function topic(t) {
  const m = SUB[t.id] || "lern", b = (k, l) => `<button class="${m == k ? "on" : ""}" onclick="SUB.${t.id}='${k}';render()">${l}</button>`;
  const h = `<h1>${t.icon} ${t.title || t.nav || esc(t.name)}</h1><div class="seg">${b("lern", "📖 Lernen")}${b("ueben", "🎯 Üben")}${t.train ? b("train", "⌨️ Training") : ""}</div>`;
  if (m == "train") return h + train();
  if (m == "lern") return h + t.lern.map(block).join("");
  const n = { mc: C.quiz.filter(x => x.u == t.id).length, tip: allT().filter(x => x.u == t.id).length, fill: C.fill.filter(x => x.u == t.id).length };
  const o = (k, i, l, d) => `<button class="opt" onclick="go('${t.id}','${k}')"><b>${i} ${l}</b><br><span class="mu">${d}${n[k] != null ? " · " + n[k] + " Aufgaben" : ""}</span></button>`;
  const s = S.st[t.id] || [0, 0];
  return h + `<div class="card"><b>Wie möchtest du üben?</b>${o("mc", "✅", "Quiz", "Multiple Choice")}${o("tip", "✍️", "Antworten tippen", "Begriff selbst schreiben")}${o("fill", "📝", "Lückentexte", "Fehlendes Wort schreiben")}${o("all", "🎲", "Alles gemischt", "Quiz, Tippen und Lücken")}</div><p class="mu">Bisher: ${s[0]} richtig · ${s[1]} falsch</p>`;
}

function home() {
  const h = new Date().getHours(), g = h < 11 ? "Guten Morgen" : h < 18 ? "Hallo" : "Guten Abend";
  const cnt = u => C.quiz.filter(x => x.u == u).length + C.fill.filter(x => x.u == u).length + allT().filter(x => x.u == u).length;
  const tile = (r, i, l, d) => `<a class="tile" href="#${r}"><span>${i}</span>${l}<small>${d}</small></a>`;
  return `<div style="display:flex;align-items:center;gap:12px"><span class="logo">${LOGO}</span><h1 style="margin:0">${g} ${esc(A.child)}! 👋</h1></div>
  <p class="mu">${esc(A.line)} · <b>${S.pts}</b> Punkte</p>
  <div class="card merke">💡 ${A.merke}</div>
  <div class="grid">${TOP.map(t => tile(t.route, t.icon, t.nav || esc(t.name), cnt(t.id) + " Aufgaben")).join("")}${tile("test", "🏆", "Test", "alles gemischt")}${tile("fortschritt", "📈", "Fortschritt", "Punkte und Fehler")}${tile("einstellungen", "⚙️", "Einstellungen", "Aussehen, Sicherung")}</div>
  <p id="tt" class="mu" style="text-align:center;margin-top:24px">${ttxt()}</p>
  <p class="mu" style="text-align:center;font-size:13px;margin-top:12px">${esc(A.version)}<br>${esc(A.copyright)}</p>`;
}
function test() {
  return `<h1>🏆 Test</h1><div class="card"><b>Was soll geprüft werden?</b>` + TOP.map(t => `<label class="chk"><input type="checkbox" ${S.sel.includes(t.id) ? "checked" : ""} onchange="toggleUnit('${t.id}')"><span>${t.icon} ${esc(t.name)}</span></label>`).join("") + `</div><p class="mu">Gemischte Fragen: Multiple Choice, Lückentexte und Tippen.</p><button class="p" onclick="startTest(10)">Kurz (10)</button><button class="p" onclick="startTest(20)">Groß (20)</button>`;
}

/* Start: Begrüßung, Unit-/Seitenauswahl, Kacheln, Lernzeit, Fußnote */
function toggleUnit(u) { S.sel = S.sel.includes(u) ? S.sel.filter(x => x != u) : [...S.sel, u]; if (!S.sel.length) S.sel = [u]; V.w = null; save(); render(); }
const dk = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
function tm(w) {
  S.t = S.t || {}; const n = new Date();
  if (!w) return S.t[dk(n)] || 0;
  const m = new Date(n); m.setDate(n.getDate() - ((n.getDay() + 6) % 7)); let s = 0;
  for (let i = 0; i < 7; i++) { const d = new Date(m); d.setDate(m.getDate() + i); s += S.t[dk(d)] || 0; }
  return s;
}
const ttxt = () => `Heute: <b>${Math.floor(tm(0) / 60)} min</b> &nbsp;·&nbsp; Woche: <b>${Math.floor(tm(1) / 60)} min</b>`;

/* Begriffe-Trainer (Eingabe, Leitner-Fächer: falsche Begriffe kommen öfter) */

/* Quiz (Multiple Choice) – nach Thema wählbar */

/* Test: gemischt aus Quiz, Lückentexte und Begriffen */
function startTest(n) {
  const a = Math.ceil(n * .4), b = Math.ceil(n * .3), c = n - a - b, tt = T();
  const qs = sh([...sh(QZ()).slice(0, a).map(mcQ), ...sh(FL()).slice(0, b).map(fillQ), ...sh(tt).slice(0, c).map((t, i) => i % 2 ? termQ(t) : termMC(t, tt))]);
  start(qs, "Test", { back: "test", redo: () => startTest(n) });
}

/* Fortschritt & Meine Fehler */
function fortschritt() {
  const rows = Object.entries(S.st).sort();
  const hard = allT().filter(t => ws(tkey(t)).bad > ws(tkey(t)).ok).sort((a, b) => (ws(tkey(b)).bad - ws(tkey(b)).ok) - (ws(tkey(a)).bad - ws(tkey(a)).ok)).slice(0, 10);
  let h = `<h1>Fortschritt</h1>${FD.card()}<h2>Pro Thema und Aufgabenart</h2>`;
  if (!rows.length) h += `<p class="mu">Noch nichts geübt – los geht’s!</p>`;
  rows.forEach(([k, [o, b]]) => {
    const p = Math.round(o / (o + b) * 100), name = k.indexOf("t:") == 0 ? "Aufgabenart: " + k.slice(2) : (UNAME[k] || k);
    h += `<div class="card"><div class="row" style="border:0"><b>${esc(name)}</b><span>${o} richtig · ${b} falsch</span></div><div class="bar"><i style="width:${p}%"></i></div></div>`;
  });
  h += `<h2>Schwierige Begriffe</h2>`;
  h += hard.length ? hard.map(t => `<div class="row"><span>${esc(t.q)} – ${esc(alts(t.a)[0])}</span><span class="badc">${ws(tkey(t)).bad}× falsch</span></div>`).join("") : `<p class="mu">Keine schwierigen Begriffe. Super!</p>`;
  return h + fehler();
}
function fehler() {
  const n = (S.err || []).length, hw = allT().filter(t => ws(tkey(t)).bad > ws(tkey(t)).ok).length;
  let h = `<h2>Meine Fehler 🔁</h2>`;
  if (!n && !hw) return h + `<div class="card">Keine Fehler – super gemacht! 🎉<br><span class="mu">Sobald etwas falsch war, taucht es hier auf. Nach zwei richtigen Antworten verschwindet es wieder.</span></div>`;
  h += `<div class="card"><b>Fragen</b><p class="mu">${n ? n + " Frage(n) zum Wiederholen" : "Keine Fragen offen."}</p>${n ? `<button class="p" onclick="errGo(10)">10 üben</button><button onclick="errGo(30)">30 üben</button>` : ""}</div>`;
  h += `<div class="card"><b>Begriffe</b><p class="mu">${hw ? hw + " Begriffe, die noch nicht sicher sind" : "Keine unsicheren Begriffe."}</p>${hw ? `<button class="p" onclick="hardGo()">Begriffe üben</button>` : ""}</div>`;
  return h;
}

/* ---------- 10-Finger: Tastatur-Bild und Tipp-Training ---------- */
const FING = { lp: ["linker kleiner Finger", "#f7b6c8"], lr: ["linker Ringfinger", "#f9d38b"], lm: ["linker Mittelfinger", "#b8e3a2"], li: ["linker Zeigefinger", "#9fd3f5"], ri: ["rechter Zeigefinger", "#9fd3f5"], rm: ["rechter Mittelfinger", "#b8e3a2"], rr: ["rechter Ringfinger", "#f9d38b"], rp: ["rechter kleiner Finger", "#f7b6c8"], th: ["Daumen", "#d9c7f2"] };
const FM = { " ": "th" };
[["lp", "qay"], ["lr", "wsx"], ["lm", "edc"], ["li", "rfvtgb"], ["ri", "zhnujm"], ["rm", "ik,"], ["rr", "ol."], ["rp", "pöäü"]].forEach(([f, k]) => [...k].forEach(c => { FM[c] = f; }));
const KR = ["qwertzuiopü", "asdfghjklöä", "yxcvbnm,."];
function kbFig(nx, tap) {
  const row = (r, c) => `<div class="kr ${c}">` + [...r].map(k => `<span class="key${"fj".includes(k) ? " fj" : ""}${k == nx ? " nx" : ""}" style="background:${FING[FM[k]][1]}"${tap ? ` onclick="kbInfo('${k}')"` : ""}>${k.toUpperCase()}</span>`).join("") + `</div>`;
  return `<div class="kb">${row(KR[0], "")}${row(KR[1], "r2")}${row(KR[2], "r3")}<div class="kr r4"><span class="key sp${nx == " " ? " nx" : ""}" style="background:${FING.th[1]}"${tap ? ` onclick="kbInfo(' ')"` : ""}>Leertaste</span></div></div>`;
}
function kbInfo(k) { $("#kbinfo").innerHTML = `<b>${k == " " ? "Leertaste" : k.toUpperCase()}</b> → ${FING[FM[k]][0]}`; }
const kbBlock = () => `<div class="card"><b>Welcher Finger drückt welche Taste?</b>${kbFig("", 1)}<p id="kbinfo">Tippe eine Taste an.</p><div class="leg">${[["kleiner Finger", "lp"], ["Ringfinger", "lr"], ["Mittelfinger", "lm"], ["Zeigefinger", "li"], ["Daumen", "th"]].map(a => `<span class="chip" style="background:${FING[a[1]][1]};color:#1b1b1b">${a[0]}</span>`).join(" ")}</div></div>`;
let TR = null;
function train() {
  if (TR && TR.fin) return trDone();
  if (TR) return trView();
  const best = S.tr || {};
  return `<div class="card"><b>Tipp-Training</b><p>Tippe die Zeile mit allen zehn Fingern. Nur die richtige Taste bringt dich weiter, falsche Tasten zählen als Fehler. Am besten an einer echten Tastatur.</p></div>` + C.lessons.map((L, i) => `<button class="opt" onclick="trStart(${i})"><b>${i + 1}. ${L.h}</b>${best[i] ? `<br><span class="mu">Beste: ${best[i].cpm} Anschläge/Min · ${best[i].acc} % richtig</span>` : ""}</button>`).join("");
}
function genLine(L) {
  const r = a => a[Math.floor(Math.random() * a.length)];
  if (L.words) return sh(L.words).slice(0, 5).join(" ");
  const out = []; let len = 0;
  while (len < 34) { let g = ""; const n = 3 + Math.floor(Math.random() * 3); for (let j = 0; j < n; j++) g += L.nw && Math.random() < .5 ? r([...L.nw]) : r([...L.k]); out.push(g); len += n + 1; }
  return out.join(" ");
}
function trStart(i) { TR = { i, t: genLine(C.lessons[i]), pos: 0, err: 0, t0: 0, kb: true }; render(); const e = $("#tin"); if (e) e.focus(); }
const trTxt = () => [...TR.t].map((c, i) => `<span class="${i < TR.pos ? "ok" : i == TR.pos ? "cur" : ""}">${c}</span>`).join("");
const trInfo = () => { const c = TR.t[TR.pos]; return `Nächste Taste: <b>${c == " " ? "Leertaste" : c.toUpperCase()}</b> · ${FING[FM[c]][0]} · Fehler: ${TR.err}`; };
function trView() {
  return `<div class="card"><div id="tgt" class="tgt">${trTxt()}</div><input id="tin" class="tin" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Hier tippen …" oninput="trIn(this)"><p id="trs" class="mu">${trInfo()}</p></div><div id="kbw">${TR.kb ? kbFig(TR.t[TR.pos]) : ""}</div><button onclick="TR.kb=!TR.kb;$('#kbw').innerHTML=TR.kb?kbFig(TR.t[TR.pos]):''">⌨️ Tastatur zeigen/verstecken</button><button onclick="TR=null;render()">Abbrechen</button>`;
}
function trIn(el) {
  const v = el.value; el.value = "";
  for (const ch of v) { if (TR.pos >= TR.t.length) break; if (!TR.t0) TR.t0 = Date.now(); if (ch.toLowerCase() == TR.t[TR.pos]) TR.pos++; else TR.err++; }
  if (TR.pos >= TR.t.length) return trFin();
  $("#tgt").innerHTML = trTxt(); $("#trs").innerHTML = trInfo(); if (TR.kb) $("#kbw").innerHTML = kbFig(TR.t[TR.pos]);
}
function trFin() {
  const n = TR.t.length, sec = Math.max(1, (Date.now() - TR.t0) / 1000);
  TR.cpm = Math.round(n / sec * 60); TR.acc = Math.round(n / (n + TR.err) * 100); TR.fin = 1;
  TR.pts = TR.acc >= 95 ? 15 : TR.acc >= 85 ? 10 : 5; S.pts += TR.pts; FD.record(TR.pts);
  S.tr = S.tr || {}; const b = S.tr[TR.i]; if (!b || TR.acc > b.acc || (TR.acc == b.acc && TR.cpm > b.cpm)) S.tr[TR.i] = { cpm: TR.cpm, acc: TR.acc };
  save(); render();
}
const trDone = () => `<div class="card"><h2>Geschafft! 🎉</h2><div class="big">${TR.cpm} Anschläge pro Minute</div><p>${TR.acc} % richtig · ${TR.err} Fehler · +${TR.pts} Punkte</p></div><button class="p" onclick="trStart(TR.i)">Nochmal</button>${TR.i < C.lessons.length - 1 ? `<button class="p" onclick="trStart(TR.i+1)">Nächste Lektion</button>` : ""}<button onclick="TR=null;render()">Zur Auswahl</button>`;

/* ---------- 6. Einstellungen: Aussehen, Vorlesen, Sicherung, eigene Begriffe ---------- */
function setSet(k, v, nr) { S.set[k] = k == "rate" ? parseFloat(v) : v; save(); applyTheme(); if (!nr) render(); }
function applyTheme() {
  const s = S.set || {}, r = document.documentElement, dm = matchMedia("(prefers-color-scheme: dark)").matches, m = s.mode || "auto", dark = m == "dark" || (m == "auto" && dm);
  if (m == "light" || m == "dark") r.setAttribute("data-theme", m); else r.removeAttribute("data-theme");
  const c = COL[s.color] || COL.blau; r.style.setProperty("--pr", dark ? c[1] : c[0]);
  const mt = document.querySelector('meta[name=theme-color]'); if (mt) mt.content = dark ? "#10141d" : "#f4f7fc";
}
function ausseh() {
  const s = S.set;
  return `<h2>Aussehen</h2><div class="card"><b>Helligkeit</b><br>` + [["auto", "Automatisch"], ["light", "Hell"], ["dark", "Dunkel"]].map(a => `<button class="${s.mode == a[0] ? "on" : ""}" onclick="setSet('mode','${a[0]}')">${a[1]}</button>`).join("") +
    `<br><b>Farbe</b><br>` + Object.keys(COL).map(k => `<button class="colb ${s.color == k ? "on" : ""}" style="border-color:${COL[k][0]}" onclick="setSet('color','${k}')"><i style="background:${COL[k][0]}"></i>${COL[k][2]}</button>`).join("") + `</div>`;
}
function sicherung() {
  return `<h2>Sicherung</h2><div class="card"><b>Daten sichern</b><p class="mu">Der Lernstand liegt nur auf diesem Gerät. Text kopieren und z. B. in einer Notiz speichern.</p><textarea id="ex" readonly>${esc(JSON.stringify(S))}</textarea><button class="p" onclick="cp()">Kopieren</button></div>
  <div class="card"><b>Wiederherstellen</b><textarea id="im" placeholder="Gesicherten Text hier einfügen"></textarea><button class="p" onclick="imp()">Wiederherstellen</button><p id="msg"></p></div>`;
}
function cp() { const t = $("#ex"); t.select(); try { navigator.clipboard.writeText(t.value); } catch (e) { try { document.execCommand("copy"); } catch (x) {} } }
function imp() {
  try { const d = JSON.parse($("#im").value); if (!d || typeof d != "object" || !d.st) throw 0; S = Object.assign(defS(), d); S.set = Object.assign(defS().set, S.set || {}); V.w = null; save(); applyTheme(); $("#msg").textContent = "Wiederhergestellt ✅"; }
  catch (e) { $("#msg").textContent = "Das hat nicht geklappt. Ist der ganze Text eingefügt?"; }
}
function eigene() {
  const opts = UN.map(u => `<option value="${u}">${esc(UNAME[u])}</option>`).join("");
  return `<h2>Eigene Begriffe</h2><div class="card"><b>Neuer Begriff</b><select id="nu">${opts}</select><input id="nq" placeholder="Frage / Begriff"><input id="na" placeholder="Antwort (Alternativen mit | trennen)"><button class="p" onclick="addT()">Hinzufügen</button></div>
  <div class="card"><b>Viele auf einmal</b><p class="mu">Eine Zeile pro Begriff: Frage = Antwort</p><textarea id="bulk" placeholder="Hauptstadt von Spanien = Madrid"></textarea><select id="bu">${opts}</select><button class="p" onclick="bulkT()">Importieren</button></div>
  <h3>Meine eigenen Begriffe (${S.mine.length})</h3>` + S.mine.map((t, i) => `<div class="row"><span>${esc(t.q)} – ${esc(t.a)} <span class="mu">· ${esc(UNAME[t.u] || t.u)}</span></span><button onclick="delT(${i})" aria-label="Löschen">🗑</button></div>`).join("");
}
function addT() { const q = $("#nq").value.trim(), a = $("#na").value.trim(); if (!q || !a) return; S.mine.push({ u: $("#nu").value, q, a }); save(); render(); }
function bulkT() { const u = $("#bu").value; $("#bulk").value.split("\n").forEach(l => { const p = l.split(/\s*=\s*/); if (p.length >= 2 && p[0] && p[1]) S.mine.push({ u, q: p[0].trim(), a: p[1].trim() }); }); save(); render(); }
function delT(i) { S.mine.splice(i, 1); V.w = null; save(); render(); }
function einstellungen() { return `<h1>Einstellungen</h1>` + ausseh() + sicherung() + eigene(); }

/* ---------- 7. Lernzeit (zählt nur bei sichtbarer App und Bedienung in den letzten 2 Minuten) ---------- */
let LA = Date.now(), TS = 0;
["click", "keydown", "touchstart", "scroll", "mousemove"].forEach(e => addEventListener(e, () => { LA = Date.now(); }, { passive: true }));
setInterval(() => {
  if (document.visibilityState !== "visible" || Date.now() - LA > 120000) return;
  S.t = S.t || {}; const k = dk(new Date()); S.t[k] = (S.t[k] || 0) + 5;
  if (++TS % 6 == 0) save();
  const el = document.getElementById("tt"); if (el) el.innerHTML = ttxt();
}, 5000);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") save(); });

applyTheme();
try { matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme); } catch (e) {}
render();
