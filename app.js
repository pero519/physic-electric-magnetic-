{
const B = BANK, $ = id => document.getElementById(id);
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const tex = (s, d) => { try { return katex.renderToString(s, { displayMode: !!d, throwOnError: false }); } catch (e) { return "<code>" + esc(s) + "</code>"; } };
const mix = s => s.split("$").map((x, i) => i % 2 ? tex(x) : esc(x)).join("");
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const CHN = Object.fromEntries(B.CH.map(c => [c.id, c.name]));

/* 狀態：learned 已學章節、st 各觀念的錯題與最近考試時間、day 今天的 8 題、extra 重練、hist 每日成績、stat 各章答對、cards 重點卡燈號 */
const KEY = "phys-daily8-v1";
let S = { learned: {}, st: {}, day: null, extra: null, hist: [], stat: {}, cards: {} };
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.st) S = Object.assign(S, o); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const isLearned = id => id in S.learned ? S.learned[id] : B.CH.find(c => c.id === id).learned;

function ensureDay() {
  const d = today();
  /* 換了章節檔、舊題目已不存在時，重新出題 */
  if (S.extra && !S.extra.items.every(it => B.GM[it.id])) S.extra = null;
  if (S.day && S.day.d === d && S.day.items.every(it => B.GM[it.id])) return;
  const pool = B.G.filter(g => isLearned(g.ch));
  S.day = { d, i: 0, items: B.pick(pool, S.st, d) };
  S.extra = null; save();
}
const cur = () => S.extra || S.day;

/* 題目畫面 */
function draw() {
  ensureDay();
  const D = cur(), it = D.items[D.i];
  $("sub").textContent = `${S.day.d.slice(5).replace("-", "/")}・從 ${B.CH.filter(c => isLearned(c.id)).length} 個已學章節出題，同一天題目固定，中途關掉可以接著做。`;
  const done = S.day.items.filter(x => x.p !== undefined).length;
  $("streak").textContent = S.extra ? "重練中" : done < S.day.items.length ? `今天做到第 ${Math.min(done + 1, S.day.items.length)} 題` : "今天已完成";
  if (!D.items.length) { $("test").innerHTML = `<p>還沒有勾選已學完的章節。到下方「章節」勾選後就能出題。</p>`; return; }
  const dots = `<div class="dots" aria-hidden="true">${D.items.map((x, j) => `<i class="${x.p === 0 ? "ok" : x.p !== undefined ? "no" : j === D.i ? "now" : ""}"></i>`).join("")}</div>`;
  if (!it) { finish(D, dots); return; }
  const g = B.GM[it.id], b = B.build(it.id, it.s), ans = it.p !== undefined;
  $("test").innerHTML = `<div class="qh"><span>${S.extra ? "換數字重練" : "每日 8 題"}</span><span>第 ${D.i + 1} / ${D.items.length} 題</span></div>${dots}
<div class="tag"><span class="lamp">${esc(CHN[g.ch])}</span>${it.weak ? `<span class="lamp r">之前錯過・還要連續答對 ${(S.st[it.id] || {}).need || 0} 次</span>` : ""}</div>
<p class="tq">${mix(b.q)}</p>
<div class="opts">${b.ix.map(i => `<button data-pick="${i}" ${ans ? "disabled" : ""} class="${ans ? (i === 0 ? "ok" : i === it.p ? "no" : "") : ""}"><span>${mix(b.o[i][0])}</span>${ans ? (i === 0 ? "<b>正確答案</b>" : i === it.p ? "<b>你選的</b>" : "") : ""}</button>`).join("")}</div>
${ans ? `<div class="why" role="status"><b>${it.p === 0 ? "答對了。再看一次步驟：" : "答錯了，一步一步看："}</b>
${it.p ? `<p class="trap">你選的 ${mix(b.o[it.p][0])}：${mix(b.o[it.p][2])}</p>` : ""}
<ol>${b.w.map(x => `<li>${mix(x)}</li>`).join("")}</ol>${it.p ? `<p class="mute" style="margin-top:8px">重點卡「${esc(cardOf(g).title)}」已標成不熟。</p>` : ""}</div>
<button id="next" class="main" style="width:100%">${D.i + 1 < D.items.length ? "下一題" : "看結果"}</button>` : ""}`;
}
const cardOf = g => B.CARDS.find(c => c.id === g.card) || { title: g.name };

function finish(D, dots) {
  const bad = D.items.filter(x => x.p !== 0), n = D.items.length - bad.length;
  $("test").innerHTML = `<div class="qh"><span>${S.extra ? "重練完成" : "今天的 8 題完成"}</span></div>${dots}
<p class="score">${n} / ${D.items.length}</p>
${bad.length ? `<p>答錯的觀念：</p><ul class="wrong">${bad.map(x => { const g = B.GM[x.id]; return `<li>${esc(g.name)} <span class="mute">（${esc(CHN[g.ch])}）</span></li>`; }).join("")}</ul>
<p class="mute" style="margin-bottom:14px">這些觀念要在之後連續答對 2 次才會移出錯題，同一天只算一次。</p>` : `<p style="margin-bottom:14px">全部答對。</p>`}
<div class="row">${bad.length ? `<button id="redoBad" class="main">換數字重練錯的 ${bad.length} 題</button>` : ""}<button id="redoAll">整份換數字再做一次</button>${S.extra ? `<button id="back">回到今天的結果</button>` : ""}</div>`;
}

