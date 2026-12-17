{
const B = BANK, $ = id => document.getElementById(id);
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const tex = (s, d) => { try { return katex.renderToString(s, { displayMode: !!d, throwOnError: false }); } catch (e) { return "<code>" + esc(s) + "</code>"; } };
const mix = s => s.split("$").map((x, i) => i % 2 ? tex(x) : esc(x)).join("");
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const CHN = Object.fromEntries(B.CH.map(c => [c.id, c.name]));
const SUB = Object.fromEntries(B.SUBJ.map(s => [s.id, s]));
const chOf = sid => B.CH.filter(c => c.sub === sid);

/* 狀態：learned 已學章節、st 各觀念的錯題與最近考試時間、days 各筆記本今天的 8 題、extras 重練、
   hists 各筆記本每日成績、stat 各章答對、cards 重點卡燈號、tr 各觀念踩過的陷阱 {id:{錯因:次數}} */
const KEY = "phys-daily8-v1";
let S = { learned: {}, st: {}, days: {}, extras: {}, hists: {}, stat: {}, cards: {}, tr: {}, exam: null, examX: null, exams: [], exN: 3, exOff: {}, flash: null };
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.st) S = Object.assign(S, o); } catch (e) {}
/* 舊版只有一本（電磁學）：搬進 days/hists */
if (S.day) { S.days.em = S.days.em || S.day; delete S.day; }
if (S.hist) { S.hists.em = (S.hists.em || []).concat(S.hist); delete S.hist; }
if ("extra" in S) delete S.extra;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const isLearned = id => id in S.learned ? S.learned[id] : B.CH.find(c => c.id === id).learned;
const poolOf = sid => B.G.filter(g => B.CH.find(c => c.id === g.ch).sub === sid && isLearned(g.ch));

/* 畫面：#em 每日 8 題、#em-traps 常見陷阱、#em-cards 重點卡、#em-stats 章節與成績；沒有 hash 就是筆記本首頁 */
const TABS = [["quiz", "每日 8 題"], ["traps", "常見陷阱"], ["cards", "重點卡"], ["stats", "章節成績"]];
let V = { sid: null, tab: "quiz" };
function route() {
  const h = location.hash.slice(1);
  if (TOOLS[h]) { V = { sid: null, tab: "quiz", tool: h }; render(); window.scrollTo(0, 0); return; }
  const m = location.hash.slice(1).match(/^([a-z]+)(?:-(traps|cards|stats))?$/);
  V = m && SUB[m[1]] ? { sid: m[1], tab: m[2] || "quiz" } : { sid: null, tab: "quiz" };
  render(); window.scrollTo(0, 0);
}
const go = (sid, tab) => { const h = sid ? (tab && tab !== "quiz" ? `${sid}-${tab}` : sid) : ""; if (location.hash.slice(1) === h) route(); else location.hash = h; };
function render() {
  const s = SUB[V.sid];
  $("home").hidden = !!s || !!V.tool; $("nb").hidden = !s; $("tool").hidden = !V.tool;
  if (V.tool) { toolView(); return; }
  if (!s) { home(); return; }
  document.documentElement.style.setProperty("--c", s.c); document.documentElement.style.setProperty("--cd", s.cd);
  $("nbName").textContent = s.name;
  $("tabs").innerHTML = TABS.map(([k, n]) => `<button data-tab="${k}" aria-pressed="${V.tab === k}">${n}</button>`).join("");
  $("test").hidden = V.tab !== "quiz";
  ["traps", "cards", "stats"].forEach(k => $("p-" + k).hidden = V.tab !== k);
  const pool = poolOf(V.sid); $("sub").textContent = `${chOf(V.sid).length}/${s.plan.length} 章・${pool.length} 個觀念`;
  if (V.tab === "quiz") draw(); else if (V.tab === "traps") traps(); else if (V.tab === "cards") cards(); else stats();
}

