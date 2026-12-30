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
let S = { zk: null, zkReal: {}, learned: {}, st: {}, days: {}, extras: {}, hists: {}, stat: {}, cards: {}, tr: {}, exam: null, examX: null, exams: [], exN: 3, exOff: {}, flash: null, calc: false, log: [], goals: [], bak: "" };
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.st) S = Object.assign(S, o); } catch (e) {}
/* 舊版只有一本（電磁學）：搬進 days/hists */
if (S.day) { S.days.em = S.days.em || S.day; delete S.day; }
if (S.hist) { S.hists.em = (S.hists.em || []).concat(S.hist); delete S.hist; }
if ("extra" in S) delete S.extra;
/* v13：還沒讀的單元（振盪重力流體、波動光學）預設先不出題；讀完到「今日一小時」或章節成績打開 */
if (!S.rd13) { ["c8", "c9", "c10", "c11", "c21", "c22", "c23"].forEach(id => { if (!(id in S.learned)) S.learned[id] = false; }); S.rd13 = 1; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const isLearned = id => id in S.learned ? S.learned[id] : B.CH.find(c => c.id === id).learned;
/* 每日 8 題只用原本的中文題；仿歷屆英文題（g.en）只在「今日一小時」出 */
const poolOf = sid => B.G.filter(g => !g.en && B.CH.find(c => c.id === g.ch).sub === sid && isLearned(g.ch));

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
  { const H = hToday(), pool = hPool(), st = !H ? "今天還沒開始" : H.step > 5 ? `今天完成了・用時 ${clock(H.sec)}` : `進行到第 ${H.step} 段「${HSTEP[H.step - 1][0]}」`;
    $("hourBox").innerHTML = `<button class="tool hourb" data-tool="hour" style="--c:${TOOLS.hour.c};--cd:${TOOLS.hour.cd}"><b>今日一小時</b><span>錯題回收 → 重點卡 → ${isSun(today()) ? "每週模擬考" : `${HC} 觀念＋${HN - HC} 計算`} → 今日陷阱 → 錯題觀念複習</span><span class="bs"><span>${st}</span><span>${hChs().length} 章已讀・${hCardsOf().length} 張卡・${pool.length} 個題型</span></span></button>`; }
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
  const lu = S.log.filter(e => !e.done).length, bd = S.bak ? -daysTo(S.bak) : null, used = Object.keys(S.st).length || S.log.length;
  $("tools").innerHTML = card("exam", "每個已學章節各出幾題，交卷後一起檢討", exS, `${exChs().length} 章`) + card("flash", "每天把所有重點卡翻一輪，不熟的抽題考", flS, `${nc} 張卡${nr ? `・不熟 ${nr}` : ""}`)
    + card("log", "記下習題、考古題的錯題，看哪章錯最多", S.log.length ? `還沒訂正 ${lu} 題` : "還沒有錯題", `共 ${S.log.length} 題`)
    + (() => { const T = zTarget(); return card("zk", "台成清交電資學院考古題、報名與錄取率、考試時程", T ? `${T.s.short}${T.dn}` : "還沒選目標學系", T ? T.subs.join("・") : "4 校・11 系"); })()
    + card("set", "考試倒數、作答方式、備份紀錄", bd === null ? (used ? "⚠ 還沒備份過" : "還沒備份過") : bd > 7 ? `⚠ ${bd} 天沒備份了` : `${bd ? bd + " 天前" : "今天"}備份過`, S.calc ? "計算題模式" : "選擇題模式");
  const gs = S.goals.filter(x => daysTo(x.d) >= 0).sort((a, b) => a.d < b.d ? -1 : 1), T = zTarget();
  $("cdn").innerHTML = (T ? `<button class="mini" data-tool="zk">目標：${esc(T.s.short + T.dn)}（${T.subs.join("・")}）</button> ` : "") + (gs.length ? `<span>距離 <b>${esc(gs[0].n)}</b> 還有</span> <b class="big">${daysTo(gs[0].d)}</b> <span>天</span>${gs.slice(1).map(x => `<small>${esc(x.n)} ${daysTo(x.d)} 天</small>`).join("")}` : `<button class="mini" data-tool="set">設定考試日期，開始倒數</button>`);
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
  const g = B.GM[it.id], b = B.build(it.id, it.s), ans = it.p !== undefined, u = unitOf(b), calc = ans ? it.va !== undefined : S.calc && u !== null;
  $("test").innerHTML = `<div class="quiz"><div class="qh"><span>${S.extras[sid] ? "換數字重練" : "每日 8 題"}</span><span>第 ${D.i + 1} / ${D.items.length} 題</span></div>${dots}
<div class="tag"><span class="lamp">${esc(CHN[g.ch])}</span>${it.weak ? `<span class="lamp r">之前錯過・還要連續答對 ${(S.st[it.id] || {}).need || 0} 次</span>` : ""}</div>
${ans ? "" : modeRow()}${!ans && S.calc && u === null ? `<p class="mute" style="margin:-4px 0 10px;font-size:14px">這題的答案不是單一數字，用選擇題作答。</p>` : ""}
<p class="tq">${mix(b.q)}</p>
${calc ? (ans ? `<div class="cres ${it.p === 0 ? "ok" : "no"}"><span>你的答案：${showNum(it)} ${u ? mix(u) : ""}</span><b>${it.p === 0 ? "正確" : "不對"}</b></div><p style="margin:10px 0 0"><b>正確答案：</b>${mix(b.o[0][0])}</p>`
    : calcBox(u, it, "cq") + `<p id="cqMsg" class="trap" hidden></p><button id="cqGo" class="main" style="width:100%;margin-top:12px">送出答案</button>`)
  : `<div class="opts">${b.ix.map(i => `<button data-pick="${i}" ${ans ? "disabled" : ""} class="${ans ? (i === 0 ? "ok" : i === it.p ? "no" : "") : ""}"><span>${mix(b.o[i][0])}</span>${ans ? (i === 0 ? "<b>正確答案</b>" : i === it.p ? "<b>你選的</b>" : "") : ""}</button>`).join("")}</div>`}
${ans ? `<div class="why" role="status"><b>${it.p === 0 ? "答對了。再看一次步驟：" : "答錯了，一步一步看："}</b>
${it.p > 0 ? `<p class="trap">${calc ? "你算出來的數字剛好是這個常見錯誤" : "你選的"} ${mix(b.o[it.p][0])}：${mix(b.o[it.p][2])}</p>` : it.p < 0 ? `<p class="trap">你的數字不像常見的錯法，對照下面的步驟找找看哪裡算錯。</p>` : ""}
<ol>${b.w.map(x => `<li>${mix(x)}</li>`).join("")}</ol>${it.p ? `<p class="mute" style="margin-top:8px">重點卡「${esc(cardOf(g).title)}」已標成不熟${it.p > 0 ? "，這個陷阱也記到「常見陷阱」了" : ""}。</p>` : ""}</div>${calc ? rubric(it, "d:" + D.i) : ""}
<button id="next" class="main" style="width:100%">${D.i + 1 < D.items.length ? "下一題" : "看結果"}</button>` : ""}</div>`;
}
const cardOf = g => B.CARDS.find(c => c.id === g.card) || { title: g.name };
function finish(D, dots) {
  const sid = V.sid, bad = D.items.filter(x => x.p !== 0), n = D.items.length - bad.length;
  $("test").innerHTML = `<div class="quiz"><div class="qh"><span>${S.extras[sid] ? "重練完成" : "今天的 8 題完成"}</span></div>${dots}
<p class="score">${n} / ${D.items.length}</p>${(() => { const c = D.items.filter(x => x.va !== undefined); return c.length ? `<p style="font-weight:700;margin-bottom:10px">計算題閱卷分數 ${c.reduce((a, x) => a + rbScore(x), 0)} / ${c.length * 10}</p>` : ""; })()}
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
    if (p > 0) { const why = B.build(it.id, it.s).o[p][2], t = S.tr[it.id] || (S.tr[it.id] = {}); t[why] = (t[why] || 0) + 1; }
  }
  if (!S.extras[sid]) {
    const s = S.stat[g.ch] || (S.stat[g.ch] = { n: 0, ok: 0 }); s.n++; if (ok) s.ok++;
    if (D.items.every(x => x.p !== undefined)) { const h = (S.hists[sid] || []).filter(x => x.d !== D.d); h.push({ d: D.d, n: D.items.filter(x => x.p === 0).length, of: D.items.length }); S.hists[sid] = h.slice(-90); }
  }
  save(); draw();
  const nx = $("next"); if (nx) nx.focus({ preventScroll: true });
}
function calcGo() {
  const D = cur(V.sid), it = D.items[D.i], b = B.build(it.id, it.s), a = $("cqA").value, e = $("cqE").value, x = readNum(a, e);
  if (!isFinite(x)) { const m = $("cqMsg"); m.hidden = false; m.textContent = "看不懂這個數字。例：2.5，或在次方填 -4 表示 2.5×10⁻⁴；也可以直接打 2.5e-4。"; return; }
  it.va = a.trim(); it.ve = e.trim(); answer(judge(b, x));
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
    return `<div class="ch ${on ? "" : "off"}"><div><b>${esc(c.name)}</b> <small>${n} 個出題模板${S.log.filter(e => e.ch === id).length ? `・錯題本 ${S.log.filter(e => e.ch === id).length} 題` : ""}</small></div>
<button data-learn="${id}" aria-pressed="${on}">${on ? "已學完" : "還沒學"}</button>
<div class="acc"><span><i style="width:${pc || 0}%"></i></span><span>${pc === null ? "還沒做過" : `答對率 ${pc}%（${st.ok}/${st.n}）`}</span></div></div>`;
  }).join("")}</div>
<h2 style="margin-top:36px">每日成績</h2>${h.length ? `<p class="mute">最近 ${h.length} 天，平均 ${(h.reduce((a, x) => a + x.n, 0) / h.length).toFixed(1)} 題答對。</p>
<div class="days">${h.map(x => `<div><span>${x.n}</span><i style="height:${x.n / x.of * 85}%"></i></div>`).join("")}</div>
<div class="dl">${h.map(x => `<span>${+x.d.slice(5, 7)}/${+x.d.slice(8)}</span>`).join("")}</div>` : `<p class="mute">做完第一天的 8 題後，成績會記在這裡。</p>`}`;
}

