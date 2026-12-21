/* Ch8 振盪（講義 8-1 p.249–272、8-2 p.273–284）。g = 9.8 m/s² */
(() => { const { R, num, add } = BANK;
/* 選項：正解 + 依序挑和已選選項差 6% 以上的陷阱，湊滿 4 個 */
const O = (D, v, c) => { const o = [[D(v), v]]; for (const [x, w] of c) { if (o.length === 4) break; if (isFinite(x) && o.every(([, y]) => Math.abs(x - y) > 0.06 * Math.max(Math.abs(x), Math.abs(y)))) o.push([D(x), x, w]); } return o; };
const U = u => x => "$" + num(x) + (u ? "\\," + u : "") + "$";
const G = 9.8, PI = Math.PI, sq = Math.sqrt;
const UV = U(R`\mathrm{m/s}`), UA = U(R`\mathrm{m/s^2}`), US = U(R`\mathrm s`), UW = U(R`\mathrm{rad/s}`), UJ = U(R`\mathrm J`), UC = U(R`\mathrm{cm}`), UB = U(R`\mathrm{kg/s}`);
/* 從清單挑 3 個不同的錯誤敘述 */
const three = (pick, F) => { const ds = []; while (ds.length < 3) { const x = pick(F); if (!ds.includes(x)) ds.push(x); } return ds; };
add({ id: "c8", sub: "og", name: "Ch8 振盪", when: "振盪、重力學、流體力學", learned: true,
cards: [
  ["c8c1", "簡諧運動", R`x=A\cos(\omega t+\phi),\quad v=\pm\omega\sqrt{A^2-x^2},\quad a=-\omega^2x`, [R`$\omega=2\pi f=\dfrac{2\pi}{T}$；$v_{max}=A\omega$（平衡點），$a_{max}=A\omega^2$（端點）（講義例 1、2）。`, R`由端點放手，再次 $v=0$ 經過半個週期：$T=2\Delta t$（講義例 3）。`, R`振動台上的木塊不滑動：$A\omega^2\le\mu_sg$，$A_{max}=\dfrac{\mu_sg}{\omega^2}$（講義例 4）。`]],
  ["c8c2", "彈簧振子", R`\omega=\sqrt{\dfrac{k}{m}},\quad T=2\pi\sqrt{\dfrac{m}{k}},\quad E=\tfrac12kA^2`, [R`週期和振幅、$g$、斜面角度都無關；鉛直、斜面上的彈簧週期不變（講義例 5、6）。`, R`$x=\tfrac A2$ 時 $U=\tfrac E4$、$K=\tfrac{3E}{4}$；$K=U$ 在 $x=\tfrac{A}{\sqrt2}$（講義例 7、8）。`, R`並聯（或物體夾在兩彈簧中間）$k=k_1+k_2$；串聯 $k=\dfrac{k_1k_2}{k_1+k_2}$（講義例 9、10）。`, R`兩物體接一條彈簧：用約化質量 $\omega=\sqrt{\dfrac{k(m_1+m_2)}{m_1m_2}}$（講義例 11）。`, R`彈簧本身質量 $m_s$：$T=2\pi\sqrt{\dfrac{M+m_s/3}{k}}$（講義例 12）。`]],
  ["c8c3", "單擺、物理擺、扭擺", R`T=2\pi\sqrt{\dfrac{L}{g}},\quad T=2\pi\sqrt{\dfrac{I}{mgd}},\quad T=2\pi\sqrt{\dfrac{I}{\kappa}}`, [R`單擺週期和擺錘質量、（小）振幅無關（講義例 15）。`, R`電梯加速度 $a$ 向上：$g\to g+a$；向下：$g\to g-a$（講義例 14）。`, R`$I$ 要對「支點」算（平行軸定理）；掛在釘子上的圓環 $T=2\pi\sqrt{\dfrac{2R}{g}}$（講義例 16）。`, R`扭擺圓盤 $I=\tfrac12MR^2$，$\omega=\sqrt{\kappa/I}$（講義例 22）。`, R`純滾動的物體接彈簧：$T=2\pi\sqrt{\dfrac{M+I/R^2}{K}}$，實心球 $\tfrac75M$（講義例 19）。`]],
  ["c8c4", "阻尼振盪", R`m\ddot x+b\dot x+kx=0,\quad b_c=\sqrt{4mk}`, [R`欠阻尼振幅 $A_0e^{-bt/2m}$；$\omega_d=\sqrt{\dfrac km-\left(\dfrac{b}{2m}\right)^2}<\omega_0$。`, R`振幅降為 $\tfrac1n$：$t=\dfrac{2m\ln n}{b}$（講義例 27）。`, R`臨界阻尼最快回到平衡且不振盪；過阻尼也不振盪，但回得比較慢。`]],
  ["c8c5", "受迫振盪與共振", R`A=\dfrac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2+(b\omega/m)^2}}`, [R`穩態以「驅動頻率」振動；$\omega\approx\omega_0$ 時共振，阻尼越小共振越尖、越大。`, R`共振頻率由系統決定，和阻尼大小無關（講義例 29）。`, R`$\omega<\omega_0$ 位移與驅動力同相；$\omega>\omega_0$ 反相（講義例 28）。`]],
],
templates: [
{id:"c8_xv", card:"c8c1", name:"SHM 某位置的速率或加速度", ans:p=>{const w=2*PI*p.f,A=p.A/100,x=p.x/100;return p.ask?w*w*x:w*sq(A*A-x*x);}, gen:(k,pick)=>{
 const A=pick([5,8,10,12,15,20,25]);let x;do{x=pick([2,3,4,5,6,8,9,10,12,15,16,20]);}while(x>=A);
 const f=pick([0.5,1,1.5,2,2.5,3,4,5]),ask=pick([0,1]),w=2*PI*f,Am=A/100,xm=x/100,v=w*sq(Am*Am-xm*xm),a=w*w*xm;
 const q=R`物體作簡諧運動，振幅 $${A}\,\mathrm{cm}$、頻率 $${f}\,\mathrm{Hz}$。當它離平衡點 $${x}\,\mathrm{cm}$ 時，${ask?"加速度的大小":"速率"}是多少？`;
 if(!ask)return{p:{A,x,f,ask},q,o:O(UV,v,[[w*Am,"這是最大速率（在平衡點）；離開平衡點速率會變小。"],[w*xm,"速率不是 ωx，要用 ω√(A²−x²)。"],[f*sq(Am*Am-xm*xm),"ω = 2πf，不是 f。"],[w*sq(A*A-x*x),"cm 要先換成 m。"],[w*sq(Am*Am+xm*xm),"是 A² 減 x²，不是加。"]]),
  w:[R`$\omega=2\pi f=${num(w)}\,\mathrm{rad/s}$。`,R`$v=\omega\sqrt{A^2-x^2}=${num(w)}\sqrt{${num(Am)}^2-${num(xm)}^2}=${num(v)}\,\mathrm{m/s}$（講義例 2）。`]};
 return{p:{A,x,f,ask},q,o:O(UA,a,[[w*w*Am,"這是最大加速度（在端點）；加速度和位移成正比。"],[w*xm,"a = ω²x，ω 要平方。"],[4*PI*PI*f*xm,"ω² = 4π²f²，f 也要平方。"],[w*w*x,"cm 要先換成 m。"],[w*sq(Am*Am-xm*xm),"這是速率的公式。"]]),
  w:[R`$\omega=2\pi f=${num(w)}\,\mathrm{rad/s}$。`,R`$|a|=\omega^2x=${num(w)}^2\cdot${num(xm)}=${num(a)}\,\mathrm{m/s^2}$（講義例 2）。`]};}},
{id:"c8_half", card:"c8c1", name:"由端點放手到再次靜止的時間求最大速率", ans:p=>PI*p.x/100/p.t, gen:(k,pick)=>{
 const x=pick([5,8,10,12,15,20,25,30]),t=pick([0.2,0.25,0.4,0.5,0.8,1,1.5,2]),xm=x/100,T=2*t,v=2*PI*xm/T;
 return{p:{x,t},q:R`彈簧上的木塊被拉離平衡點 $${x}\,\mathrm{cm}$ 後由靜止放手，經過 $${t}\,\mathrm s$ 第一次又變成靜止。它的最大速率是多少？`,
  o:O(UV,v,[[2*PI*xm/t,"再次靜止是到另一端，只經過半個週期，T = 2Δt。"],[PI*xm/(2*t),"從一端到另一端是半個週期，不是四分之一。"],[xm/t,"A/Δt 只是距離除以時間，最大速率要用 Aω。"],[2*xm/t,"這是半週期內的平均速率，最大速率要用 Aω。"],[PI*x/t,"cm 要先換成 m。"]]),
  w:[R`一端到另一端是半週期：$T=2\cdot${t}=${num(T)}\,\mathrm s$（講義例 3）。`,R`$v_{max}=A\omega=A\dfrac{2\pi}{T}=${num(xm)}\cdot\dfrac{2\pi}{${num(T)}}=${num(v)}\,\mathrm{m/s}$。`]}}},
{id:"c8_shake", card:"c8c1", name:"振動台上木塊不滑動的最大振幅", ans:p=>100*p.mu*G/(2*PI*p.f)**2, gen:(k,pick)=>{
 const f=pick([1,1.5,2,2.5,3,4,5]),mu=pick([0.2,0.3,0.4,0.5,0.6,0.8]),w=2*PI*f,A=100*mu*G/(w*w);
 return{p:{f,mu},q:R`振動台以 $${f}\,\mathrm{Hz}$ 作水平簡諧運動，台上的木塊和台面間的靜摩擦係數 $\mu_s=${mu}$。振幅最大多少，木塊才不會滑動？`,
  o:O(UC,A,[[100*mu*G/(f*f),"ω = 2πf，要用 ω² 而不是 f²。"],[100*G/(w*w),"最大靜摩擦是 μs mg，忘了乘 μs。"],[100*mu*G/w,"最大加速度是 Aω²，ω 要平方。"],[100*mu*G/(2*PI*f*f),"ω² = 4π²f²，2π 也要平方。"],[100*mu*w*w/G,"式子倒過來了：A = μs g / ω²。"]]),
  w:[R`木塊的最大加速度 $A\omega^2$ 只能由靜摩擦提供：$mA\omega^2\le\mu_smg$（講義例 4）。`,R`$A_{max}=\dfrac{\mu_sg}{\omega^2}=\dfrac{${mu}\cdot9.8}{(2\pi\cdot${f})^2}=${num(A)}\,\mathrm{cm}$。`]}}},
{id:"c8_spT", card:"c8c2", name:"彈簧振子的週期", ans:p=>2*PI*sq(p.m/1000/p.k), gen:(k,pick)=>{
 const m=pick([200,250,400,500,680,800,1500,2000]),kk=pick([20,40,50,80,100,153,200,400]),M=m/1000,T=2*PI*sq(M/kk);
 return{p:{m,k:kk},q:R`質量 $${m}\,\mathrm g$ 的木塊接在力常數 $${kk}\,\mathrm{N/m}$ 的彈簧上，在光滑水平面作簡諧運動。週期是多少？`,
  o:O(US,T,[[2*PI*sq(kk/M),"根號裡是 m/k，不是 k/m。"],[sq(M/kk),"這是 1/ω，週期還要乘 2π。"],[sq(kk/M)/(2*PI),"這是頻率 f，不是週期。"],[2*PI*sq(m/kk),"質量要換成 kg。"]]),
  w:[R`$T=2\pi\sqrt{\dfrac mk}=2\pi\sqrt{\dfrac{${M}}{${kk}}}=${num(T)}\,\mathrm s$（講義例 7）。`,"週期只看 m 和 k，和振幅無關。"]}}},
{id:"c8_spE", card:"c8c2", name:"彈簧振子某位置的動能", ans:p=>0.5*p.k*((p.A/100)**2-(p.x/100)**2), gen:(k,pick)=>{
 const kk=pick([50,80,100,150,153,200,400,500]),A=pick([6,8,10,12,15,20]);let x;do{x=pick([2,3,4,5,6,8,10,12,15]);}while(x>=A);
 const Am=A/100,xm=x/100,K=0.5*kk*(Am*Am-xm*xm);
 return{p:{k:kk,A,x},q:R`力常數 $${kk}\,\mathrm{N/m}$ 的彈簧振子振幅 $${A}\,\mathrm{cm}$。木塊離平衡點 $${x}\,\mathrm{cm}$ 時，動能是多少？`,
  o:O(UJ,K,[[0.5*kk*xm*xm,"½kx² 是這時的彈力位能，不是動能。"],[0.5*kk*Am*Am,"½kA² 是總能量；動能 = 總能量 − 位能。"],[0.5*kk*(Am-xm)**2,"是 A² − x²，不是 (A − x)²。"],[0.5*kk*(A*A-x*x),"cm 要先換成 m。"],[kk*(Am*Am-xm*xm),"彈力位能是 ½kx²，別漏了 ½。"]]),
  w:[R`總能量 $E=\tfrac12kA^2=${num(0.5*kk*Am*Am)}\,\mathrm J$，位能 $U=\tfrac12kx^2=${num(0.5*kk*xm*xm)}\,\mathrm J$。`,R`$K=E-U=\tfrac12k(A^2-x^2)=${num(K)}\,\mathrm J$（講義例 7、8）。`]}}},
{id:"c8_combo", card:"c8c2", name:"兩條彈簧串聯或並聯的週期", ans:p=>{const ke=p.t?p.k1+p.k2:p.k1*p.k2/(p.k1+p.k2);return 2*PI*sq(p.m/ke);}, gen:(k,pick)=>{
 const k1=pick([100,150,200,300,400,600]);let k2;do{k2=pick([100,200,300,400,600,800]);}while(k2===k1);
 const m=pick([0.5,1,1.5,2,3,4]),t=pick([0,1,2]),par=t?1:0,ks=k1*k2/(k1+k2),kp=k1+k2,ke=par?kp:ks,T=2*PI*sq(m/ke);
 const desc=["兩條彈簧頭尾相接（串聯）後，一端固定、另一端接","兩條彈簧並排（並聯）一起接在","木塊夾在兩條彈簧中間、兩條彈簧的另一端分別固定在左右兩面牆上；木塊"][t];
 return{p:{k1,k2,m,t:par},q:R`力常數 $${k1}\,\mathrm{N/m}$ 和 $${k2}\,\mathrm{N/m}$ 的${desc}質量 $${m}\,\mathrm{kg}$${t===2?"":"的木塊上"}，在光滑水平面上振動。週期是多少？`,
  o:O(US,T,[[2*PI*sq(m/(par?ks:kp)),par?(t===2?"夾在中間時，兩條彈簧同時被拉、壓，力相加，是並聯。":"並聯時力相加，k = k₁ + k₂。"):"串聯時兩條彈簧受力相同、伸長相加，k 變小。"],[2*PI*sq(m/k1),"兩條彈簧都要算進去。"],[2*PI*sq(m/((k1+k2)/2)),"等效力常數不是平均值。"],[2*PI*sq(ke/m),"根號裡是 m/k。"]]),
  w:[par?R`${t===2?"位移 $x$ 時一條被拉長、一條被壓縮，兩個力同方向，":""}並聯：$k=k_1+k_2=${kp}\,\mathrm{N/m}$（講義例 9）。`:R`串聯：$k=\dfrac{k_1k_2}{k_1+k_2}=${num(ks)}\,\mathrm{N/m}$（講義例 10）。`,R`$T=2\pi\sqrt{\dfrac mk}=${num(T)}\,\mathrm s$。`]}}},
{id:"c8_two", card:"c8c2", name:"彈簧兩端各接一個物體的角頻率", ans:p=>sq(p.k*(p.m1+p.m2)/(p.m1*p.m2)), gen:(k,pick)=>{
 const m1=pick([0.5,1,2,3,4]);let m2;do{m2=pick([0.5,1,2,3,5,6]);}while(m2===m1);
 const kk=pick([50,100,120,200,300,600]),mu=m1*m2/(m1+m2),w=sq(kk/mu);
 return{p:{m1,m2,k:kk},q:R`光滑水平面上，$${m1}\,\mathrm{kg}$ 和 $${m2}\,\mathrm{kg}$ 的兩木塊用力常數 $${kk}\,\mathrm{N/m}$ 的輕彈簧相連，把兩者拉開後同時放手。振動的角頻率是多少？`,
  o:O(UW,w,[[sq(kk/(m1+m2)),"兩物體不是一起動；要用約化質量 m₁m₂/(m₁+m₂)。"],[sq(kk/m1),"另一個物體也在動，不能把它當成固定牆。"],[sq(kk/m2),"另一個物體也在動，不能把它當成固定牆。"],[sq(kk*(m1+m2))/(m1*m2),"根號要包住整個 k(m₁+m₂)/(m₁m₂)。"]]),
  w:[R`質心不動，兩物體以同頻率反向振動；約化質量 $\mu=\dfrac{m_1m_2}{m_1+m_2}=${num(mu)}\,\mathrm{kg}$（講義例 11）。`,R`$\omega=\sqrt{\dfrac k\mu}=${num(w)}\,\mathrm{rad/s}$。`]}}},
{id:"c8_smass", card:"c8c2", name:"考慮彈簧質量的週期", ans:p=>2*PI*sq((p.M+p.ms/3)/p.k), gen:(k,pick)=>{
 const M=pick([0.2,0.3,0.5,0.8,1]),ms=pick([0.3,0.45,0.6,0.9,1.2]),kk=pick([20,40,50,80,100,200]),T=2*PI*sq((M+ms/3)/kk);
 return{p:{M,ms,k:kk},q:R`力常數 $${kk}\,\mathrm{N/m}$、本身質量 $${ms}\,\mathrm{kg}$ 的均勻彈簧，末端接 $${M}\,\mathrm{kg}$ 的木塊。考慮彈簧質量，週期是多少？`,
  o:O(US,T,[[2*PI*sq((M+ms)/kk),"彈簧各段速度不同，等效只有 ms/3。"],[2*PI*sq(M/kk),"題目要考慮彈簧質量。"],[2*PI*sq((M+ms/2)/kk),"等效質量是 ms/3，不是 ms/2。"],[2*PI*sq(kk/(M+ms/3)),"根號裡是 m/k。"],[sq((M+ms/3)/kk),"週期還要乘 2π。"]]),
  w:[R`彈簧上離固定端 $y$ 處的速度 $\dfrac yLv$，積分得彈簧動能 $\tfrac12\cdot\dfrac{m_s}{3}v^2$（講義例 12）。`,R`$T=2\pi\sqrt{\dfrac{M+m_s/3}{k}}=2\pi\sqrt{\dfrac{${num(M+ms/3)}}{${kk}}}=${num(T)}\,\mathrm s$。`]}}},
{id:"c8_elev", card:"c8c3", name:"加速電梯裡的單擺週期", ans:p=>2*PI*sq(p.L/(G+(p.up?p.a:-p.a))), gen:(k,pick)=>{
 const L=pick([0.5,0.8,1,1.2,1.5,2]),a=pick([1.96,2.45,3,4,4.9]),up=pick([0,1]),ge=G+(up?a:-a),T=2*PI*sq(L/ge);
 return{p:{L,a,up},q:R`長 $${L}\,\mathrm m$ 的單擺掛在電梯天花板。電梯以 $${a}\,\mathrm{m/s^2}$ 的加速度${up?"向上加速":"向下加速"}時，小角度擺動的週期是多少？`,
  o:O(US,T,[[2*PI*sq(L/(G+(up?-a:a))),up?"加速度向上，等效重力變大，是 g + a。":"加速度向下，等效重力變小，是 g − a。"],[2*PI*sq(L/G),"在加速的電梯裡，等效重力加速度不是 g。"],[2*PI*sq(L/a),"等效重力是 g ± a，不是只有 a。"],[2*PI*sq(ge/L),"根號裡是 L/g。"]]),
  w:[R`在電梯座標中，等效重力加速度 $g_{eff}=g${up?"+":"-"}a=${num(ge)}\,\mathrm{m/s^2}$（講義例 14）。`,R`$T=2\pi\sqrt{\dfrac{L}{g_{eff}}}=${num(T)}\,\mathrm s$。`]}}},
{id:"c8_phys", card:"c8c3", name:"物理擺的週期", ans:p=>{const L=p.L;const r=[2*L/3,2*L,1.5*L,(L*L/12+p.d*p.d)/p.d][p.s];return 2*PI*sq(r/G);}, gen:(k,pick)=>{
 const s=pick([0,1,2,3]);let L,d=0,q,c,w;
 if(s===0){L=pick([0.5,0.6,0.9,1,1.2,1.5,2]);q=R`長 $${L}\,\mathrm m$ 的均勻細桿以一端為支點，在鉛直面上作小角度擺動。週期是多少？`;
  c=[[L,"細桿不是質點，不能當成擺長 L 的單擺。"],[L/2,"質心在 L/2，但轉動慣量要用 ML²/3，不是把它當單擺。"],[L/6,"轉動慣量要對支點算：ML²/12 + M(L/2)² = ML²/3。"]];
  w=[R`$I=\tfrac13ML^2$，$d=\tfrac L2$。`,R`$T=2\pi\sqrt{\dfrac{I}{Mgd}}=2\pi\sqrt{\dfrac{2L}{3g}}=${num(2*PI*sq(2*L/3/G))}\,\mathrm s$。`];}
 else if(s===1){L=pick([0.1,0.2,0.25,0.3,0.4,0.5]);q=R`半徑 $${L}\,\mathrm m$ 的細圓環掛在牆上的釘子上，在環面內作小角度擺動。週期是多少？`;
  c=[[L,"轉動慣量要對釘子算：MR² + MR² = 2MR²。"],[1.5*L,"那是圓盤；圓環 I_cm = MR²。"],[L/2,"轉動慣量要對釘子算，用平行軸定理。"]];
  w=[R`對釘子 $I=MR^2+MR^2=2MR^2$，$d=R$（講義例 16）。`,R`$T=2\pi\sqrt{\dfrac{2R}{g}}=${num(2*PI*sq(2*L/G))}\,\mathrm s$。`];}
 else if(s===2){L=pick([0.1,0.2,0.25,0.3,0.4,0.5]);q=R`半徑 $${L}\,\mathrm m$ 的均勻圓盤以邊緣上一點為支點，在盤面內作小角度擺動。週期是多少？`;
  c=[[L,"轉動慣量要對支點算：½MR² + MR² = 3MR²/2。"],[2*L,"那是圓環；圓盤 I_cm = ½MR²。"],[L/2,"只用了 I_cm，要加 MR²（平行軸定理）。"]];
  w=[R`對支點 $I=\tfrac12MR^2+MR^2=\tfrac32MR^2$，$d=R$。`,R`$T=2\pi\sqrt{\dfrac{3R}{2g}}=${num(2*PI*sq(1.5*L/G))}\,\mathrm s$。`];}
 else{L=pick([0.6,0.9,1,1.2,1.5]);d=L*pick([0.1,0.15,0.2,0.25,0.3,0.4]);const r=(L*L/12+d*d)/d;q=R`長 $${L}\,\mathrm m$ 的均勻細桿，以離中心 $${num(d)}\,\mathrm m$ 的點為支點作小角度擺動。週期是多少？`;
  c=[[d,"不能把支點到質心的距離當單擺擺長。"],[L*L/12/d,"轉動慣量要對支點算，還要加 Md²。"],[(L*L/3+d*d)/d,"ML²/3 是對端點；對中心是 ML²/12。"],[L,"細桿不是質點，不能當成擺長 L 的單擺。"]];
  w=[R`$I=\tfrac1{12}ML^2+Md^2$，$T=2\pi\sqrt{\dfrac{I}{Mgd}}=2\pi\sqrt{\dfrac{L^2/12+d^2}{gd}}$（講義例 18）。`,R`$=2\pi\sqrt{\dfrac{${num(r)}}{9.8}}=${num(2*PI*sq(r/G))}\,\mathrm s$。`];}
 const r=[2*L/3,2*L,1.5*L,(L*L/12+d*d)/(d||1)][s],T=2*PI*sq(r/G);
 return{p:{s,L,d},q,o:O(US,T,c.map(([x,why])=>[2*PI*sq(x/G),why])),w}}},
{id:"c8_tor", card:"c8c3", name:"扭擺的角頻率", ans:p=>sq(2*p.kap/(p.M*p.R*p.R)), gen:(k,pick)=>{
 const M=pick([0.5,1,2,3,4]),Rr=pick([0.1,0.2,0.25,0.5,1]),kap=pick([0.5,1,2,4,8,16]),I=0.5*M*Rr*Rr,w=sq(kap/I);
 return{p:{M,R:Rr,kap},q:R`質量 $${M}\,\mathrm{kg}$、半徑 $${Rr}\,\mathrm m$ 的均勻圓盤，中心掛在扭轉常數 $\kappa=${kap}\,\mathrm{N\cdot m/rad}$ 的鋼絲下作扭轉振動。角頻率是多少？`,
  o:O(UW,w,[[sq(kap/(M*Rr*Rr)),"圓盤 I = ½MR²，MR² 是圓環。"],[kap/I,"ω = √(κ/I)，忘了開根號。"],[sq(kap/M),"扭擺要用轉動慣量，不是質量。"],[2*PI*sq(I/kap),"這是週期，題目問角頻率。"]]),
  w:[R`$I=\tfrac12MR^2=${num(I)}\,\mathrm{kg\cdot m^2}$，$\tau=-\kappa\theta=I\ddot\theta$（講義例 22）。`,R`$\omega=\sqrt{\dfrac{\kappa}{I}}=${num(w)}\,\mathrm{rad/s}$。`]}}},
{id:"c8_roll", card:"c8c3", name:"純滾動物體接彈簧的週期", ans:p=>2*PI*sq([1.4,1.5,2][p.s]*p.M/p.K), gen:(k,pick)=>{
 const s=pick([0,1,2]),M=pick([0.5,1,2,3,5]),K=pick([20,50,100,200,500]),f=[1.4,1.5,2][s],T=2*PI*sq(f*M/K),nm=["實心球","實心圓柱","細圓環"][s];
 const other=[[1.4,"實心球 I = 2MR²/5，等效質量 7M/5。"],[1.5,"實心圓柱 I = MR²/2，等效質量 3M/2。"],[2,"圓環 I = MR²，等效質量 2M。"]].filter(x=>x[0]!==f);
 return{p:{s,M,K},q:R`質量 $${M}\,\mathrm{kg}$ 的${nm}，中心軸接在力常數 $${K}\,\mathrm{N/m}$ 的水平彈簧上，在水平面上作純滾動（不打滑）的振動。週期是多少？`,
  o:O(US,T,[[2*PI*sq(M/K),"純滾動還有轉動動能，等效質量要加 I/R²。"],...other.map(([x,w])=>[2*PI*sq(x*M/K),w]),[2*PI*sq(K/(f*M)),"根號裡是質量除以力常數。"]]),
  w:[R`能量：$\tfrac12Mv^2+\tfrac12I\omega^2+\tfrac12Kx^2$，$\omega=v/R$，等效質量 $M+\dfrac{I}{R^2}=${f===1.4?R`\tfrac75`:f===1.5?R`\tfrac32`:"2"}M$（講義例 19）。`,R`$T=2\pi\sqrt{\dfrac{${num(f*M)}}{${K}}}=${num(T)}\,\mathrm s$。`]}}},
{id:"c8_damp", card:"c8c4", name:"阻尼振盪振幅降為 1/n 的時間", ans:p=>2*p.m/1000*Math.log(p.n)/(p.b/1000), gen:(k,pick)=>{
 const m=pick([200,250,400,500,800]),b=pick([40,50,70,80,100,150]),kk=pick([50,85,100,120]),n=pick([2,3,4,10]),t=2*m*Math.log(n)/b;
 return{p:{m,b,k:kk,n},q:R`質量 $${m}\,\mathrm g$ 的木塊接在 $k=${kk}\,\mathrm{N/m}$ 的彈簧上，阻力 $-bv$，$b=${b}\,\mathrm{g/s}$。振幅降為原來的 $\tfrac1{${n}}$ 需要多少時間？`,
  o:O(US,t,[[m*Math.log(n)/b,"振幅是 e^(−bt/2m)，指數裡有 2m。"],[2*m/b,"還要乘 ln n。"],[2*m*Math.log10(n)/b,"要用自然對數 ln，不是 log₁₀。"],[2*m*(n-1)/b,"振幅是指數遞減，不是線性。"],[4*m*Math.log(n)/b,"振幅 e^(−bt/2m)，不是 e^(−bt/4m)。"]]),
  w:[R`振幅 $A(t)=A_0e^{-bt/2m}$；$e^{-bt/2m}=\tfrac1{${n}}$。`,R`$t=\dfrac{2m\ln ${n}}{b}=\dfrac{2\cdot${m}\cdot${num(Math.log(n))}}{${b}}=${num(t)}\,\mathrm s$（g 和 g/s 單位會消掉，講義例 27）。`]}}},
{id:"c8_crit", card:"c8c4", name:"臨界阻尼係數", ans:p=>2*sq(p.m*p.k), gen:(k,pick)=>{
 const m=pick([0.25,0.5,1,2,4,5]),kk=pick([16,25,50,64,100,200,400]),bc=2*sq(m*kk);
 return{p:{m,k:kk},q:R`質量 $${m}\,\mathrm{kg}$、力常數 $${kk}\,\mathrm{N/m}$ 的彈簧振子，阻尼係數 $b$ 至少要多大，才不會振盪（臨界阻尼）？`,
  o:O(UB,bc,[[sq(m*kk),"b_c = √(4mk) = 2√(mk)，少了 2。"],[2*sq(kk/m),"這是 2ω₀，還要乘 m。"],[4*sq(m*kk),"√(4mk) 開根號後是 2√(mk)。"],[sq(kk/m),"這是 ω₀，不是阻尼係數。"]]),
  w:[R`特徵方程 $mr^2+br+k=0$ 的判別式 $b^2-4mk=0$ 時為臨界阻尼。`,R`$b_c=\sqrt{4mk}=\sqrt{4\cdot${m}\cdot${kk}}=${num(bc)}\,\mathrm{kg/s}$。`]}}},
{id:"c8_k_per", card:"c8c2", name:"觀念：什麼會改變週期", ans:()=>"a", gen:(k,pick)=>{
 const T=["單擺的擺錘質量加倍，週期不變","彈簧振子拿到月球上，週期不變","彈簧振子從水平改放到斜面上，週期不變","單擺拿到月球上，週期變長","電梯加速上升時，單擺週期變短","彈簧振子振幅加倍，最大速率也加倍","彈簧振子在 x = A/√2 時，動能等於位能","彈簧振子在 x = A/2 時，位能是總能量的 1/4","簡諧運動在平衡點速率最大、加速度為零"];
 const F=[["單擺的擺錘質量加倍，週期變長","單擺週期 2π√(L/g)，和質量無關。"],["彈簧振子拿到月球上，週期變長","彈簧振子週期 2π√(m/k)，和 g 無關。"],["彈簧振子放到斜面上，週期變短","重力只改變平衡位置，週期仍是 2π√(m/k)。"],["彈簧振子振幅加倍，週期也加倍","簡諧運動的週期和振幅無關。"],["電梯加速上升時，單擺週期變長","向上加速等效重力變大（g + a），週期變短。"],["彈簧振子在 x = A/2 時，動能等於位能","x = A/2 時 U = E/4；K = U 在 x = A/√2。"],["簡諧運動在端點速率最大","端點速率為零、加速度最大。"],["單擺拿到月球上，週期不變","月球 g 較小，單擺週期變長。"]];
 const a=pick(T),ds=three(pick,F);
 return{p:{},q:"下列敘述何者正確？",o:[[a,"a"],...ds.map((x,i)=>[x[0],"bcd"[i],x[1]])],w:[R`彈簧：$T=2\pi\sqrt{m/k}$，與 $g$、振幅、斜面無關；單擺：$T=2\pi\sqrt{L/g}$，與質量、振幅無關，和 $g$ 有關。`,R`能量：$U=\tfrac12kx^2$，$x=\tfrac A2$ 時 $U=\tfrac E4$（講義例 5–8、14、15）。`]}}},
{id:"c8_k_damp", card:"c8c5", name:"觀念：阻尼與共振", ans:()=>"a", gen:(k,pick)=>{
 const T=["臨界阻尼回到平衡位置最快，而且不振盪","過阻尼不振盪，但回到平衡位置比臨界阻尼慢","欠阻尼的振盪角頻率比無阻尼時略小","共振頻率由系統的 k、m 決定，和阻尼大小無關","阻尼越小，共振時的振幅越大、共振峰越尖","驅動頻率低於自然頻率時，位移和驅動力同相","驅動頻率高於自然頻率時，位移和驅動力反相","受迫振盪達穩態後，物體以驅動力的頻率振動"];
 const F=[["過阻尼回到平衡位置最快","臨界阻尼最快；過阻尼不振盪但回得慢。"],["阻尼越大，共振頻率越高","共振頻率和阻尼大小無關（講義例 29）。"],["阻尼越大，共振時的振幅越大","阻尼越大，共振振幅越小。"],["驅動頻率高於自然頻率時，位移和驅動力同相","ω > ω₀ 時反相；ω < ω₀ 時才同相（講義例 28）。"],["欠阻尼的振盪角頻率比無阻尼時大","ω_d = √(k/m − (b/2m)²)，比 ω₀ 小。"],["受迫振盪達穩態後，物體以自己的自然頻率振動","穩態時以驅動頻率振動；自然頻率只決定何時共振。"],["臨界阻尼係數 b_c = √(mk)","b_c = √(4mk) = 2√(mk)。"]];
 const a=pick(T),ds=three(pick,F);
 return{p:{},q:"下列關於阻尼與受迫振盪的敘述何者正確？",o:[[a,"a"],...ds.map((x,i)=>[x[0],"bcd"[i],x[1]])],w:[R`$b<b_c$ 欠阻尼（振盪衰減）；$b=b_c=\sqrt{4mk}$ 臨界（最快回平衡）；$b>b_c$ 過阻尼（慢慢回）。`,R`受迫：穩態頻率 = 驅動頻率；$\omega=\omega_0$ 共振；$\omega<\omega_0$ 同相，$\omega>\omega_0$ 反相。`]}}},
]});
})();
