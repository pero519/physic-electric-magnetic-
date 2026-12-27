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

/* 把模板加進已經有的章節（觀念題放在 ch/concept.js） */
function more(ch, ts) { ts.forEach(t => { t.ch = ch; G.push(t); GM[t.id] = t; }); }

/* 亂數 mulberry32；hash 把字串變種子 */
const rng = a => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hash = s => { let h = 2166136261; for (const ch of s) h = Math.imul(h ^ ch.codePointAt(0), 16777619); return h >>> 0; };

/* 選項（4 個，仿歷屆題 5 個）：文字不同，數值相差超過 1% */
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
    const r = g.gen(k, arr => arr[k(0, arr.length - 1)]), n = g.n || 4;
    if (!r.o || r.o.length !== n || !distinct(r.o)) continue;
    const ix = [...Array(n).keys()];
    for (let i = n - 1; i; i--) { const j = k(0, i); [ix[i], ix[j]] = [ix[j], ix[i]]; }
    return Object.assign(r, { ix, tries: t });
  }
  throw new Error("cannot build " + id);
}

/* 選今天的題目
   pool：已學章節的模板；st：{模板id:{need,t}}；最多 4 題給錯題，其餘先出最久沒考的，並分散章節
   w（選填）：{章節id:權重}，有給就照權重分配各章題數（今日一小時照歷屆出題比例），沒給就平均分散 */
function pick(pool, st, date, n = 8, w = null) {
  const f = rng(hash(date)), info = pool.map(g => ({ g, need: (st[g.id] || {}).need || 0, t: (st[g.id] || {}).t || 0, x: f() }));
  const per = {}, out = [], off = {};
  /* 分組：權重表裡有這個觀念（g.pt）就按觀念分，否則按章分 */
  const gk = g => w && g.pt && g.pt in w ? g.pt : g.ch;
  if (w) info.forEach(o => { const k = gk(o.g); if (!(k in off)) off[k] = f(); });
  /* 有權重時：(已出題數 + 每組一個隨機偏移) ÷ 權重，越小越先出；偏移讓小的組偶爾也輪得到 */
  const key = g => { const k = gk(g); return w ? ((per[k] || 0) + off[k]) / (w[k] || 1e-9) : per[k] || 0; };
  const take = (list, max) => {
    while (out.length < n && max-- > 0) {
      const c = list.filter(o => !out.includes(o));
      if (!c.length) return;
      c.sort((a, b) => key(a.g) - key(b.g) || a.t - b.t || a.x - b.x);
      out.push(c[0]); const k = gk(c[0].g); per[k] = (per[k] || 0) + 1;
    }
  };
  take(info.filter(o => o.need > 0), 4);
  take(info.filter(o => o.need === 0), n);
  /* 沒錯過的觀念不夠時才多補錯題（題庫很小時才會發生） */
  take(info, n);
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out.map(o => ({ id: o.g.id, s: Math.floor(f() * 2 ** 31), weak: o.need > 0 }));
}
/* 模擬考：chs 依順序的章節 id，每章各出 per 題（只用原本的中文題，仿歷屆英文題留給今日一小時）（錯題優先、其次最久沒考）；同一個 key（週）結果固定 */
function exam(chs, st, key, per) {
  return chs.flatMap(ch => pick(G.filter(g => g.ch === ch && !g.en), st, key + ch, per).map(x => ({ id: x.id, s: x.s, ch })));
}
/* ===== 計算題模式 ===== */
/* 可以輸入數字作答的題目：正解是數字，選項文字是「數字＋單位」；回傳單位（KaTeX 字串，可能是空的），不行就回傳 null */
function unitOf(b) {
  const t = b.o[0][0], v = b.o[0][1];
  if (typeof v !== "number") return null;
  /* 有別的選項和正解差不到 5%，輸入數字分不出來，就維持選擇題 */
  if (b.o.some((o, i) => i && typeof o[1] === "number" && Math.abs(o[1] - v) <= 0.05 * Math.max(Math.abs(o[1]), Math.abs(v)))) return null;
  const pre = "$" + num(v); if (!t.startsWith(pre)) return null;
  const rest = t.slice(pre.length);
  if (rest === "$") return "";
  return /^\\,[^$，；]*\$$/.test(rest) ? "$" + rest.slice(2) : null;
}
/* 讀數字：2.5、-3e-4、2.5*10^-4、2.5×10^(−4)、1/3；ex 是另外填的 10 的次方 */
function readNum(a, ex) {
  a = String(a || "").trim().replace(/[×xX＊]/g, "*").replace(/[−–—－]/g, "-").replace(/[，,]/g, "").replace(/\s+/g, "").replace(/．/g, ".");
  ex = String(ex || "").trim().replace(/[−–—－]/g, "-").replace(/\s+/g, "");
  if (!a) return NaN;
  let m = a.match(/^([+-]?(?:\d+\.?\d*|\.\d+))(?:e([+-]?\d+)|\*10\^\(?([+-]?\d+)\)?)?$/i), v;
  if (m) v = +m[1] * 10 ** +(m[2] || m[3] || 0);
  else if ((m = a.match(/^([+-]?\d+\.?\d*)\/(\d+\.?\d*)$/))) v = +m[1] / +m[2];
  else return NaN;
  if (ex) { if (!/^[+-]?\d+$/.test(ex)) return NaN; v *= 10 ** +ex; }
  return v;
}
/* 對答案：最接近的選項在 2% 以內就算選了它（正解 0、陷阱 1–3），都不像就是 -1 */
function judge(b, x) {
  let best = -1, be = 0.02;
  b.o.forEach((o, i) => { const v = o[1]; if (typeof v !== "number") return; const e = v === 0 ? (x === 0 ? 0 : 1) : Math.abs(x - v) / Math.abs(v); if (e <= be) { be = e; best = i; } });
  return best;
}
/* 記錄作答：答錯 need=2；答對 need-1，但同一天最多算一次（避免當天重練馬上洗掉錯題） */
function record(st, id, ok, date, now) {
  const c = st[id] || (st[id] = { need: 0, t: 0 });
  if (!ok) { c.need = 2; c.okd = ""; }
  else if (c.need > 0 && c.okd !== date) { c.need--; c.okd = date; }
  c.t = now;
  return c;
}
return { record, R, num, mul, qs, add, more, subject, SUBJ, CH, CARDS, G, GM, rng, hash, distinct, build, pick, exam, unitOf, readNum, judge };
})();
if (typeof module !== "undefined") module.exports = BANK;