/* ===== 全科複習：每週模擬考、重點卡快速翻閱（#exam、#flash） ===== */
const TOOLS = { hour: { name: "今日一小時", c: "#ffb4a2", cd: "#4a1d12" }, exam: { name: "每週模擬考", c: "#9be7c4", cd: "#123a2a" }, flash: { name: "重點卡快速翻閱", c: "#a7c7ff", cd: "#14264a" }, log: { name: "錯題本", c: "#ffcc80", cd: "#4a3010" }, set: { name: "設定與備份", c: "#e4e1d6", cd: "#2c2a24" }, zk: { name: "轉學考目標", c: "#b9c6e8", cd: "#12284a" } };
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
  ({ hour: hView, exam: exView, flash: flView, log: logView, set: setView, zk: zkView })[V.tool]();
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
<h3>作答方式</h3>${modeRow()}
<h3>每章題數</h3><div class="row">${[2, 3, 4, 5].map(k => `<button data-exn="${k}" aria-pressed="${S.exN === k}">${k} 題</button>`).join("")}</div>
<p style="margin:18px 0 14px;font-weight:700">共 ${chs.length} 章、${n} 題・建議 ${n * 3} 分鐘內寫完</p>
<button id="exStart" class="main" style="width:100%" ${n ? "" : "disabled"}>開始考試</button></div>`;
  $("tMore").innerHTML = exHist();
}
function exRun(E) {
  const it = E.items[E.i], g = B.GM[it.id], b = B.build(it.id, it.s), left = E.items.filter(x => x.p === undefined).length, u = unitOf(b), calc = E.calc && u !== null;
  $("tBody").innerHTML = `<div class="quiz"><div class="qh"><span>${E.practice ? "練習卷" : "模擬考"}・第 ${E.i + 1} / ${E.items.length} 題</span><span id="clock" aria-label="已用時間">${clock(E.sec)}</span></div>
<div class="qnav">${E.items.map((x, j) => `<button data-exgo="${j}" class="${x.p !== undefined ? "done" : ""}" aria-current="${j === E.i}" aria-label="第 ${j + 1} 題${x.p !== undefined ? "，已作答" : ""}">${j + 1}</button>`).join("")}</div>
<div class="tag"><span class="lamp">${esc(subOfCh(g.ch).name)}・${esc(CHN[g.ch])}</span></div>
<p class="tq">${mix(b.q)}</p>
${calc ? calcBox(u, it, "xq") + `<p id="xqMsg" class="mute" style="font-size:14px;margin-top:6px">交卷前都可以改；交卷後才會公布答案。</p>` : `<div class="opts">${b.ix.map((i, j) => `<button data-exp="${i}" aria-pressed="${it.p === i}"><span>${"ABCDE"[j]}.&nbsp; ${mix(b.o[i][0])}</span></button>`).join("")}</div>`}
<div class="row" style="margin-top:16px"><button id="exPrev" ${E.i ? "" : "disabled"}>上一題</button><button id="exNext" class="main" ${E.i + 1 < E.items.length ? "" : "disabled"}>下一題</button></div>
<div class="subm">${sure && left ? `<p class="trap" style="margin:0 0 10px">還有 ${left} 題沒作答，沒作答的算錯。確定要交卷嗎？</p>` : ""}
<div class="row"><button id="exSubmit" class="${left && !sure ? "" : "main"}">${sure && left ? "確定交卷" : left ? `交卷（還有 ${left} 題沒作答）` : "交卷"}</button>${E.practice ? `<button id="exQuit">放棄練習卷</button>` : ""}</div></div></div>`;
  $("tMore").innerHTML = "";
}
function exResult(E) {
  const per = {}; E.items.forEach(x => { const p = per[x.ch] || (per[x.ch] = [0, 0]); p[1]++; if (x.p === 0) p[0]++; });
  const all = E.items.map((x, j) => [x, j]), bad = all.filter(([x]) => x.p !== 0), n = all.length - bad.length, show = showAll ? all : bad;
  $("tBody").innerHTML = `<div class="quiz"><div class="qh"><span>${E.practice ? "練習卷" : "模擬考"}・已交卷</span><span>用時 ${clock(E.sec)}</span></div>
<p class="score">${n} / ${all.length}</p><p style="font-weight:700;margin-bottom:14px">答對 ${Math.round(n / all.length * 100)}%${(() => { const c = E.items.filter(x => x.va !== undefined); return c.length ? `・計算題閱卷分數 ${c.reduce((a, x) => a + rbScore(x), 0)} / ${c.length * 10}（在下面的檢討裡勾選步驟分）` : ""; })()}</p>
<div class="chs">${Object.entries(per).map(([ch, [o, t]]) => `<div class="ch"><div><b>${esc(CHN[ch])}</b> <small>${esc(subOfCh(ch).name)}</small></div><span style="font-weight:700;font-variant-numeric:tabular-nums">${o} / ${t}</span><div class="acc"><span><i style="width:${o / t * 100}%"></i></span></div></div>`).join("")}</div>
<div class="row" style="margin-top:18px">${bad.length ? `<button id="exRedo" class="main">換數字重練錯的 ${bad.length} 題</button>` : ""}<button id="exAgain">再考一份練習卷（不計成績）</button>${E.practice ? `<button id="exBack">回到本週模擬考</button>` : ""}</div></div>`;
  $("tMore").innerHTML = `<div class="top" style="margin-bottom:6px"><h2>檢討</h2><div class="row"><button data-exall="0" aria-pressed="${!showAll}">只看答錯</button><button data-exall="1" aria-pressed="${showAll}">全部題目</button></div></div>
${show.length ? show.map(([x, j]) => { const b = B.build(x.id, x.s), g = B.GM[x.id];
    return `<article class="rev ${x.p === 0 ? "" : "bad"}"><div class="tag"><b>第 ${j + 1} 題</b><span class="lamp ${x.p === 0 ? "g" : "r"}">${x.p === 0 ? "答對" : x.p === undefined ? "沒作答" : "答錯"}</span><span class="lamp">${esc(CHN[g.ch])}・${esc(g.name)}</span></div>
<p class="tq">${mix(b.q)}</p>${x.va !== undefined ? `<p><b>你的答案：</b>${showNum(x)} ${mix(unitOf(b) || "")}</p>` : ""}${x.p > 0 ? `<p class="trap">${x.va !== undefined ? "你的數字剛好是這個常見錯誤" : "你選的"} ${mix(b.o[x.p][0])}：${mix(b.o[x.p][2])}</p>` : ""}
<p style="margin:8px 0"><b>正確答案：</b>${mix(b.o[0][0])}</p><ol>${b.w.map(s => `<li>${mix(s)}</li>`).join("")}</ol>${x.va !== undefined ? rubric(x, "e:" + j) : ""}</article>`; }).join("") : `<p class="mute">全部答對，沒有要檢討的題目。</p>`}
${E.practice ? "" : exHist()}`;
}
function exHist() {
  const h = S.exams.slice(-12);
  return `<h2 style="margin-top:36px">每週成績</h2>${h.length ? `<p class="mute">最近 ${h.length} 次，平均答對 ${Math.round(h.reduce((a, x) => a + x.n / x.of, 0) / h.length * 100)}%（長條上的數字是百分比）。</p>
<div class="days">${h.map(x => `<div><span>${Math.round(x.n / x.of * 100)}</span><i style="height:${x.n / x.of * 85}%"></i></div>`).join("")}</div>
<div class="dl">${h.map(x => `<span>${md(x.w)}</span>`).join("")}</div>` : `<p class="mute">考完第一次後，每週成績會記在這裡。</p>`}`;
}
function exStart() { const w = weekOf(today()); S.exam = { w, calc: !!S.calc, items: B.exam(exChs(), S.st, w, S.exN), i: 0, sec: 0, last: Date.now(), done: false }; sure = false; save(); exView(); window.scrollTo(0, 0); }
function exPractice(items) { S.examX = { w: weekOf(today()), practice: true, calc: !!S.calc, items, i: 0, sec: 0, last: Date.now(), done: false }; sure = false; showAll = false; save(); goT("exam"); window.scrollTo(0, 0); }
function exSubmit() {
  const E = curE(), left = E.items.filter(x => x.p === undefined).length;
  if (left && !sure) { sure = true; exView(); return; }
  sure = false; showAll = false; tick(E); E.done = true;
  const d = today(), now = Date.now();
  E.items.forEach(x => {
    const g = B.GM[x.id], ok = x.p === 0; B.record(S.st, x.id, ok, d, now);
    if (!ok) { S.cards[g.card] = { v: "r", t: now }; if (x.p > 0) { const why = B.build(x.id, x.s).o[x.p][2], t = S.tr[x.id] || (S.tr[x.id] = {}); t[why] = (t[why] || 0) + 1; } }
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

/* ===== 計算題模式：輸入數字作答，閱卷式評分 ===== */
const { unitOf, readNum, judge } = B;
const showNum = it => `${esc(it.va)}${it.ve ? ` × 10^${esc(it.ve)}` : ""}`;
const RB = [["觀念與公式", 4, "寫出正確的定律或公式（對照解答第 1 步）"], ["代入與單位換算", 3, "數字代入正確，單位都換成 SI"], ["最後答案", 3, "數值在 2% 以內（系統判斷）"]];
const rbScore = it => (it.rb && it.rb[0] ? 4 : 0) + (it.rb && it.rb[1] ? 3 : 0) + (it.p === 0 ? 3 : 0);
function rubric(it, key) {
  return `<div class="rub"><div class="rh"><b>閱卷評分：對照解答，自己勾</b><span class="rsc">${rbScore(it)} / 10 分</span></div>