function answer(p) {
  const D = cur(), it = D.items[D.i], g = B.GM[it.id], ok = p === 0, d = today();
  it.p = p;
  B.record(S.st, it.id, ok, d, Date.now());
  if (!ok) S.cards[g.card] = { v: "r", t: Date.now() };
  if (!S.extra) {
    const s = S.stat[g.ch] || (S.stat[g.ch] = { n: 0, ok: 0 }); s.n++; if (ok) s.ok++;
    if (D.items.every(x => x.p !== undefined)) { S.hist = S.hist.filter(h => h.d !== D.d); S.hist.push({ d: D.d, n: D.items.filter(x => x.p === 0).length, of: D.items.length }); S.hist = S.hist.slice(-90); }
  }
  save(); draw(); side();
  const nx = $("next"); if (nx) nx.focus({ preventScroll: true });
}
const redo = list => { S.extra = { d: today(), i: 0, items: list.map(x => ({ id: x.id, s: Math.floor(Math.random() * 2 ** 31), weak: ((S.st[x.id] || {}).need || 0) > 0 })) }; save(); draw(); $("test").scrollIntoView({ block: "start" }); };

$("test").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.pick !== undefined) answer(+b.dataset.pick);
  else if (b.id === "next") { cur().i++; save(); draw(); $("test").scrollIntoView({ block: "nearest" }); }
  else if (b.id === "redoBad") redo(cur().items.filter(x => x.p !== 0));
  else if (b.id === "redoAll") redo(cur().items);
  else if (b.id === "back") { S.extra = null; save(); draw(); }
});

/* 章節、成績、重點卡 */
let onlyRed = false;
const NAME = { r: "不熟", y: "普通", g: "熟" }, lv = id => (S.cards[id] || {}).v;
const lamp = id => `<span class="lamp ${lv(id) || ""}">${NAME[lv(id)] || "未標記"}</span>`;
const open = new Set();
function side() {
  $("chs").innerHTML = B.CH.map(c => {
    const on = isLearned(c.id), s = S.stat[c.id], n = B.G.filter(g => g.ch === c.id).length, pc = s && s.n ? Math.round(s.ok / s.n * 100) : null;
    return `<div class="ch ${on ? "" : "off"}"><div><b>${esc(c.name)}</b> <small>${esc(c.when)}・${n} 個出題模板</small></div>
<button data-learn="${c.id}" aria-pressed="${on}">${on ? "已學完" : "還沒學"}</button>
<div class="acc"><span><i style="width:${pc || 0}%"></i></span><span>${pc === null ? "還沒做過" : `答對率 ${pc}%（${s.ok}/${s.n}）`}</span></div></div>`;
  }).join("");
  const h = S.hist.slice(-14);
  $("hist").innerHTML = h.length ? `<p class="mute">最近 ${h.length} 天，平均 ${(h.reduce((a, x) => a + x.n, 0) / h.length).toFixed(1)} 題答對。</p>
<div class="days">${h.map(x => `<div><span>${x.n}</span><i style="height:${x.n / x.of * 85}%"></i></div>`).join("")}</div>
<div class="dl">${h.map(x => `<span>${+x.d.slice(5, 7)}/${+x.d.slice(8)}</span>`).join("")}</div>` : `<p class="mute">做完第一天的 8 題後，成績會記在這裡。</p>`;
  const out = B.CH.filter(c => isLearned(c.id)).map(c => {
    const cs = B.CARDS.filter(x => x.ch === c.id && (!onlyRed || lv(x.id) === "r"));
    return cs.length ? `<h3>${esc(c.name)}</h3><div class="grid">${cs.map(x => { const o = open.has(x.id);
      return `<article class="card"><button class="q" data-open="${x.id}" aria-expanded="${o}"><span>${mix(x.title)}</span>${lamp(x.id)}</button>
<div class="a" ${o ? "" : "hidden"}><div class="f">${tex(x.tex, 1)}</div><ul>${x.pts.map(p => `<li>${mix(p)}</li>`).join("")}</ul>
<div class="rate">${["r", "y", "g"].map(k => `<button class="${k}" data-rate="${x.id}" data-v="${k}" aria-pressed="${lv(x.id) === k}">${NAME[k]}</button>`).join("")}</div></div></article>`; }).join("")}</div>` : "";
  }).join("");
  $("cards").innerHTML = out || `<p class="mute" style="margin-top:12px">${onlyRed ? "目前沒有不熟的卡片。" : "還沒有已學完的章節。"}</p>`;
}
document.querySelector("main").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.learn) { const id = b.dataset.learn; S.learned[id] = !isLearned(id); save(); side(); draw(); }
  else if (b.dataset.open) { const id = b.dataset.open; open.has(id) ? open.delete(id) : open.add(id); side(); }
  else if (b.dataset.rate) { S.cards[b.dataset.rate] = { v: b.dataset.v, t: Date.now() }; save(); side(); }
  else if (b.id === "fAll" || b.id === "fRed") { onlyRed = b.id === "fRed"; $("fAll").setAttribute("aria-pressed", !onlyRed); $("fRed").setAttribute("aria-pressed", onlyRed); side(); }
});
draw(); side();
}