/* 首頁：筆記本封面 */
function home() {
  $("books").innerHTML = B.SUBJ.map(s => {
    const have = s.plan.filter(p => CHN[p[0]]), pool = poolOf(s.id), D = S.days[s.id], t = today();
    const done = D && D.d === t ? D.items.filter(x => x.p !== undefined).length : 0, of = D && D.d === t ? D.items.length : Math.min(8, pool.length);
    const weak = pool.filter(g => ((S.st[g.id] || {}).need || 0) > 0).length;
    const status = !have.length ? "講義還沒上傳" : done === of && of ? "今天完成了" : done ? `今天做到 ${done} / ${of}` : "今天還沒做";
    return `<button class="book" data-book="${s.id}" style="--c:${s.c};--cd:${s.cd}">
<span class="cov">${tex(s.cover, 1)}</span>
<span class="bt"><b>${esc(s.name)}</b><span class="chips">${s.plan.map(p => `<i class="${CHN[p[0]] ? "" : "no"}">${esc(p[1].split(" ")[0])}</i>`).join("")}</span></span>
<span class="bs"><span>${status}</span><span>${have.length}/${s.plan.length} 章・${pool.length} 個觀念${weak ? `・錯題 ${weak}` : ""}</span></span></button>`;
  }).join("");
  const w = weekOf(today()), E = S.exam && S.exam.w === w ? S.exam : null, F = S.flash && S.flash.d === today() ? S.flash : null;
  const exS = !E ? "本週還沒考" : !E.done ? `本週考到 ${E.items.filter(x => x.p !== undefined).length} / ${E.items.length}` : `本週 ${E.items.filter(x => x.p === 0).length} / ${E.items.length} 題答對`;
  const nc = B.CARDS.filter(c => isLearned(c.ch)).length, nr = B.CARDS.filter(c => isLearned(c.ch) && lv(c.id) === "r").length;
  const flS = F && F.ids.length ? (F.i >= F.ids.length ? "今天翻完了" : `今天翻到 ${F.i} / ${F.ids.length}`) : "今天還沒翻";
  const card = (t, sub, a, b) => `<button class="tool" data-tool="${t}" style="--c:${TOOLS[t].c};--cd:${TOOLS[t].cd}"><b>${TOOLS[t].name}</b><span>${sub}</span><span class="bs"><span>${a}</span><span>${b}</span></span></button>`;
  $("tools").innerHTML = card("exam", "每個已學章節各出幾題，交卷後一起檢討", exS, `${exChs().length} 章`) + card("flash", "每天把所有重點卡翻一輪，不熟的抽題考", flS, `${nc} 張卡${nr ? `・不熟 ${nr}` : ""}`);
}

/* 每日 8 題 */
function ensureDay(sid) {
  const d = today(), D = S.days[sid];
  if (S.extras[sid] && !S.extras[sid].items.every(it => B.GM[it.id])) S.extras[sid] = null;
  if (D && D.d === d && D.items.every(it => B.GM[it.id])) return;
  S.days[sid] = { d, i: 0, items: B.pick(poolOf(sid), S.st, d + sid) };
  S.extras[sid] = null; save();
}
const cur = sid => S.extras[sid] || S.days[sid];
function draw() {
  const sid = V.sid; ensureDay(sid);
  const D = cur(sid), Day = S.days[sid], it = D.items[D.i], learnedN = chOf(sid).filter(c => isLearned(c.id)).length;
  const done = Day.items.filter(x => x.p !== undefined).length;
  $("sub").textContent = `${Day.d.slice(5).replace("-", "/")}・從 ${learnedN} 個已學章節出題・${S.extras[sid] ? "重練中" : done < Day.items.length ? `今天做到第 ${Math.min(done + 1, Day.items.length)} 題` : "今天已完成"}`;
  if (!D.items.length) { $("test").innerHTML = `<div class="quiz"><p>${chOf(sid).length ? "還沒有勾選已學完的章節。到「章節與成績」勾選後就能出題。" : "這本筆記本的講義還沒上傳，上傳後就會有題目。"}</p></div>`; return; }
  const dots = `<div class="dots" aria-hidden="true">${D.items.map((x, j) => `<i class="${x.p === 0 ? "ok" : x.p !== undefined ? "no" : j === D.i ? "now" : ""}"></i>`).join("")}</div>`;
  if (!it) { finish(D, dots); return; }
  const g = B.GM[it.id], b = B.build(it.id, it.s), ans = it.p !== undefined;
  $("test").innerHTML = `<div class="quiz"><div class="qh"><span>${S.extras[sid] ? "換數字重練" : "每日 8 題"}</span><span>第 ${D.i + 1} / ${D.items.length} 題</span></div>${dots}
<div class="tag"><span class="lamp">${esc(CHN[g.ch])}</span>${it.weak ? `<span class="lamp r">之前錯過・還要連續答對 ${(S.st[it.id] || {}).need || 0} 次</span>` : ""}</div>
<p class="tq">${mix(b.q)}</p>
<div class="opts">${b.ix.map(i => `<button data-pick="${i}" ${ans ? "disabled" : ""} class="${ans ? (i === 0 ? "ok" : i === it.p ? "no" : "") : ""}"><span>${mix(b.o[i][0])}</span>${ans ? (i === 0 ? "<b>正確答案</b>" : i === it.p ? "<b>你選的</b>" : "") : ""}</button>`).join("")}</div>
${ans ? `<div class="why" role="status"><b>${it.p === 0 ? "答對了。再看一次步驟：" : "答錯了，一步一步看："}</b>
${it.p ? `<p class="trap">你選的 ${mix(b.o[it.p][0])}：${mix(b.o[it.p][2])}</p>` : ""}
<ol>${b.w.map(x => `<li>${mix(x)}</li>`).join("")}</ol>${it.p ? `<p class="mute" style="margin-top:8px">重點卡「${esc(cardOf(g).title)}」已標成不熟，這個陷阱也記到「常見陷阱」了。</p>` : ""}</div>
<button id="next" class="main" style="width:100%">${D.i + 1 < D.items.length ? "下一題" : "看結果"}</button>` : ""}</div>`;
}
const cardOf = g => B.CARDS.find(c => c.id === g.card) || { title: g.name };
function finish(D, dots) {
  const sid = V.sid, bad = D.items.filter(x => x.p !== 0), n = D.items.length - bad.length;
  $("test").innerHTML = `<div class="quiz"><div class="qh"><span>${S.extras[sid] ? "重練完成" : "今天的 8 題完成"}</span></div>${dots}
<p class="score">${n} / ${D.items.length}</p>
${bad.length ? `<p>答錯的觀念：</p><ul class="wrong">${bad.map(x => { const g = B.GM[x.id]; return `<li>${esc(g.name)} <span class="mute">（${esc(CHN[g.ch])}）</span></li>`; }).join("")}</ul>
<p class="mute" style="margin-bottom:14px">這些觀念要在之後連續答對 2 次才會移出錯題，同一天只算一次。</p>` : `<p style="margin-bottom:14px">全部答對。</p>`}
<div class="row">${bad.length ? `<button id="redoBad" class="main">換數字重練錯的 ${bad.length} 題</button>` : ""}<button id="redoAll">整份換數字再做一次</button>${S.extras[sid] ? `<button id="back">回到今天的結果</button>` : ""}</div></div>`;
}
function answer(p) {
  const sid = V.sid, D = cur(sid), it = D.items[D.i], g = B.GM[it.id], ok = p === 0, d = today();
  it.p = p;
  B.record(S.st, it.id, ok, d, Date.now());
  if (!ok) {
    S.cards[g.card] = { v: "r", t: Date.now() };
    const why = B.build(it.id, it.s).o[p][2], t = S.tr[it.id] || (S.tr[it.id] = {}); t[why] = (t[why] || 0) + 1;
  }
  if (!S.extras[sid]) {
    const s = S.stat[g.ch] || (S.stat[g.ch] = { n: 0, ok: 0 }); s.n++; if (ok) s.ok++;
    if (D.items.every(x => x.p !== undefined)) { const h = (S.hists[sid] || []).filter(x => x.d !== D.d); h.push({ d: D.d, n: D.items.filter(x => x.p === 0).length, of: D.items.length }); S.hists[sid] = h.slice(-90); }
  }
  save(); draw();
  const nx = $("next"); if (nx) nx.focus({ preventScroll: true });
}
const redo = (sid, ids) => { S.extras[sid] = { d: today(), i: 0, items: ids.map(id => ({ id, s: Math.floor(Math.random() * 2 ** 31), weak: ((S.st[id] || {}).need || 0) > 0 })) }; save(); go(sid, "quiz"); };

