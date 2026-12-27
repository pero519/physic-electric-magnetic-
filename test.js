/* 測試：node test.js [每個模板的組數]
   章節清單從 index.html 的 <script src="ch/..."> 讀，和頁面載入的一模一樣。
   A. 每個模板跑 N 組數字：
      1 正解 = 模板自帶的獨立計算 ans(p)    2 四個選項文字、數值都不重複
      3 每個錯誤選項都有錯因               4 沒有 NaN、-0、過長小數等字串；sane(p) 物理範圍
      5 數學式都能用 KaTeX 排版            6 對應的重點卡存在
   B. 每日選題：模擬 120 天，檢查 8 題不重複、只出已學章節、錯題最多 4 題、分散章節、同一天結果固定
   C. 錯題規則：連續答對 2 次（不同天）才移出 */
const fs = require("fs"), path = require("path"), katex = require("katex");
const B = global.BANK = require("./core.js");
const files = [...fs.readFileSync(path.join(__dirname, "index.html"), "utf8").matchAll(/src="(ch\/[\w-]+\.js)"/g)].map(m => m[1]);
files.forEach(f => require("./" + f));
const N = +process.argv[2] || 500;
let fail = 0, warn = [], calcN = 0, hourMsg = "";
const err = (id, s, m) => { if (fail++ < 40) console.log(`✗ ${id} ${s}: ${m}`); };

/* A */
const bad0 = /NaN|undefined|Infinity|null|\+-|--|-0(?![.\d])|\d\.\d{5,}|\$\$/, texw = /(?<![\\\w])(mathrm|dfrac|tfrac|times|sqrt|frac)\b/;
/* 漏了反斜線的 LaTeX 指令只在 $…$ 裡檢查（英文題目會用到 times 這個字） */
const bad = { test: s => bad0.test(s) || s.split("$").some((x, i) => i % 2 === 1 && texw.test(x)) };
const texErr = s => { const parts = s.split("$"); if (parts.length % 2 === 0) return "錢字號沒有成對"; for (let i = 1; i < parts.length; i += 2) { try { katex.renderToString(parts[i], { throwOnError: true, strict: "error" }); } catch (e) { return e.message; } } return ""; };
const ids = new Set(), rows = [];
B.CARDS.forEach(c => { [c.title, ...c.pts].forEach(t => { const e = texErr(t); if (e) err(c.id, "卡片", e); }); try { katex.renderToString(c.tex, { throwOnError: true, displayMode: true }); } catch (e) { err(c.id, "卡片公式", e.message); } });
for (const g of B.G) {
  if (ids.has(g.id)) err(g.id, "-", "模板 id 重複"); ids.add(g.id);
  if (typeof g.ans !== "function") { err(g.id, "-", "缺少獨立答案 ans(p)"); continue; }
  if (!B.CARDS.some(c => c.id === g.card)) err(g.id, "-", "對應的重點卡不存在");
  const seen = new Set(); let retry = 0;
  for (let s = 1; s <= N; s++) {
    let r; try { r = B.build(g.id, s * 2654435761 % 2 ** 31); } catch (e) { err(g.id, "種子" + s, e.message.startsWith("cannot build") ? "四個選項一直重複，出不了題" : "程式錯誤：" + e.message); break; }
    retry += r.tries > 0; seen.add(r.q + r.o.map(o => o[0]).join());
    const want = g.ans(r.p), got = r.o[0][1];
    if (typeof want === "number" ? !(Math.abs(want - got) <= 1e-9 * Math.max(1, Math.abs(want))) : want !== got) err(g.id, "種子" + s, `正解錯：模板 ${got}，獨立計算 ${want}`);
    if (!B.distinct(r.o)) err(g.id, "種子" + s, "選項重複");
    r.o.slice(1).forEach(o => { if (!o[2]) err(g.id, "種子" + s, `錯誤選項 ${o[0]} 沒有錯因`); });
    r.o.forEach(o => { if (typeof o[1] === "number" && !isFinite(o[1])) err(g.id, "種子" + s, "數值不是有限數 " + o[0]); });
    if (g.sane && !g.sane(r.p)) err(g.id, "種子" + s, "參數不合理 " + JSON.stringify(r.p));
    if (!r.w.length) err(g.id, "種子" + s, "沒有解析");
    for (const t of [r.q, ...r.o.map(o => o[0]), ...r.w]) {
      if (bad.test(t)) err(g.id, "種子" + s, "不合理字串：" + t);
      const e = texErr(t); if (e) err(g.id, "種子" + s, "排版失敗：" + e + " ｜ " + t);
    }
  }
  rows.push([g.ch, g.id, seen.size, retry]);
  /* 仿歷屆的觀念題（英文、固定情境）情境本來就少，不警告 */
  if (seen.size < (g.en ? 3 : 10)) warn.push(`${g.id} 只有 ${seen.size} 種不同題目，容易背答案`);
}