${RB.map(([n, pt, d], k) => `<label class="rrow"><input type="checkbox" data-rb="${key}" data-k="${k}" ${k === 2 ? "disabled" : ""} ${(k < 2 ? it.rb && it.rb[k] : it.p === 0) ? "checked" : ""}><span><b>${n}（${pt} 分）</b><span class="mute">${d}</span></span></label>`).join("")}
<p class="mute" style="font-size:14px">像閱卷老師一樣給部分分數：答案錯了，公式和代入對了一樣有分。</p></div>`;
}
const calcBox = (u, it, pre) => `<div class="calc"><label><span class="mute">你的答案</span><input id="${pre}A" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="例：2.5 或 -3.2e-4" value="${esc(it.va || "")}"></label>
<span class="x10">× 10^</span><label><span class="mute">次方（可空白）</span><input id="${pre}E" class="ex" inputmode="text" autocomplete="off" placeholder="-4" value="${esc(it.ve || "")}"></label>${u ? `<span class="unit">${mix(u)}</span>` : ""}</div>`;
const modeRow = () => `<div class="mode"><span>作答方式</span><button data-calc="0" aria-pressed="${!S.calc}">選擇題</button><button data-calc="1" aria-pressed="${!!S.calc}">計算題（輸入數字）</button></div>`;

/* ===== 錯題本：記下習題、考古題的錯題（照片存在 IndexedDB） ===== */
const IDB = (() => {
  let p; const db = () => p || (p = new Promise((res, rej) => { const r = indexedDB.open("phys-notebook", 1); r.onupgradeneeded = () => r.result.createObjectStore("img"); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
  const tx = (m, f) => db().then(d => new Promise((res, rej) => { const t = d.transaction("img", m), q = f(t.objectStore("img")); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); }));
  return { get: k => tx("readonly", s => s.get(k)), put: (k, v) => tx("readwrite", s => s.put(v, k)), del: k => tx("readwrite", s => s.delete(k)) };
})();
const TAGS = ["觀念不懂", "公式記錯", "計算錯誤", "單位換算", "看錯題目", "時間不夠"];
const allChs = () => B.SUBJ.flatMap(s => s.plan.map(([id, nm]) => ({ id, nm, sub: s.name })));
const chName = id => (allChs().find(c => c.id === id) || { nm: "其他" }).nm;
let logF = { only: false, ch: "" }, logPhoto = null, logDel = null;
function shrink(file) {
  return new Promise((res, rej) => { const fr = new FileReader(); fr.onerror = rej; fr.onload = () => { const im = new Image(); im.onerror = rej; im.onload = () => {
    const k = Math.min(1, 1400 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
    c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL("image/jpeg", 0.72)); }; im.src = fr.result; }; fr.readAsDataURL(file); });
}
function logView() {
  const L = S.log, by = {}; L.forEach(e => { const x = by[e.ch] || (by[e.ch] = [0, 0]); x[0]++; if (!e.done) x[1]++; });
  const tg = {}; L.forEach(e => (e.tags || []).forEach(t => tg[t] = (tg[t] || 0) + 1));
  const top = Object.entries(by).sort((a, b) => b[1][1] - a[1][1] || b[1][0] - a[1][0]), mx = Math.max(1, ...top.map(x => x[1][0]));
  const list = L.filter(e => (!logF.only || !e.done) && (!logF.ch || e.ch === logF.ch)).slice().reverse();
  $("tSub").textContent = L.length ? `共 ${L.length} 題・還沒訂正 ${L.filter(e => !e.done).length} 題` : "記下寫習題、考古題時錯的題目";
  $("tBody").innerHTML = `<details class="quiz logf" ${L.length && !logPre ? "" : "open"}><summary><b>＋ 新增一題錯題</b></summary>
<label class="fl"><span>來源</span><input id="lgSrc" placeholder="例：112 台綜大 第 3 題、老師習題 18-23"></label>
<label class="fl"><span>章節</span><select id="lgCh">${B.SUBJ.map(s => `<optgroup label="${esc(s.name)}">${s.plan.map(([id, nm]) => `<option value="${id}">${esc(nm)}</option>`).join("")}</optgroup>`).join("")}<option value="other">其他</option></select></label>
<div class="fl"><span>錯在哪裡（可複選）</span><div class="row">${TAGS.map(t => `<button data-lgtag="${t}" aria-pressed="false">${t}</button>`).join("")}</div></div>
<label class="fl"><span>筆記：正確的想法、下次要注意什麼</span><textarea id="lgNote" rows="3"></textarea></label>
<div class="fl"><span>照片（題目或算式，可不放）</span><label class="filebtn">選照片或拍照<input id="lgImg" type="file" accept="image/*"></label><span id="lgImgS" class="mute">${logPhoto ? "已選一張照片" : ""}</span></div>
<button id="lgSave" class="main" style="width:100%">存進錯題本</button></details>`;
  $("tMore").innerHTML = L.length ? `<h2>哪一章錯最多</h2><p class="mute">長條是錯題數，深色是還沒訂正的。</p>
<div class="lgbars">${top.map(([ch, [n, u]]) => `<div><span>${esc(chName(ch))}</span><span class="lb"><i style="width:${n / mx * 100}%"></i><i class="u" style="width:${u / mx * 100}%"></i></span><span>${u} / ${n}</span></div>`).join("")}</div>
${Object.keys(tg).length ? `<p style="margin-top:10px"><b>錯誤類型：</b>${Object.entries(tg).sort((a, b) => b[1] - a[1]).map(([t, n]) => `${t} ${n}`).join("・")}</p>` : ""}
<div class="top" style="margin:28px 0 10px"><h2>錯題</h2><div class="row"><button data-lgonly="0" aria-pressed="${!logF.only}">全部</button><button data-lgonly="1" aria-pressed="${logF.only}">還沒訂正</button>
<select id="lgFilt" aria-label="章節"><option value="">所有章節</option>${top.map(([ch]) => `<option value="${ch}" ${logF.ch === ch ? "selected" : ""}>${esc(chName(ch))}</option>`).join("")}</select></div></div>
<div class="grid">${list.map(e => { const has = B.G.some(g => g.ch === e.ch && isLearned(g.ch));
  return `<article class="lg ${e.done ? "ok" : ""}"><div class="th"><b>${esc(e.src || "（沒寫來源）")}</b><span class="lamp ${e.done ? "g" : "r"}">${e.done ? "已訂正" : "還沒訂正"}</span></div>
<p class="mute">${esc(chName(e.ch))}・${md(e.d)}${e.again ? `・又錯 ${e.again} 次` : ""}${(e.tags || []).length ? "・" + e.tags.map(esc).join("、") : ""}</p>
${e.note ? `<p style="white-space:pre-wrap;margin-top:6px">${esc(e.note)}</p>` : ""}${e.img ? `<img class="lgimg" data-img="${e.id}" alt="錯題照片">` : ""}
<div class="row" style="margin-top:10px"><button class="mini" data-lgdone="${e.id}">${e.done ? "改回還沒訂正" : "訂正好了"}</button><button class="mini" data-lgagain="${e.id}">又錯一次</button>${has ? `<button class="mini" data-lgpr="${e.ch}">練這章的題目</button>` : ""}<button class="mini" data-lgdel="${e.id}">${logDel === e.id ? "確定刪除？" : "刪除"}</button></div></article>`; }).join("") || `<p class="mute">沒有符合的錯題。</p>`}</div>` : `<p class="note">寫老師的習題和歷屆試題時，錯的題目記在這裡。會依章節統計哪一章錯最多，也可以直接用那一章的題目練習。</p>`;
  document.querySelectorAll("img[data-img]").forEach(im => IDB.get(im.dataset.img).then(u => { if (u) im.src = u; else im.remove(); }).catch(() => im.remove()));
  if (logPre) { $("lgSrc").value = logPre; logPre = null; const i = $("lgSrc"); i.focus(); i.setSelectionRange(i.value.length - 2, i.value.length - 2); }
  const f = $("lgFilt"); if (f) f.onchange = () => { logF.ch = f.value; logView(); };
  const fi = $("lgImg"); if (fi) fi.onchange = () => { const file = fi.files[0]; if (!file) return; $("lgImgS").textContent = "處理中…"; shrink(file).then(u => { logPhoto = u; $("lgImgS").textContent = "已選一張照片"; }).catch(() => { logPhoto = null; $("lgImgS").textContent = "這張照片讀不出來，換一張試試"; }); };
}
async function logSave() {
  const id = "L" + Date.now().toString(36), tags = [...document.querySelectorAll("[data-lgtag][aria-pressed=true]")].map(b => b.dataset.lgtag);
  const e = { id, d: today(), src: $("lgSrc").value.trim(), ch: $("lgCh").value, tags, note: $("lgNote").value.trim(), done: false, again: 0, img: false };
  if (!e.src && !e.note && !logPhoto) { $("lgSrc").focus(); $("lgSrc").placeholder = "至少寫來源、筆記或放一張照片"; return; }
  if (logPhoto) { try { await IDB.put(id, logPhoto); e.img = true; } catch (x) {} }
  logPhoto = null; S.log.push(e); save(); logView();
}
function logPractice(ch) {
  const gs = B.G.filter(g => g.ch === ch).sort((a, b) => (((S.st[b.id] || {}).need || 0) - ((S.st[a.id] || {}).need || 0)) || (((S.st[a.id] || {}).t || 0) - ((S.st[b.id] || {}).t || 0))).slice(0, 6);
  if (gs.length) exPractice(gs.map(g => ({ id: g.id, ch, s: rnd() })));
}

/* ===== 設定：考試倒數、作答方式、備份 ===== */
const daysTo = d => Math.round((new Date(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) - new Date(+today().slice(0, 4), +today().slice(5, 7) - 1, +today().slice(8, 10))) / 864e5);
let imp = null, goalPre = null;
function setView() {
  const g = S.goals.slice().sort((a, b) => a.d < b.d ? -1 : 1);
  $("tSub").textContent = "考試日期、作答方式、備份";
  $("tBody").innerHTML = `<div class="quiz"><h2>考試倒數</h2><p class="mute">首頁會顯示離最近一場考試還有幾天。</p>
