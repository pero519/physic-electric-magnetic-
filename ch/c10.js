/* Ch10 流體力學（講義 p.313–331）。g = 9.8 m/s²，1 atm = 1.013×10⁵ Pa */
(() => { const { R, num, add } = BANK;
/* 選項：正解 + 依序挑和已選選項差 6% 以上的陷阱，湊滿 4 個 */
const O = (D, v, c) => { const o = [[D(v), v]]; for (const [x, w] of c) { if (o.length === 4) break; if (isFinite(x) && o.every(([, y]) => Math.abs(x - y) > 0.06 * Math.max(Math.abs(x), Math.abs(y)))) o.push([D(x), x, w]); } return o; };
const U = u => x => "$" + num(x) + (u ? "\\," + u : "") + "$";
const G = 9.8, P0 = 1.013e5, PI = Math.PI, sq = Math.sqrt, DEG = x => x * 180 / PI;
const UP = U(R`\mathrm{Pa}`), UN = U(R`\mathrm N`), UV = U(R`\mathrm{m/s}`), US = U(R`\mathrm s`), UKM = U(R`\mathrm{km}`), UC = U(R`\mathrm{cm}`), UD = U(R`{}^\circ`), UPC = U(R`\%`);
const three = (pick, F) => { const ds = []; while (ds.length < 3) { const x = pick(F); if (!ds.includes(x)) ds.push(x); } return ds; };
const LIQ = [["水", 1000], ["海水", 1030], ["油", 800], ["酒精", 790], ["水銀", 13600]];
add({ id: "c10", sub: "og", name: "Ch10 流體力學", when: "振盪、重力學、流體力學", learned: true,
cards: [
  ["c10c1", "靜止流體的壓力", R`p=p_0+\rho gh,\qquad dp=\rho g\,dy`, [R`$1\,\mathrm{atm}=1.013\times10^5\,\mathrm{Pa}=760\,\mathrm{mmHg}$；計示壓力 = $\rho gh$（不含大氣壓）。`, R`大氣密度固定：$h=\dfrac{p_0}{\rho_0g}\approx8\,\mathrm{km}$；隨高度線性減為 0：$\dfrac{2p_0}{\rho_0g}\approx16\,\mathrm{km}$（講義例 1）。`, R`水平加速 $a$ 的水槽：$\tan\theta=\dfrac ag$；旋轉容器液面 $y=\dfrac{\omega^2r^2}{2g}$（講義例 3、4）。`, R`U 型管液柱振動 $\omega=\sqrt{\dfrac{2g}{L}}$；水壩總力 $F=\tfrac12\rho gwH^2$；加速電梯 $\Delta p=\rho(g+a)\Delta h$（講義例 5、7、8）。`, R`馬德堡半球：拉開的力 $F=\pi R^2\Delta P$（用截面積，不是球面積，講義例 6）。`]],
  ["c10c2", "帕斯卡原理與浮力", R`\dfrac{F_1}{A_1}=\dfrac{F_2}{A_2},\qquad F_B=\rho_{\text{液}}V_{\text{排}}g`, [R`油壓機：力放大 $\dfrac{A_2}{A_1}$ 倍，移動距離縮小同樣倍數，功相等。`, R`漂浮：$\dfrac{V_{\text{浸}}}{V}=\dfrac{\rho}{\rho_{\text{液}}}$（講義例 9）。`, R`兩層液體：浸在上層的比例 $=\dfrac{\rho_2-\rho}{\rho_2-\rho_1}$（講義例 9B）。`, R`一端用繩吊著的細桿：力矩平衡，浸入比例 $1-\sqrt{1-s}$（講義例 10）。`, R`漂浮的方塊上下振動：$T=2\pi\sqrt{\dfrac{\rho L}{\rho_Lg}}=2\pi\sqrt{\dfrac{L_0}{g}}$（$L_0$ 是浸入深度，講義例 11）。`]],
  ["c10c3", "連續方程式與伯努利方程式", R`A_1v_1=A_2v_2,\qquad p+\tfrac12\rho v^2+\rho gy=\text{定值}`, [R`連續 = 質量守恆；伯努利 = 能量守恆；只適用理想流體（不可壓縮、無黏滯、穩流、無旋）。`, R`同一高度：流速快處壓力小（講義例 12）。`, R`托里切利：小孔流速 $v=\sqrt{2gx}$；水位由 $H$ 降到 $\tfrac H2$：$T=\dfrac{A_1}{A_2}\left(\sqrt{\dfrac{2H}{g}}-\sqrt{\dfrac Hg}\right)$（講義例 13）。`, R`文氏管：$v=\sqrt{\dfrac{2a^2(\rho'-\rho)gh}{\rho(A^2-a^2)}}$（講義例 14）。`, R`水龍頭水柱變細：$A_1v_1=A_2v_2$ 配合 $v_2^2-v_1^2=2gh$（講義例 15）；虹吸管出口 $v=\sqrt{2gd_2}$（講義例 16）。`]],
],
templates: [
{id:"c10_p", card:"c10c1", name:"液體中的絕對壓力或計示壓力", ans:p=>(p.abs?P0:0)+LIQ[p.i][1]*G*p.h, gen:(k,pick)=>{
 const i=pick([0,1,2,3,4]),[nm,rho]=LIQ[i],h=i===4?pick([0.1,0.2,0.3,0.5,0.76]):pick([2,5,8,10,15,20,30,50]),abs=pick([0,1]),pg=rho*G*h,p=(abs?P0:0)+pg;
 return{p:{i,h,abs},q:R`${nm}的密度 $${rho}\,\mathrm{kg/m^3}$，液面上方是 $1\,\mathrm{atm}$ 的大氣。液面下 $${h}\,\mathrm m$ 處的${abs?"絕對壓力":"計示壓力（壓力計的讀數）"}是多少？`,
  o:O(UP,p,[[abs?pg:P0+pg,abs?"絕對壓力要加上液面的大氣壓。":"計示壓力不含大氣壓。"],[(abs?P0:0)+rho*h,"ρgh 要乘 g。"],[(abs?P0:0)+rho/1000*G*h,"密度要用 kg/m³。"],[abs?P0-pg:2*pg,abs?"越深壓力越大，是加 ρgh。":"p = ρgh，沒有 2。"]]),
  w:[R`$\rho gh=${rho}\cdot9.8\cdot${h}=${num(pg)}\,\mathrm{Pa}$。`,abs?R`絕對壓力 $p=p_0+\rho gh=${num(p)}\,\mathrm{Pa}$。`:"計示壓力只算 ρgh，就是上面的值。"]}}},
{id:"c10_hyd", card:"c10c2", name:"油壓機需要的力", ans:p=>p.M*G*(p.d1/p.d2)**2, gen:(k,pick)=>{
 const d1=pick([2,3,4,5,6]),d2=pick([20,25,30,40,50,60]),M=pick([500,800,1000,1200,1500,2000]),F=M*G*(d1/d2)**2;
 return{p:{d1,d2,M},q:R`油壓千斤頂的小活塞直徑 $${d1}\,\mathrm{cm}$、大活塞直徑 $${d2}\,\mathrm{cm}$。要在大活塞上撐起 $${M}\,\mathrm{kg}$ 的汽車，小活塞上至少要施多大的力？`,
  o:O(UN,F,[[M*G*d1/d2,"壓力相等是 F/A，面積和直徑的平方成正比。"],[M*G,"帕斯卡原理傳的是壓力，不是力；小活塞的力會變小。"],[M*G*(d2/d1)**2,"比例倒過來了，小活塞用的力比較小。"],[M*(d1/d2)**2,"質量要乘 g 才是重量。"]]),
  w:[R`$\dfrac{F_1}{A_1}=\dfrac{F_2}{A_2}\Rightarrow F_1=Mg\left(\dfrac{d_1}{d_2}\right)^2$。`,R`$F_1=${M}\cdot9.8\cdot\left(\dfrac{${d1}}{${d2}}\right)^2=${num(F)}\,\mathrm N$。`]}}},
{id:"c10_atm", card:"c10c1", name:"大氣層的高度", ans:p=>(p.lin?2:1)*P0/(p.rho*G)/1000, gen:(k,pick)=>{
 const rho=pick([1.15,1.2,1.22,1.25,1.29,1.3]),lin=pick([0,1]),h=(lin?2:1)*P0/(rho*G)/1000;
 return{p:{rho,lin},q:R`海平面大氣壓 $1.013\times10^5\,\mathrm{Pa}$、空氣密度 $${rho}\,\mathrm{kg/m^3}$。若空氣密度${lin?"隨高度增加而線性遞減到 0":"不隨高度改變"}，大氣層高度約多少？`,
  o:O(UKM,h,[[(lin?1:2)*P0/(rho*G)/1000,lin?"密度線性減小時，平均密度只有一半，高度要加倍。":"密度不變時 p₀ = ρgh，沒有 2。"],[P0/(2*rho*G)/1000,lin?"密度變小，大氣層會更高，不是更矮。":"p₀ = ρgh，不用除以 2。"],[(lin?2:1)*P0/rho/1000,"要除以 g。"],[(lin?2:1)*P0/(rho*G),"答案要換成 km。"]]),
  w:[lin?R`$\rho(y)=\rho_0\left(1-\dfrac yh\right)$，$p_0=\displaystyle\int_0^h\rho g\,dy=\tfrac12\rho_0gh$（講義例 1）。`:R`$p_0=\rho_0gh$（講義例 1）。`,R`$h=\dfrac{${lin?2:""}p_0}{\rho_0g}=${num(h)}\,\mathrm{km}$。`]}}},
{id:"c10_tilt", card:"c10c1", name:"水平加速水槽的液面傾角", ans:p=>DEG(Math.atan(p.a/G)), gen:(k,pick)=>{
 const a=pick([0.5,0.8,1,1.2,1.5,2,2.5,3,4,4.9,5,6,7,8,9]),th=DEG(Math.atan(a/G));
 return{p:{a},q:R`開口水槽以 $${a}\,\mathrm{m/s^2}$ 的水平加速度前進。穩定後液面和水平面的夾角是多少？`,
  o:O(UD,th,[[DEG(Math.atan(G/a)),"tan θ = a/g，比例倒過來了。"],[DEG(Math.asin(a/G)),"由 dp 的關係得到的是 tan θ = a/g，不是 sin。"],[DEG(Math.acos(a/G)),"由 dp 的關係得到的是 tan θ = a/g，不是 cos。"],[a/G*90,"角度和 a/g 不是線性關係。"],[DEG(a/G),"a/g 是 tan θ，要取反正切，不能直接當弧度。"],[DEG(Math.atan(2*a/G)),"tan θ = a/g，沒有 2。"],[DEG(Math.atan(a/(2*G))),"tan θ = a/g，沒有 ½。"]]),
  w:[R`水平：$dp=\rho a\,dx$；鉛直：$dp=\rho g\,dy$。等壓面（液面）$\tan\theta=\dfrac{dy}{dx}=\dfrac ag$（講義例 3）。`,R`$\theta=\tan^{-1}\dfrac{${a}}{9.8}=${num(th)}{}^\circ$。`]}}},
{id:"c10_rot", card:"c10c1", name:"旋轉容器的液面高度差", ans:p=>100*(2*PI*p.n/60)**2*p.r*p.r/(2*G), gen:(k,pick)=>{
 const n=pick([30,45,60,90,120]),r=pick([0.05,0.08,0.1,0.15,0.2]),w=2*PI*n/60,y=100*w*w*r*r/(2*G);
 return{p:{n,r},q:R`裝水的圓筒容器半徑 $${r}\,\mathrm m$，繞中心軸以每分鐘 $${n}$ 轉旋轉。穩定後，邊緣和中心的液面高度差是多少？`,
  o:O(UC,y,[[100*w*w*r*r/G,"y = ω²r²/(2g)，分母有 2。"],[100*n*n*r*r/(2*G),"轉速要換成 rad/s：ω = 2πn/60。"],[100*w*r*r/(2*G),"ω 要平方。"],[100*w*w*r/(2*G),"r 要平方。"]]),
  w:[R`$\omega=\dfrac{2\pi\cdot${n}}{60}=${num(w)}\,\mathrm{rad/s}$；$dp=\rho\omega^2r\,dr=\rho g\,dy\Rightarrow y=\dfrac{\omega^2r^2}{2g}$（講義例 4）。`,R`$y=\dfrac{${num(w)}^2\cdot${r}^2}{2\cdot9.8}=${num(y)}\,\mathrm{cm}$。`]}}},
{id:"c10_ut", card:"c10c1", name:"U 型管液柱振動的週期", ans:p=>2*PI*sq(p.L/(2*G)), gen:(k,pick)=>{
 const L=pick([0.15,0.2,0.25,0.3,0.4,0.5,0.6,0.75,0.8,1,1.2,1.5]),T=2*PI*sq(L/(2*G));
 return{p:{L},q:R`均勻 U 型管內液柱總長 $${L}\,\mathrm m$（無黏滯），把一側液面壓下一點後放手。液面振動的週期是多少？`,
  o:O(US,T,[[2*PI*sq(L/G),"液面下降 x 時兩側高度差是 2x，回復力是 2ρAgx。"],[2*PI*sq(2*L/G),"ω² = 2g/L，根號裡是 L/(2g)。"],[2*PI*sq(L/(4*G)),"高度差是 2x，不是 4x。"],[sq(L/(2*G)),"週期還要乘 2π。"]]),
  w:[R`一側下降 $x$，兩側高度差 $2x$：$-\rho A(2x)g=\rho AL\ddot x\Rightarrow\omega=\sqrt{\dfrac{2g}{L}}$（講義例 5）。`,R`$T=2\pi\sqrt{\dfrac{L}{2g}}=${num(T)}\,\mathrm s$。`]}}},
{id:"c10_dam", card:"c10c1", name:"水壩受的水平總力", ans:p=>0.5*1000*G*p.w*p.H*p.H, gen:(k,pick)=>{
 const H=pick([5,10,20,30,50]),w=pick([10,20,50,100,200]),F=0.5*1000*G*w*H*H;
 return{p:{H,w},q:R`寬 $${w}\,\mathrm m$ 的水壩後方蓄水深 $${H}\,\mathrm m$。水對壩面的總力（不計大氣壓）是多少？`,
  o:O(UN,F,[[1000*G*w*H*H,"壓力隨深度增加，平均是 ρgH/2，不能全用底部壓力。"],[0.5*1000*G*H*H,"還要乘壩寬 w。"],[0.5*1000*G*w*H,"dF = ρg(H − y)w dy 積分得 H²。"],[1000*G*w*H*H/3,"那是對底部的力矩除以 H 的係數；總力是 ½ρgwH²。"]]),
  w:[R`$dF=\rho g(H-y)w\,dy$，$F=\displaystyle\int_0^H\rho g(H-y)w\,dy=\tfrac12\rho gwH^2$（講義例 7）。`,R`$F=\tfrac12\cdot1000\cdot9.8\cdot${w}\cdot${H}^2=${num(F)}\,\mathrm N$。`]}}},
{id:"c10_magd", card:"c10c1", name:"拉開馬德堡半球的力", ans:p=>PI*(p.r/100)**2*(1-p.f)*P0, gen:(k,pick)=>{
 const r=pick([10,15,20,25,30]),f=pick([0.1,0.2,0.3,0.5]),Rm=r/100,dP=(1-f)*P0,F=PI*Rm*Rm*dP;
 return{p:{r,f},q:R`兩個半徑 $${r}\,\mathrm{cm}$ 的銅半球合成球，抽氣後球內壓力為 $${f}\,\mathrm{atm}$，外面是 $1\,\mathrm{atm}$（$1.013\times10^5\,\mathrm{Pa}$）。至少要多大的力才能把兩半拉開？`,
  o:O(UN,F,[[2*PI*Rm*Rm*dP,"沿拉開方向的合力等於壓差乘「截面積」πR²，不是半球面積。"],[4*PI*Rm*Rm*dP,"壓力在各方向的分量會抵消，只看截面積 πR²。"],[PI*Rm*Rm*P0,"球內還有壓力，要用內外壓差。"],[PI*r*r*dP,"cm 要換成 m。"]]),
  w:[R`半球曲面上的壓力，在拉開方向的合力等於壓差乘截面積：$F=\pi R^2\Delta P$（講義例 6）。`,R`$\Delta P=${num(1-f)}\,\mathrm{atm}=${num(dP)}\,\mathrm{Pa}$，$F=\pi\cdot${Rm}^2\cdot${num(dP)}=${num(F)}\,\mathrm N$。`]}}},
{id:"c10_flt", card:"c10c2", name:"漂浮物體露出液面的比例", ans:p=>100*(1-p.s/p.L), gen:(k,pick)=>{
 const [nm,s,ln,L]=pick([["冰",0.92,"海水",1.03],["冰",0.92,"水",1],["鋼塊",7.8,"水銀",13.6],["木塊",0.6,"水",1],["木塊",0.6,"油",0.8],["鉛塊",11.3,"水銀",13.6],["塑膠塊",0.9,"水",1],["鐵塊",7.9,"水銀",13.6],["軟木",0.25,"水",1],["蠟塊",0.9,"海水",1.03],["木塊",0.7,"海水",1.03],["銅塊",8.9,"水銀",13.6],["鋁塊",2.7,"水銀",13.6],["冰",0.92,"甘油",1.26]]),x=100*(1-s/L);
 return{p:{s,L},q:R`比重 $${s}$ 的${nm}漂浮在比重 $${L}$ 的${ln}上。露出液面的體積占全部的百分之幾？`,
  o:O(UPC,x,[[100*s/L,"s/s_液 是浸在液體裡的比例，露出的要用 1 減。"],[100*(1-s),"浮力用的是液體密度，不是水。"],[100*(L-s),"比例要用除的：1 − s/s_液。"],[100*(L-s)/s,"分母要用液體的比重：1 − s/s_液。"],[100*s/(s+L),"浸入比例是 s/s_液，不是 s/(s + s_液)。"],[50,"漂浮不代表剛好一半露出，要看密度比。"]]),
  w:[R`漂浮：$\rho_{\text{液}}V_{\text{浸}}g=\rho Vg\Rightarrow\dfrac{V_{\text{浸}}}{V}=\dfrac{${s}}{${L}}=${num(s/L)}$（講義例 9）。`,R`露出：$1-${num(s/L)}=${num(x/100)}$，即 $${num(x)}\%$。`]}}},
{id:"c10_two", card:"c10c2", name:"兩層液體中的物塊", ans:p=>100*(p.r2-p.r)/(p.r2-p.r1), gen:(k,pick)=>{
 const [nm,r,n1,r1,n2,r2]=pick([["鋼塊",7.8,"水",1,"水銀",13.6],["鋁塊",2.7,"水",1,"水銀",13.6],["銅塊",8.9,"水",1,"水銀",13.6],["鉛塊",11.3,"水",1,"水銀",13.6],["塑膠塊",0.9,"油",0.8,"水",1],["木塊",0.85,"油",0.7,"水",1],["鐵塊",7.9,"水",1,"水銀",13.6],["鋅塊",7.1,"水",1,"水銀",13.6],["蠟塊",0.9,"油",0.8,"海水",1.03],["冰塊",0.92,"油",0.8,"水",1],["銀塊",10.5,"水",1,"水銀",13.6]]),x=100*(r2-r)/(r2-r1);
 return{p:{r,r1,r2},q:R`比重 $${r}$ 的立方${nm}浮在比重 $${r2}$ 的${n2}上，再倒入比重 $${r1}$ 的${n1}，直到${n1}面剛好和物塊頂面齊平。物塊高度有百分之幾浸在${n1}裡？`,
  o:O(UPC,x,[[100*(r-r1)/(r2-r1),"這是浸在下層液體的比例。"],[100*(1-r/r2),"上層液體也提供浮力，不能只看下層。"],[100*r/r2,"上層液體也提供浮力，要一起算。"],[100*(r2-r)/r2,"分母要用兩層液體的密度差。"],[100*(r2-r)/(r2+r1),"分母是兩層液體的密度「差」。"],[50,"不是剛好一半，要用浮力平衡算。"]]),
  w:[R`設物塊高 $h$、浸在上層 $h'$：$\rho_2A(h-h')g+\rho_1Ah'g=\rho Ahg$（講義例 9B）。`,R`$\dfrac{h'}{h}=\dfrac{\rho_2-\rho}{\rho_2-\rho_1}=\dfrac{${r2}-${r}}{${r2}-${r1}}=${num(x/100)}$，即 $${num(x)}\%$。`]}}},
{id:"c10_rod", card:"c10c2", name:"一端吊起、一端浮在水中的細桿", ans:p=>100*(1-sq(1-p.s)), gen:(k,pick)=>{
 const s=pick([0.19,0.3,0.36,0.4,0.5,0.51,0.6,0.64,0.75,0.84,0.91]),f=1-sq(1-s);
 return{p:{s},q:R`比重 $${s}$ 的均勻細桿，一端用繩子吊在水面上方，另一端自由浮在水中，平衡時桿是斜的。桿長有百分之幾浸在水裡？`,
  o:O(UPC,100*f,[[100*s,"這是自由漂浮的比例；繩子也撐住了一部分，要用力矩平衡。"],[100*sq(s),"由力矩平衡得 f(2 − f) = s，f = 1 − √(1 − s)。"],[100*(1-s),"由力矩平衡得 f(2 − f) = s。"],[100*s/2,"浮力作用在浸水段的中點，要用力矩平衡解二次方程式。"]]),
  w:[R`對繩子那端取力矩：$F_B\left(\ell-\dfrac{\ell'}{2}\right)\cos\theta=W\dfrac{\ell}{2}\cos\theta$，$F_B\propto\ell'$，$W\propto s\ell$（講義例 10）。`,R`令 $f=\dfrac{\ell'}{\ell}$：$f(2-f)=s\Rightarrow f=1-\sqrt{1-${s}}=${num(f)}$，即 $${num(100*f)}\%$。`]}}},
{id:"c10_bob", card:"c10c2", name:"漂浮方塊上下振動的週期", ans:p=>2*PI*sq(p.s/p.sl*p.L/100/G), gen:(k,pick)=>{
 const L=pick([5,8,10,20,30,40]),[s,sl,ln]=pick([[0.5,1,"水"],[0.6,1,"水"],[0.8,1,"水"],[0.9,1.03,"海水"],[0.6,0.8,"油"],[7.8,13.6,"水銀"]]),L0=s/sl*L/100,T=2*PI*sq(L0/G);
 return{p:{L,s,sl},q:R`邊長 $${L}\,\mathrm{cm}$、比重 $${s}$ 的立方體漂浮在比重 $${sl}$ 的${ln}上，把它往下壓一點後放手。上下振動的週期是多少？`,
  o:O(US,T,[[2*PI*sq(L/100/G),"要用浸入的深度 L₀ = (ρ/ρ_L)L，不是整個邊長。"],[2*PI*sq(sl/s*L/100/G),"比例倒過來了：浸入深度是 (ρ/ρ_L)L。"],[2*PI*sq((L/100-L0)/G),"要用浸在液體裡的深度，不是露出的部分。"],[2*PI*sq(s/sl*L/G),"cm 要換成 m。"]]),
  w:[R`多壓下 $x$，浮力多 $\rho_LL^2xg$：$\rho L^3\ddot x=-\rho_LL^2gx\Rightarrow\omega=\sqrt{\dfrac{\rho_Lg}{\rho L}}$（講義例 11）。`,R`$T=2\pi\sqrt{\dfrac{\rho L}{\rho_Lg}}=2\pi\sqrt{\dfrac{${num(L0)}}{9.8}}=${num(T)}\,\mathrm s$。`]}}},
{id:"c10_bern", card:"c10c3", name:"水管上樓後的壓力", ans:p=>{const v2=p.v1*(p.d1/p.d2)**2;return p.p1*1e5+0.5*1000*(p.v1*p.v1-v2*v2)-1000*G*p.h;}, gen:(k,pick)=>{
 let d1,d2,v1,p1,h,v2,p2;do{d1=pick([2,2.5,3,4]);d2=pick([1,1.5,2]);v1=pick([0.5,1,1.5,2]);p1=pick([2,3,4,5]);h=pick([3,5,8,10]);v2=v1*(d1/d2)**2;p2=p1*1e5+500*(v1*v1-v2*v2)-1000*G*h;}while(d2>=d1||p2<0.3e5);
 return{p:{d1,d2,v1,p1,h},q:R`水以 $${v1}\,\mathrm{m/s}$ 流進內徑 $${d1}\,\mathrm{cm}$ 的水管，此處絕對壓力 $${p1}\times10^5\,\mathrm{Pa}$。水管接到高 $${h}\,\mathrm m$ 的二樓，那裡管徑 $${d2}\,\mathrm{cm}$。二樓水管內的壓力是多少？`,
  o:O(UP,p2,[[p1*1e5-1000*G*h,"管子變細，流速變快，壓力還要再降 ½ρ(v₂² − v₁²)。"],[p1*1e5+500*(v1*v1-v2*v2),"高了 h，壓力還要減 ρgh。"],[p1*1e5+500*(v1*v1-(v1*d1/d2)**2)-1000*G*h,"流量 Av 守恆，面積和直徑平方成正比。"],[p1*1e5-500*(v1*v1-v2*v2)-1000*G*h,"流速變快的地方壓力變小，½ρ(v₁² − v₂²) 的正負號弄反了。"]]),
  w:[R`連續方程式：$v_2=v_1\left(\dfrac{d_1}{d_2}\right)^2=${num(v2)}\,\mathrm{m/s}$。`,R`伯努利：$p_2=p_1+\tfrac12\rho(v_1^2-v_2^2)-\rho gh=${num(p2)}\,\mathrm{Pa}$（講義例 12）。`]}}},
{id:"c10_drain", card:"c10c3", name:"水槽水位降到一半的時間", ans:p=>p.ra*(sq(2*p.H/G)-sq(p.H/G)), gen:(k,pick)=>{
 const A1=pick([0.5,1,2,4]),A2=pick([1,2,4,5,10]),H=pick([0.5,1,2,3,5]),ra=A1*1e4/A2,T=ra*(sq(2*H/G)-sq(H/G));
 return{p:{ra,H},q:R`截面積 $${A1}\,\mathrm{m^2}$ 的開口水槽裝了 $${H}\,\mathrm m$ 深的水，底部開一個 $${A2}\,\mathrm{cm^2}$ 的小洞。水位降到 $${num(H/2)}\,\mathrm m$ 需要多少時間？`,
  o:O(US,T,[[ra*sq(2*H/G),"這是全部流完的時間；流速會越來越慢，前一半流得比較快。"],[ra*sq(2*H/G)/2,"流速會變，不能把全部流完的時間直接除以 2。"],[ra*0.5*sq(H/(2*G)),"小孔流速隨水位下降而變慢，不能一直用初速。"],[A1/A2*(sq(2*H/G)-sq(H/G)),"cm² 要換成 m²。"]]),
  w:[R`托里切利 $v=\sqrt{2gx}$；$A_1\,dx=-A_2\sqrt{2gx}\,dt$（講義例 13）。`,R`$T=\dfrac{A_1}{A_2}\left(\sqrt{\dfrac{2H}{g}}-\sqrt{\dfrac Hg}\right)=${num(ra)}\cdot${num(sq(2*H/G)-sq(H/G))}=${num(T)}\,\mathrm s$。`]}}},
{id:"c10_vent", card:"c10c3", name:"文氏管測流速", ans:p=>sq(2*p.a**2*12600*G*p.h/100/(1000*(p.A**2-p.a**2))), gen:(k,pick)=>{
 const A=pick([20,30,40,50,60]),h=pick([1,2,3,5,8]);let a;do{a=pick([5,10,15,20]);}while(a>=A);
 const hm=h/100,v=sq(2*a*a*12600*G*hm/(1000*(A*A-a*a)));
 return{p:{A,a,h},q:R`水流過文氏管：入口截面積 $${A}\,\mathrm{cm^2}$、窄處 $${a}\,\mathrm{cm^2}$，接在兩處的水銀壓力計高度差 $${h}\,\mathrm{cm}$（水銀 $13600$、水 $1000\,\mathrm{kg/m^3}$）。入口處的水流速是多少？`,
  o:O(UV,v,[[sq(2*a*a*13600*G*hm/(1000*(A*A-a*a))),"壓力計兩側上方都是水，壓差是 (ρ′ − ρ)gh。"],[sq(2*a*a*12600*G*hm/(1000*A*A)),"由伯努利得 v²(A²/a² − 1)，分母是 A² − a²。"],[v*A/a,"這是窄處的流速。"],[sq(2*a*a*12600*G*h/(1000*(A*A-a*a))),"高度差要換成 m。"]]),
  w:[R`連續：$V=\dfrac Aav$；伯努利：$p_1-p_2=\tfrac12\rho(V^2-v^2)$；壓力計：$p_1-p_2=(\rho'-\rho)gh$（講義例 14）。`,R`$v=\sqrt{\dfrac{2a^2(\rho'-\rho)gh}{\rho(A^2-a^2)}}=${num(v)}\,\mathrm{m/s}$（面積比不必換單位）。`]}}},
{id:"c10_fau", card:"c10c3", name:"水龍頭水柱變細求出口流速", ans:p=>sq(2*G*p.h/((p.A1/p.A2)**2-1)), gen:(k,pick)=>{
 const A1=pick([3,4,5,6,8]),h=pick([0.05,0.1,0.15,0.2,0.3]);let A2;do{A2=pick([1,2,3,4,5]);}while(A2>=A1);
 const r=A1/A2,v1=sq(2*G*h/(r*r-1));
 return{p:{A1,A2,h},q:R`水從水龍頭鉛直流下，出口截面積 $${A1}\times10^{-4}\,\mathrm{m^2}$，在出口下方 $${h}\,\mathrm m$ 處水柱截面積縮為 $${A2}\times10^{-4}\,\mathrm{m^2}$。出口處的水流速是多少？`,
  o:O(UV,v1,[[v1*r,"這是下方的流速，題目問出口。"],[sq(2*G*h),"出口已經有初速，水柱變細的比例決定了它。"],[sq(2*G*h/(r-1)),"A₁v₁ = A₂v₂，速度比是面積比，平方後才放進能量式。"],[sq(2*G*h/(r*r+1)),"v₂² − v₁² = 2gh，是減號。"]]),
  w:[R`連續：$v_2=\dfrac{A_1}{A_2}v_1=${num(r)}v_1$；兩處都是大氣壓，伯努利得 $v_2^2-v_1^2=2gh$（講義例 15）。`,R`$v_1^2\left(${num(r)}^2-1\right)=2\cdot9.8\cdot${h}\Rightarrow v_1=${num(v1)}\,\mathrm{m/s}$。`]}}},
{id:"c10_k_bern", card:"c10c3", name:"觀念：連續方程式與伯努利", ans:()=>"a", gen:(k,pick)=>{
 const T=["同一高度的水平管中，流速越快的地方壓力越小","連續方程式 Av = 定值 是質量守恆的結果","伯努利方程式是能量守恆的結果","p = p₀ + ρgh 只適用於靜止的流體","虹吸管出口的流速只由液面到出口的高度差決定","連續方程式和伯努利方程式都只適用於理想流體","1 atm 大約可以支撐 76 cm 高的水銀柱"];
 const F=[["同一高度的水平管中，流速越快的地方壓力越大","伯努利：流速快、壓力小。"],["管子越粗的地方流速越快","Av = 定值，截面積大處流速慢。"],["伯努利方程式是動量守恆的結果","它是功能原理（能量守恆）。"],["p = p₀ + ρgh 也能直接用在流動的流體","流動時要用伯努利方程式。"],["虹吸管出口的流速和管子最高點的高度有關","出口流速 √(2gd₂) 只看液面到出口的落差。"],["1 atm 大約可以支撐 76 cm 高的水柱","76 cm 是水銀；水柱約 10.3 m。"]];
 const a=pick(T),ds=three(pick,F);
 return{p:{},q:"下列關於流體的敘述何者正確？",o:[[a,"a"],...ds.map((x,i)=>[x[0],"bcd"[i],x[1]])],w:[R`連續：$A_1v_1=A_2v_2$（質量守恆）；伯努利：$p+\tfrac12\rho v^2+\rho gy=\text{定值}$（能量守恆）。`,"兩者都只適用理想流體；靜止流體才用 p = p₀ + ρgh。"]}}},
{id:"c10_k_buoy", card:"c10c2", name:"觀念：壓力、帕斯卡與浮力", ans:()=>"a", gen:(k,pick)=>{
 const T=["浮力等於物體排開的流體重量","完全浸沒後，物體再往深處沉，浮力不變","漂浮物體浸入液體的體積比等於物體密度除以液體密度","電梯向上加速時，液體中上下兩點的壓力差變成 ρ(g + a)Δh","同一深度的壓力和容器的形狀無關","油壓機可以放大力，但輸出的功不會大於輸入的功","流體中某點的壓力和方向無關，是純量"];
 const F=[["浮力永遠等於物體自身的重量","只有漂浮（靜止）時浮力才等於重量；一般等於排開液體的重量。"],["完全浸沒的物體沉得越深，浮力越大","浮力 = ρ液 V排 g，和深度無關。"],["油壓機輸出的功比輸入的功大","力放大，移動距離等比例縮小，功相等。"],["電梯向上加速時，液體中的壓力差不變","Δp = ρ(g + a)Δh，會變大。"],["容器越寬，底部同深度的壓力越大","p = p₀ + ρgh，和容器形狀無關。"],["壓力有方向，是向量","靜止流體中某點的壓力在各方向都相同，是純量。"]];
 const a=pick(T),ds=three(pick,F);
 return{p:{},q:"下列關於靜止流體的敘述何者正確？",o:[[a,"a"],...ds.map((x,i)=>[x[0],"bcd"[i],x[1]])],w:[R`阿基米德：$F_B=\rho_{\text{液}}V_{\text{排}}g$；帕斯卡：封閉流體的壓力變化原樣傳到各處。`,R`$p=p_0+\rho gh$ 只和深度有關；加速電梯 $\Delta p=\rho(g+a)\Delta h$（講義例 8）。`]}}},
]});
})();