/* B、C */
const learned = new Set(B.CH.filter(c => c.learned).map(c => c.id)), pool = B.G.filter(g => !g.en && learned.has(g.ch));
const st = {}; let day = new Date(2027, 0, 1), maxWeak = 0;
for (let d = 0; d < 120; d++, day.setDate(day.getDate() + 1)) {
  const ds = day.toISOString().slice(0, 10), items = B.pick(pool, st, ds);
  if (JSON.stringify(items) !== JSON.stringify(B.pick(pool, st, ds))) err("選題", ds, "同一天出了不同題目");
  const want = Math.min(8, pool.length);
  if (items.length !== want || new Set(items.map(i => i.id)).size !== want) err("選題", ds, "題數不對或有重複");
  if (items.some(i => !learned.has(B.GM[i.id].ch))) err("選題", ds, "出了沒學過的章節");
  const isW = g => ((st[g.id] || {}).need || 0) > 0, chosen = new Set(items.map(i => i.id));
  const nWeak = pool.filter(isW).length, w = items.filter(i => i.weak).length;
  const freeNon = pool.filter(g => !isW(g) && !chosen.has(g.id)).length;
  if (w > 4 && freeNon > 0) err("選題", ds, `錯題 ${w} 題超過 4 題，但還有 ${freeNon} 個沒錯過的觀念沒出`);
  if (w < Math.min(4, nWeak)) err("選題", ds, `錯題庫有 ${nWeak} 個，只出了 ${w} 題`);
  maxWeak = Math.max(maxWeak, w);
  const per = {}; items.forEach(i => per[B.GM[i.id].ch] = (per[B.GM[i.id].ch] || 0) + 1);
  /* 分散：A 章比 B 章多 2 題以上，而且 A 章有一般題時，B 章必須已經沒有可出的一般題 */
  for (const a in per) for (const b of new Set(pool.map(g => g.ch))) {
    if ((per[a] || 0) < (per[b] || 0) + 2) continue;
    const aNon = items.some(i => !i.weak && B.GM[i.id].ch === a), bFree = pool.some(g => g.ch === b && !isW(g) && !chosen.has(g.id));
    if (aNon && bFree) err("選題", ds, `章節不夠分散 ${JSON.stringify(per)}：${b} 還有題目可出`);
  }
  items.forEach((it, j) => B.record(st, it.id, Math.random() < 0.7, ds, d * 100 + j));
}
{ const s = {}; B.record(s, "x", false, "d1", 1); B.record(s, "x", true, "d1", 2); B.record(s, "x", true, "d1", 3);
  if (s.x.need !== 1) err("錯題規則", "-", "同一天答對兩次不應該就移出");
  B.record(s, "x", true, "d2", 4); if (s.x.need !== 0) err("錯題規則", "-", "隔天再答對應該移出");
  B.record(s, "y", false, "d1", 1); B.record(s, "y", true, "d2", 2); B.record(s, "y", false, "d3", 3); B.record(s, "y", true, "d4", 4);
  if (s.y.need !== 1) err("錯題規則", "-", "中間答錯要重新計算"); }