${g.length ? `<ul class="goals">${g.map(x => { const n = daysTo(x.d); return `<li><b>${esc(x.n)}</b><span>${x.d.replace(/-/g, "/")}・${n > 0 ? `還有 ${n} 天` : n === 0 ? "就是今天" : "已經考完"}</span><button class="mini" data-gdel="${esc(x.n + "|" + x.d)}">刪除</button></li>`; }).join("")}</ul>` : ""}
<div class="gadd"><label class="fl"><span>考試名稱</span><input id="gN" placeholder="例：台綜大轉學考" value="${esc(goalPre || "")}"></label><label class="fl"><span>日期</span><input id="gD" type="date" min="${today()}"></label><button id="gAdd" class="main">加入</button></div></div>
<div class="quiz" style="margin-top:16px"><h2>作答方式</h2><p class="mute" style="margin-bottom:10px">計算題模式：能用數字作答的題目改成自己輸入答案，再用閱卷標準給自己打分數；其他題目照樣是選擇題。每日 8 題和模擬考都適用。</p>${modeRow()}</div>`;
  $("tMore").innerHTML = `<h2>備份</h2><p class="mute">作答紀錄、錯題本和照片都只存在這台裝置。刪掉 app、換裝置或清除網站資料就會不見，建議每週備份一次，存到「檔案」或雲端硬碟。</p>
<p style="margin:10px 0;font-weight:700">${S.bak ? `上次備份：${S.bak.replace(/-/g, "/")}（${-daysTo(S.bak)} 天前）` : "還沒有備份過"}</p>
<div class="row"><button id="bkOut" class="main">匯出備份檔</button><label class="filebtn">從備份檔還原<input id="bkIn" type="file" accept=".json,application/json"></label></div>
<div id="bkMsg" style="margin-top:12px">${imp ? `<p class="trap">會用 ${imp.at ? imp.at.slice(0, 10).replace(/-/g, "/") : ""} 的備份取代這台裝置目前的所有紀錄。確定嗎？</p><div class="row" style="margin-top:8px"><button id="bkYes" class="main">確定還原</button><button id="bkNo">取消</button></div>` : ""}</div>
<p class="note" style="margin-top:28px">在 Claude 裡開的版本和主畫面 app 的紀錄是分開的，可以用備份檔互相搬。</p>`;
  if (goalPre) { goalPre = null; $("gD").focus(); }
  const fi = $("bkIn"); if (fi) fi.onchange = () => { const f = fi.files[0]; if (!f) return; f.text().then(t => { const o = JSON.parse(t); if (!o || o.app !== "phys-notebook" || !o.data || !o.data.st) throw 0; imp = o; setView(); }).catch(() => { $("bkMsg").innerHTML = `<p class="trap">這不是物理複習筆記本的備份檔。</p>`; }); };
}
async function bkOut() {
  const img = {}; for (const e of S.log.filter(x => x.img)) { try { const u = await IDB.get(e.id); if (u) img[e.id] = u; } catch (x) {} }
  S.bak = today(); save();
  const name = `physics-notebook-backup-${today()}.json`, blob = new Blob([JSON.stringify({ app: "phys-notebook", v: 1, at: new Date().toISOString(), data: S, img })], { type: "application/json" });
  let done = false;
  try { const file = new File([blob], name, { type: "application/json" }); if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: name }); done = true; } } catch (e) { if (e && e.name === "AbortError") return; }
  if (!done) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); }
  setView();
}
async function bkIn() {
  const o = imp; imp = null;
  for (const [k, v] of Object.entries(o.img || {})) { try { await IDB.put(k, v); } catch (e) {} }
  localStorage.setItem(KEY, JSON.stringify(o.data)); location.hash = ""; location.reload();
}

/* ===== 轉學考目標：台成清交電資學院考古題索引、報名與錄取、考試時程、官方連結 ===== */
const ZS = [
 { id: "ntu", name: "臺灣大學", short: "台大", col: "電機資訊學院", c: "#c0392b", url: "https://www.aca.ntu.edu.tw/", lib: "https://exam.lib.ntu.edu.tw/", d: [["電機工程學系", "ee", 420, 8], ["資訊工程學系", "cs", 460, 7]] },
 { id: "ncku", name: "成功大學", short: "成大", col: "電機資訊學院", c: "#d98300", url: "https://adms-acad.ncku.edu.tw/", lib: "https://adms-acad.ncku.edu.tw/", d: [["電機工程學系", "ee", 330, 14], ["資訊工程學系", "cs", 350, 12], ["光電科學與工程學系", "opt", 150, 12]] },
 { id: "nthu", name: "清華大學", short: "清大", col: "電機資訊學院", c: "#7445b0", url: "https://adms.site.nthu.edu.tw/", lib: "https://www.lib.nthu.edu.tw/", d: [["電機工程學系", "ee", 300, 10], ["資訊工程學系", "cs", 340, 9], ["電機資訊學院學士班", "ug", 150, 8]] },
 { id: "nycu", name: "陽明交通大學", short: "陽明交大", col: "電機學院・資訊學院", c: "#1f74c4", url: "https://exam.nycu.edu.tw/", lib: "https://exam.nycu.edu.tw/", d: [["電機工程學系", "ee", 360, 12], ["光電工程學系", "opt", 140, 12], ["資訊工程學系", "cs", 400, 10]] }];
const ZSUB = { ee: ["微積分", "普通物理", "線性代數"], cs: ["微積分", "線性代數", "計算機概論"], opt: ["微積分", "普通物理"], ug: ["微積分", "普通物理"] };
const ZCAT = { ee: "電機", cs: "資工", opt: "光電", ug: "電資學士班" };
const ZY = [105, 106, 107, 108, 109, 110, 111, 112, 113, 114];
const zSch = id => ZS.find(s => s.id === id), zDep = (s, dn) => s && s.d.find(x => x[0] === dn);
/* 示範數據（固定亂數），使用者可以輸入實際數字覆蓋 */
const ZDEMO = {}; { let seed = 7; const r = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  ZS.forEach(s => s.d.forEach(([dn, , base, seat]) => { ZDEMO[s.id + "|" + dn] = ZY.map((y, i) => { const ap = Math.round(base * (0.82 + i * 0.04) * (0.9 + r() * 0.2)), ad = Math.max(2, Math.round(seat * (0.85 + r() * 0.3))); return { y, ap, ad }; }); })); }
const zStat = key => ZDEMO[key].map(x => { const re = ((S.zkReal || {})[key] || {})[x.y]; return re ? { y: x.y, ap: re[0], ad: re[1], real: true } : { ...x, real: false }; }).map(x => ({ ...x, r: x.ad / x.ap * 100 }));
let zkT = "papers", zkF = { s: "all", d: "all", y: "all", q: "" }, logPre = null;
const zTarget = () => { const t = S.zk, s = t && zSch(t.s), d = zDep(s, t && t.d); return d ? { s, dn: d[0], k: d[1], subs: ZSUB[d[1]] } : null; };
const zOpt = (arr, cur) => arr.map(([v, t]) => `<option value="${esc(v)}" ${String(v) === String(cur) ? "selected" : ""}>${esc(t)}</option>`).join("");
function zkView() {
  const T = zTarget();
  $("tSub").textContent = T ? `目標：${T.s.short}${T.dn}` : "台成清交電資學院・十年考古題與錄取率";
  const sid = T ? T.s.id : (S.zk && S.zk.s) || "ntu", sch = zSch(sid);
  const phys = T && T.subs.includes("普通物理"), books = B.SUBJ.filter(s => learnedOf(s).length).map(s => s.name);
  $("tBody").innerHTML = `<div class="quiz"><h2>我的目標學系</h2><p class="mute">選好之後，首頁會顯示目標和考科；考古題、錄取率會先帶出這個系。</p>
<div class="gadd" style="margin-top:12px"><label class="fl"><span>學校</span><select id="zkS">${zOpt(ZS.map(s => [s.id, s.name]), sid)}</select></label>
<label class="fl"><span>學系</span><select id="zkD"><option value="">請選擇</option>${zOpt(sch.d.map(d => [d[0], d[0]]), T ? T.dn : "")}</select></label></div>
${T ? `<div class="row" style="margin-top:14px;align-items:center;gap:6px"><b>考科：</b>${T.subs.map(x => `<span class="tag">${x}</span>`).join("")}</div>
<p class="${phys ? "" : "mute"}" style="margin-top:8px">${phys ? `普通物理要考：每天在${books.length ? books.join("、") : "各筆記本"}各做 8 題，一個小時跑完全部觀念；歷屆題錯的記進錯題本。` : "這個系的筆試不考普通物理，每日 8 題可以當作基礎複習，主力放在其他考科。"}</p>
<div class="row" style="margin-top:14px"><button id="zkGoal" class="main">加入考試倒數</button><a class="mini zlink" href="${T.s.url}" target="_blank" rel="noopener">${T.s.short}招生網站</a><a class="mini zlink" href="${T.s.lib}" target="_blank" rel="noopener">${T.s.short}考古題系統</a></div>` : ""}</div>
<nav class="tabs" style="margin-top:22px">${[["papers", "考古題"], ["stats", "報名與錄取"], ["time", "考試時程"], ["off", "官方連結"]].map(([k, n]) => `<button data-zkt="${k}" aria-pressed="${zkT === k}">${n}</button>`).join("")}</nav>`;
  $("tMore").innerHTML = ({ papers: zkPapers, stats: zkStats, time: zkTime, off: zkOff })[zkT](T);
  const on = (id, f) => { const e = $(id); if (e) e.onchange = f; };
  on("zkS", () => { S.zk = { s: $("zkS").value, d: "" }; save(); zkView(); });
  on("zkD", () => { S.zk = { s: $("zkS").value, d: $("zkD").value }; if (S.zk.d) { zkF.s = S.zk.s; zkF.d = S.zk.d; } save(); zkView(); });
  on("zpS", () => { zkF.s = $("zpS").value; zkF.d = "all"; zkView(); }); on("zpD", () => { zkF.d = $("zpD").value; zkView(); }); on("zpY", () => { zkF.y = $("zpY").value; zkView(); });
  const q = $("zpQ"); if (q) q.oninput = () => { zkF.q = q.value; const p = q.selectionStart; zkView(); const n = $("zpQ"); n.focus(); n.setSelectionRange(p, p); };
}
function zkPapers() {
  const depts = zkF.s === "all" ? [...new Set(ZS.flatMap(s => s.d.map(d => d[0])))] : zSch(zkF.s).d.map(d => d[0]), q = zkF.q.trim();
  const rows = []; ZS.forEach(s => s.d.forEach(([dn, k]) => ZY.forEach(y => rows.push({ y, s, dn, sub: ZSUB[k] }))));
  const got = rows.filter(p => (zkF.s === "all" || p.s.id === zkF.s) && (zkF.d === "all" || p.dn === zkF.d) && (zkF.y === "all" || p.y == zkF.y) && (!q || p.sub.some(x => x.includes(q)) || p.dn.includes(q))).sort((a, b) => b.y - a.y);
  return `<h2>歷屆考古題索引</h2><p class="mute">民國 105–114 學年度。試題著作權屬各校，點「查看試題」到該校官方系統下載原卷；寫完有錯的普物題目按「記錯題」存進錯題本。</p>