/* 常見陷阱：每個觀念的錯誤選項各對應一種錯誤想法；從題目裡收集，並標出自己踩過幾次 */
const TC = {};
function trapsOfT(g) {
  if (TC[g.id]) return TC[g.id];
  const m = new Map();
  for (let s = 1; s <= 30; s++) { try { B.build(g.id, s * 7777).o.slice(1).forEach(o => m.set(o[2], (m.get(o[2]) || 0) + 1)); } catch (e) {} }
  return TC[g.id] = [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(x => x[0]);
}
let onlyMine = false;
function traps() {
  const sid = V.sid, chs = chOf(sid), hit = id => Object.values(S.tr[id] || {}).reduce((a, b) => a + b, 0);
  const top = [];
  B.G.filter(g => chs.some(c => c.id === g.ch)).forEach(g => Object.entries(S.tr[g.id] || {}).forEach(([w, n]) => top.push({ g, w, n })));
  top.sort((a, b) => b.n - a.n);
  const btn = g => `<button class="mini" data-redo="${g.id}">換數字練這題</button>`;
  $("p-traps").innerHTML = `<div class="top" style="margin-bottom:6px"><h2>常見陷阱</h2><div class="row"><button data-tf="0" aria-pressed="${!onlyMine}">全部</button><button data-tf="1" aria-pressed="${onlyMine}">只看我踩過的</button></div></div>
<p class="mute">每道題的錯誤選項都對應一種常見的錯誤想法，這裡依章節整理。答錯時你選的那個陷阱會被記下來。</p>
${top.length ? `<h3>我最常踩的陷阱</h3><ol class="tops">${top.slice(0, 5).map(x => `<li><div><b>${mix(x.w)}</b><span class="mute">${esc(x.g.name)}・${esc(CHN[x.g.ch])}</span></div><span class="lamp r">${x.n} 次</span>${btn(x.g)}</li>`).join("")}</ol>` : ""}
${chs.map(c => {
    const gs = B.G.filter(g => g.ch === c.id && (!onlyMine || hit(g.id)));
    return gs.length ? `<h3>${esc(c.name)}</h3><div class="grid">${gs.map(g => { const my = S.tr[g.id] || {};
      return `<article class="tcard"><div class="th"><b>${esc(g.name)}</b>${hit(g.id) ? `<span class="lamp r">踩過 ${hit(g.id)} 次</span>` : ""}</div>
<ul>${trapsOfT(g).map(w => `<li class="${my[w] ? "hit" : ""}">${mix(w)}${my[w] ? ` <b>（你踩過 ${my[w]} 次）</b>` : ""}</li>`).join("")}</ul>${btn(g)}</article>`; }).join("")}</div>` : "";
  }).join("") || `<p class="mute" style="margin-top:12px">${onlyMine ? "還沒有踩過的陷阱。答錯的題目會記在這裡。" : "這本筆記本還沒有章節。"}</p>`}`;
}

/* 重點卡 */
let onlyRed = false;
const NAME = { r: "不熟", y: "普通", g: "熟" }, lv = id => (S.cards[id] || {}).v;
const lamp = id => `<span class="lamp ${lv(id) || ""}">${NAME[lv(id)] || "未標記"}</span>`;
const open = new Set();
function cards() {
  const out = chOf(V.sid).filter(c => isLearned(c.id)).map(c => {
    const cs = B.CARDS.filter(x => x.ch === c.id && (!onlyRed || lv(x.id) === "r"));
    return cs.length ? `<h3>${esc(c.name)}</h3><div class="grid">${cs.map(x => { const o = open.has(x.id);
      return `<article class="card"><button class="q" data-open="${x.id}" aria-expanded="${o}"><span>${mix(x.title)}</span>${lamp(x.id)}</button>
<div class="a" ${o ? "" : "hidden"}><div class="f">${tex(x.tex, 1)}</div><ul>${x.pts.map(p => `<li>${mix(p)}</li>`).join("")}</ul>
<div class="rate">${["r", "y", "g"].map(k => `<button class="${k}" data-rate="${x.id}" data-v="${k}" aria-pressed="${lv(x.id) === k}">${NAME[k]}</button>`).join("")}</div></div></article>`; }).join("")}</div>` : "";
  }).join("");
  $("p-cards").innerHTML = `<div class="top" style="margin-bottom:6px"><h2>重點卡</h2><div class="row"><button data-cf="0" aria-pressed="${!onlyRed}">全部</button><button data-cf="1" aria-pressed="${onlyRed}">只看不熟</button></div></div>
<p class="mute">答錯的題目會把對應的卡片標成「不熟」。</p>${out || `<p class="mute" style="margin-top:12px">${onlyRed ? "目前沒有不熟的卡片。" : "還沒有已學完的章節。"}</p>`}`;
}

/* 章節與成績 */
function stats() {
  const s = SUB[V.sid], h = (S.hists[V.sid] || []).slice(-14);
  $("p-stats").innerHTML = `<h2>章節</h2><p class="mute">勾選「已學完」的章節才會出題。今天的題目已經固定，新勾的章節明天開始出現。</p>
<div class="chs">${s.plan.map(([id, nm]) => {
    const c = B.CH.find(x => x.id === id);
    if (!c) return `<div class="ch off"><div><b>${esc(nm)}</b> <small>講義待上傳</small></div></div>`;
    const on = isLearned(id), st = S.stat[id], n = B.G.filter(g => g.ch === id).length, pc = st && st.n ? Math.round(st.ok / st.n * 100) : null;
    return `<div class="ch ${on ? "" : "off"}"><div><b>${esc(c.name)}</b> <small>${n} 個出題模板</small></div>
<button data-learn="${id}" aria-pressed="${on}">${on ? "已學完" : "還沒學"}</button>
<div class="acc"><span><i style="width:${pc || 0}%"></i></span><span>${pc === null ? "還沒做過" : `答對率 ${pc}%（${st.ok}/${st.n}）`}</span></div></div>`;
  }).join("")}</div>
<h2 style="margin-top:36px">每日成績</h2>${h.length ? `<p class="mute">最近 ${h.length} 天，平均 ${(h.reduce((a, x) => a + x.n, 0) / h.length).toFixed(1)} 題答對。</p>
<div class="days">${h.map(x => `<div><span>${x.n}</span><i style="height:${x.n / x.of * 85}%"></i></div>`).join("")}</div>
<div class="dl">${h.map(x => `<span>${+x.d.slice(5, 7)}/${+x.d.slice(8)}</span>`).join("")}</div>` : `<p class="mute">做完第一天的 8 題後，成績會記在這裡。</p>`}`;
}

/* ===== 全科複習：每週模擬考、重點卡快速翻閱（#exam、#flash） ===== */
const TOOLS = { exam: { name: "每週模擬考", c: "#9be7c4", cd: "#123a2a" }, flash: { name: "重點卡快速翻閱", c: "#a7c7ff", cd: "#14264a" } };
const ymd = x => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
/* 這週的星期一 */
const weekOf = d => { const x = new Date(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return ymd(x); };
const md = d => `${+d.slice(5, 7)}/${+d.slice(8, 10)}`;
const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const subOfCh = id => SUB[B.CH.find(c => c.id === id).sub];
const learnedOf = s => s.plan.map(p => p[0]).filter(id => CHN[id] && isLearned(id));
const exChs = () => B.SUBJ.filter(s => !S.exOff[s.id]).flatMap(learnedOf);
const curE = () => S.examX || (S.exam && S.exam.w === weekOf(today()) ? S.exam : null);
/* 計時：兩次操作之間最多算 5 分鐘（中途離開不會一直算下去） */
const tick = E => { const now = Date.now(); E.sec += Math.min(now - (E.last || now), 3e5) / 1000; E.last = now; };
const rnd = () => Math.floor(Math.random() * 2 ** 31);
const goT = t => { if (location.hash.slice(1) === t) route(); else location.hash = t; };
let sure = false, showAll = false;

function toolView() {
  const t = TOOLS[V.tool];
  document.documentElement.style.setProperty("--c", t.c); document.documentElement.style.setProperty("--cd", t.cd);
  $("tName").textContent = t.name;
  if (V.tool === "exam") exView(); else flView();
}

/* 每週模擬考 */
function exView() {
  const w = weekOf(today()), E = curE();
  if (!E) { exIntro(w); return; }
  $("tSub").textContent = E.practice ? "練習卷・不計入每週成績" : `本週（${md(w)} 起）的模擬考`;
  if (!E.done) exRun(E); else exResult(E);
}
function exIntro(w) {
  const chs = exChs(), n = chs.reduce((a, c) => a + Math.min(S.exN, B.G.filter(g => g.ch === c).length), 0);
  $("tSub").textContent = `本週（${md(w)} 起）還沒考`;
  $("tBody").innerHTML = `<div class="quiz"><h2>開始前設定</h2>
<p class="mute">平日在各筆記本做每日 8 題，每週考一次全範圍。作答時不會公布答案，交卷後一起檢討；答錯的觀念一樣會加入錯題，重點卡也會標成不熟。</p>
<h3>範圍</h3><div class="chs">${B.SUBJ.map(s => { const ids = learnedOf(s), on = !S.exOff[s.id];
    return `<div class="ch ${on && ids.length ? "" : "off"}"><div><b>${esc(s.name)}</b> <small>${ids.length ? ids.map(id => esc(CHN[id].split(" ")[0])).join("、") : "還沒有已學完的章節"}</small></div><button data-exsub="${s.id}" aria-pressed="${on && !!ids.length}" ${ids.length ? "" : "disabled"}>${on ? "要考" : "不考"}</button></div>`; }).join("")}</div>
<h3>每章題數</h3><div class="row">${[2, 3, 4, 5].map(k => `<button data-exn="${k}" aria-pressed="${S.exN === k}">${k} 題</button>`).join("")}</div>
<p style="margin:18px 0 14px;font-weight:700">共 ${chs.length} 章、${n} 題・建議 ${n * 3} 分鐘內寫完</p>
<button id="exStart" class="main" style="width:100%" ${n ? "" : "disabled"}>開始考試</button></div>`;
  $("tMore").innerHTML = exHist();
}
function exRun(E) {
  const it = E.items[E.i], g = B.GM[it.id], b = B.build(it.id, it.s), left = E.items.filter(x => x.p === undefined).length;
  $("tBody").innerHTML = `<div class="quiz"><div class="qh"><span>${E.practice ? "練習卷" : "模擬考"}・第 ${E.i + 1} / ${E.items.length} 題</span><span id="clock" aria-label="已用時間">${clock(E.sec)}</span></div>
<div class="qnav">${E.items.map((x, j) => `<button data-exgo="${j}" class="${x.p !== undefined ? "done" : ""}" aria-current="${j === E.i}" aria-label="第 ${j + 1} 題${x.p !== undefined ? "，已作答" : ""}">${j + 1}</button>`).join("")}</div>
<div class="tag"><span class="lamp">${esc(subOfCh(g.ch).name)}・${esc(CHN[g.ch])}</span></div>
<p class="tq">${mix(b.q)}</p>
<div class="opts">${b.ix.map((i, j) => `<button data-exp="${i}" aria-pressed="${it.p === i}"><span>${"ABCD"[j]}.&nbsp; ${mix(b.o[i][0])}</span></button>`).join("")}</div>
<div class="row" style="margin-top:16px"><button id="exPrev" ${E.i ? "" : "disabled"}>上一題</button><button id="exNext" class="main" ${E.i + 1 < E.items.length ? "" : "disabled"}>下一題</button></div>
<div class="subm">${sure && left ? `<p class="trap" style="margin:0 0 10px">還有 ${left} 題沒作答，沒作答的算錯。確定要交卷嗎？</p>` : ""}
<div class="row"><button id="exSubmit" class="${left && !sure ? "" : "main"}">${sure && left ? "確定交卷" : left ? `交卷（還有 ${left} 題沒作答）` : "交卷"}</button>${E.practice ? `<button id="exQuit">放棄練習卷</button>` : ""}</div></div></div>`;
  $("tMore").innerHTML = "";
}
function exResult(E) {
  const per = {}; E.items.forEach(x => { const p = per[x.ch] || (per[x.ch] = [0, 0]); p[1]++; if (x.p === 0) p[0]++; });
  const all = E.items.map((x, j) => [x, j]), bad = all.filter(([x]) => x.p !== 0), n = all.length - bad.length, show = showAll ? all : bad;
  $("tBody").innerHTML = `<div class="quiz"><div class="qh"><span>${E.practice ? "練習卷" : "模擬考"}・已交卷</span><span>用時 ${clock(E.sec)}</span></div>
<p class="score">${n} / ${all.length}</p><p style="font-weight:700;margin-bottom:14px">答對 ${Math.round(n / all.length * 100)}%</p>
<div class="chs">${Object.entries(per).map(([ch, [o, t]]) => `<div class="ch"><div><b>${esc(CHN[ch])}</b> <small>${esc(subOfCh(ch).name)}</small></div><span style="font-weight:700;font-variant-numeric:tabular-nums">${o} / ${t}</span><div class="acc"><span><i style="width:${o / t * 100}%"></i></span></div></div>`).join("")}</div>
<div class="row" style="margin-top:18px">${bad.length ? `<button id="exRedo" class="main">換數字重練錯的 ${bad.length} 題</button>` : ""}<button id="exAgain">再考一份練習卷（不計成績）</button>${E.practice ? `<button id="exBack">回到本週模擬考</button>` : ""}</div></div>`;
  $("tMore").innerHTML = `<div class="top" style="margin-bottom:6px"><h2>檢討</h2><div class="row"><button data-exall="0" aria-pressed="${!showAll}">只看答錯</button><button data-exall="1" aria-pressed="${showAll}">全部題目</button></div></div>
${show.length ? show.map(([x, j]) => { const b = B.build(x.id, x.s), g = B.GM[x.id];
    return `<article class="rev ${x.p === 0 ? "" : "bad"}"><div class="tag"><b>第 ${j + 1} 題</b><span class="lamp ${x.p === 0 ? "g" : "r"}">${x.p === 0 ? "答對" : x.p === undefined ? "沒作答" : "答錯"}</span><span class="lamp">${esc(CHN[g.ch])}・${esc(g.name)}</span></div>
<p class="tq">${mix(b.q)}</p>${x.p ? `<p class="trap">你選的 ${mix(b.o[x.p][0])}：${mix(b.o[x.p][2])}</p>` : ""}
<p style="margin:8px 0"><b>正確答案：</b>${mix(b.o[0][0])}</p><ol>${b.w.map(s => `<li>${mix(s)}</li>`).join("")}</ol></article>`; }).join("") : `<p class="mute">全部答對，沒有要檢討的題目。</p>`}
${E.practice ? "" : exHist()}`;
}
function exHist() {
  const h = S.exams.slice(-12);
  return `<h2 style="margin-top:36px">每週成績</h2>${h.length ? `<p class="mute">最近 ${h.length} 次，平均答對 ${Math.round(h.reduce((a, x) => a + x.n / x.of, 0) / h.length * 100)}%（長條上的數字是百分比）。</p>
<div class="days">${h.map(x => `<div><span>${Math.round(x.n / x.of * 100)}</span><i style="height:${x.n / x.of * 85}%"></i></div>`).join("")}</div>
<div class="dl">${h.map(x => `<span>${md(x.w)}</span>`).join("")}</div>` : `<p class="mute">考完第一次後，每週成績會記在這裡。</p>`}`;
}
function exStart() { const w = weekOf(today()); S.exam = { w, items: B.exam(exChs(), S.st, w, S.exN), i: 0, sec: 0, last: Date.now(), done: false }; sure = false; save(); exView(); window.scrollTo(0, 0); }
function exPractice(items) { S.examX = { w: weekOf(today()), practice: true, items, i: 0, sec: 0, last: Date.now(), done: false }; sure = false; showAll = false; save(); goT("exam"); window.scrollTo(0, 0); }
function exSubmit() {
  const E = curE(), left = E.items.filter(x => x.p === undefined).length;
  if (left && !sure) { sure = true; exView(); return; }
  sure = false; showAll = false; tick(E); E.done = true;
  const d = today(), now = Date.now();
  E.items.forEach(x => {
    const g = B.GM[x.id], ok = x.p === 0; B.record(S.st, x.id, ok, d, now);
    if (!ok) { S.cards[g.card] = { v: "r", t: now }; if (x.p) { const why = B.build(x.id, x.s).o[x.p][2], t = S.tr[x.id] || (S.tr[x.id] = {}); t[why] = (t[why] || 0) + 1; } }
    if (!E.practice) { const s = S.stat[g.ch] || (S.stat[g.ch] = { n: 0, ok: 0 }); s.n++; if (ok) s.ok++; }
  });
  if (!E.practice) S.exams = S.exams.filter(x => x.w !== E.w).concat({ w: E.w, d, n: E.items.filter(x => x.p === 0).length, of: E.items.length, sec: Math.round(E.sec) }).slice(-52);
  save(); exView(); window.scrollTo(0, 0);
}
setInterval(() => { const c = $("clock"), E = curE(); if (c && E && !E.done) c.textContent = clock(E.sec + Math.min(Date.now() - E.last, 3e5) / 1000); }, 1000);

/* 重點卡快速翻閱：先翻不熟、再翻沒標記、普通、熟；同一級先翻最久沒看的 */
const RANK = { r: 0, y: 2, g: 3 };
function flDeck() {
  const f = S.flash || {}, sub = f.sub && (f.sub === "all" || SUB[f.sub]) ? f.sub : "all", red = !!f.red;
  const chs = B.SUBJ.filter(s => sub === "all" || s.id === sub).flatMap(learnedOf);
  let cs = B.CARDS.filter(c => chs.includes(c.ch));
  if (red) cs = cs.filter(c => lv(c.id) === "r");
  const rk = c => RANK[lv(c.id)] ?? 1, tm = c => (S.cards[c.id] || {}).t || 0;
  cs.sort((a, b) => rk(a) - rk(b) || tm(a) - tm(b) || chs.indexOf(a.ch) - chs.indexOf(b.ch));
  S.flash = { d: today(), sub, red, ids: cs.map(c => c.id), i: 0, flip: false, res: {} }; save();
}
function flView() {
  if (!S.flash || S.flash.d !== today() || !S.flash.ids.every(id => B.CARDS.some(c => c.id === id))) flDeck();
  const F = S.flash, N = F.ids.length, c = B.CARDS.find(x => x.id === F.ids[F.i]);
  const filt = `<div class="row" style="margin-bottom:14px">${[["all", "全部"], ...B.SUBJ.map(s => [s.id, s.name])].map(([k, n]) => `<button data-fsub="${k}" aria-pressed="${F.sub === k}">${esc(n)}</button>`).join("")}<button data-fred="1" aria-pressed="${F.red}">只翻不熟</button></div>`;
  $("tMore").innerHTML = `<p class="note">每天把已學章節的重點卡翻一輪：先看標題，自己在心裡講出公式、使用時機和陷阱，再翻面對答案並標記熟不熟。不熟的卡片排在最前面。</p>`;
  if (!N) { $("tSub").textContent = "沒有卡片"; $("tBody").innerHTML = filt + `<div class="quiz"><p>${F.red ? "目前沒有不熟的卡片。" : "這個範圍還沒有已學完的章節。"}</p></div>`; return; }
  if (!c) {
    const res = Object.values(F.res), k = v => res.filter(x => x === v).length, red = F.ids.filter(id => lv(id) === "r"), skip = N - res.length;
    $("tSub").textContent = `今天翻完了 ${N} 張`;
    $("tBody").innerHTML = filt + `<div class="quiz"><div class="qh"><span>今天翻完一輪了</span></div><p class="score">${N} 張</p>
<p style="font-weight:700">熟 ${k("g")}・普通 ${k("y")}・不熟 ${k("r")}${skip ? `・跳過 ${skip}` : ""}</p>
<div class="row" style="margin-top:16px">${red.length ? `<button id="fQuiz" class="main">不熟的 ${red.length} 張卡，抽題考一下</button>` : ""}<button id="fRestart">再翻一輪</button></div></div>`;
    return;
  }
  $("tSub").textContent = `今天翻到第 ${F.i + 1} / ${N} 張`;
  $("tBody").innerHTML = filt + `<div class="quiz fc"><div class="qh"><span>第 ${F.i + 1} / ${N} 張</span>${lamp(c.id)}</div>
<div class="prog" aria-hidden="true"><i style="width:${F.i / N * 100}%"></i></div>
<span class="lamp">${esc(subOfCh(c.ch).name)}・${esc(CHN[c.ch])}</span>
<h2 class="fct">${mix(c.title)}</h2>
${F.flip ? `<div class="f">${tex(c.tex, 1)}</div><ul>${c.pts.map(p => `<li>${mix(p)}</li>`).join("")}</ul><p style="font-weight:700;margin-bottom:8px">這張卡你熟嗎？</p>
<div class="rate">${["r", "y", "g"].map(k => `<button class="${k}" data-frate="${k}">${NAME[k]}</button>`).join("")}</div>`
    : `<p class="mute" style="margin-bottom:14px">先在心裡講一遍：公式是什麼、什麼時候用、有什麼陷阱。</p><button id="fFlip" class="main" style="width:100%;min-height:56px">翻面</button>`}
<div class="row" style="margin-top:12px"><button id="fPrev" ${F.i ? "" : "disabled"}>上一張</button><button id="fSkip">跳過</button></div></div>`;
}
/* 不熟的卡片：每張抽一個對應的模板出題（最多 20 題） */
function flQuiz() {
  const items = [];
  S.flash.ids.filter(id => lv(id) === "r").forEach(id => { const gs = B.G.filter(g => g.card === id && isLearned(g.ch)); if (gs.length) { const g = gs[Math.floor(Math.random() * gs.length)]; items.push({ id: g.id, s: rnd(), ch: g.ch }); } });
  if (items.length) exPractice(items.slice(0, 20));
}

function toolClick(b) {
  const d = b.dataset, E = curE(), F = S.flash;
  if (b.id === "exStart") exStart();
  else if (d.exsub) { S.exOff[d.exsub] = !S.exOff[d.exsub]; save(); exView(); }
  else if (d.exn) { S.exN = +d.exn; save(); exView(); }
  else if (d.exp !== undefined) { E.items[E.i].p = +d.exp; tick(E); sure = false; save(); exView(); }
  else if (d.exgo !== undefined) { tick(E); E.i = +d.exgo; save(); exView(); }
  else if (b.id === "exPrev" || b.id === "exNext") { tick(E); E.i += b.id === "exNext" ? 1 : -1; save(); exView(); $("tBody").scrollIntoView({ block: "nearest" }); }
  else if (b.id === "exSubmit") exSubmit();
  else if (b.id === "exQuit" || b.id === "exBack") { S.examX = null; sure = false; save(); exView(); }
  else if (b.id === "exRedo") exPractice(E.items.filter(x => x.p !== 0).map(x => ({ id: x.id, ch: x.ch, s: rnd() })));
  else if (b.id === "exAgain") exPractice(B.exam(exChs(), S.st, "x" + Date.now(), S.exN));
  else if (d.exall !== undefined) { showAll = d.exall === "1"; exView(); }
  else if (d.fsub) { F.sub = d.fsub; flDeck(); flView(); }
  else if (d.fred) { F.red = !F.red; flDeck(); flView(); }
  else if (b.id === "fFlip") { F.flip = true; save(); flView(); }
  else if (d.frate) { const id = F.ids[F.i]; S.cards[id] = { v: d.frate, t: Date.now() }; F.res[id] = d.frate; F.i++; F.flip = false; save(); flView(); $("tBody").scrollIntoView({ block: "nearest" }); }
  else if (b.id === "fPrev") { F.i--; F.flip = false; save(); flView(); }
  else if (b.id === "fSkip") { F.i++; F.flip = false; save(); flView(); }
  else if (b.id === "fRestart") { flDeck(); flView(); }
  else if (b.id === "fQuiz") flQuiz();
  else return false;
  return true;
}

document.body.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const sid = V.sid, d = b.dataset;
  if (V.tool && toolClick(b)) return;
  if (d.book) go(d.book);
  else if (d.tool) goT(d.tool);
  else if (b.id === "home-btn" || b.id === "tool-home") go(null);
  else if (d.tab) go(sid, d.tab);
  else if (d.pick !== undefined) answer(+d.pick);
  else if (b.id === "next") { cur(sid).i++; save(); draw(); $("test").scrollIntoView({ block: "nearest" }); }
  else if (b.id === "redoBad") redo(sid, cur(sid).items.filter(x => x.p !== 0).map(x => x.id));
  else if (b.id === "redoAll") redo(sid, cur(sid).items.map(x => x.id));
  else if (b.id === "back") { S.extras[sid] = null; save(); draw(); }
  else if (d.redo) redo(sid, [d.redo]);
  else if (d.tf !== undefined) { onlyMine = d.tf === "1"; traps(); }
  else if (d.cf !== undefined) { onlyRed = d.cf === "1"; cards(); }
  else if (d.open) { open.has(d.open) ? open.delete(d.open) : open.add(d.open); cards(); }
  else if (d.rate) { S.cards[d.rate] = { v: d.v, t: Date.now() }; save(); cards(); }
  else if (d.learn) { S.learned[d.learn] = !isLearned(d.learn); save(); stats(); }
});
window.addEventListener("hashchange", route);
save(); route();
}