console.log("章節  模板            不同題目  需換種子");
rows.forEach(([c, id, n, r]) => console.log(c.padEnd(5), id.padEnd(15), String(n).padStart(7), String(r).padStart(8)));
B.CH.forEach(c => { if (!B.SUBJ.some(x => x.id === c.sub && x.plan.some(p => p[0] === c.id))) err(c.id, "-", `章節沒有放進筆記本：sub="${c.sub}"，或筆記本的 plan 沒有這章`); });
B.CH.forEach(c => { const n = B.G.filter(g => g.ch === c.id).length; if (n < 6) warn.push(`${c.id} ${c.name} 只有 ${n} 個模板，規則要求至少 6 個`); });
warn.forEach(w => console.log("⚠ " + w));
/* E. 計算題模式：輸入正解或陷阱的數字，要判成對應的選項；各種寫法都讀得懂 */
{ let n = 0;
  for (const g of B.G) for (let s = 1; s <= 60; s++) {
    const b = B.build(g.id, s * 2654435761 % 2 ** 31), u = B.unitOf(b); if (u === null) continue; n++;
    b.o.forEach((o, i) => { if (typeof o[1] !== "number" || b.o.some((q, j) => j !== i && Math.abs(q[1] - o[1]) <= 0.05 * Math.abs(o[1]))) return; const t = B.num(o[1]).replace("\\times10^{", "e").replace("}", "");
      const got = B.judge(b, B.readNum(t)); if (got !== i) err(g.id, "計算題", `輸入 ${t} 判成第 ${got} 個，應該是第 ${i} 個`); });
    if (B.judge(b, b.o[0][1] * 1.5) === 0) err(g.id, "計算題", "差 50% 也算對");
    if (/[\u4e00-\u9fff]/.test(u) && !/\\text\{/.test(u)) err(g.id, "計算題", "單位裡有中文：" + u);
  }
  const cases = [["2.5", "", 2.5], ["2.5e-4", "", 2.5e-4], ["2.5*10^-4", "", 2.5e-4], ["2.5×10^(−4)", "", 2.5e-4], ["2.5", "-4", 2.5e-4], ["-3.2E5", "", -3.2e5], [".5", "", 0.5], ["1/3", "", 1 / 3], ["1,000", "", 1000], ["abc", "", NaN], ["2.5", "x", NaN], ["", "", NaN]];
  cases.forEach(([a, e, v]) => { const r = B.readNum(a, e); if (!(isNaN(v) ? isNaN(r) : Math.abs(r - v) <= 1e-12 * Math.abs(v))) err("readNum", a + "|" + e, `讀成 ${r}`); });
  calcN = n; }
/* D. 模擬考：每章各出 per 題、不重複、同一週結果固定 */
{ const chs = B.CH.map(c => c.id), st = {};
  for (let w = 0; w < 30; w++) for (const per of [2, 3, 5]) {
    const key = "2027-01-" + w, ex = B.exam(chs, st, key, per), ex2 = B.exam(chs, st, key, per);
    if (JSON.stringify(ex) !== JSON.stringify(ex2)) err("exam", key, "同一週出的題目不固定");
    chs.forEach(ch => { const got = ex.filter(x => x.ch === ch), n = B.G.filter(g => g.ch === ch && !g.en).length;
      if (got.length !== Math.min(per, n)) err("exam", key, `${ch} 出了 ${got.length} 題，應該是 ${Math.min(per, n)}`);
      if (new Set(got.map(x => x.id)).size !== got.length) err("exam", key, ch + " 題目重複");
      if (got.some(x => B.GM[x.id].ch !== ch)) err("exam", key, ch + " 混到別章的題目");
      if (got.some(x => B.GM[x.id].en)) err("exam", key, ch + " 混到仿歷屆英文題"); });
    ex.forEach((x, i) => { B.build(x.id, x.s); if (i % 3 === 0) B.record(st, x.id, i % 2 === 0, key, w); });
  } }
/* F. 今日一小時的仿歷屆題：每個觀念都對得上歷屆統計、五個選項，出題次數跟歷屆次數同方向 */
{ const P = B.G.filter(g => g.en), K = B.PAST.k;
  P.forEach(g => { if (!K[g.pt]) err(g.id, "-", `觀念 ${g.pt} 不在歷屆統計 PAST.k`); else if (K[g.pt][0] < 2) err(g.id, "-", `觀念 ${g.pt} 歷屆只考過 ${K[g.pt][0]} 次，應放每日 8 題`);
    if (B.build(g.id, 7).o.length !== 5) err(g.id, "-", "仿歷屆題要 5 個選項"); });
  Object.entries(K).forEach(([pt, [n]]) => { if (n >= 2 && !P.some(g => g.pt === pt)) err("PAST.k", pt, `考過 ${n} 次但沒有仿歷屆模板`); });
  const w = Object.fromEntries(P.map(g => [g.pt, K[g.pt] ? K[g.pt][0] : 1])), cnt = {}, st = {};
  let day = new Date(2027, 0, 1);
  for (let d = 0; d < 200; d++, day.setDate(day.getDate() + 1)) {
    const ds = day.toISOString().slice(0, 10), it = B.pick(P, st, ds + "hour", 18, w);
    if (it.length !== 18 || new Set(it.map(x => x.id)).size !== 18) err("一小時", ds, "題數不對或有重複");
    it.forEach(x => { const pt = B.GM[x.id].pt; cnt[pt] = (cnt[pt] || 0) + 1; B.record(st, x.id, Math.random() < 0.75, ds, d); });
  }
  const hi = P.filter(g => w[g.pt] >= 15).map(g => cnt[g.pt] || 0), lo = P.filter(g => w[g.pt] <= 3).map(g => cnt[g.pt] || 0), avg = a => a.reduce((x, y) => x + y, 0) / (a.length || 1);
  if (!(avg(hi) > 2.5 * avg(lo))) err("一小時", "-", `常考觀念平均 ${avg(hi).toFixed(1)} 次，冷門觀念 ${avg(lo).toFixed(1)} 次，比例不夠懸殊`);
  if (P.some(g => !cnt[g.pt])) err("一小時", "-", "200 天內有觀念一次都沒出：" + P.filter(g => !cnt[g.pt]).map(g => g.pt).join(","));
  hourMsg = `；仿歷屆 ${P.length} 題，200 天內常考觀念平均出 ${avg(hi).toFixed(0)} 次、冷門 ${avg(lo).toFixed(0)} 次`; }
console.log(`\n${B.SUBJ.length} 本筆記本、${B.CH.length} 章、${B.G.length} 個模板，各跑 ${N} 組；選題模擬 120 天、模擬考 30 週（單日錯題最多 ${maxWeak} 題）：${fail ? fail + " 個錯誤" : "全部通過"}（可用計算題作答的題目 ${calcN} 組${hourMsg}）`);
process.exit(fail ? 1 : 0);