<div class="gadd" style="margin:14px 0"><label class="fl"><span>學校</span><select id="zpS">${zOpt([["all", "全部學校"], ...ZS.map(s => [s.id, s.name])], zkF.s)}</select></label>
<label class="fl"><span>學系</span><select id="zpD">${zOpt([["all", "全部學系"], ...depts.map(d => [d, d])], zkF.d)}</select></label>
<label class="fl"><span>學年度</span><select id="zpY">${zOpt([["all", "全部年度"], ...ZY.slice().reverse().map(y => [y, y + " 學年度"])], zkF.y)}</select></label>
<label class="fl"><span>搜尋科目</span><input id="zpQ" type="search" value="${esc(zkF.q)}" placeholder="例如：普通物理"></label></div>
<p class="mute">共 ${got.length} 筆（${got.reduce((a, p) => a + p.sub.length, 0)} 科）${got.length > 40 ? "，先顯示最新 40 筆，可以再縮小範圍" : ""}</p>
<div class="zpl">${got.slice(0, 40).map(p => `<article class="zp" style="--zc:${p.s.c}"><div><b>${p.y} 學年度・${p.s.short}</b> ${esc(p.dn)}</div><div class="row" style="gap:6px;margin-top:6px">${p.sub.map(x => `<span class="tag">${x}</span>`).join("")}</div>
<div class="row" style="margin-top:10px"><a class="mini zlink" href="${p.s.lib}" target="_blank" rel="noopener">查看試題</a>${p.sub.includes("普通物理") ? `<button class="mini" data-zklog="${esc(`${p.y} ${p.s.short}${p.dn.replace(/工程學系|科學與工程學系|學系/, "")} 普物 第  題`)}">記錯題</button>` : ""}</div></article>`).join("") || `<p class="mute">找不到符合的試題，試試其他關鍵字。</p>`}</div>`;
}
function zkStats(T) {
  const s = T ? T.s : zSch((S.zk && S.zk.s) || "ntu"), dn = T ? T.dn : s.d[0][0], key = s.id + "|" + dn, d = zStat(key), last = d[d.length - 1], prev = d[d.length - 2], avg = d.reduce((a, x) => a + x.r, 0) / d.length, max = Math.max(...d.map(x => x.ap)), nReal = d.filter(x => x.real).length;
  const k = zDep(s, dn)[1], cmp = ZS.map(o => { const m = o.d.find(x => x[1] === k); if (!m) return null; return { o, dn: m[0], ...zStat(o.id + "|" + m[0]).at(-1) }; }).filter(Boolean).sort((a, b) => a.r - b.r), rmax = Math.max(...cmp.map(x => x.r));
  return `<h2>${s.short}${esc(dn)}：近十年報名與錄取</h2>
<p class="trap" style="margin:10px 0">${nReal === d.length ? "全部是你輸入的實際數字。" : nReal ? `${nReal} 年是你輸入的實際數字，其他年仍是示範數據。` : "目前是示範數據，只用來展示版面；請用下面的「輸入實際數字」換成各校簡章和放榜公告的數字。"}</p>
${T ? "" : `<p class="mute">還沒選目標學系，先顯示${s.short}${esc(dn)}。</p>`}
<div class="zbig"><div><b>${last.ap}</b><span>114 報名（${last.ap - prev.ap >= 0 ? "+" : ""}${last.ap - prev.ap}）</span></div><div><b>${last.ad}</b><span>114 錄取</span></div><div class="hot"><b>${last.r.toFixed(1)}%</b><span>114 錄取率</span></div><div><b>${avg.toFixed(1)}%</b><span>十年平均</span></div></div>
<div class="zcols" style="--zc:${s.c}">${d.map(x => `<div title="${x.y}：報名 ${x.ap}、錄取 ${x.ad}、錄取率 ${x.r.toFixed(1)}%${x.real ? "" : "（示範）"}"><em>${x.r.toFixed(1)}%</em><i class="ap ${x.real ? "" : "demo"}" style="height:${x.ap / max * 100}%"><i class="ad" style="height:${Math.max(x.ad / x.ap * 100, 3)}%"></i></i><small>${x.y}</small></div>`).join("")}</div>
<p class="mute" style="font-size:13px">淺色柱是報名人數、深色是錄取人數、柱頂是錄取率；斜線柱是示範數據。</p>
<h3 style="margin-top:24px">${ZCAT[k]}類四校 114 學年度錄取率</h3>
<div class="lgbars" style="margin-top:8px">${cmp.map(x => `<div><span>${x.o.short} ${esc(x.dn)}</span><span class="lb"><i style="width:${x.r / rmax * 100}%;background:${x.o.c}"></i></span><span>${x.r.toFixed(1)}%${x.real ? "" : "*"}</span></div>`).join("")}</div>
<p class="mute" style="font-size:13px">* 示範數據。${cmp.length < 4 ? "其餘學校沒有同類學系。" : ""}</p>
<details class="quiz" style="margin-top:22px"><summary><b>輸入實際數字（${s.short}${esc(dn)}）</b></summary><p class="mute" style="margin:8px 0">只填你查到的年份；空白的年份會繼續用示範數據。</p>
<div class="zin">${ZY.map(y => { const re = ((S.zkReal || {})[key] || {})[y] || []; return `<span>${y}</span><input inputmode="numeric" id="zr-${y}-a" value="${re[0] || ""}" placeholder="報名" aria-label="${y} 報名人數"><input inputmode="numeric" id="zr-${y}-d" value="${re[1] || ""}" placeholder="錄取" aria-label="${y} 錄取人數">`; }).join("")}</div>
<button id="zkReal" class="main" data-key="${esc(key)}" style="margin-top:12px">儲存</button></details>`;
}
const zkTime = () => `<h2>一年一次，時程要抓準</h2><p class="mute">四校轉學考多在暑假舉行，以下是往年大致時程，實際日期以當年簡章為準。確定日期後到「設定與備份」加入考試倒數。</p>
<ol class="zstep">${[["約 4–5 月", "公告簡章", "確認名額、考科與資格（修業學分、年級）"], ["約 5–6 月", "網路報名", "繳費、上傳成績單，部分學系需審查資料"], ["約 7 月上旬", "筆試", "多為兩科、每科 100 分鐘，部分系加面試"], ["約 7 月下旬", "放榜", "正取報到，備取依序遞補"], ["約 8–9 月", "報到與抵免", "辦理學分抵免，9 月新學期入學"]].map(([t, b, s]) => `<li><small>${t}</small><b>${b}</b><span>${s}</span></li>`).join("")}</ol>`;
const zkOff = () => `<h2>各校官方招生入口</h2><p class="mute">簡章、考古題與放榜名單以官方公告為準。</p>
<div class="zoff">${ZS.map(s => `<a href="${s.url}" target="_blank" rel="noopener" style="--zc:${s.c}"><b>${s.name}</b><span>${s.col}・${s.d.map(d => d[0].replace(/學系$/, "")).join("、")}</span><small>${s.url.replace("https://", "")}</small></a>`).join("")}</div>
<p class="note" style="margin-top:22px">本頁不是各校官方網站。陽明交大為電機學院與資訊學院。</p>`;

/* ===== 今日一小時：錯題回收 → 重點卡 → 跨科混合題 → 今日陷阱 → 錯題觀念複習（#hour） =====
   只用「已學完」的章節；開始後今天的題目固定。星期日第 3 段改考每週模擬考。 */
const HSTEP = [["錯題回收", 5], ["重點卡翻閱", 10], ["跨科混合題", 30], ["今日陷阱", 3], ["錯題觀念複習", 12]], HSHORT = ["回收", "重點卡", "混合題", "陷阱", "複習"], HN = 18;
const isSun = d => new Date(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)).getDay() === 0;
const hChs = () => B.SUBJ.flatMap(learnedOf);
const hPool = () => { const c = hChs(); return B.G.filter(g => g.en && c.includes(g.ch)); };
const hCardsOf = () => { const c = hChs(); return B.CARDS.filter(x => c.includes(x.ch)).sort((a, b) => c.indexOf(a.ch) - c.indexOf(b.ch)); };
const hToday = () => S.hour && S.hour.d === today() && [...S.hour.rec.items, ...S.hour.mix.items].every(x => B.GM[x.id]) ? S.hour : null;
/* 歷屆出題比例：各章在台聯、台綜歷屆出現的題數；太少的章節給個下限，偶爾還是會出 */
const pastN = ch => B.PAST && B.PAST.n[ch] ? B.PAST.n[ch][0] + B.PAST.n[ch][1] : 0;
/* 仿歷屆題：每個觀念的權重 = 歷屆考過的次數，所以常考的觀念幾乎天天見，只考過兩次的偶爾才出 */
const pastK = g => B.PAST && B.PAST.k && g.pt ? B.PAST.k[g.pt] : null;
const hW = () => Object.fromEntries(hPool().map(g => [g.pt, Math.max((pastK(g) || [1])[0], 1)]));
/* 觀念題 / 計算題：觀念題模板標 kind:"con"；其他看正解是不是數字（取前 5 組多數決） */
const KIND = {};
const kindOf = g => g.kind || KIND[g.id] || (KIND[g.id] = [1, 2, 3, 4, 5].filter(s => typeof B.build(g.id, s).o[0][1] === "number").length >= 3 ? "calc" : "con");
const HC = 9;   /* 混合題 18 題：9 題觀念題、9 題計算題 */
const hWeek = () => S.exam && S.exam.w === weekOf(today()) ? S.exam : null;
function hNew() {
  const d = today(), pool = hPool(), st = id => S.st[id] || {};
  const rec = pool.filter(g => (st(g.id).need || 0) > 0).sort((a, b) => (st(a.id).t || 0) - (st(b.id).t || 0)).slice(0, 4).map(g => ({ id: g.id, s: rnd(), weak: true }));
  const sun = isSun(d), rest = pool.filter(g => !rec.some(x => x.id === g.id)), w = hW();
  let mixI = [];
  if (!sun) {
    const con = B.pick(rest.filter(g => kindOf(g) === "con"), S.st, d + "hourC", HC, w);
    /* 同一個觀念今天已經出觀念題，就不再出它的計算題（不夠時才放寬） */
    const cpt = new Set(con.map(x => B.GM[x.id].pt)), calcP = rest.filter(g => kindOf(g) !== "con");
    let calc = B.pick(calcP.filter(g => !cpt.has(g.pt)), S.st, d + "hourN", HN - con.length, w);
    if (calc.length < HN - con.length) calc = B.pick(calcP, S.st, d + "hourN", HN - con.length, w);
    /* 觀念題不夠 9 題時，用計算題補滿；兩種交錯出，避免連著好幾題同一種 */
    const more = calc.length + con.length < HN ? B.pick(rest.filter(g => kindOf(g) === "con" && !con.some(x => x.id === g.id)), S.st, d + "hourC2", HN - con.length - calc.length, w) : [];
    const a = [...con, ...more], b = calc;
    for (let i = 0; i < Math.max(a.length, b.length); i++) { if (i < a.length) mixI.push(a[i]); if (i < b.length) mixI.push(b[i]); }
  }
  S.hour = { d, sun, step: 1, sec: 0, last: Date.now(), rec: { i: 0, items: rec }, mix: { i: 0, items: mixI }, cards: hCardsOf().map(c => c.id), ci: 0, flip: false, cres: {}, traps: null, rev: null, fin: false };
  save();
}
/* 目前作答中的題目：第 1、3 段是題組，第 5 段是錯題的「再做一題」 */
const hCur = H => H.step === 1 ? H.rec.items[H.rec.i] : H.step === 3 ? H.mix.items[H.mix.i] : H.step === 5 && H.rev ? (H.rev.list[H.rev.i] || {}).re : null;
function hView() {
  const H = hToday();
  if (!H) { hIntro(); return; }
  tick(H); save();
  const head = `<div class="hsteps">${HSTEP.map(([n, m], k) => `<span class="${k + 1 < H.step ? "done" : k + 1 === H.step ? "now" : ""}" title="${n}"><b>${k + 1}</b>${k === 2 && H.sun ? "模擬考" : HSHORT[k]}<small>約 ${m} 分</small></span>`).join("")}</div>`;
  $("tSub").innerHTML = H.step > 5 ? `今天完成了・用時 ${clock(H.sec)}` : `第 ${H.step} / 5 段：${HSTEP[H.step - 1][0]}・已用 <span id="hclock">${clock(H.sec)}</span>`;
  $("tMore").innerHTML = `<p class="note">只從「已學完」的章節出題（範圍：${hChs().length} 章）。每一段都可以按「跳過這一段」，今天的進度會保留，關掉再打開會接著做。</p>`;
  const body = H.step === 1 ? hQuiz(H, H.rec, "錯題回收") : H.step === 2 ? hCards(H) : H.step === 3 ? (H.sun ? hSun(H) : hQuiz(H, H.mix, "跨科混合題")) : H.step === 4 ? hTraps(H) : H.step === 5 ? hRev(H) : hDone(H);
  $("tBody").innerHTML = head + body;
}
function hIntro() {
  const chs = hChs(), pool = hPool(), nc = hCardsOf().length, nw = pool.filter(g => ((S.st[g.id] || {}).need || 0) > 0).length, sun = isSun(today());
  $("tSub").textContent = "今天還沒開始";
  $("tBody").innerHTML = `<div class="quiz"><h2>今天的流程</h2>
