/* Ch9 重力（講義 p.287–309）。G = 6.67×10⁻¹¹ */
(() => { const { R, num, add } = BANK;
/* 選項：正解 + 依序挑和已選選項差 6% 以上的陷阱，湊滿 4 個 */
const O = (D, v, c) => { const o = [[D(v), v]]; for (const [x, w] of c) { if (o.length === 4) break; if (isFinite(x) && o.every(([, y]) => Math.abs(x - y) > 0.06 * Math.max(Math.abs(x), Math.abs(y)))) o.push([D(x), x, w]); } return o; };
const U = u => x => "$" + num(x) + (u ? "\\," + u : "") + "$";
const GC = 6.67e-11, PI = Math.PI, sq = Math.sqrt, cb = Math.cbrt, ME = 5.98e24, RE = 6.37e6, DAY = 86400;
const UN = U(R`\mathrm N`), US = U(R`\mathrm s`), UKM = U(R`\mathrm{km}`), UKS = U(R`\mathrm{km/s}`), UG = U(R`\mathrm{m/s^2}`), UY = U(R`\text{年}`), UKG = U(R`\mathrm{kg}`), UM = U(R`\mathrm m`), UX = U(""), UE = U(R`\dfrac{GMm}{R}`), UMIN = U(R`\text{分鐘}`), UD = U(R`\text{天}`);
const three = (pick, F) => { const ds = []; while (ds.length < 3) { const x = pick(F); if (!ds.includes(x)) ds.push(x); } return ds; };
add({ id: "c9", sub: "og", name: "Ch9 重力", when: "振盪、重力學、流體力學", learned: true,
cards: [
  ["c9c1", "萬有引力與重力場", R`F=\dfrac{GMm}{r^2},\qquad \vec g=-\dfrac{GM}{r^2}\hat e_r`, [R`只對質點或「球體的球外」成立；其他形狀要積分（重疊原理）。`, R`細桿（長 $L$）延長線上距近端 $b$：$F=\dfrac{GMm}{b(b+L)}$（講義例 1）。`, R`圓環軸上距中心 $x$：$F=\dfrac{GMmx}{(x^2+R^2)^{3/2}}$（講義例 2）。`]],
  ["c9c2", "重力的高斯定律", R`-\oint\vec g\cdot d\vec A=4\pi GM_{in}`, [R`均勻球：球內 $g=\dfrac{GM}{R^3}r$（和 $r$ 成正比），球外 $g=\dfrac{GM}{r^2}$（講義例 3）。`, R`球殼中間 $R_1<d<R_2$：$M_{in}=M\dfrac{d^3-R_1^3}{R_2^3-R_1^3}$；殼內 $g=0$（講義例 4）。`, R`$g=\dfrac43\pi G\rho R$，所以 $g\propto\rho R$（講義例 6）。`, R`穿過地球的隧道（貫穿地心或任一弦）都是 SHM：$T=2\pi\sqrt{\dfrac{R^3}{GM}}\approx 84\,\text{分鐘}$；到地心 $\tfrac T4$，到另一端 $\tfrac T2$（講義例 7、8）。`]],
  ["c9c3", "重力位能與脫離速率", R`U=-\dfrac{GMm}{r},\qquad v_{esc}=\sqrt{\dfrac{2GM}{R}}`, [R`$U=mgy$ 只在地表附近成立；$U=0$ 選在無窮遠。`, R`脫離速率和發射方向無關（講義例 10：$v\propto\sqrt{M/R}$）。`, R`$v_{esc}=c$ 時的半徑 $R=\dfrac{2GM}{c^2}$（史瓦西半徑，講義例 11）。`]],
  ["c9c4", "克卜勒定律", R`T^2=\dfrac{4\pi^2}{GM}a^3,\qquad \dfrac{dA}{dt}=\dfrac{L}{2m}`, [R`第一：橢圓軌道，太陽在焦點；第二：等面積 = 角動量守恆，近日點最快。`, R`近日、遠日點：$r_pv_p=r_av_a$（講義例 15）。`, R`半長軸 $a=\dfrac{r_p+r_a}{2}$；以地球為單位 $T(\text{年})=a(\mathrm{AU})^{3/2}$（講義例 16）。`]],
  ["c9c5", "衛星與雙星", R`v=\sqrt{\dfrac{GM}{r}},\quad E=-\dfrac{GMm}{2r},\quad \omega_{\text{雙星}}=\sqrt{\dfrac{G(M+m)}{d^3}}`, [R`$K=\dfrac{GMm}{2r}$，$U=-\dfrac{GMm}{r}$，$E=-K$（講義例 18）。`, R`由圓軌道 $r_1$ 移到 $r_2$：$\Delta E=\dfrac{GMm}{2}\left(\dfrac1{r_1}-\dfrac1{r_2}\right)$（講義例 19）。`, R`由衛星週期和軌道半徑求中心天體質量：$M=\dfrac{4\pi^2r^3}{GT^2}$（講義例 20、21）。`, R`雙星繞共同質心：$M$ 離質心 $\dfrac{md}{M+m}$（講義例 22）。`]],
],
templates: [
{id:"c9_rod", card:"c9c1", name:"細桿延長線上的萬有引力", ans:p=>GC*p.M*p.m/(p.b*(p.b+p.L)), gen:(k,pick)=>{
 const M=pick([10,20,50,100,200]),m=pick([1,2,5,10]),b=pick([0.1,0.2,0.25,0.5,1]),L=pick([0.5,1,2,3]),F=GC*M*m/(b*(b+L));
 return{p:{M,m,b,L},q:R`長 $${L}\,\mathrm m$、質量 $${M}\,\mathrm{kg}$ 的均勻細桿，延長線上距離較近端 $${b}\,\mathrm m$ 處有一質量 $${m}\,\mathrm{kg}$ 的質點。兩者間的萬有引力多大？`,
  o:O(UN,F,[[GC*M*m/(b*b),"細桿不是質點，不能全部放在近端。"],[GC*M*m/((b+L/2)**2),"只有球體才能把質量集中在質心計算。"],[GC*M*m/((b+L)**2),"不能把質量全放在遠端。"],[GC*M*m/(L*L),"距離不是桿長。"]]),
  w:[R`取 $dM=\dfrac MLdx$，$F=\displaystyle\int_0^L\dfrac{Gm\,dM}{(b+x)^2}=\dfrac{GMm}{b(b+L)}$（講義例 1）。`,R`$F=\dfrac{6.67\times10^{-11}\cdot${M}\cdot${m}}{${b}\cdot${num(b+L)}}=${num(F)}\,\mathrm N$。`]}}},
{id:"c9_in", card:"c9c2", name:"均勻星球內外的重力場", ans:p=>p.x<1?p.g0*p.x:p.g0/(p.x*p.x), gen:(k,pick)=>{
 const g0=pick([9.8,3.7,1.62,8.9,24.8]),x=pick([0.2,0.25,0.4,0.5,0.75,0.8,1.5,2,2.5,3,4]),inn=x<1,g=inn?g0*x:g0/(x*x);
 return{p:{g0,x},q:R`把某星球視為半徑 $R$ 的均勻實心球，表面重力加速度 $${g0}\,\mathrm{m/s^2}$。距球心 $r=${x}R$ 處的重力場大小是多少？${inn?"（假想挖一條通到該處的細隧道）":""}`,
  o:O(UG,g,inn?[[g0/(x*x),"球內不能用 GM/r²：只有半徑 r 內的質量有貢獻。"],[g0,"地底下的 g 不是常數。"],[g0*x*x,"M_in ∝ r³，除以 r² 後 g ∝ r，不是 r²。"],[g0*(1-x),"g 和 r 成正比，不是和深度成正比。"]]:[[g0*x,"球外要用平方反比，g ∝ r 只在球內。"],[g0/x,"萬有引力是平方反比。"],[g0,"離開星球 g 會變小。"],[g0/(x*x*x),"是 1/r²，不是 1/r³。"]]),
  w:[inn?R`高斯定律：$g\cdot4\pi r^2=4\pi GM\dfrac{r^3}{R^3}\Rightarrow g=\dfrac{GM}{R^3}r=g_0\dfrac rR$（講義例 3）。`:R`球外整顆星球像質點：$g=\dfrac{GM}{r^2}=g_0\left(\dfrac Rr\right)^2$（講義例 3）。`,R`$g=${num(g)}\,\mathrm{m/s^2}$。`]}}},
{id:"c9_shell", card:"c9c2", name:"厚球殼內部的重力場", ans:p=>(p.d**3-p.r1**3)/(p.r2**3-p.r1**3), gen:(k,pick)=>{
 const r1=pick([1,2,3]),r2=r1+pick([1,2,3]),d=r1+(r2-r1)*pick([0.25,0.5,0.75]),f=(d**3-r1**3)/(r2**3-r1**3);
 return{p:{r1,r2,d},q:R`質量 $M$ 均勻分布的厚球殼，內半徑 $${r1}\,\mathrm m$、外半徑 $${r2}\,\mathrm m$。距球心 $d=${num(d)}\,\mathrm m$ 處（在殼的物質裡）的重力場，是 $\dfrac{GM}{d^2}$ 的幾倍？`,
  o:O(UX,f,[[(d-r1)/(r2-r1),"質量和體積成正比，要用 r³ 的差，不是半徑的差。"],[d**3/r2**3,"內半徑以內是空的，要扣掉 R₁³。"],[1,"高斯面只包住一部分殼的質量。"],[(d*d-r1*r1)/(r2*r2-r1*r1),"體積要用 r³。"]]),
  w:[R`取半徑 $d$ 的高斯面，$M_{in}=M\dfrac{d^3-R_1^3}{R_2^3-R_1^3}$（講義例 4）。`,R`$g=\dfrac{GM_{in}}{d^2}$，倍數 $=\dfrac{${num(d)}^3-${r1}^3}{${r2}^3-${r1}^3}=${num(f)}$。`]}}},
{id:"c9_moon", card:"c9c2", name:"由 g 和密度比求星球半徑", ans:p=>p.gn/p.gd/p.rho*6400, gen:(k,pick)=>{
 const [gn,gd]=pick([[1,6],[3,8],[1,4],[2,5],[9,10],[1,3]]),rho=pick([0.6,0.7,0.8,1.2,0.5]),gr=gn/gd,Rm=gr/rho*6400;
 return{p:{gn,gd,rho},q:R`某衛星表面的重力加速度約為地球的 $\tfrac{${gn}}{${gd}}$，平均密度約為地球的 $${rho}$ 倍。地球半徑取 $6400\,\mathrm{km}$，這顆衛星的半徑約多少？`,
  o:O(UKM,Rm,[[gr*rho*6400,"g ∝ ρR，所以 R ∝ g/ρ，密度比要用除的。"],[6400*sq(gr),"質量不同；g = 4πGρR/3，要用密度。"],[rho/gr*6400,"比例倒過來了：R ∝ g/ρ。"],[gr/(rho*rho)*6400,"g ∝ ρR，密度只有一次方。"]]),
  w:[R`$g=\dfrac{GM}{R^2}=\dfrac{G}{R^2}\cdot\dfrac43\pi R^3\rho=\dfrac43\pi G\rho R\Rightarrow g\propto\rho R$（講義例 6）。`,R`$R=\dfrac{g_r}{\rho_r}R_E=\dfrac{${num(gr)}}{${rho}}\cdot6400=${num(Rm)}\,\mathrm{km}$。`]}}},
{id:"c9_tun", card:"c9c2", name:"穿過星球隧道的時間", ans:p=>{const T=2*PI*sq((p.R*1e6)**3/(GC*p.M*1e24));return p.ask?T/2:T/4;}, gen:(k,pick)=>{
 const M=pick([0.642,4.87,5.98,10,20]),Rr=pick([3.39,6.05,6.37,8,10]),ask=pick([0,1]),Rm=Rr*1e6,Mk=M*1e24,T=2*PI*sq(Rm**3/(GC*Mk)),t=ask?T/2:T/4,g=GC*Mk/Rm**2;
 return{p:{M,R:Rr,ask},q:R`把質量 $${M}\times10^{24}\,\mathrm{kg}$、半徑 $${Rr}\times10^6\,\mathrm m$ 的星球視為均勻球，${ask?"沿一條不通過球心的直線（弦）挖一條光滑隧道，物體在一端由靜止放入，滑到另一端":"從地表挖一條通到球心的光滑直井，物體由井口靜止落下，到達球心"}需要多少時間？`,
  o:O(US,t,[[ask?T/4:T/2,ask?"一端到另一端是半個週期，不是四分之一。":"到球心只走了四分之一個週期。"],[T,"一個完整週期是來回一趟。"],[sq(2*Rm/g),"隧道內的重力會隨位置改變，不是等加速度。"],[T/(2*PI),"√(R³/GM) 是 1/ω，不是時間。"]]),
  w:[R`隧道內受力和離球心距離成正比，是 SHM：$\omega=\sqrt{\dfrac{GM}{R^3}}$，$T=2\pi\sqrt{\dfrac{R^3}{GM}}=${num(T)}\,\mathrm s$（講義例 7、8）。`,ask?R`沿任一弦都是同一個週期，到另一端 $t=\tfrac T2=${num(t)}\,\mathrm s$。`:R`由地表到球心是 $\tfrac14$ 週期：$t=${num(t)}\,\mathrm s$。`]}}},
{id:"c9_esc", card:"c9c3", name:"其他星球的脫離速率", ans:p=>p.v*sq(p.b/p.a), gen:(k,pick)=>{
 const v=pick([10,11.2]),a=pick([0.5,2,3,4,5,9]);let b;do{b=pick([0.5,2,4,8,9,16,25,100]);}while(b===a);const ve=v*sq(b/a);
 return{p:{v,a,b},q:R`地表的脫離速率約 $${v}\,\mathrm{km/s}$。某行星半徑是地球的 $${a}$ 倍、質量是地球的 $${b}$ 倍，它表面的脫離速率約多少？`,
  o:O(UKS,ve,[[v*b/a,"v = √(2GM/R)，比例要開根號。"],[v*sq(a/b),"M 在分子、R 在分母，比例倒過來了。"],[v*sq(b),"半徑也變了。"],[v*sq(b)/a,"根號要包住 M/R 整個。"],[v*sq(b/(a*a)),"是 √(M/R)，不是 √(M/R²)（那是 g 的比例）。"]]),
  w:[R`$\dfrac12mv^2-\dfrac{GMm}{R}=0\Rightarrow v_{esc}=\sqrt{\dfrac{2GM}{R}}\propto\sqrt{\dfrac MR}$（講義例 10）。`,R`$v=${v}\sqrt{\dfrac{${b}}{${a}}}=${num(ve)}\,\mathrm{km/s}$。`]}}},
{id:"c9_schw", card:"c9c3", name:"史瓦西半徑", ans:p=>2*GC*p.m*10**p.e/9e16, gen:(k,pick)=>{
 const m=pick([1,1.99,2,3,5,5.98,7.35]),e=pick([22,24,27,30,31]),M=m*10**e,Rs=2*GC*M/9e16;
 return{p:{m,e},q:R`質量 $${m}\times10^{${e}}\,\mathrm{kg}$ 的星體若塌縮成黑洞（表面脫離速率等於光速 $3\times10^8\,\mathrm{m/s}$），半徑是多少？`,
  o:O(UM,Rs,[[GC*M/9e16,"由 √(2GM/R) = c，分子有 2。"],[2*GC*M/3e8,"光速要平方。"],[sq(2*GC*M)/3e8,"R = 2GM/c²，不用開根號。"],[4*GC*M/9e16,"R = 2GM/c²，不是 4GM/c²。"]]),
  w:[R`令 $\sqrt{\dfrac{2GM}{R}}=c\Rightarrow R=\dfrac{2GM}{c^2}$（講義例 11）。`,R`$R=\dfrac{2\cdot6.67\times10^{-11}\cdot${num(M)}}{(3\times10^8)^2}=${num(Rs)}\,\mathrm m$。`]}}},
{id:"c9_orb", card:"c9c5", name:"地球衛星的速率或週期", ans:p=>{const r=RE+p.h*1000;return p.ask?2*PI*sq(r**3/(GC*ME))/60:sq(GC*ME/r)/1000;}, gen:(k,pick)=>{
 const h=pick([300,400,600,1000,2000,3630,6370,10000,20200]),ask=pick([0,1]),r=RE+h*1000,hm=h*1000;
 const q=R`衛星在地表上方 $${h}\,\mathrm{km}$ 處繞地球作圓周運動（地球質量 $5.98\times10^{24}\,\mathrm{kg}$、半徑 $6370\,\mathrm{km}$）。它的${ask?"週期":"軌道速率"}是多少？`;
 if(!ask){const v=sq(GC*ME/r)/1000;return{p:{h,ask},q,o:O(UKS,v,[[sq(GC*ME/hm)/1000,"軌道半徑要從地心算：r = R + h。"],[sq(2*GC*ME/r)/1000,"√(2GM/r) 是脫離速率。"],[sq(GC*ME/RE)/1000,"這是貼地衛星的速率，要用 r = R + h。"],[sq(GC*ME/r),"算出來是 m/s，要換成 km/s。"]]),w:[R`$\dfrac{GMm}{r^2}=\dfrac{mv^2}{r}\Rightarrow v=\sqrt{\dfrac{GM}{r}}$，$r=${num(r)}\,\mathrm m$（講義例 18）。`,R`$v=${num(v*1000)}\,\mathrm{m/s}=${num(v)}\,\mathrm{km/s}$。`]};}
 const T=2*PI*sq(r**3/(GC*ME))/60;
 return{p:{h,ask},q,o:O(UMIN,T,[[2*PI*sq(hm**3/(GC*ME))/60,"軌道半徑要從地心算：r = R + h。"],[sq(r**3/(GC*ME))/60,"T = 2π√(r³/GM)，別漏了 2π。"],[2*PI*sq(RE**3/(GC*ME))/60,"這是貼地衛星的週期，要用 r = R + h。"],[2*PI*sq(r**3/(GC*ME)),"秒要換成分鐘。"]]),w:[R`$\dfrac{GMm}{r^2}=mr\left(\dfrac{2\pi}{T}\right)^2\Rightarrow T=2\pi\sqrt{\dfrac{r^3}{GM}}$（講義例 18）。`,R`$r=${num(r)}\,\mathrm m$，$T=${num(T*60)}\,\mathrm s=${num(T)}\,\text{分鐘}$。`]}}},
{id:"c9_sync", card:"c9c5", name:"同步衛星的高度", ans:p=>(cb(GC*ME*(p.T*3600)**2/(4*PI*PI))-RE)/1000, gen:(k,pick)=>{
 const T=pick([6,8,10,12,16,20,24,30,36,48]),Ts=T*3600,r=cb(GC*ME*Ts*Ts/(4*PI*PI)),h=(r-RE)/1000;
 return{p:{T},q:R`繞地球圓周運動的衛星週期為 $${T}\,\text{小時}$（地球質量 $5.98\times10^{24}\,\mathrm{kg}$、半徑 $6370\,\mathrm{km}$）。它離地表多高？`,
  o:O(UKM,h,[[r/1000,"算出來的是到地心的距離，要減掉地球半徑。"],[(sq(GC*ME*Ts*Ts/(4*PI*PI))-RE)/1000,"T² ∝ r³，要開立方根。"],[(cb(GC*ME*Ts*Ts/(2*PI))-RE)/1000,"(2π/T)² 的 2π 也要平方。"],[(cb(GC*ME*Ts*Ts/(4*PI*PI))-6370)/1000,"單位要一致：地球半徑是 6.37×10⁶ m。"]]),
  w:[R`$\dfrac{GM}{r^3}=\omega^2=\left(\dfrac{2\pi}{T}\right)^2\Rightarrow r=\sqrt[3]{\dfrac{GMT^2}{4\pi^2}}=${num(r)}\,\mathrm m$（講義例 20）。`,R`高度 $h=r-R=${num(h)}\,\mathrm{km}$。`]}}},
{id:"c9_mass", card:"c9c5", name:"由衛星週期求行星質量", ans:p=>4*PI*PI*(p.r*1e8)**3/(GC*(p.T*DAY)**2), gen:(k,pick)=>{
 const r=pick([1.5,2.5,3.84,4.22,6.71,10.7]),T=pick([1.77,3.55,7.15,16.7,27.3]),rm=r*1e8,Ts=T*DAY,M=4*PI*PI*rm**3/(GC*Ts*Ts);
 return{p:{r,T},q:R`某衛星繞行星作圓周運動，週期 $${T}\,\text{天}$，軌道半徑 $${r}\times10^5\,\mathrm{km}$。行星的質量約多少？`,
  o:O(UKG,M,[[4*PI*PI*rm**3/(GC*T*T),"週期要換成秒。"],[4*PI*PI*(rm/1000)**3/(GC*Ts*Ts),"km 要換成 m。"],[4*PI*PI*rm**2/(GC*Ts*Ts),"T² ∝ r³，半徑是三次方。"],[2*PI*rm**3/(GC*Ts*Ts),"(2π/T)² 的 2π 也要平方。"]]),
  w:[R`$\dfrac{GMm}{r^2}=mr\left(\dfrac{2\pi}{T}\right)^2\Rightarrow M=\dfrac{4\pi^2r^3}{GT^2}$（講義例 21）。`,R`$r=${num(rm)}\,\mathrm m$，$T=${num(Ts)}\,\mathrm s$，$M=${num(M)}\,\mathrm{kg}$。`]}}},
{id:"c9_kep", card:"c9c4", name:"由近日點、遠日點求週期", ans:p=>((p.p+p.a)/2)**1.5, gen:(k,pick)=>{
 const pp=pick([0.5,1,1.5,2]),aa=pick([3.5,5.5,7.5,9.5,15.5]),a=(pp+aa)/2,T=a**1.5;
 return{p:{p:pp,a:aa},q:R`某小行星繞太陽的橢圓軌道，近日點距離 $${pp}\,\mathrm{AU}$、遠日點 $${aa}\,\mathrm{AU}$（$1\,\mathrm{AU}$ 是地球軌道半徑）。它的公轉週期約多少？`,
  o:O(UY,T,[[aa**1.5,"要用半長軸 (r_p + r_a)/2，不是遠日點距離。"],[(pp+aa)**1.5,"近日點加遠日點是長軸，要除以 2。"],[a*a,"T² ∝ a³，所以 T = a^(3/2)。"],[a**(2/3),"T² ∝ a³，指數是 3/2。"],[a,"週期不和半長軸成正比。"]]),
  w:[R`半長軸 $a=\dfrac{${pp}+${aa}}{2}=${num(a)}\,\mathrm{AU}$。`,R`克卜勒第三定律（和地球比）：$\dfrac{T^2}{1^2}=\dfrac{a^3}{1^3}\Rightarrow T=${num(a)}^{3/2}=${num(T)}\,\text{年}$（講義例 16）。`]}}},
{id:"c9_kepv", card:"c9c4", name:"遠日點的速率", ans:p=>p.v*p.rp/p.ra, gen:(k,pick)=>{
 const rp=pick([0.4,0.59,0.75,1,1.5]),ra=pick([5,10,18,35,40]),v=pick([30,40,54,60,70]),va=v*rp/ra;
 return{p:{rp,ra,v},q:R`彗星繞太陽的橢圓軌道，近日點距離 $${rp}\,\mathrm{AU}$、遠日點距離 $${ra}\,\mathrm{AU}$。若它在近日點的速率是 $${v}\,\mathrm{km/s}$，在遠日點的速率是多少？`,
  o:O(UKS,va,[[v*ra/rp,"離太陽越遠越慢；比例倒過來了。"],[v*sq(rp/ra),"在近、遠日點速度和半徑垂直，角動量 mvr 守恆，不用開根號。"],[v*(rp/ra)**2,"角動量是 mvr，半徑只有一次方。"],[v,"角動量守恆，速率會變。"]]),
  w:[R`近日、遠日點速度垂直於半徑，角動量守恆：$mv_pr_p=mv_ar_a$（講義例 15）。`,R`$v_a=${v}\cdot\dfrac{${rp}}{${ra}}=${num(va)}\,\mathrm{km/s}$。`]}}},
{id:"c9_trans", card:"c9c5", name:"衛星換到較高軌道所需能量", ans:p=>(1/p.a-1/p.b)/2, gen:(k,pick)=>{
 const a=pick([1,2,3,4]),b=a+pick([1,2,3,4,5,7]),E=(1/a-1/b)/2;
 return{p:{a,b},q:R`質量 $m$ 的太空船在半徑 $${a===1?"":a}R$ 的圓軌道上繞質量 $M$ 的行星運行，要移到半徑 $${b}R$ 的圓軌道，至少需要多少能量？`,
  o:O(UE,E,[[1/a-1/b,"只算了位能變化；動能會跟著減少，總能量 E = −GMm/2r。"],[1/(2*a),"這是脫離到無窮遠所需的能量。"],[(1/a-1/b)/4,"E = −GMm/(2r)，係數是 ½。"],[1/(2*b),"這只是新軌道的動能；要算兩個軌道的總能量差。"]]),
  w:[R`圓軌道總能量 $E=-\dfrac{GMm}{2r}$（講義例 18）。`,R`$\Delta E=-\dfrac{GMm}{2(${b}R)}+\dfrac{GMm}{2(${a===1?"":a}R)}=${num(E)}\dfrac{GMm}{R}$（講義例 19）。`]}}},
{id:"c9_bin", card:"c9c5", name:"雙星的質心位置與週期", ans:p=>p.ask?2*PI*sq((p.d*1e11)**3/(GC*(p.M+p.m)*1e30))/DAY:p.m*p.d/(p.M+p.m), gen:(k,pick)=>{
 const M=pick([2,3,4,6,10]);let m;do{m=pick([1,2,3,5]);}while(m>=M);const d=pick([0.5,1,1.5,2,3]),ask=pick([0,1]);
 const q=R`兩顆星質量分別為 $M=${M}\times10^{30}\,\mathrm{kg}$ 和 $m=${m}\times10^{30}\,\mathrm{kg}$，相距 $${d}\times10^{11}\,\mathrm m$，在彼此的引力下繞共同質心作圓周運動。${ask?"它們的週期是多少？":R`質量 $M$ 的那顆星離質心多遠？（以 $10^{11}\,\mathrm m$ 為單位）`}`;
 if(!ask){const x=m*d/(M+m);return{p:{M,m,d,ask},q,o:O(UX,x,[[M*d/(M+m),"重的星離質心比較近；這是 m 到質心的距離。"],[d/2,"質量不同，質心不在中點。"],[m*d/M,"分母是總質量 M + m。"],[d,"兩顆星都繞質心轉。"]]),w:[R`$MR=m(d-R)\Rightarrow R=\dfrac{md}{M+m}$（講義例 22）。`,R`$R=\dfrac{${m}\cdot${d}}{${M+m}}=${num(x)}$（$\times10^{11}\,\mathrm m$）。`]};}
 const dm=d*1e11,Mt=(M+m)*1e30,T=2*PI*sq(dm**3/(GC*Mt))/DAY;
 return{p:{M,m,d,ask},q,o:O(UD,T,[[2*PI*sq(dm**3/(GC*M*1e30))/DAY,"兩顆星都在動，要用總質量 M + m。"],[2*PI*sq((dm/2)**3/(GC*Mt))/DAY,"引力的距離是 d，不是到質心的距離。"],[2*PI*sq(dm**3/(GC*Mt)),"秒要換成天。"],[2*PI*sq(dm**3/(GC*m*1e30))/DAY,"要用總質量 M + m。"]]),w:[R`$\dfrac{GMm}{d^2}=MR\omega^2$，$R=\dfrac{md}{M+m}\Rightarrow\omega=\sqrt{\dfrac{G(M+m)}{d^3}}$（講義例 22）。`,R`$T=\dfrac{2\pi}{\omega}=${num(T*DAY)}\,\mathrm s=${num(T)}\,\text{天}$。`]}}},
{id:"c9_k_orb", card:"c9c4", name:"觀念：軌道與克卜勒定律", ans:()=>"a", gen:(k,pick)=>{
 const T=["行星在近日點的速率最快","克卜勒第二定律（等面積）就是角動量守恆","T² ∝ a³ 也適用於橢圓軌道，只要用半長軸","圓軌道衛星的總能量等於負的動能","圓軌道半徑越大，衛星速率越小、週期越長","脫離速率和發射方向無關","要讓衛星移到較高的圓軌道，總能量要增加","衛星移到較高的圓軌道後，動能變小"];
 const F=[["行星在遠日點的速率最快","角動量守恆：距離越遠速率越慢。"],["圓軌道半徑越大，衛星速率越大","v = √(GM/r)，半徑越大越慢。"],["克卜勒第二定律是力學能守恆的結果","等面積定律來自角動量守恆（中心力）。"],["T² ∝ a³ 只適用於圓軌道","把半徑換成半長軸，橢圓軌道也成立。"],["圓軌道衛星的總能量是正的","束縛軌道 E = −GMm/2r < 0。"],["脫離速率和發射方向有關，垂直向上最小","能量是純量，脫離速率和方向無關。"],["衛星移到較高的圓軌道後，動能變大","K = GMm/2r，r 越大 K 越小。"],["要讓衛星移到較高的圓軌道，總能量要減少","E = −GMm/2r，r 越大 E 越大（越接近 0）。"]];
 const a=pick(T),ds=three(pick,F);
 return{p:{},q:"下列關於行星、衛星軌道的敘述何者正確？",o:[[a,"a"],...ds.map((x,i)=>[x[0],"bcd"[i],x[1]])],w:[R`圓軌道：$v=\sqrt{GM/r}$，$K=\dfrac{GMm}{2r}$，$U=-\dfrac{GMm}{r}$，$E=-K$。`,R`克卜勒：等面積 $\Leftrightarrow$ 角動量守恆；$T^2\propto a^3$（$a$ 是半長軸）。`]}}},
{id:"c9_k_fld", card:"c9c2", name:"觀念：重力場與高斯定律", ans:()=>"a", gen:(k,pick)=>{
 const T=["均勻實心球內部的重力場和到球心的距離成正比","均勻球殼內部（空心處）的重力場為零","地球中心的重力場為零","F = GMm/r² 只對質點或球體的球外成立","表面重力加速度 g 和星球的密度與半徑的乘積成正比","從地表往上或往下走，重力場都會變小","沿任何一條穿過均勻星球的光滑隧道，物體都作同週期的簡諧運動"];
 const F=[["地球中心的重力場最大","球心處 M_in = 0，g = 0。"],["均勻球殼內部的重力場和到球心的距離成反比","殼內 M_in = 0，g 處處為零。"],["均勻實心球內部的重力場和距離平方成反比","球內 g = GMr/R³，和 r 成正比。"],["細桿對外面質點的引力，可以把質量全部放在桿的中點來算","只有球對稱才能集中在中心；細桿要積分。"],["U = mgy 在任何高度都適用","只在地表附近（g 幾乎不變）才適用；一般要用 −GMm/r。"],["越長的弦隧道，穿過所需的時間越長","所有弦隧道的週期都是 2π√(R³/GM)。"]];
 const a=pick(T),ds=three(pick,F);
 return{p:{},q:"下列關於重力場的敘述何者正確？",o:[[a,"a"],...ds.map((x,i)=>[x[0],"bcd"[i],x[1]])],w:[R`高斯定律：$g\cdot4\pi r^2=4\pi GM_{in}$；球內 $g\propto r$，球外 $g\propto1/r^2$，殼內 $g=0$。`,R`$g=\dfrac43\pi G\rho R$（講義例 3、4、6、7）。`]}}},
]});
})();
