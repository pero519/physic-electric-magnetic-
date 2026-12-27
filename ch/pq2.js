/* 仿歷屆題：振盪、重力、流體、波動、熱學（Ch8–Ch14） */
(() => { const { R, num } = BANK, { O5, U, C5, X } = BANK.PQ;
const UM = U(R`\mathrm m`), US = U(R`\mathrm s`), UV = U(R`\mathrm{m/s}`), UJ = U(R`\mathrm J`), UK = U(R`\mathrm K`), UHz = U(R`\mathrm{Hz}`), UR = U(R`\mathrm{rad/s}`), UPa = U(R`\mathrm{Pa}`), USK = U(R`\mathrm{J/K}`), UMin = U(R`\mathrm{min}`), U0 = U("");
const rad = d => d * Math.PI / 180, sn = d => Math.sin(rad(d)), cs = d => Math.cos(rad(d)), RG = 8.314, KB = 1.38e-23;
const T = s => [s, s];   /* 文字選項：值就是文字本身 */
const OT = (a, ds) => [T(a), ...ds.map(([t, w]) => [t, t, w])];

/* ===== Ch8 振盪 ===== */
X("c8", [
{id:"p8_shm", card:"c8c1", pt:"shm", name:"簡諧運動方程式：鉛直彈簧、速度", ans:p=>p.a, gen:(k,pick)=>{
 const ty=k(0,2);
 if(ty<2){const w=pick([2,4,5,10]),s=+(10/w/w).toFixed(3),A=pick([0.05,0.1,0.2]),wa=w*w*A,ys=`${num(A)}`;
  const a=ty?R`$a(t)=${num(wa)}\cos(${w}t)$`:R`$y(t)=-${ys}\cos(${w}t)$`;
  return{p:{a},q:R`A mass hangs from a vertical spring. At equilibrium the spring is stretched by $${num(s)}\,\mathrm m$. The mass is pulled downward an additional $${ys}\,\mathrm m$ from equilibrium and released from rest at $t=0$. Let $y=0$ be the equilibrium position with upward positive. Which expression gives ${ty?R`the acceleration $a(t)$ (in $\mathrm{m/s^2}$)`:R`the position $y(t)$ (in m)`}? ($g=10\,\mathrm{m/s^2}$)`,
  o:ty?OT(a,[[R`$a(t)=-${num(wa)}\cos(${w}t)$`,"一開始在最低點，加速度向上（正）。"],[R`$a(t)=${num(w*A)}\cos(${w}t)$`,"加速度振幅是 ω²A，不是 ωA。"],[R`$a(t)=${num(wa)}\cos(\sqrt{${w}}t)$`,R`$\omega=\sqrt{g/\Delta y}=${w}\,\mathrm{rad/s}$。`],[R`$a(t)=${num(w*w*(s+A))}\cos(${w}t)$`,"振幅只算離開平衡位置的距離。"]]):OT(a,[[R`$y(t)=${ys}\cos(${w}t)$`,"一開始在平衡點下方，y 是負的。"],[R`$y(t)=-${ys}\sin(${w}t)$`,"t = 0 時在端點，要用 cos。"],[R`$y(t)=-${num(s+A)}\cos(${w}t)$`,"振幅是離開平衡位置的距離。"],[R`$y(t)=-${ys}\cos(${w*w}t)$`,"ω = √(k/m) = √(g/Δy)，不是平方。"]]),
  w:[R`平衡時 $k\Delta y=mg$，$\omega=\sqrt{k/m}=\sqrt{g/\Delta y}=\sqrt{10/${num(s)}}=${w}\,\mathrm{rad/s}$。`,R`$t=0$ 在最低點 $y=-${ys}$：$y=-${ys}\cos(${w}t)$，$a=-\omega^2y=${num(wa)}\cos(${w}t)$。`]};}
 const [A,th]=pick([[12,120],[9,60],[6,150],[18,60]]),c=A*th/180,a=R`$${c}\pi\cos(${th}^\circ)\,\mathrm{m/s}$`;
 return{p:{a},q:R`A particle moves along a straight track with $x(t)=${A}\sin[(${th}\ \mathrm{degree/s})\,t]$, where $x$ is in meters and $t$ in seconds. What is its velocity at $t=1\,\mathrm s$?`,
  o:OT(a,[[R`$${A*th}\cos(${th}^\circ)\,\mathrm{m/s}$`,"微分時角頻率要換成 rad/s。"],[R`$-${c}\pi\cos(${th}^\circ)\,\mathrm{m/s}$`,"sin 微分是 +cos。"],[R`$${A}\cos(${th}^\circ)\,\mathrm{m/s}$`,"漏乘了角頻率。"],[R`$${c}\pi\sin(${th}^\circ)\,\mathrm{m/s}$`,"x 是 sin，速度是 cos。"]]),
  w:[R`$\omega=${th}^\circ/\mathrm s=\dfrac{${th}\pi}{180}\,\mathrm{rad/s}$。`,R`$v=A\omega\cos(\omega t)=${A}\cdot\dfrac{${th}\pi}{180}\cos(${th}^\circ)=${c}\pi\cos(${th}^\circ)\,\mathrm{m/s}$。`]};}},
{id:"p8_pend", card:"c8c3", pt:"pend", name:"單擺：月球上的擺鐘、電梯中的週期", ans:p=>p.ty?2*Math.PI*Math.sqrt(p.L/(9.8+p.s*p.a)):60*Math.sqrt(p.g/9.8), gen:(k,pick)=>{
 const ty=k(0,1);
 if(!ty){const [pl,g]=pick([["the Moon (acceleration due to gravity 1.6 m/s²)",1.6],["Mars (acceleration due to gravity 3.7 m/s²)",3.7]]),t=60*Math.sqrt(g/9.8);
  return{p:{ty,g},q:R`A pendulum clock keeps correct time on Earth ($g=9.8\,\mathrm{m/s^2}$). Without changing the clock, you take it to ${pl}. For every hour interval (on Earth), what time interval will the clock record?`,
  o:O5(UMin,t,[[60*Math.sqrt(9.8/g),"擺在重力小的地方擺得比較慢，記錄的時間會變少。"],[60*g/9.8,"週期 ∝ 1/√g，要開根號。"],[60*9.8/g,"週期 ∝ 1/√g。"],[60,"擺鐘的週期和 g 有關。"],[60*(g/9.8)**0.25,"週期 ∝ 1/√g。"]]),
  w:[R`$T=2\pi\sqrt{L/g}$，在 $g'$ 的地方週期變成 $\sqrt{9.8/g'}$ 倍，擺得比較慢。`,R`一小時內擺動次數變成 $\sqrt{g'/9.8}$ 倍，所以鐘只記 $60\sqrt{${g}/9.8}=${num(t)}\,\mathrm{min}$。`]};}
 const L=pick([0.5,1,1.5,2]),a=pick([1,2,2.5,3]),s=pick([1,-1]),T0=2*Math.PI*Math.sqrt(L/(9.8+s*a));
 return{p:{ty,L,a,s},q:R`A simple pendulum of length $${L}\,\mathrm m$ hangs in an elevator that accelerates ${s>0?"upward":"downward"} at $${a}\,\mathrm{m/s^2}$. What is its period of small oscillations?`,
  o:O5(US,T0,[[2*Math.PI*Math.sqrt(L/(9.8-s*a)),"加速度方向弄反了：向上加速等效重力變大。"],[2*Math.PI*Math.sqrt(L/9.8),"電梯加速時等效重力改變。"],[2*Math.PI*Math.sqrt(L/a),"等效重力是 g ± a。"],[Math.sqrt(L/(9.8+s*a)),"漏了 2π。"],[2*Math.PI*L/(9.8+s*a),"要開根號。"]]),
  w:[R`在電梯內等效重力 $g_{eff}=g${s>0?"+":"-"}a=${num(9.8+s*a)}\,\mathrm{m/s^2}$。`,R`$T=2\pi\sqrt{L/g_{eff}}=${num(T0)}\,\mathrm s$。`]};}},
{id:"p8_phys", card:"c8c3", pt:"phys", name:"物理擺：均勻桿的週期", ans:p=>2*Math.PI*Math.sqrt((p.L*p.L/12+p.d*p.d)/(9.8*p.d)), gen:(k,pick)=>{
 const L=pick([0.6,1,1.2,1.5,2]),f=pick([0.5,0.5,0.25,0.3,0.1]),d=f*L,T0=2*Math.PI*Math.sqrt((L*L/12+d*d)/(9.8*d));
 const where=f===0.5?"one end":`a point ${num(d)} m from its center`;
 return{p:{L,d},q:R`A thin uniform rod of length $${L}\,\mathrm m$ swings as a physical pendulum about a horizontal axis through ${where}. What is the period of small oscillations? ($g=9.8\,\mathrm{m/s^2}$)`,
  o:O5(US,T0,[[2*Math.PI*Math.sqrt(L/9.8),"這是長度 L 的單擺。"],[2*Math.PI*Math.sqrt(d/9.8),"物理擺要用 I/(mgd)。"],[2*Math.PI*Math.sqrt((L*L/3)/(9.8*d)),"轉動慣量要用平行軸定理：L²/12 + d²。"],[2*Math.PI*Math.sqrt((L*L/12)/(9.8*d)),"漏了平行軸的 md²。"],[2*Math.PI*Math.sqrt(9.8*d/(L*L/12+d*d)),"倒過來了。"]]),
  w:[R`$I=\tfrac1{12}mL^2+md^2$，$d=${num(d)}\,\mathrm m$ 是轉軸到質心的距離。`,R`$T=2\pi\sqrt{\dfrac{I}{mgd}}=2\pi\sqrt{\dfrac{${num(L*L/12)}+${num(d*d)}}{9.8\times${num(d)}}}=${num(T0)}\,\mathrm s$。`]};}},
{id:"p8_springs", card:"c8c2", pt:"springs", name:"彈簧組合、滾動圓盤的振盪頻率", ans:p=>Math.sqrt(p.ke/p.me), gen:(k,pick)=>{
 const ty=k(0,2),kk=pick([100,200,300,400,600]),M=pick([1,2,3,4,6]);
 if(ty===0){const ks=pick([100,200,300]),ser=k(0,1),ke=ser?kk*ks/(kk+ks):kk+ks;return{p:{ke,me:M},q:R`A $${M}\,\mathrm{kg}$ block on a frictionless table is connected to two springs, $k_1=${kk}\,\mathrm{N/m}$ and $k_2=${ks}\,\mathrm{N/m}$, ${ser?"joined end to end (in series) with the other end fixed to a wall":"attached on opposite sides of the block with their far ends fixed to walls"}. What is the angular frequency of oscillation?`,
  o:O5(UR,Math.sqrt(ke/M),[[Math.sqrt((ser?kk+ks:kk*ks/(kk+ks))/M),ser?"串聯的等效彈性常數是 k₁k₂/(k₁+k₂)。":"兩邊各一條彈簧，等效是相加。"],[Math.sqrt(kk/M),"兩條彈簧都要算。"],[ke/M,"要開根號。"],[Math.sqrt(ke/M)/(2*Math.PI),"題目問角頻率，不是頻率。"],[Math.sqrt(M/ke),"倒過來了。"]]),
  w:[ser?R`串聯：$k_{eq}=\dfrac{k_1k_2}{k_1+k_2}=${num(ke)}\,\mathrm{N/m}$。`:R`兩邊都把木塊拉回平衡位置：$k_{eq}=k_1+k_2=${num(ke)}\,\mathrm{N/m}$。`,R`$\omega=\sqrt{k_{eq}/m}=${num(Math.sqrt(ke/M))}\,\mathrm{rad/s}$。`]};}
 if(ty===1){const me=1.5*M;return{p:{ke:kk,me},q:R`A solid disk of mass $${M}\,\mathrm{kg}$ is attached at its axle to a horizontal spring ($k=${kk}\,\mathrm{N/m}$) and rolls without slipping on a horizontal surface. What is the angular frequency of the oscillation?`,
  o:O5(UR,Math.sqrt(kk/me),[[Math.sqrt(kk/M),"還有轉動動能，等效質量是 3M/2。"],[Math.sqrt(2*kk/M),"等效質量變大，頻率會變小。"],[Math.sqrt(kk/(2*M)),"圓盤 I = ½MR²，等效質量是 M(1 + ½)。"],[kk/me,"要開根號。"],[Math.sqrt(kk/(1.4*M)),"這是實心球。"]]),
  w:[R`能量：$\tfrac12Mv^2+\tfrac12\cdot\tfrac12MR^2\left(\dfrac vR\right)^2=\tfrac12\left(\tfrac32M\right)v^2$。`,R`$\omega=\sqrt{\dfrac{k}{3M/2}}=\sqrt{\dfrac{2k}{3M}}=${num(Math.sqrt(kk/me))}\,\mathrm{rad/s}$。`]};}
 const m=pick([2,4,5,8]),w=pick([0.5,1,1.5]),me=m+3*w;return{p:{ke:kk,me},q:R`A cart consists of a body of mass $${m}\,\mathrm{kg}$ and two wheels, each a uniform disk of mass $${w}\,\mathrm{kg}$, that roll without slipping. The cart is attached to a spring ($k=${kk}\,\mathrm{N/m}$). What is the angular frequency of its horizontal oscillation?`,
  o:O5(UR,Math.sqrt(kk/me),[[Math.sqrt(kk/(m+2*w)),"輪子還有轉動動能。"],[Math.sqrt(kk/m),"輪子也有質量。"],[Math.sqrt(kk/(m+w)),"兩個輪子，各有平移和轉動。"],[Math.sqrt(kk/(m+4*w)),"每個輪子是 M + I/R² = 3M/2。"],[kk/me,"要開根號。"]]),
  w:[R`每個輪子的等效質量 $M+\dfrac{I}{R^2}=\tfrac32M$，兩個輪子 $3M$。`,R`$\omega=\sqrt{\dfrac{k}{m+3M}}=${num(Math.sqrt(kk/me))}\,\mathrm{rad/s}$。`]};}},
{id:"p8_damp", card:"c8c4", pt:"damp", name:"觀念：阻尼、共振與振幅", gen:C5([
 [R`A mass on a spring experiences a drag force $-bv$. For an overdamped oscillator, the displacement $x(t)$ after release`,"returns to equilibrium without oscillating",[["oscillates with decreasing amplitude","這是欠阻尼。"],["oscillates with constant amplitude","有阻尼時振幅不會固定。"],["returns to equilibrium in the shortest possible time","最快回到平衡的是臨界阻尼。"],["grows without bound","阻尼只會消耗能量。"]],["過阻尼：阻尼太大，慢慢爬回平衡位置，不會來回振動。"]],
 [R`An external force $F_0\cos\omega t$ acts on a damped oscillator. The phenomenon "resonance" (a sharp amplitude peak as $\omega$ is varied) is observed for`,"an underdamped oscillator",[["an overdamped oscillator","過阻尼時振幅隨 ω 變化平緩，沒有明顯的峰。"],["both kinds equally","阻尼越大，共振峰越低越寬。"],["neither kind","欠阻尼的系統有共振。"],["only an undamped oscillator driven at zero frequency","共振發生在 ω ≈ ω₀。"]],["阻尼小（欠阻尼）時，在 ω ≈ ω₀ 振幅有明顯的峰值。"]],
 ["The amplitude of any simple harmonic oscillator (released from rest) can be doubled by","doubling the initial displacement",[["doubling the mass","振幅由初始條件決定。"],["doubling the spring constant","k 改變的是頻率。"],["doubling the total energy","E ∝ A²，能量要變 4 倍。"],["halving the period","週期和振幅無關。"]],["從靜止釋放時，振幅就是初始位移；能量 ∝ A²。"]],
 ["Which statement about a damped harmonic oscillator is correct?","Its mechanical energy decreases with time.",[["Its frequency is higher than the undamped frequency.","阻尼讓頻率略低於 ω₀。"],["Its amplitude decreases linearly with time.","振幅隨時間指數衰減。"],["Its period depends on the amplitude.","線性阻尼下週期和振幅無關。"],["Critical damping makes it oscillate fastest.","臨界阻尼完全不振動。"]],["阻尼力作負功，力學能不斷減少；振幅按 e^{−bt/2m} 衰減。"]]])},
{id:"p8_float", card:"c8c1", pt:"float", name:"浮體、U 型管液柱的簡諧振盪", ans:p=>p.ty?2*Math.PI*Math.sqrt(p.L/19.6):2*Math.PI*Math.sqrt(p.r*p.h/9.8), gen:(k,pick)=>{
 const ty=k(0,1);
 if(!ty){const h=pick([0.1,0.2,0.3,0.4]),r=pick([0.5,0.6,0.8]),T0=2*Math.PI*Math.sqrt(r*h/9.8);return{p:{ty,h,r},q:R`A block of height $${h}\,\mathrm m$ and density $${r}\rho_w$ floats upright in water (density $\rho_w$). It is pushed down slightly and released. What is the period of its vertical oscillation?`,
  o:O5(US,T0,[[2*Math.PI*Math.sqrt(h/9.8),"等效長度是浸在水中的深度 ρ_B h/ρ_w。"],[2*Math.PI*Math.sqrt(h/(r*9.8)),"密度比放錯位置。"],[2*Math.PI*Math.sqrt((1-r)*h/9.8),"要用浸入的深度，不是露出的高度。"],[Math.sqrt(r*h/9.8),"漏了 2π。"],[2*Math.PI*Math.sqrt(r*h/19.6),"浮體的回復力是 ρ_w g A Δy，沒有 2。"]]),
  w:[R`浸入深度 $d=\dfrac{\rho_B}{\rho_w}h=${num(r*h)}\,\mathrm m$；多壓下 $y$ 時回復力 $\rho_wgAy$，$k=\rho_wgA$，$m=\rho_BAh$。`,R`$T=2\pi\sqrt{d/g}=${num(T0)}\,\mathrm s$。`]};}
 const L=pick([0.4,0.5,0.8,1,1.2]),T0=2*Math.PI*Math.sqrt(L/19.6);return{p:{ty,L},q:R`Water fills a total length $${L}\,\mathrm m$ of a U-tube. The water is slightly displaced and then allowed to move freely. What is the period of the resulting simple harmonic motion?`,
  o:O5(US,T0,[[2*Math.PI*Math.sqrt(L/9.8),"兩邊液面高度差是 2y，回復力有 2。"],[2*Math.PI*Math.sqrt(L/39.2),"回復力是 2ρgAy，不是 4。"],[2*Math.PI*Math.sqrt(2*L/9.8),"L 在分子，2g 在分母。"],[Math.sqrt(L/19.6),"漏了 2π。"],[2*Math.PI*Math.sqrt(L/4.9),"倒過來了。"]]),
  w:[R`一邊升高 $y$、另一邊降低 $y$，高度差 $2y$，回復力 $2\rho gAy$；液柱質量 $\rho AL$。`,R`$\omega^2=\dfrac{2g}{L}$，$T=2\pi\sqrt{\dfrac{L}{2g}}=${num(T0)}\,\mathrm s$。`]};}}
]);

/* ===== Ch9 重力 ===== */
const GG = 6.67e-11, ME = 6.0e24, RE = 6.4e6;
X("c9", [
{id:"p9_esc", card:"c9c3", pt:"escape", name:"脫離速率：最大高度、補多少速度才能脫離", ans:p=>p.ty?(Math.SQRT2-1)*Math.sqrt(GG*ME/(RE+p.h)):p.f*p.f/(1-p.f*p.f), gen:(k,pick)=>{
 const ty=k(0,1);
 if(!ty){const [fs,f]=pick([["half",0.5],["one third of",1/3],["0.6 of",0.6],["0.8 of",0.8]]),h=f*f/(1-f*f);return{p:{ty,f},q:R`A rocket is fired vertically from the Earth's surface with ${fs} the escape speed. Ignoring air resistance and the Earth's rotation, what is its maximum altitude above the surface, in units of the Earth's radius $R_E$?`,
  o:O5(x=>R`$${num(x)}R_E$`,h,[[f*f,"重力隨高度變小，不能用 v²/(2g)。"],[f,"能量和速度平方成正比。"],[1/(1-f*f),"這是離地心的距離，要減掉 R_E。"],[f*f/(1+f*f),"分母是 1 − f²。"],[2*h,"位能用 −GMm/r。"]]),
  w:[R`$\tfrac12m(fv_e)^2-\dfrac{GMm}{R}=-\dfrac{GMm}{r}$，$v_e^2=\dfrac{2GM}{R}$，得 $\dfrac Rr=1-f^2$。`,R`$r=\dfrac{R}{1-f^2}$，高度 $r-R=\dfrac{f^2}{1-f^2}R_E=${num(h)}R_E$。`]};}
 const h=pick([3600e3,1000e3,2000e3,6400e3]),r=RE+h,v=Math.sqrt(GG*ME/r),dv=(Math.SQRT2-1)*v;
 return{p:{ty,h},q:R`A satellite is in a circular orbit $${num(h/1000)}\,\mathrm{km}$ above the ground. By how much must its speed increase for it to escape from the Earth's gravity? ($G=6.67\times10^{-11}$, $M_E=6.0\times10^{24}\,\mathrm{kg}$, $R_E=6.4\times10^6\,\mathrm m$)`,
  o:O5(U(R`\mathrm{m/s}`),dv,[[Math.SQRT2*v,"這是該處的脫離速率，衛星本來就有軌道速率。"],[v,"脫離速率是軌道速率的 √2 倍，差值是 (√2 − 1)v。"],[Math.sqrt(2*GG*ME/RE)-v,"要用軌道半徑處的脫離速率，不是地表的。"],[(Math.SQRT2-1)*Math.sqrt(GG*ME/RE),"r 要用 R_E + h。"],[Math.sqrt(GG*ME/h)*(Math.SQRT2-1),"r 是到地心的距離。"]]),
  w:[R`$r=R_E+h=${num(r)}\,\mathrm m$，軌道速率 $v=\sqrt{GM/r}=${num(v)}\,\mathrm{m/s}$。`,R`該處脫離速率 $\sqrt2v$，需增加 $(\sqrt2-1)v=${num(dv)}\,\mathrm{m/s}$。`]};}},
{id:"p9_orbit", card:"c9c4", pt:"orbit", name:"克卜勒第三定律、同步衛星", ans:p=>p.T1*(p.r2/p.r1)**1.5, gen:(k,pick)=>{
 const r1=pick([1,2,4,9]),q=pick([2,4,9,0.25]),r2=r1*q,T1=pick([2,4,6,8,10]),T2=T1*q**1.5;
 return{p:{r1,r2,T1},q:R`An unknown planet has two moons in circular orbits. Moon 1 has orbital radius $${r1}\times10^7\,\mathrm m$ and period $${T1}$ days. Moon 2 has orbital radius $${num(r2)}\times10^7\,\mathrm m$. What is the orbital period of moon 2?`.replace(/\\times10\^7/g,R`\times10^{7}`),
  o:O5(U(R`\text{days}`),T2,[[T1*q,"T² ∝ r³，不是 T ∝ r。"],[T1*q*q,"T ∝ r^{3/2}。"],[T1*Math.sqrt(q),"T ∝ r^{3/2}，不是 r^{1/2}。"],[T1/q**1.5,"半徑越大週期越長。"],[T1*q**(2/3),"指數倒過來了。"]]),
  w:[R`克卜勒第三定律：$T^2\propto r^3$。`,R`$T_2=T_1\left(\dfrac{r_2}{r_1}\right)^{3/2}=${T1}\times${num(q)}^{3/2}=${num(T2)}$ days。`]};}},
{id:"p9_shell", card:"c9c2", pt:"shell", name:"觀念：球殼與球內部的重力", gen:C5([
 [R`A uniform spherical shell has inner radius $R_1$, outer radius $R_2$, and mass $M$. What is the gravitational force on a point mass $m$ at distance $d$ from the center, where $R_1<d<R_2$?`,R`$\dfrac{GMm}{d^2}\cdot\dfrac{d^3-R_1^3}{R_2^3-R_1^3}$`,[[R`$\dfrac{GMm}{d^2}$`,"只有半徑 d 以內的質量有作用。"],[R`$0$`,"在殼的材料裡面，內層的質量仍有吸引。"],[R`$\dfrac{GMm}{R_2^2}$`,"這是表面的值。"],[R`$\dfrac{GMm\,d}{R_2^3}$`,"這是實心球的情形。"]],[R`重力的高斯定律：只有 $r<d$ 的質量 $M\dfrac{d^3-R_1^3}{R_2^3-R_1^3}$ 有作用。`]],
 [R`A uniform planet has mass $M$ and radius $R$. A thin tunnel passes through its center. An object dropped into the tunnel`,R`oscillates with period $2\pi\sqrt{R^3/(GM)}$`,[[R`stops at the center`,"到達球心時速度最大，會繼續往前。"],[R`oscillates with period $2\pi\sqrt{R/(GM)}$`,"因次不對。"],[R`falls with constant acceleration $GM/R^2$`,"在球內重力 ∝ r。"],[R`oscillates with period $\pi\sqrt{R^3/(GM)}$`,"ω² = GM/R³，T = 2π/ω。"]],[R`在球內 $F=-\dfrac{GMm}{R^3}r$，是簡諧運動，$\omega=\sqrt{GM/R^3}$。`]],
 ["If the Earth were a hollow shell with a cavity at its center, the gravitational force on an object inside the cavity would be","zero everywhere in the cavity",[["largest at the center","球殼內部重力處處為零。"],["the same as at the surface","球殼內的合力為零。"],["directed outward","球殼內部的合力為零。"],["proportional to the distance from the center","那是實心均勻球的內部。"]],["牛頓殼層定理：均勻球殼對內部任何一點的合力為零。"]],
 ["The mass density of a planet has spherical symmetry, and the mass inside every sphere centered at the planet's center is proportional to the sphere's radius. The gravitational field inside the planet is","inversely proportional to r",[["proportional to r","那是密度均勻的情形（M ∝ r³）。"],["independent of r","g = GM(r)/r² ∝ r/r²。"],["proportional to r²","g = GM(r)/r²。"],["zero","裡面仍有質量。"]],[R`$g=\dfrac{GM(r)}{r^2}\propto\dfrac{r}{r^2}=\dfrac1r$。`]]])}
]);

/* ===== Ch10 流體 ===== */
X("c10", [
{id:"p10_bern", card:"c10c3", pt:"bern", name:"伯努利：水管噴嘴、托里切利", ans:p=>p.ty?Math.sqrt(2*9.8*p.h):p.pf+0.5*1000*p.v*p.v*(p.r*p.r-1), gen:(k,pick)=>{
 const ty=k(0,1);
 if(ty){const h=pick([0.8,1.25,2,2.5,5]),v=Math.sqrt(2*9.8*h);return{p:{ty,h},q:R`A large open tank has a small hole at its bottom. The tank is filled with water to a height of $${h}\,\mathrm m$ above the hole. What is the speed at which the water flows out of the hole?`,
  o:O5(UV,v,[[Math.sqrt(9.8*h),"½ρv² = ρgh，v = √(2gh)。"],[2*9.8*h,"要開根號。"],[9.8*h,"要開根號。"],[Math.sqrt(4*9.8*h),"沒有 4。"],[Math.sqrt(2*h),"漏了 g。"]]),w:[R`托里切利：大水槽液面速度≈0，兩處壓力都是大氣壓：$\rho gh=\tfrac12\rho v^2$。`,R`$v=\sqrt{2gh}=${num(v)}\,\mathrm{m/s}$。`]};}
 const v=pick([1,1.5,2,3]),r=pick([2,3]),pf=1.01e5,P=pf+500*v*v*(r*r-1);
 return{p:{ty,v,r,pf},q:R`Water (density $1000\,\mathrm{kg/m^3}$) flows at $${v}\,\mathrm{m/s}$ through a horizontal hose of cross-sectional area $a_0$ and emerges at atmospheric pressure $1.01\times10^5\,\mathrm{Pa}$ from a nozzle of area $a_0/${r}$. What is the pressure in the hose?`,
  o:O5(UPa,P,[[pf+500*v*v*(r-1),"連續方程：速度變 r 倍，動能項變 r² 倍。"],[pf-500*v*v*(r*r-1),"水管中速度較慢，壓力較大。"],[pf+500*v*v*r*r,"要減掉水管中原本的 ½ρv²。"],[pf,"速度改變，壓力也會改變。"],[pf+1000*v*v*(r*r-1),"伯努利方程是 ½ρv²。"]],0.001),
  w:[R`連續方程：噴嘴流速 $${r}v=${r*v}\,\mathrm{m/s}$。`,R`伯努利：$P=P_0+\tfrac12\rho(v_2^2-v_1^2)=1.01\times10^5+${num(500*v*v*(r*r-1))}=${num(P)}\,\mathrm{Pa}$。`]};}},
{id:"p10_buoy", card:"c10c2", pt:"buoy", name:"浮力：彈簧秤讀數、浮體浸入比例", ans:p=>p.ty?p.rb/p.rf:p.W-p.rf*p.V, gen:(k,pick)=>{
 const ty=k(0,1);
 if(!ty){const V=pick([5,8,10,20]),rho=pick([2.5,3,4,5,8]),W=V*rho,rf=pick([0.8,1,1.2,2]);return{p:{ty,V,W,rf},q:R`A solid has a volume of $${V}\,\mathrm{cm^3}$. When weighed on a spring scale calibrated in grams, the scale indicates $${num(W)}\,\mathrm g$. What does the scale indicate if the object is weighed while fully immersed in a liquid of density $${rf}\,\mathrm{g/cm^3}$?`,
  o:O5(U(R`\mathrm g`),W-rf*V,[[W,"浸入液體會受浮力。"],[W-V,"浮力 = 液體密度 × 排開體積。"],[rf*V,"這是浮力本身。"],[W+rf*V,"浮力向上，讀數變小。"],[W/rf,"浮力是相減，不是相除。"]]),w:[R`浮力相當於排開液體的質量 $${rf}\times${V}=${num(rf*V)}\,\mathrm g$。`,R`讀數 $=${num(W)}-${num(rf*V)}=${num(W-rf*V)}\,\mathrm g$。`]};}
 const rb=pick([0.45,0.6,0.7,0.8,0.9]),rf=pick([1,1.03,1.2]);return{p:{ty,rb,rf},q:R`A block of wood of density $${rb}\,\mathrm{g/cm^3}$ floats in a liquid of density $${rf}\,\mathrm{g/cm^3}$. What fraction of the block's volume is submerged?`,
  o:O5(U0,rb/rf,[[1-rb/rf,"這是露出液面的比例。"],[rf/rb,"倒過來了。"],[rb,"要除以液體密度。"],[rb/(rb+rf),"浮力 = 重量：ρ_f V_沉 = ρ_B V。"],[0.5,"要看密度比。"]],0.03),w:[R`浮力 = 重量：$\rho_fV_{sub}g=\rho_BVg$。`,R`$\dfrac{V_{sub}}{V}=\dfrac{\rho_B}{\rho_f}=${num(rb/rf)}$。`]};}},
{id:"p10_elast", card:"c10c1", pt:"elast", name:"觀念：彈性模數", gen:C5([
 ["Aluminum rod 1 has length L and diameter d. Aluminum rod 2 has length 2L and diameter 2d. Both are under the same tension. The ratio of the elongation of rod 2 to that of rod 1 is","1/2",[["2","ΔL ∝ L/A，面積是 4 倍。"],["1","長度和面積都變了。"],["1/4","長度也變 2 倍。"],["4","ΔL = FL/(AY)。"]],[R`$\Delta L=\dfrac{FL}{AY}$：$\dfrac{2L}{4A}\div\dfrac{L}{A}=\dfrac12$。`]],
 ["Which of the following has the correct dimension (unit) of a bulk modulus?","Pa",[["Pa/s","模數是壓力 ÷ 無因次的體積應變。"],[R`$\mathrm{N/m^3}$`,"壓力是 N/m²。"],[R`$\mathrm{kg/m^3}$`,"這是密度。"],["J","模數的單位和壓力一樣。"]],[R`$B=-\dfrac{\Delta P}{\Delta V/V}$，應變沒有單位，所以單位是 Pa。`]],
 ["Which statement about the shear modulus is NOT correct?","Liquids have a large shear modulus.",[["It relates shear stress to shear strain.","這句是對的。"],["It has the same unit as pressure.","這句是對的。"],["Shear stress is a force parallel to a surface divided by its area.","這句是對的。"],["Solids resist shear deformation.","這句是對的。"]],["流體無法承受剪應力，剪力模數為零。"]]])}
]);

/* ===== Ch11 波動 ===== */
X("c11", [
{id:"p11_wavefn", card:"c11c1", pt:"wavefn", name:"由波函數讀波速與方向、振動速度", ans:p=>p.a, gen:(k,pick)=>{
 const ty=k(0,1);
 if(!ty){const kk=pick([0.2,0.4,0.5,2,4,5]),w=pick([20,40,50,100]),sg=k(0,1),v=w/kk,dir=sg?"-x":"+x",a=R`$${num(v)}\,\mathrm{cm/s}$, toward $${dir}$`;
  return{p:{a},q:R`A wave on a string is described by $y(x,t)=0.3\sin(${kk}x${sg?"+":"-"}${w}t+0.6)$, where $x$ and $y$ are in centimeters and $t$ in seconds. What are the speed and direction of the wave?`,
  o:OT(a,[[R`$${num(v)}\,\mathrm{cm/s}$, toward $${sg?"+x":"-x"}$`,"kx + ωt 往 −x 走、kx − ωt 往 +x 走。"],[R`$${num(kk/w)}\,\mathrm{cm/s}$, toward $${dir}$`,"波速是 ω/k，不是 k/ω。"],[R`$${num(w*0.3)}\,\mathrm{cm/s}$, toward $${dir}$`,"這是質點最大振動速度 ωA。"],[R`$${num(v/(2*Math.PI))}\,\mathrm{cm/s}$, toward $${dir}$`,"v = ω/k，不用除 2π。"]]),
  w:[R`$v=\dfrac{\omega}{k}=\dfrac{${w}}{${kk}}=${num(v)}\,\mathrm{cm/s}$。`,R`相位是 $kx${sg?"+":"-"}\omega t$，波往 $${dir}$ 方向前進。`]};}
 const um=pick([2,4,6,8,10]),f=pick([["half",0.5,Math.sqrt(3)/2],["0.6 of",0.6,0.8],["0.8 of",0.8,0.6]]),u=um*f[2],a=U(R`\mathrm{m/s}`)(u);
 return{p:{a},q:R`The maximum transverse speed of points on a string carrying a sinusoidal wave is $${um}\,\mathrm{m/s}$. When the displacement of a point is ${f[0]} its maximum, what is the transverse speed of that point?`,
  o:OT(a,[[U(R`\mathrm{m/s}`)(um*f[1]),"速度和位移不是同相位：v = u_m√(1 − (y/A)²)。"],[U(R`\mathrm{m/s}`)(um),"只有在平衡位置速度才最大。"],[U(R`\mathrm{m/s}`)(um*(1-f[1])),"v² + (ωy)² = (ωA)²。"],[U(R`\mathrm{m/s}`)(um*f[1]*f[1]),"要用平方和的關係。"]].filter((x,i,arr)=>arr.findIndex(y=>y[0]===x[0])===i&&x[0]!==a).concat([[U(R`\mathrm{m/s}`)(um*0.25),"v² + (ωy)² = (ωA)²。"]]).slice(0,4)),
  w:[R`$y=A\sin\phi$、$v=u_m\cos\phi$，所以 $v=u_m\sqrt{1-(y/A)^2}$。`,R`$v=${um}\sqrt{1-${num(f[1]*f[1])}}=${num(u)}\,\mathrm{m/s}$。`]};}},
{id:"p11_stand", card:"c11c6", pt:"stand", name:"弦上駐波頻率、繩上脈衝時間", ans:p=>p.ty?2*Math.sqrt(p.L/9.8):p.n*p.v/(2*p.L), gen:(k,pick)=>{
 const ty=k(0,1);
 if(!ty){const L=pick([0.5,1,1.5,2,3]),v=pick([60,80,120,200,300]),n=pick([1,1,2,3]),f=n*v/(2*L),nm=["lowest","second","third"][n-1];return{p:{ty,L,v,n},q:R`A $${L}\,\mathrm m$-long string is clamped at both ends. The wave speed on the string is $${v}\,\mathrm{m/s}$. What is the ${nm} standing-wave frequency?`,
  o:O5(UHz,f,[[n*v/L,"兩端固定，基音波長是 2L。"],[n*v/(4*L),"這是一端開口的管。"],[v/(2*L),n>1?"這是基音，題目問的是泛音。":"兩端固定，λ = 2L/n。"],[n*v*2*L,"f = v/λ。"],[(n+1)*v/(2*L),"第 n 個頻率是 n × 基音。"]]),w:[R`兩端固定：$\lambda_n=\dfrac{2L}{n}$，$f_n=\dfrac{nv}{2L}$。`,R`$f_{${n}}=\dfrac{${n}\times${v}}{2\times${L}}=${num(f)}\,\mathrm{Hz}$。`]};}
 const L=pick([1,2,4,5,8]),t=2*Math.sqrt(L/9.8);return{p:{ty,L},q:R`A uniform rope of length $${L}\,\mathrm m$ hangs vertically from a support. How long does a transverse pulse take to travel from the bottom end to the support? ($g=9.8\,\mathrm{m/s^2}$)`,
  o:O5(US,t,[[Math.sqrt(L/9.8),"波速隨高度變化，積分後有 2。"],[Math.sqrt(2*L/9.8),"這是自由落體的時間。"],[L/Math.sqrt(9.8*L),"張力不是處處相同。"],[4*Math.sqrt(L/9.8),"積分 ∫dy/√(gy) = 2√(L/g)。"],[2*L/9.8,"要開根號。"]]),w:[R`離底端 $y$ 處張力 $T=\mu gy$，波速 $v=\sqrt{gy}$。`,R`$t=\int_0^L\dfrac{dy}{\sqrt{gy}}=2\sqrt{L/g}=${num(t)}\,\mathrm s$。`]};}},
{id:"p11_power", card:"c11c3", pt:"power", name:"觀念：波的功率、聲音強度與分貝", gen:C5([
 ["To transmit four times as much energy per unit time along a string, you can","double the amplitude",[["double the frequency and halve the amplitude","P ∝ A²ω²，這樣不變。"],["quadruple the amplitude","P ∝ A²，會變 16 倍。"],["double the wavelength","頻率會減半，功率變小。"],["halve the tension","波速變小，功率變小。"]],[R`$P=\tfrac12\mu v\omega^2A^2$：振幅加倍，功率變 4 倍。`]],
 ["Two sound waves differ in intensity level by 20 dB. What is the ratio of their displacement amplitudes?","10",[["100","這是強度比。"],["20","分貝是對數。"],["2","20 dB → 強度 100 倍 → 振幅 10 倍。"],[R`$\sqrt{20}$`,"分貝是 10 log(I₁/I₂)。"]],[R`$20=10\log\dfrac{I_1}{I_2}\Rightarrow\dfrac{I_1}{I_2}=100$，$I\propto A^2$，振幅比 10。`]],
 ["A second identical but independent (incoherent) sound source is placed next to the first. The intensity level increases by about","3 dB",[["6 dB","不同調的聲源強度直接相加：2 倍 → 3 dB。"],["10 dB","10 dB 是強度 10 倍。"],["0 dB","強度變成 2 倍。"],["2 dB","10 log 2 ≈ 3。"]],[R`強度加倍：$\Delta\beta=10\log2\approx3\,\mathrm{dB}$。`]],
 ["To decrease the intensity of sound from a point source by a factor of 36, you can","move 6 times farther away",[["move 36 times farther away","I ∝ 1/r²。"],["move 18 times farther away","I ∝ 1/r²。"],["move √6 times farther away","I ∝ 1/r²，不是 1/r⁴。"],["move 3 times farther away","3² = 9，不是 36。"]],[R`$I\propto1/r^2$：$r$ 變 6 倍，強度變 $1/36$。`]]])},
{id:"p11_dop", card:"c11c4", pt:"doppler", name:"聲音的都卜勒效應", ans:p=>p.f*p.v/(p.v-p.s*p.vs), gen:(k,pick)=>{
 const v=340,f=pick([400,500,1000,2000,5000]),vs=pick([17,20,34,85,170]),s=pick([1,-1]),fp=f*v/(v-s*vs);
 return{p:{f,v,vs,s},q:R`A source emitting sound at $${f}\,\mathrm{Hz}$ moves directly ${s>0?"toward":"away from"} a stationary listener at $${vs}\,\mathrm{m/s}$. The speed of sound is $340\,\mathrm{m/s}$. What frequency does the listener hear?`,
  o:O5(UHz,fp,[[f*v/(v+s*vs),"聲源靠近時頻率變高，分母要變小。"],[f*(v+s*vs)/v,"這是觀察者移動的公式。"],[f*(v-s*vs)/v,"聲源移動要改分母。"],[f,"有相對運動頻率會變。"],[f*v/(v-s*vs/2),"速度不用減半。"]]),
  w:[R`聲源移動：$f'=f\dfrac{v}{v${s>0?"-":"+"}v_s}$。`,R`$f'=${f}\times\dfrac{340}{${v-s*vs}}=${num(fp)}\,\mathrm{Hz}$。`]};}}
]);

/* ===== Ch12 溫度與氣體動力論 ===== */
X("c12", [
{id:"p12_equip", card:"c13c3", pt:"equip", name:"能量均分：由內能求溫度", ans:p=>p.U/(p.f/2*p.n*RG), gen:(k,pick)=>{
 const n=pick([1,2,3,4]),[nm,f]=pick([["monatomic",3],["diatomic",5]]),U=pick([5,8,10,12,20])*1000,T0=U/(f/2*n*RG);
 return{p:{n,f,U},q:R`$${n}$ moles of a ${nm} ideal gas have an internal energy of $${U/1000}\,\mathrm{kJ}$. What is the temperature of the gas? ($R=8.314\,\mathrm{J/(mol\cdot K)}$)`,
  o:O5(UK,T0,[[U/(1.5*n*RG),f===5?"雙原子有 5 個自由度。":"單原子 U = 3/2 nRT。"],[U/(n*RG),"內能是 (f/2)nRT。"],[U/(2.5*RG),"漏了莫耳數。"],[U/(3*n*RG),"每個自由度 ½kT。"],[U/(3.5*n*RG),"室溫下雙原子振動不貢獻，是 5/2。"]].filter((x,i)=>!(f===3&&i===0)).concat([[U/(2.5*n*RG),"單原子只有 3 個自由度。"]])),
  w:[R`${nm==="monatomic"?"單":"雙"}原子：$U=\tfrac{${f}}{2}nRT$。`,R`$T=\dfrac{2U}{${f}nR}=${num(T0)}\,\mathrm K$。`]};}},
{id:"p12_vrms", card:"c13c2", pt:"vrms", name:"方均根速率的比值", ans:p=>Math.sqrt(p.T1*p.M2/(p.T2*p.M1)), gen:(k,pick)=>{
 const gs=[["hydrogen (H₂)",2],["helium",4],["oxygen (O₂)",32],["argon",40],["nitrogen (N₂)",28]];
 let a,b;do{a=pick(gs);b=pick(gs);}while(a===b);const rt=pick([1,2,4,0.5]),r=Math.sqrt(rt*b[1]/a[1]);
 return{p:{T1:rt,T2:1,M1:a[1],M2:b[1]},q:R`A sample of ${a[0]} (molar mass $${a[1]}\,\mathrm{g/mol}$) is at ${rt===1?"the same absolute temperature as":rt+"× the absolute temperature of"} a sample of ${b[0]} (molar mass $${b[1]}\,\mathrm{g/mol}$). What is the ratio $v_{rms}(\text{first})/v_{rms}(\text{second})$?`.replace("0.5×","half"),
  o:O5(U0,r,[[rt*b[1]/a[1],"v_rms ∝ √(T/M)，要開根號。"],[Math.sqrt(rt*a[1]/b[1]),"質量越大速率越小。"],[Math.sqrt(b[1]/a[1]),"溫度也要算。"],[Math.sqrt(b[1]/(rt*a[1])),"溫度在分子。"],[(rt*b[1]/a[1])**0.25,"開一次根號就好。"]],0.03),
  w:[R`$v_{rms}=\sqrt{\dfrac{3RT}{M}}\propto\sqrt{\dfrac TM}$。`,R`比值 $=\sqrt{${num(rt)}\times\dfrac{${b[1]}}{${a[1]}}}=${num(r)}$。`]};}},
{id:"p12_heat", card:"c12c2", pt:"heat", name:"冰加熱成水：比熱與潛熱", ans:p=>p.m*(2220*p.t1+333000+4190*p.t2), gen:(k,pick)=>{
 const m=pick([0.5,1,2]),t1=pick([10,20,25,30]),t2=pick([20,35,40,50]),Q=m*(2220*t1+333000+4190*t2);
 return{p:{m,t1,t2},q:R`How much energy is required to bring a $${m}\,\mathrm{kg}$ sample of ice at $-${t1}^\circ\mathrm C$ to water at $${t2}^\circ\mathrm C$? (Specific heat of ice $2220\,\mathrm{J/(kg\cdot K)}$, of water $4190\,\mathrm{J/(kg\cdot K)}$; heat of fusion $333\,\mathrm{kJ/kg}$.)`,
  o:O5(UJ,Q,[[m*(2220*t1+4190*t2),"漏了熔化需要的潛熱。"],[m*(4190*(t1+t2)+333000),"冰的比熱和水不同。"],[m*333000,"還有升溫的熱。"],[m*(2220*t1+333000),"還要把水從 0°C 加熱。"],[m*(2220*(t1+t2)+333000),"0°C 以上是水，要用水的比熱。"]]),
  w:[R`冰升溫：$${m}\times2220\times${t1}=${num(m*2220*t1)}\,\mathrm J$；熔化：$${m}\times333000=${num(m*333000)}\,\mathrm J$。`,R`水升溫：$${m}\times4190\times${t2}=${num(m*4190*t2)}\,\mathrm J$；合計 $${num(Q)}\,\mathrm J$。`]};}},
{id:"p12_cond", card:"c12c3", pt:"cond", name:"兩層牆的熱傳導：介面溫度", ans:p=>(p.k1*p.T1/p.L1+p.k2*p.T2/p.L2)/(p.k1/p.L1+p.k2/p.L2), gen:(k,pick)=>{
 const T1=pick([30,25,40]),T2=pick([-10,0,-5]),k1=pick([0.04,0.08,0.8,1.2]),k2=pick([0.04,0.1,0.6,2]),L1=pick([0.02,0.05,0.1]),L2=pick([0.02,0.05,0.1]),Ti=(k1*T1/L1+k2*T2/L2)/(k1/L1+k2/L2);
 if(Math.abs(Ti)<1)return{p:{},q:"",o:[]};
 return{p:{T1,T2,k1,k2,L1,L2},q:R`A wall has two layers. Layer 1 (thickness $${L1*100}\,\mathrm{cm}$, conductivity $${k1}\,\mathrm{W/(m\cdot K)}$) has its outer face at $${T1}^\circ\mathrm C$; layer 2 (thickness $${L2*100}\,\mathrm{cm}$, conductivity $${k2}\,\mathrm{W/(m\cdot K)}$) has its outer face at $${T2}^\circ\mathrm C$. In the steady state, what is the temperature of the interface?`,
  o:O5(U(R`{}^\circ\mathrm C`),Ti,[[(T1+T2)/2,"兩層的熱阻不同，不是平均。"],[(k2*T1/L2+k1*T2/L1)/(k1/L1+k2/L2),"k/L 對應錯層了。"],[(k1*T1+k2*T2)/(k1+k2),"厚度也要算。"],[(L1*T1+L2*T2)/(L1+L2),"要用 k/L 加權。"],[T1-(T1-T2)*L1/(L1+L2),"兩層導熱係數不同。"]],0.02),
  w:[R`穩態時兩層熱流相同：$\dfrac{k_1(T_1-T_i)}{L_1}=\dfrac{k_2(T_i-T_2)}{L_2}$。`,R`$T_i=\dfrac{k_1T_1/L_1+k_2T_2/L_2}{k_1/L_1+k_2/L_2}=${num(Ti)}^\circ\mathrm C$。`]};}},
{id:"p12_mfp", card:"c13c2", pt:"mfp", name:"觀念：平均自由徑與碰撞", gen:C5([
 ["For an ideal gas, the mean free path of a molecule is","inversely proportional to the number density and to the square of the molecular diameter",[["proportional to the molecular diameter","直徑越大越容易碰撞，自由徑越短。"],["independent of the number density","分子越密越常碰撞。"],["proportional to the average speed","λ 和速度無關，平均自由時間才和速度有關。"],["inversely proportional to the temperature at constant pressure","定壓下 n ∝ 1/T，λ ∝ T。"]],[R`$\lambda=\dfrac{1}{\sqrt2\pi d^2n}$。`]],
 ["Mean free time is the average time between collisions. Which change makes the mean free time longer?","Smaller molecular diameter",[["Larger molecular diameter","碰撞截面變大，時間變短。"],["Higher average speed","τ = λ/v，速度大時間短。"],["Higher number density","越密越常碰撞。"],["Higher pressure at the same temperature","壓力高 → 密度高。"]],[R`$\tau=\dfrac{\lambda}{\bar v}=\dfrac{1}{\sqrt2\pi d^2n\bar v}$。`]],
 [R`$N$ molecules of mass $m$ are in a cube of side $L$ at temperature $T$. Roughly, how many molecules hit one wall per unit time?`,R`$\sqrt{\dfrac{N^2k_BT}{mL^2}}$`,[[R`$\sqrt{\dfrac{k_BT}{mL^2}}$`,"要乘上分子數 N。"],[R`$\dfrac{Nk_BT}{mL^2}$`,"速率是 √(kT/m)。"],[R`$N\dfrac{k_BT}{m}$`,"因次不對。"],[R`$\sqrt{\dfrac{k_BT}{m}}$`,"這只是速率。"]],[R`每個分子沿 $x$ 的速率約 $\sqrt{k_BT/m}$，往返一次時間 $2L/v_x$，所以每秒撞同一面牆約 $N\dfrac{v_x}{2L}$ 次，量級是 $\sqrt{N^2k_BT/(mL^2)}$。`]]])}
]);

/* ===== Ch13 熱力學第一定律 ===== */
X("c13", [
{id:"p13_proc", card:"c13c6", pt:"proc", name:"等溫吸熱、絕熱體積比、定容加熱", ans:p=>p.ty===0?p.n*RG*p.T*Math.log(p.r):p.ty===1?p.r**(-1/p.g):p.dU, gen:(k,pick)=>{
 const ty=k(0,2);
 if(ty===0){const n=pick([1,2,3]),T0=pick([300,350,400]),r=pick([2,3,4]),Q=n*RG*T0*Math.log(r);return{p:{ty,n,T:T0,r},q:R`An ideal gas ($${n}\,\mathrm{mol}$) is kept at a constant temperature of $${T0}\,\mathrm K$ while it slowly expands from volume $V$ to $${r}V$. How much heat flows into the gas? ($R=8.314$)`,
  o:O5(UJ,Q,[[0,"等溫時 ΔU = 0，但氣體對外作功，要吸熱。"],[-Q,"膨脹對外作功，熱是流入。"],[n*RG*T0*(r-1),"等溫功是 nRT ln(V₂/V₁)。"],[1.5*n*RG*T0*Math.log(r),"Q = W，沒有 3/2。"],[n*RG*T0/r,"要用 ln。"]]),w:[R`等溫：$\Delta U=0$，$Q=W=nRT\ln\dfrac{V_2}{V_1}$。`,R`$Q=${n}\times8.314\times${T0}\times\ln${r}=${num(Q)}\,\mathrm J$。`]};}
 if(ty===1){const r=pick([2,3,4,8]),[nm,g]=pick([["monatomic",5/3],["diatomic",7/5]]),x=r**(-1/g);return{p:{ty,r,g},q:R`The pressure of a ${nm} ideal gas becomes ${r===2?"twice":r===3?"triple":r+"-fold"} its initial pressure in a reversible adiabatic process. What is the ratio of its final volume to its initial volume?`,
  o:O5(U0,x,[[1/r,"這是等溫的結果。"],[r**(-g),"PV^γ = 常數，V ∝ P^{−1/γ}。"],[r**(1/g),"壓力變大，體積變小。"],[r**(-(g-1)/g),"這是溫度的指數。"],[r**(-1/(g===5/3?7/5:5/3)),nm==="monatomic"?"單原子 γ = 5/3。":"雙原子 γ = 7/5。"]],0.03),w:[R`$PV^\gamma=$ 常數，$\gamma=${num(g)}$。`,R`$\dfrac{V_f}{V_i}=\left(\dfrac{P_i}{P_f}\right)^{1/\gamma}=${r}^{-1/\gamma}=${num(x)}$。`]};}
 const V=pick([2,5,10])*1e-3,P1=1e5,P2=pick([2,3,4])*1e5,dU=pick([300,600,900]);return{p:{ty,dU},q:R`A gas is kept in a rigid container of volume $${num(V)}\,\mathrm{m^3}$. It is heated, and its pressure increases from $1.0\times10^5\,\mathrm{Pa}$ to $${num(P2)}\,\mathrm{Pa}$. During this process its internal energy increases by $${dU}\,\mathrm J$. How much heat is absorbed by the gas?`,
  o:O5(UJ,dU,[[dU+(P2-P1)*V,"體積不變，W = 0。"],[(P2-P1)*V,"VΔP 不是功。"],[dU-(P2-P1)*V,"體積不變，W = 0。"],[0,"內能增加，需要吸熱。"],[2*dU,"Q = ΔU + W，W = 0。"]]),w:["剛性容器體積不變，氣體不作功：W = 0。",R`$Q=\Delta U+W=${dU}\,\mathrm J$。`]};}},
{id:"p13_cycle", card:"c13c4", pt:"cycle", name:"p–V 圖上循環的淨功", ans:p=>p.ty?0.5*p.dP*p.dV:(p.rp-1)*(p.rv-1)*p.P0*p.V0, gen:(k,pick)=>{
 const ty=k(0,1);
 if(!ty){const P0=pick([1,2])*1e5,V0=pick([1,2,5])*1e-3,rp=pick([2,3]),rv=pick([2,3,4]),W=(rp-1)*(rv-1)*P0*V0;return{p:{ty,P0,V0,rp,rv},q:R`An ideal gas is taken around a rectangular cycle on a $p$–$V$ diagram with corners at $(V_0,p_0)$, $(V_0,${rp}p_0)$, $(${rv}V_0,${rp}p_0)$, and $(${rv}V_0,p_0)$, traversed clockwise. If $p_0=${num(P0)}\,\mathrm{Pa}$ and $V_0=${num(V0)}\,\mathrm{m^3}$, what is the net work done by the gas per cycle?`,
  o:O5(UJ,W,[[rp*rv*P0*V0,"淨功是矩形面積，要用邊長差。"],[(rp-1)*rv*P0*V0,"寬是 (r_V − 1)V₀。"],[rp*(rv-1)*P0*V0,"這是高壓那段的功，還要減掉低壓那段。"],[-W,"順時針循環，氣體對外作正功。"],[0,"循環的 ΔU = 0，但淨功不為零。"]]),w:[R`淨功 = 循環包圍的面積 $=(${rp}-1)p_0\times(${rv}-1)V_0=${num(W)}\,\mathrm J$。`]};}
 const dP=pick([2,3,4,6])*1e4,dV=pick([1,2,3])*1e-2,W=0.5*dP*dV;return{p:{ty,dP,dV},q:R`An ideal gas undergoes a closed cycle that forms a triangle on a $p$–$V$ diagram. The base of the triangle (along an isobar) is $\Delta V=${num(dV)}\,\mathrm{m^3}$ and its height is $\Delta p=${num(dP)}\,\mathrm{Pa}$. What is the magnitude of the net work done per cycle?`,
  o:O5(UJ,W,[[dP*dV,"三角形面積要乘 ½。"],[0,"閉合循環的淨功是包圍的面積。"],[2*W,"三角形面積是 ½ × 底 × 高。"],[dP*dV/4,"三角形面積是 ½ × 底 × 高。"],[dP+dV,"功是面積。"]]),w:[R`$|W|=\tfrac12\Delta p\,\Delta V=${num(W)}\,\mathrm J$。`]};}},
{id:"p13_du", card:"c13c3", pt:"du", name:"觀念：內能變化與莫耳熱容", gen:C5([
 [R`An ideal gas of $N$ monatomic molecules is in thermal equilibrium with an ideal gas of the same number of diatomic molecules, and equilibrium is maintained as the temperature is increased. The ratio $\Delta E_{dia}/\Delta E_{mon}$ is`,R`$5/3$`,[[R`$3/5$`,"雙原子自由度多，內能變化較大。"],[R`$1$`,"自由度不同。"],[R`$7/5$`,"這是雙原子的 γ。"],[R`$2$`,"自由度 5 比 3。"]],[R`$\Delta E=\tfrac f2Nk\Delta T$：$f=5$ 對 $f=3$，比值 $5/3$。`]],
 ["The temperature of two identical ideal gases is raised from the same initial value to the same final value, one at constant volume and one at constant pressure. Which is correct?","Both have the same change in internal energy.",[["The constant-pressure gas has a larger change in internal energy.","理想氣體 ΔU 只和 ΔT 有關。"],["Both absorb the same heat.","定壓時還要對外作功，吸熱較多。"],["The constant-volume gas does more work.","定容不作功。"],["Neither absorbs heat.","兩者溫度都升高，都要吸熱。"]],[R`$\Delta U=nC_V\Delta T$ 兩者相同；$Q_P=Q_V+nR\Delta T$。`]],
 [R`For one mole of an ideal diatomic gas at room temperature, $C_P-C_V$ equals`,R`$R$`,[[R`$\tfrac52R$`,"這是雙原子的 C_V。"],[R`$\tfrac72R$`,"這是雙原子的 C_P。"],[R`$\tfrac32R$`,"這是單原子的 C_V。"],[R`$0$`,"定壓要多作功 R ΔT。"]],[R`邁爾關係：$C_P-C_V=R$，任何理想氣體都成立。`]]])},
{id:"p13_adiab", card:"c13c6", pt:"adiab", name:"觀念：絕熱過程與自由膨脹", gen:C5([
 [R`$TV^{\gamma-1}$ is constant for an ideal gas undergoing a reversible adiabatic process. This is a direct consequence of`,"the first law of thermodynamics together with the ideal gas law",[["the second law of thermodynamics","推導只用了 dU = −PdV 和 PV = nRT。"],["the zeroth law of thermodynamics","第零定律是熱平衡。"],["conservation of momentum","和動量無關。"],["Boyle's law alone","波以耳定律是等溫。"]],[R`$dU=nC_VdT=-PdV$，配合 $PV=nRT$ 積分得 $TV^{\gamma-1}=$ 常數。`]],
 ["When an ideal gas undergoes an adiabatic free expansion into a vacuum, what remains unchanged?","Its temperature",[["Its pressure","體積變大，壓力變小。"],["Its entropy","自由膨脹是不可逆，熵增加。"],["Its volume","氣體膨脹了。"],["Its number density","體積變大，密度變小。"]],["自由膨脹 Q = 0、W = 0，所以 ΔU = 0；理想氣體 U 只和 T 有關，溫度不變。"]],
 ["Which quantity changes during the free expansion of an ideal gas?","entropy",[["internal energy","Q = 0、W = 0，ΔU = 0。"],["temperature","理想氣體 U 不變，T 不變。"],["total energy","沒有能量進出。"],["number of moles","氣體量不變。"]],["自由膨脹不可逆，熵增加 nR ln(V₂/V₁)。"]]])}
]);

/* ===== Ch14 熵與第二定律 ===== */
X("c14", [
{id:"p14_carnot", card:"c14c3", pt:"carnot", name:"卡諾機：功、效率、冷凍機", ans:p=>p.ty===0?p.Qc*(p.Th/p.Tc-1):p.ty===1?p.Th*(1-p.e1)-p.Th*(1-p.e2):p.Qc/p.K, gen:(k,pick)=>{
 const ty=k(0,2);
 if(ty===0){const Th=pick([400,500,600,800]),Tc=pick([200,300,250]),Qc=pick([100,150,200,300]),W=Qc*(Th/Tc-1);return{p:{ty,Th,Tc,Qc},q:R`A Carnot engine operates between reservoirs at $${Th}\,\mathrm K$ and $${Tc}\,\mathrm K$. When it discharges $${Qc}\,\mathrm J$ to the lower-temperature reservoir, how much work does it do?`,
  o:O5(UJ,W,[[Qc*(1-Tc/Th),"效率是 W/Q_H，不是 W/Q_C。"],[Qc*Th/Tc,"這是 Q_H，還要減 Q_C。"],[Qc,"W = Q_H − Q_C。"],[Qc*Tc/Th,"Q_C/Q_H = T_C/T_H。"],[Qc*(Th-Tc)/Th*2,"重新用 Q_H = Q_C T_H/T_C。"]]),w:[R`卡諾機：$\dfrac{Q_H}{Q_C}=\dfrac{T_H}{T_C}$，$Q_H=${num(Qc*Th/Tc)}\,\mathrm J$。`,R`$W=Q_H-Q_C=${num(W)}\,\mathrm J$。`]};}
 if(ty===1){const Th=pick([380,400,500,600]),e1=pick([0.2,0.25,0.3]),e2=e1+pick([0.1,0.15,0.2]),d=Th*(e2-e1);return{p:{ty,Th,e1,e2},q:R`A Carnot engine whose high-temperature reservoir is at $${Th}\,\mathrm K$ has an efficiency of $${num(e1*100)}\%$. By how much should the temperature of the low-temperature reservoir be decreased to raise the efficiency to $${num(e2*100)}\%$?`,
  o:O5(UK,d,[[Th*(1-e2),"這是新的 T_C，題目問降低多少。"],[Th*(1-e1),"這是原本的 T_C。"],[Th*(e2-e1)/e1,"ΔT_C = T_H Δe。"],[(e2-e1)*100,"要乘 T_H。"],[Th*(e2-e1)*2,"e = 1 − T_C/T_H，是線性關係。"]]),w:[R`$T_C=T_H(1-e)$：原本 $${num(Th*(1-e1))}\,\mathrm K$，之後 $${num(Th*(1-e2))}\,\mathrm K$。`,R`降低 $${num(d)}\,\mathrm K$。`]};}
 const Qc=pick([20,35,50]),K=pick([2.5,4,4.6,5]),W=Qc/K;return{p:{ty,Qc,K},q:R`A Carnot refrigerator extracts $${Qc}\,\mathrm{kJ}$ as heat from the cold reservoir during each cycle, with a coefficient of performance of $${K}$. How much work is done on it per cycle?`,
  o:O5(U(R`\mathrm{kJ}`),W,[[Qc*K,"K = Q_C/W，W = Q_C/K。"],[Qc+Qc/K,"這是排到高溫源的熱。"],[Qc/(K+1),"冷凍機的 K = Q_C/W。"],[Qc,"W 比 Q_C 小。"],[Qc*(K-1)/K,"W = Q_C/K。"]]),w:[R`$K=\dfrac{Q_C}{W}\Rightarrow W=\dfrac{${Qc}}{${K}}=${num(W)}\,\mathrm{kJ}$。`]};}},
{id:"p14_engine", card:"c14c1", pt:"engine", name:"矩形循環的熱機效率", ans:p=>(p.rp-1)*(p.rv-1)/(1.5*(p.rp-1)+2.5*p.rp*(p.rv-1)), gen:(k,pick)=>{
 const rp=pick([2,3]),rv=pick([2,3]),e=(rp-1)*(rv-1)/(1.5*(rp-1)+2.5*rp*(rv-1));
 return{p:{rp,rv},q:R`One mole of a monatomic ideal gas is taken around a reversible rectangular cycle: $(V_0,p_0)\to(V_0,${rp}p_0)\to(${rv}V_0,${rp}p_0)\to(${rv}V_0,p_0)\to(V_0,p_0)$. What is the efficiency of this heat engine?`,
  o:O5(U0,e,[[1-1/(rp*rv),"這是在最高、最低溫之間的卡諾效率，比實際大。"],[(rp-1)*(rv-1)/(2.5*rp*(rv-1)),"等容升壓那段也吸熱。"],[(rp-1)*(rv-1)/(1.5*(rp-1)+1.5*rp*(rv-1)),"等壓過程用 C_P = 5/2 R。"],[(rp-1)*(rv-1)/(rp*rv),"吸熱不是 pV。"],[(rp-1)*(rv-1)/(2.5*(rp-1)+2.5*rp*(rv-1)),"等容過程用 C_V = 3/2 R。"]],0.03),
  w:[R`淨功 $W=(${rp}-1)(${rv}-1)p_0V_0=${(rp-1)*(rv-1)}p_0V_0$。`,R`吸熱：等容 $\tfrac32(${rp}-1)p_0V_0$，等壓 $\tfrac52\cdot${rp}p_0(${rv}-1)V_0$，合計 $${num(1.5*(rp-1)+2.5*rp*(rv-1))}p_0V_0$。`,R`$e=\dfrac{W}{Q_{in}}=${num(e)}$。`]};}},
{id:"p14_entropy", card:"c14c4", pt:"entropy", name:"熵變：等溫膨脹、加熱、熱傳導", ans:p=>p.ty===0?p.n*RG*Math.log(p.r):p.ty===1?p.m*p.c*Math.log(p.T2/p.T1):p.Q*(1/p.Tc-1/p.Th), gen:(k,pick)=>{
 const ty=k(0,2);
 if(ty===0){const n=pick([1,2,3]),r=pick([2,3,4]),fr=k(0,1),S=n*RG*Math.log(r);return{p:{ty,n,r},q:fr?R`A thermally insulated container is divided by a partition. One side holds $${n}\,\mathrm{mol}$ of an ideal gas; the other is a vacuum. The partition is removed and the gas expands freely to ${r===2?"twice":r===3?"triple":"4-fold"} its volume. What is the change in entropy of the gas?`:R`$${n}\,\mathrm{mol}$ of an ideal gas expands reversibly and isothermally to ${r===2?"twice":r===3?"triple":"4-fold"} its volume. What is its change in entropy?`,
  o:O5(USK,S,[[0,fr?"自由膨脹雖然 Q = 0，但不可逆，熵增加。":"等溫膨脹吸熱，熵增加。"],[n*RG*(r-1),"ΔS = nR ln(V₂/V₁)。"],[1.5*n*RG*Math.log(r),"等溫時只有體積項。"],[-S,"膨脹熵增加。"],[n*RG*Math.log(r)/r,"不用除以 r。"]]),w:[fr?"熵是狀態函數，用相同初末態的可逆等溫過程計算。":"等溫：Q = nRT ln(V₂/V₁)，ΔS = Q/T。",R`$\Delta S=nR\ln\dfrac{V_2}{V_1}=${n}\times8.314\times\ln${r}=${num(S)}\,\mathrm{J/K}$。`]};}
 if(ty===1){const m=pick([0.5,1,2]),c=4190,T1=pick([273,293,300]),T2=T1+pick([20,50,80]),S=m*c*Math.log(T2/T1);return{p:{ty,m,c,T1,T2},q:R`A $${m}\,\mathrm{kg}$ sample of water (specific heat $4190\,\mathrm{J/(kg\cdot K)}$) is slowly heated from $${T1}\,\mathrm K$ to $${T2}\,\mathrm K$. What is its change in entropy?`,
  o:O5(USK,S,[[m*c*(T2-T1)/T1,"溫度在變，要積分 dQ/T。"],[m*c*(T2-T1)/T2,"溫度在變，要積分。"],[m*c*Math.log(T1/T2),"加熱熵增加。"],[m*c*(T2-T1)/((T1+T2)/2),"近似值，精確要用 ln。"],[m*c*(T2-T1),"這是吸收的熱。"]],0.004),w:[R`$\Delta S=\int\dfrac{mc\,dT}{T}=mc\ln\dfrac{T_2}{T_1}$。`,R`$=${m}\times4190\times\ln\dfrac{${T2}}{${T1}}=${num(S)}\,\mathrm{J/K}$。`]};}
 const Q=pick([500,1000,1200,2000]),Th=pick([400,500,600]),Tc=pick([250,300,350]),S=Q*(1/Tc-1/Th);return{p:{ty,Q,Th,Tc},q:R`A metal rod connects two large thermal reservoirs at $${Th}\,\mathrm K$ and $${Tc}\,\mathrm K$. $${Q}\,\mathrm J$ of heat is conducted through the rod from the hot to the cold reservoir; the rod's state does not change. What is the total change in entropy of the system?`,
  o:O5(USK,S,[[0,"熱傳導是不可逆過程，總熵增加。"],[-S,"總熵不會減少。"],[Q/Tc,"高溫源失去熱，熵減少 Q/T_H。"],[Q/Th,"還要加上低溫源增加的熵。"],[Q/(Th-Tc),"ΔS = Q/T_C − Q/T_H。"]]),w:[R`低溫源 $+Q/T_C$、高溫源 $-Q/T_H$。`,R`$\Delta S=${Q}\left(\dfrac1{${Tc}}-\dfrac1{${Th}}\right)=${num(S)}\,\mathrm{J/K}$。`]};}},
{id:"p14_micro", card:"c14c6", pt:"micro", name:"微觀狀態數與熵", ans:p=>p.ty?KB*p.T*Math.log(p.r):KB*Math.log(p.r), gen:(k,pick)=>{
 const ty=k(0,1),r=pick([2,3,5,10,20]);
 if(ty){const T0=pick([300,400,500]),Q=KB*T0*Math.log(r);return{p:{ty,T:T0,r},q:R`A gas at temperature $${T0}\,\mathrm K$ changes isothermally and reversibly to a state with ${r===2?"twice":r===3?"triple":r+"-fold"} the number of microstates. How much energy is input to the gas as heat? ($k_B=1.38\times10^{-23}\,\mathrm{J/K}$)`,
  o:O5(UJ,Q,[[KB*Math.log(r),"這是熵變，還要乘 T。"],[KB*T0*r,"S = k ln W，要取對數。"],[KB*T0*(r-1),"要用 ln。"],[KB*T0/r,"要用 ln。"],[KB*T0*Math.log10(r),"波茲曼熵用自然對數。"]]),w:[R`$\Delta S=k_B\ln\dfrac{W_2}{W_1}=k_B\ln${r}$。`,R`可逆等溫：$Q=T\Delta S=k_BT\ln${r}=${num(Q)}\,\mathrm J$。`]};}
 const S=KB*Math.log(r),W1=pick([2,3.8,5]),W2=W1*r;return{p:{ty,r},q:R`The number of microstates of a system changes from $${W1}\times10^{18}$ to $${num(W2)}\times10^{18}$. What is the change in entropy? ($k_B=1.38\times10^{-23}\,\mathrm{J/K}$)`.replace(/\\times10\^\{18\}/g,R`\times10^{18}`),
  o:O5(USK,S,[[KB*r,"S = k ln W，要取對數。"],[KB*Math.log10(r),"要用自然對數。"],[KB*(r-1),"要用 ln。"],[KB*Math.log(W2*1e18),"這是末態的熵，題目問變化量。"],[-S,"微觀狀態變多，熵增加。"]]),w:[R`$\Delta S=k_B\ln\dfrac{W_2}{W_1}=1.38\times10^{-23}\ln${r}=${num(S)}\,\mathrm{J/K}$。`]};}},
{id:"p14_law2", card:"c14c2", pt:"law2", name:"觀念：熱力學第二定律", gen:C5([
 ["Which of the following is a consequence of the second law of thermodynamics?","No heat engine operating between two reservoirs can be more efficient than a Carnot engine.",[["The internal energy of an isolated system is constant.","這是第一定律。"],["Heat can flow spontaneously from cold to hot.","第二定律說熱不會自發地從冷流到熱。"],["All reversible processes increase the total entropy.","可逆過程總熵不變。"],["The efficiency of a Carnot engine can reach 100%.","需要 T_C = 0 K，做不到。"]],["卡諾定理是第二定律的推論。"]],
 ["For the same temperature increase in a system, the change in entropy is largest in a reversible","isobaric process",[["isochoric process","等壓吸熱較多（C_P > C_V）。"],["adiabatic process","可逆絕熱 ΔS = 0。"],["isothermal process","溫度不變。"],["cyclic process","循環 ΔS = 0。"]],[R`$\Delta S=nC\ln\dfrac{T_2}{T_1}$，$C_P>C_V$，等壓最大。`]],
 ["An irreversible engine works in cycles. When it returns to its initial state, the entropy change of the engine itself is","zero",[["positive","熵是狀態函數，回到原狀態就不變。"],["negative","熵是狀態函數。"],["equal to Q_H/T_H","引擎本身回到原狀態。"],["not defined, because the process is irreversible","狀態函數只看狀態。"]],["引擎本身的熵是狀態函數，回到原狀態 ΔS = 0；不可逆是讓外界的熵增加。"]],
 ["A hot piece of iron is thrown into the ocean and its temperature eventually stabilizes. Which statement is correct?","The entropy of the iron decreases, but the total entropy increases.",[["The entropy of the iron and the ocean both decrease.","海洋吸熱，熵增加。"],["The total entropy is unchanged.","熱傳導不可逆，總熵增加。"],["The entropy of the iron increases.","鐵放熱，熵減少。"],["The entropy of the ocean decreases.","海洋吸熱，熵增加。"]],["鐵放熱熵減少，海洋在較低溫吸收同樣的熱，熵增加得更多。"]],
 ["For all reversible processes involving a system and its environment,","the total entropy of the system plus environment is unchanged",[["the entropy of the system is unchanged","系統的熵可以改變。"],["the entropy of the system increases","可逆時可增可減。"],["the total entropy increases","可逆時總熵不變。"],["the temperature is constant","可逆過程不一定等溫。"]],["可逆：ΔS_系統 + ΔS_外界 = 0。"]]])}
]);
})();