<ol class="hplan">${HSTEP.map(([n, m], k) => `<li><b>${n}</b><span class="mute">${[`以前答錯的觀念換數字重做（最多 4 題，目前有 ${nw} 個錯題）`, `已學章節的 ${nc} 張重點卡全部翻一輪，熟的卡一秒翻過`, sun ? "星期日：改考每週模擬考" : `${HN} 題仿歷屆的英文五選一：${HC} 題觀念題＋${HN - HC} 題計算題，照每個觀念在台聯、台綜歷屆考過的次數出題（已學 ${chs.length} 章）`, "你最近最常踩的 3–5 個陷阱", "今天每道錯題：看錯因 → 重點卡 → 換數字再做一題"][k]}</span><small>${k === 2 && sun ? "" : `約 ${m} 分`}</small></li>`).join("")}</ol>
<h3>範圍：只出「已學完」的章節</h3><p class="mute">讀完一章就打開，隔天開始加進來（今天開始後範圍就固定了）。</p>
<div class="chs">${B.SUBJ.map(s => `<div class="ch hch"><div><b>${esc(s.name)}</b></div><div class="row">${s.plan.filter(p => CHN[p[0]]).map(([id, nm]) => `<button data-hlearn="${id}" aria-pressed="${isLearned(id)}">${esc(nm.split(" ")[0])}${isLearned(id) ? " 已讀" : " 未讀"}</button>`).join("")}</div></div>`).join("")}</div>
${hPast()}
<h3>作答方式</h3>${modeRow()}
<button id="hStart" class="main" style="width:100%;margin-top:18px" ${pool.length ? "" : "disabled"}>開始今日一小時</button></div>`;
  $("tMore").innerHTML = hHist();
}
/* 歷屆出題比例：所有章節依題數排序，未讀的變淡 */
function hPast() {
  if (!B.PAST) return "";
  const all = B.CH.map(c => c.id).filter(id => pastN(id)).sort((a, b) => pastN(b) - pastN(a)), tot = all.reduce((a, id) => a + pastN(id), 0), top = pastN(all[0]);
  return `<h3>歷屆出題比例</h3><p class="mute">${esc(B.PAST.src)}。各章在歷屆出現的題數：</p>
<div class="hpast">${all.map(id => `<div class="${isLearned(id) ? "" : "off"}"><span>${esc(CHN[id])}${isLearned(id) ? "" : "（未讀）"}</span><span class="acc"><span><i style="width:${pastN(id) / top * 100}%"></i></span></span><b>${pastN(id)} 題・${Math.round(pastN(id) / tot * 100)}%</b></div>`).join("")}</div>
${B.PAST.k ? (() => { const top = Object.entries(B.PAST.k).sort((a, b) => b[1][0] - a[1][0]).slice(0, 12), mx = top[0][1][0];
  return `<h3>歷屆最常考的觀念</h3><p class="mute">混合題每一題都對應一個歷屆考過至少兩次的觀念，考越多次出得越勤。</p>
<div class="hpast">${top.map(([pt, [n, nm]]) => `<div class="${isLearned(pt.split("/")[0]) ? "" : "off"}"><span>${esc(nm.split("：")[0])}<small class="mute"> ${esc(CHN[pt.split("/")[0]].split(" ")[0])}</small></span><span class="acc"><span><i style="width:${n / mx * 100}%"></i></span></span><b>${n} 次</b></div>`).join("")}</div>`; })() : ""}`;
}
/* 題目（第 1、3 段，以及第 5 段的再做一題） */
function hItem(H, it, lab, nI, nN, nextLab) {
  const g = B.GM[it.id], b = B.build(it.id, it.s), ans = it.p !== undefined, u = unitOf(b), calc = ans ? it.va !== undefined : S.calc && u !== null, pk = pastK(g);
  return `<div class="quiz"><div class="qh"><span>${lab}</span><span>${nN ? `第 ${nI + 1} / ${nN} 題` : ""}</span></div>
<div class="tag"><span class="lamp">${esc(subOfCh(g.ch).name)}・${esc(CHN[g.ch])}</span>${g.en ? `<span class="lamp">${kindOf(g) === "con" ? "觀念題" : "計算題"}</span>` : ""}${pk ? `<span class="lamp">歷屆考過 ${pk[0]} 次</span>` : pastN(g.ch) ? `<span class="lamp">歷屆 ${pastN(g.ch)} 題</span>` : ""}${it.weak ? `<span class="lamp r">之前錯過</span>` : ""}</div>
${ans ? "" : modeRow()}<p class="tq">${mix(b.q)}</p>
${calc ? (ans ? `<div class="cres ${it.p === 0 ? "ok" : "no"}"><span>你的答案：${showNum(it)} ${u ? mix(u) : ""}</span><b>${it.p === 0 ? "正確" : "不對"}</b></div><p style="margin:10px 0 0"><b>正確答案：</b>${mix(b.o[0][0])}</p>`
    : calcBox(u, it, "hq") + `<p id="hqMsg" class="trap" hidden></p><button id="hqGo" class="main" style="width:100%;margin-top:12px">送出答案</button>`)
  : `<div class="opts">${b.ix.map(i => `<button data-hp="${i}" ${ans ? "disabled" : ""} class="${ans ? (i === 0 ? "ok" : i === it.p ? "no" : "") : ""}"><span>${mix(b.o[i][0])}</span>${ans ? (i === 0 ? "<b>正確答案</b>" : i === it.p ? "<b>你選的</b>" : "") : ""}</button>`).join("")}</div>`}
