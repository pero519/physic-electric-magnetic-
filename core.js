/* 出題引擎核心（瀏覽器與 node 共用）。章節內容放在 ch/*.js，用 BANK.add() 加入。
   章節格式見 ADD.md。 */
var BANK = (() => {
const R = String.raw;

/* 數字：3 位有效數字，太大太小用科學記號（KaTeX 字串） */
function num(x) {
  if (!isFinite(x)) return "NaN";
  if (x === 0) return "0";
  const s = x < 0 ? "-" : "", a = Math.abs(x);
  if (a >= 0.01 && a < 1e5) return s + String(+a.toPrecision(3));
  let e = Math.floor(Math.log10(a)), m = +(a / 10 ** e).toPrecision(3);
  if (m >= 10) { m = +(m / 10).toPrecision(3); e++; }
  return `${s}${m}\\times10^{${e}}`;
}
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
/* 倍數：mul(3,2,"r") → \tfrac{3}{2}r，mul(1,4,"E_0") → E_0/4 */
function mul(n, d, sym) {
  const g = gcd(n, d); n /= g; d /= g;
  if (d === 1) return n === 1 ? sym : `${n}${sym}`;
  return n === 1 ? `${sym}/${d}` : `\\tfrac{${n}}{${d}}${sym}`;
}
/* 帶正負號的電荷：qs(-2) → -2Q */
const qs = (v, u = "Q") => v === 0 ? "0" : (v < 0 ? "-" : "+") + (Math.abs(v) === 1 ? "" : Math.abs(v)) + u;

const CH = [], CARDS = [], G = [], GM = {}, SUBJ = [];
/* 筆記本（科目）：{id, name, c 封面色, cd 夜間封面色, cover 封面公式, plan:[[章節id, 章名]]}；plan 裡還沒有檔案的章節顯示「講義待上傳」 */
const subject = s => SUBJ.push(s);
/* 加入一章：{id, sub 所屬筆記本, name, when, learned, cards:[[id,標題,公式,[重點]]], templates:[{id,card,name,gen,ans,sane?}]} */
function add(c) {
  CH.push({ id: c.id, sub: c.sub, name: c.name, when: c.when || "", learned: !!c.learned });
  c.cards.forEach(x => CARDS.push({ id: x[0], ch: c.id, title: x[1], tex: x[2], pts: x[3] || [] }));
  c.templates.forEach(t => { t.ch = c.id; G.push(t); GM[t.id] = t; });
}

/* 亂數 mulberry32；hash 把字串變種子 */
const rng = a => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hash = s => { let h = 2166136261; for (const ch of s) h = Math.imul(h ^ ch.codePointAt(0), 16777619); return h >>> 0; };

/* 四個選項：文字不同，數值相差超過 1% */
function distinct(o) {
  for (let i = 0; i < o.length; i++) for (let j = i + 1; j < o.length; j++) {
    if (o[i][0] === o[j][0]) return false;
    const a = o[i][1], b = o[j][1];
    if (typeof a === "number" && typeof b === "number") { if (Math.abs(a - b) <= 0.01 * Math.max(Math.abs(a), Math.abs(b))) return false; }
    else if (String(a) === String(b)) return false;
  }
  return true;
}
/* 依種子出題；選項撞在一起就換下一個種子。同一個種子永遠得到同一題。 */
function build(id, seed) {
  const g = GM[id];
  for (let t = 0; t < 40; t++) {
    const f = rng(seed + t * 7919), k = (a, b) => a + Math.floor(f() * (b - a + 1));
    const r = g.gen(k, arr => arr[k(0, arr.length - 1)]);
    if (r.o.length !== 4 || !distinct(r.o)) continue;
    const ix = [0, 1, 2, 3];
    for (let i = 3; i; i--) { const j = k(0, i); [ix[i], ix[j]] = [ix[j], ix[i]]; }
    return Object.assign(r, { ix, tries: t });
  }
  throw new Error("cannot build " + id);
}

/* 選今天的題目
   pool：已學章節的模板；st：{模板id:{need,t}}；最多 4 題給錯題，其餘先出最久沒考的，並分散章節 */
function pick(pool, st, date, n = 8) {
  const f = rng(hash(date)), info = pool.map(g => ({ g, need: (st[g.id] || {}).need || 0, t: (st[g.id] || {}).t || 0, x: f() }));
  const per = {}, out = [];
  const take = (list, max) => {
    while (out.length < n && max-- > 0) {
      const c = list.filter(o => !out.includes(o));
      if (!c.length) return;
      c.sort((a, b) => (per[a.g.ch] || 0) - (per[b.g.ch] || 0) || a.t - b.t || a.x - b.x);
      out.push(c[0]); per[c[0].g.ch] = (per[c[0].g.ch] || 0) + 1;
    }
  };
  take(info.filter(o => o.need > 0), 4);
  take(info.filter(o => o.need === 0), n);
  /* 沒錯過的觀念不夠時才多補錯題（題庫很小時才會發生） */
  take(info, n);
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out.map(o => ({ id: o.g.id, s: Math.floor(f() * 2 ** 31), weak: o.need > 0 }));
}
/* 模擬考：chs 依順序的章節 id，每章各出 per 題（錯題優先、其次最久沒考）；同一個 key（週）結果固定 */
function exam(chs, st, key, per) {
  return chs.flatMap(ch => pick(G.filter(g => g.ch === ch), st, key + ch, per).map(x => ({ id: x.id, s: x.s, ch })));
}
/* 記錄作答：答錯 need=2；答對 need-1，但同一天最多算一次（避免當天重練馬上洗掉錯題） */
function record(st, id, ok, date, now) {
  const c = st[id] || (st[id] = { need: 0, t: 0 });
  if (!ok) { c.need = 2; c.okd = ""; }
  else if (c.need > 0 && c.okd !== date) { c.need--; c.okd = date; }
  c.t = now;
  return c;
}
return { record, R, num, mul, qs, add, subject, SUBJ, CH, CARDS, G, GM, rng, hash, distinct, build, pick, exam };
})();
if (typeof module !== "undefined") module.exports = BANK;