${ans ? `<div class="why" role="status"><b>${it.p === 0 ? "答對了。" : "答錯了，一步一步看："}</b>
${it.p > 0 ? `<p class="trap">${calc ? "你的數字剛好是這個常見錯誤" : "你選的"} ${mix(b.o[it.p][0])}：${mix(b.o[it.p][2])}</p>` : it.p < 0 ? `<p class="trap">你的數字不像常見的錯法，對照下面的步驟找找看哪裡算錯。</p>` : ""}
<ol>${b.w.map(x => `<li>${mix(x)}</li>`).join("")}</ol>${pk ? `<details class="pastk"><summary>這個觀念「${esc(pk[1])}」歷屆考過 ${pk[0]} 次，考在哪幾卷</summary><p class="mute">${pk[2].map(esc).join("、")}</p></details>` : ""}${it.p && H.step !== 5 ? `<p class="mute" style="margin-top:8px">這題會在第 5 段「錯題觀念複習」再帶你看一次。</p>` : ""}</div>
<button id="hqNext" class="main" style="width:100%">${nextLab}</button>` : ""}</div>`;
}
function hQuiz(H, Q, lab) {
  const N = Q.items.length, it = Q.items[Q.i], ok = Q.items.filter(x => x.p === 0).length;
  const dots = N ? `<div class="dots" aria-hidden="true">${Q.items.map((x, j) => `<i class="${x.p === 0 ? "ok" : x.p !== undefined ? "no" : j === Q.i ? "now" : ""}"></i>`).join("")}</div>` : "";
  if (!N) return `<div class="quiz"><p>${H.step === 1 ? "目前沒有要回收的錯題，直接進下一段。" : "已學章節還沒有題目。"}</p><button id="hNext" class="main" style="width:100%">下一段</button></div>`;
  if (!it) return `<div class="quiz"><div class="qh"><span>${lab}完成</span></div>${dots}<p class="score">${ok} / ${N}</p>
${ok < N ? `<p class="mute">答錯的 ${N - ok} 題會在第 5 段一起檢討。</p>` : `<p>全部答對。</p>`}<button id="hNext" class="main" style="width:100%;margin-top:12px">下一段：${HSTEP[H.step][0]}</button></div>`;
  return dots + hItem(H, it, lab, Q.i, N, Q.i + 1 < N ? "下一題" : "看這段結果") + `<div class="row" style="margin-top:12px"><button id="hSkip">跳過這一段</button></div>`;
}
function hAnswer(p) {
  const H = hToday(), it = hCur(H), g = B.GM[it.id], ok = p === 0, d = today();
  it.p = p; B.record(S.st, it.id, ok, d, Date.now());
  if (!ok) { S.cards[g.card] = { v: "r", t: Date.now() }; if (p > 0) { const why = B.build(it.id, it.s).o[p][2], t = S.tr[it.id] || (S.tr[it.id] = {}); t[why] = (t[why] || 0) + 1; } }
  if (H.step !== 5) { const s = S.stat[g.ch] || (S.stat[g.ch] = { n: 0, ok: 0 }); s.n++; if (ok) s.ok++; }
  save(); hView(); const nx = $("hqNext"); if (nx) nx.focus({ preventScroll: true });
}
function hCalc() {
  const H = hToday(), it = hCur(H), b = B.build(it.id, it.s), a = $("hqA").value, e = $("hqE").value, x = readNum(a, e);
  if (!isFinite(x)) { const m = $("hqMsg"); m.hidden = false; m.textContent = "看不懂這個數字。例：2.5，或在次方填 -4 表示 2.5×10⁻⁴；也可以直接打 2.5e-4。"; return; }
  it.va = a.trim(); it.ve = e.trim(); hAnswer(judge(b, x));
}
/* 第 2 段：重點卡。熟的卡只看標題；其他的翻面後標記 */
function hCards(H) {
  const N = H.cards.length, c = B.CARDS.find(x => x.id === H.cards[H.ci]);
  if (!c) { const r = Object.values(H.cres), k = v => r.filter(x => x === v).length;
    return `<div class="quiz"><div class="qh"><span>重點卡翻完了</span></div><p class="score">${N} 張</p><p style="font-weight:700">熟 ${k("g")}・普通 ${k("y")}・不熟 ${k("r")}${N - r.length ? `・跳過 ${N - r.length}` : ""}</p>
<button id="hNext" class="main" style="width:100%;margin-top:14px">下一段：${H.sun ? "每週模擬考" : "跨科混合題"}</button></div>`; }
  const known = lv(c.id) === "g";
  return `<div class="quiz fc"><div class="qh"><span>第 ${H.ci + 1} / ${N} 張</span>${lamp(c.id)}</div><div class="prog" aria-hidden="true"><i style="width:${H.ci / N * 100}%"></i></div>
<span class="lamp">${esc(subOfCh(c.ch).name)}・${esc(CHN[c.ch])}</span><h2 class="fct">${mix(c.title)}</h2>
${H.flip ? `<div class="f">${tex(c.tex, 1)}</div><ul>${c.pts.map(p => `<li>${mix(p)}</li>`).join("")}</ul><p style="font-weight:700;margin-bottom:8px">這張卡你熟嗎？</p>
<div class="rate">${["r", "y", "g"].map(k => `<button class="${k}" data-hrate="${k}">${NAME[k]}</button>`).join("")}</div>`
  : known ? `<p class="mute" style="margin-bottom:14px">這張你標過「熟」：心裡講一遍公式和陷阱，確定還記得就直接下一張。</p><div class="row"><button id="hKnow" class="main">還記得，下一張</button><button id="hFlip">翻面看看</button></div>`
  : `<p class="mute" style="margin-bottom:14px">先在心裡講一遍：公式是什麼、什麼時候用、有什麼陷阱。</p><button id="hFlip" class="main" style="width:100%;min-height:56px">翻面</button>`}
<div class="row" style="margin-top:12px"><button id="hCprev" ${H.ci ? "" : "disabled"}>上一張</button><button id="hSkip">跳過這一段</button></div></div>`;
}
/* 第 3 段（星期日）：每週模擬考 */
function hSun(H) {
  const E = hWeek();
  return `<div class="quiz"><h2>今天星期日：考每週模擬考</h2>
<p>${E && E.done ? `本週已經考完：${E.items.filter(x => x.p === 0).length} / ${E.items.length} 題答對。答錯的題目會放進第 5 段一起檢討。` : "今天的混合題換成本週模擬考。考完交卷後，回首頁點「今日一小時」就會接著做下一段。"}</p>
<div class="row" style="margin-top:14px">${E && E.done ? `<button id="hNext" class="main">下一段：今日陷阱</button>` : `<button data-tool="exam" class="main">去考每週模擬考</button><button id="hSkip">今天先跳過</button>`}</div></div>`;
}
/* 第 4 段：最常踩的陷阱；還沒踩過陷阱時，挑今天題目的常見陷阱 */
function hTrapsPick(H) {
  const ids = new Set(hPool().map(g => g.id)), top = [];
  Object.entries(S.tr).forEach(([id, o]) => { if (ids.has(id)) Object.entries(o).forEach(([w, n]) => top.push([id, w, n])); });
  top.sort((a, b) => b[2] - a[2]);
  const L = top.slice(0, 5), more = [...H.mix.items, ...H.rec.items].map(x => x.id).concat(hPool().map(g => g.id).sort(() => Math.random() - 0.5));
  for (const id of more) { if (L.length >= 3) break; const w = trapsOfT(B.GM[id])[0]; if (w && !L.some(x => x[1] === w)) L.push([id, w, 0]); }
  return L;
}
function hTraps(H) {
  if (!H.traps) { H.traps = hTrapsPick(H); save(); }
  return `<div class="quiz"><h2>今日陷阱</h2><p class="mute">每一條都是一種常見的錯誤想法。看一遍，想想自己下次怎麼避開。</p>
<ol class="tops">${H.traps.map(([id, w, n]) => { const g = B.GM[id]; return `<li><div><b>${mix(w)}</b><span class="mute">${esc(g.name)}・${esc(CHN[g.ch])}・重點卡「${esc(cardOf(g).title)}」</span></div><span class="lamp ${n ? "r" : ""}">${n ? `踩過 ${n} 次` : "常見"}</span></li>`; }).join("")}</ol>
<button id="hNext" class="main" style="width:100%;margin-top:14px">記住了，下一段：錯題觀念複習</button></div>`;
}
/* 第 5 段：今天每道錯題 → 錯因、正解步驟 → 重點卡 → 換數字再做一題 */
function hRevPick(H) {
  let all = [...H.rec.items, ...H.mix.items];
  const E = hWeek(); if (H.sun && E && E.done) all = all.concat(E.items);
  const seen = new Set();
  return all.filter(x => x.p !== undefined && x.p !== 0 && !seen.has(x.id) && seen.add(x.id)).map(x => ({ id: x.id, s: x.s, p: x.p, va: x.va, ve: x.ve, re: null }));
}
function hRev(H) {
  if (!H.rev) { H.rev = { i: 0, list: hRevPick(H) }; save(); }
  const R = H.rev, N = R.list.length, x = R.list[R.i];
  if (!N) return `<div class="quiz"><p>今天沒有答錯的題目，不用檢討 🎉</p><button id="hNext" class="main" style="width:100%">完成今天</button></div>`;
  if (!x) return `<div class="quiz"><div class="qh"><span>錯題觀念複習完成</span></div><p class="score">${N} 題</p>
<p>再做一題答對 ${R.list.filter(y => y.re && y.re.p === 0).length} / ${N}。這些觀念隔天再答對一次才會移出錯題。</p><button id="hNext" class="main" style="width:100%;margin-top:12px">完成今天</button></div>`;
  if (x.re) return hItem(H, x.re, `錯題觀念複習・換數字再做`, R.i, N, R.i + 1 < N ? "下一個錯題" : "看結果");
  const g = B.GM[x.id], b = B.build(x.id, x.s), c = cardOf(g), calc = x.va !== undefined;
  return `<div class="quiz"><div class="qh"><span>錯題觀念複習</span><span>第 ${R.i + 1} / ${N} 題</span></div>
<div class="tag"><span class="lamp">${esc(subOfCh(g.ch).name)}・${esc(CHN[g.ch])}</span><span class="lamp r">${esc(g.name)}</span></div>
<h3>① 你錯在哪</h3><p class="tq">${mix(b.q)}</p>
${calc ? `<p><b>你的答案：</b>${showNum(x)} ${mix(unitOf(b) || "")}</p>` : ""}${x.p > 0 ? `<p class="trap">${calc ? "你的數字剛好是這個常見錯誤" : "你選的"} ${mix(b.o[x.p][0])}：${mix(b.o[x.p][2])}</p>` : `<p class="trap">${x.p < 0 ? "你的數字不像常見的錯法，對照下面的步驟找找看哪裡算錯。" : "這題沒有作答。"}</p>`}
<p style="margin:8px 0"><b>正確答案：</b>${mix(b.o[0][0])}</p><ol>${b.w.map(s => `<li>${mix(s)}</li>`).join("")}</ol>
<h3>② 背後的觀念：${mix(c.title)}</h3>${c.tex ? `<div class="f">${tex(c.tex, 1)}</div><ul>${c.pts.map(p => `<li>${mix(p)}</li>`).join("")}</ul>` : ""}
<h3>③ 換數字再做一題</h3><p class="mute">確認真的懂了。這次答對算第一次，隔天再答對一次才會移出錯題。</p>
<div class="row" style="margin-top:10px"><button id="hRe" class="main">再做一題</button><button id="hRevSkip">這題先跳過</button></div></div>`;
}
function hDone(H) {
  if (!H.fin) { H.fin = true; const r = [...H.rec.items, ...H.mix.items].filter(x => x.p !== undefined);
    S.hourH = (S.hourH || []).filter(x => x.d !== H.d).concat({ d: H.d, n: r.filter(x => x.p === 0).length, of: r.length, sec: Math.round(H.sec) }).slice(-90); save(); }
  const all = [...H.rec.items, ...H.mix.items], ok = all.filter(x => x.p === 0).length, bad = H.rev ? H.rev.list : [];
  return `<div class="quiz"><div class="qh"><span>今日一小時完成</span><span>用時 ${clock(H.sec)}</span></div>
<p class="score">${ok} / ${all.length}</p><p style="font-weight:700">錯題回收 ${H.rec.items.filter(x => x.p === 0).length} / ${H.rec.items.length}・${H.sun ? "今天考模擬考" : `混合題 ${H.mix.items.filter(x => x.p === 0).length} / ${H.mix.items.length}`}・重點卡 ${Object.keys(H.cres).length} 張</p>
${bad.length ? `<p style="margin-top:12px">今天新加入的錯題（明天會在第 1 段回收）：</p><ul class="wrong">${bad.map(x => { const g = B.GM[x.id]; return `<li>${esc(g.name)} <span class="mute">（${esc(CHN[g.ch])}）</span></li>`; }).join("")}</ul>` : `<p>今天沒有錯題。</p>`}
<button id="tool-home" class="main" style="width:100%;margin-top:14px">回首頁</button></div>`;
}
function hHist() {
  const h = (S.hourH || []).slice(-14);
  return `<h2 style="margin-top:36px">最近完成的紀錄</h2>${h.length ? `<p class="mute">最近 ${h.length} 次，平均用時 ${clock(h.reduce((a, x) => a + x.sec, 0) / h.length)}、答對 ${Math.round(h.reduce((a, x) => a + (x.of ? x.n / x.of : 0), 0) / h.length * 100)}%（長條上的數字是分鐘）。</p>
<div class="days">${h.map(x => `<div><span>${Math.round(x.sec / 60)}</span><i style="height:${Math.min(x.sec / 4800, 1) * 85}%"></i></div>`).join("")}</div>
<div class="dl">${h.map(x => `<span>${md(x.d)}</span>`).join("")}</div>` : `<p class="mute">做完第一次後，每天的用時和答對率會記在這裡。</p>`}`;
}
function hNext() {
  const H = hToday(); H.step++; H.flip = false;
  save(); hView(); window.scrollTo(0, 0);
}
function hClick(b) {
  const d = b.dataset, H = hToday();
  if (b.id === "hStart") { hNew(); hView(); window.scrollTo(0, 0); }
  else if (d.hlearn) { S.learned[d.hlearn] = !isLearned(d.hlearn); save(); hView(); }
  else if (!H) return false;
  else if (d.hp !== undefined) hAnswer(+d.hp);
  else if (b.id === "hqGo") hCalc();
  else if (b.id === "hqNext") { if (H.step === 5) H.rev.i++; else (H.step === 1 ? H.rec : H.mix).i++; save(); hView(); $("tBody").scrollIntoView({ block: "nearest" }); }
  else if (b.id === "hNext" || b.id === "hSkip") hNext();
  else if (b.id === "hFlip") { H.flip = true; save(); hView(); }
  else if (b.id === "hKnow") { const id = H.cards[H.ci]; S.cards[id] = { v: "g", t: Date.now() }; H.cres[id] = "g"; H.ci++; save(); hView(); }
  else if (d.hrate) { const id = H.cards[H.ci]; S.cards[id] = { v: d.hrate, t: Date.now() }; H.cres[id] = d.hrate; H.ci++; H.flip = false; save(); hView(); }
  else if (b.id === "hCprev") { H.ci--; H.flip = false; save(); hView(); }
  else if (b.id === "hRe") { const x = H.rev.list[H.rev.i]; x.re = { id: x.id, s: rnd() }; save(); hView(); }
  else if (b.id === "hRevSkip") { H.rev.i++; save(); hView(); }
  else return false;
  return true;
}
setInterval(() => { const c = $("hclock"), H = hToday(); if (c && H && H.step <= 5) c.textContent = clock(H.sec + Math.min(Date.now() - H.last, 3e5) / 1000); }, 1000);

function toolClick(b) {
  const d = b.dataset, E = curE(), F = S.flash;
  if (V.tool === "hour" && hClick(b)) return true;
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
  else if (d.calc !== undefined) { S.calc = d.calc === "1"; save(); toolView(); }
  else if (d.lgtag) b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true");
  else if (b.id === "lgSave") logSave();
  else if (d.lgonly !== undefined) { logF.only = d.lgonly === "1"; logView(); }
  else if (d.lgdone) { const e = S.log.find(x => x.id === d.lgdone); e.done = !e.done; save(); logView(); }
  else if (d.lgagain) { const e = S.log.find(x => x.id === d.lgagain); e.again = (e.again || 0) + 1; e.done = false; save(); logView(); }
  else if (d.lgpr) logPractice(d.lgpr);
  else if (d.lgdel) { if (logDel === d.lgdel) { S.log = S.log.filter(x => x.id !== d.lgdel); IDB.del(d.lgdel).catch(() => {}); logDel = null; save(); } else logDel = d.lgdel; logView(); }
  else if (b.id === "gAdd") { const dd = $("gD").value; if (!/^\d{4}-\d\d-\d\d$/.test(dd)) { $("gD").focus(); return true; } S.goals.push({ n: $("gN").value.trim() || "考試", d: dd }); save(); setView(); }
  else if (d.gdel) { S.goals = S.goals.filter(x => x.n + "|" + x.d !== d.gdel); save(); setView(); }
  else if (b.id === "bkOut") bkOut();
  else if (b.id === "bkYes") bkIn();
  else if (b.id === "bkNo") { imp = null; setView(); }
  else if (d.zkt) { zkT = d.zkt; zkView(); }
  else if (b.id === "zkGoal") { const T = zTarget(); goalPre = `${T.s.short}${T.dn}轉學考`; goT("set"); }
  else if (d.zklog) { logPre = d.zklog; goT("log"); }
  else if (b.id === "zkReal") { const key = d.key, o = {}; let bad = false;
    ZY.forEach(y => { const a = $(`zr-${y}-a`).value.trim(), c = $(`zr-${y}-d`).value.trim(); if (!a && !c) return; const A = +a, C = +c; if (!(A > 0 && C > 0 && C <= A && Number.isInteger(A) && Number.isInteger(C))) bad = true; else o[y] = [A, C]; });
    if (bad) { b.textContent = "有一年的數字不對（要是正整數，錄取不能比報名多）"; return true; }
    S.zkReal = S.zkReal || {}; S.zkReal[key] = o; save(); zkView(); }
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
  else if (b.id === "cqGo") calcGo();
  else if (d.calc !== undefined) { S.calc = d.calc === "1"; save(); draw(); }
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
/* 閱卷評分的勾選、模擬考的計算題輸入、按 Enter 送出 */
document.body.addEventListener("change", e => {
  const t = e.target; if (!t.dataset || !t.dataset.rb) return;
  const [w, j] = t.dataset.rb.split(":"), it = w === "d" ? cur(V.sid).items[+j] : curE().items[+j];
  it.rb = it.rb || [false, false]; it.rb[+t.dataset.k] = t.checked; save(); if (w === "d") draw(); else exView();
});
document.body.addEventListener("input", e => {
  const t = e.target; if (t.id !== "xqA" && t.id !== "xqE") return;
  const E = curE(), it = E.items[E.i], b = B.build(it.id, it.s), a = $("xqA").value, ex = $("xqE").value, m = $("xqMsg");
  it.va = a.trim(); it.ve = ex.trim();
  if (!it.va) { delete it.va; delete it.ve; delete it.p; m.textContent = "交卷前都可以改；交卷後才會公布答案。"; }
  else { const x = readNum(a, ex); if (isFinite(x)) { it.p = judge(b, x); m.textContent = "已記下，交卷前都可以改。"; } else { delete it.p; m.textContent = "看不懂這個數字，這樣會算沒作答。例：2.5，次方填 -4。"; } }
  save(); const nb = document.querySelector(`[data-exgo="${E.i}"]`); if (nb) nb.classList.toggle("done", it.p !== undefined);
});
document.body.addEventListener("keydown", e => {
  if (e.key !== "Enter" || e.isComposing) return;
  if (e.target.id === "cqA" || e.target.id === "cqE") { e.preventDefault(); calcGo(); }
  else if (e.target.id === "hqA" || e.target.id === "hqE") { e.preventDefault(); hCalc(); }
  else if (e.target.id === "xqA" || e.target.id === "xqE") { e.preventDefault(); const n = $("exNext"); if (n && !n.disabled) n.click(); }
});
window.addEventListener("hashchange", route);
save(); route();
}
