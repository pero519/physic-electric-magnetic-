/* Ch12 溫度與熱量（講義 p.375–394）。1 cal = 4.186 J；冰 s = 0.5、L_f = 80 cal/g、L_v = 540 cal/g；σ = 5.67e-8；b = 2.898e-3 m·K */
(() => { const { R, num, add } = BANK;
/* 選項：正解 + 依序挑和已選選項差 6% 以上的陷阱，湊滿 4 個 */
const O = (D, v, c) => { const o = [[D(v), v]]; for (const [x, w] of c) { if (o.length === 4) break; if (isFinite(x) && o.every(([, y]) => Math.abs(x - y) > 0.06 * Math.max(Math.abs(x), Math.abs(y)))) o.push([D(x), x, w]); } return o; };
const U = u => x => "$" + num(x) + "\\," + u + "$";
const DC = U(R`{}^\circ\mathrm C`);
const MET = [["鋁", 0.215], ["銅", 0.093], ["鐵", 0.11], ["鉛", 0.031], ["鋅", 0.093], ["銀", 0.056]];
add({ id: "c12", sub: "th", name: "Ch12 溫度與熱量", when: "熱力學", learned: true,
cards: [
  ["c12c1", "溫標與溫度計", R`T_C=\tfrac59(T_F-32),\qquad T_K=T_C+273.15`, [R`溫度「差」換算：$\Delta T_C=\tfrac59\Delta T_F$，不用減 32；$\Delta T_K=\Delta T_C$。`, R`線性溫度計：讀數和溫度成直線，用兩個已知點內插（講義例 1）。`, R`$-40{}^\circ\mathrm C=-40{}^\circ\mathrm F$。`]],
  ["c12c2", "比熱與潛熱", R`Q=ms\Delta T,\qquad Q=mL`, [R`水 $s=1\,\mathrm{cal/g\cdot{}^\circ C}$、冰 $0.5$；$L_f=80\,\mathrm{cal/g}$、$L_v=540\,\mathrm{cal/g}$；$1\,\mathrm{cal}=4.186\,\mathrm J$。`, "混合：放熱 = 吸熱。有冰時先算「冰全部升到 0℃ 並融化」要多少熱，再和水降到 0℃ 能放多少熱比較。", "相變時溫度不變；熱量夠不夠決定最後是 0℃ 冰水混合，還是高於 0℃。"]],
  ["c12c3", "熱傳導", R`H=\dfrac{dQ}{dt}=kA\dfrac{\Delta T}{L},\qquad R=\dfrac{L}{kA}`, [R`串聯的平板：每層熱流 $H$ 相同，溫差和熱阻成正比；$k$ 小的那層溫差大。`, R`長度、面積要換成 m、m²（$1\,\mathrm{cm^2}=10^{-4}\,\mathrm{m^2}$）。`, R`圓管：$H=\dfrac{2\pi kL\Delta T}{\ln(b/a)}$；湖面結冰厚度 $h$：所需時間 $t\propto h^2$（講義例 11）。`]],
  ["c12c4", "熱輻射", R`P=\sigma\varepsilon AT^4,\qquad \lambda_{max}T=2.898\times10^{-3}\,\mathrm{m\cdot K}`, [R`$T$ 一定要用 K；溫度加倍，功率變 16 倍、峰值波長變一半（講義例 12、14）。`, R`淨輻射功率 $P=\sigma\varepsilon A(T^4-T_0^4)$。`, R`$\sigma=5.67\times10^{-8}\,\mathrm{W/m^2K^4}$；黑體 $\varepsilon=1$。`]],
  ["c12c5", "熱膨脹", R`\Delta L=\alpha L\Delta T,\quad \beta=2\alpha,\quad \gamma=3\alpha`, [R`容器裝滿液體加熱：溢出 $=V_0(\gamma_{\text{液}}-3\alpha_{\text{容器}})\Delta T$（講義例 15）。`, R`擺鐘：$T\propto\sqrt L$，週期變化率 $\dfrac{\Delta T}{T}\approx\tfrac12\alpha\Delta t$；變熱擺變長、鐘變慢（講義例 16）。`, "有洞的板子受熱，洞也會變大。"]],
],
templates: [
{id:"c12_tconv", card:"c12c1", name:"溫標換算（溫度與溫差）", ans:p=>p.ty?5/9*p.F:5/9*(p.F-32), gen:(k,pick)=>{const ty=k(0,1);
 if(ty){const F=pick([9,18,27,36,45,54,63,72,81,90,108,126,144,162,180]),v=5/9*F;return{p:{F,ty},q:R`某物體的溫度上升了 $${F}\,{}^\circ\mathrm F$，相當於上升了多少 ${"$^\\circ\\mathrm C$"}？`,
  o:O(DC,v,[[5/9*(F-32),"溫度「差」不用減 32；32 是兩種溫標零點的差。"],[9/5*F,"比例用反了：1℃ 的間隔比 1℉ 大，℃ 的數字應該比較小。"],[F,"以為 ℉ 和 ℃ 的一度一樣大。"],[9/5*F+32,"用了 ℃ 換 ℉ 的式子。"]]),
  w:[R`溫差：$\Delta T_C=\tfrac59\Delta T_F$（不用減 32）。`,R`$\tfrac59\times${F}=${num(v)}\,{}^\circ\mathrm C$。`]};}
 const F=k(60,240),v=5/9*(F-32);return{p:{F,ty},q:R`溫度 $${F}\,{}^\circ\mathrm F$ 是多少 ${"$^\\circ\\mathrm C$"}？`,
  o:O(DC,v,[[5/9*F,"忘了先減 32。"],[9/5*(F-32),"比例用反了，應該乘 5/9。"],[5/9*F-32,"先乘再減，順序錯了；要先減 32 再乘 5/9。"],[9/5*F+32,"用了 ℃ 換 ℉ 的式子。"]]),
  w:[R`$T_C=\tfrac59(T_F-32)$。`,R`$T_C=\tfrac59(${F}-32)=${num(v)}\,{}^\circ\mathrm C$。`]};}},
{id:"c12_thermo", card:"c12c1", name:"線性溫度計內插", ans:p=>p.T1+(p.x-p.x1)*(p.T2-p.T1)/(p.x2-p.x1), gen:(k,pick)=>{
 const T1=pick([10,15,20,25]),T2=T1+pick([30,35,40,50,60]),x1=pick([20,24,30,40]),s=pick([0.12,0.15,0.2,0.25,0.4]),x2=+(x1+s*(T2-T1)).toFixed(2),T=T1+pick([3,4,6,7,8,9,12,15,18,22,25])*(T2-T1)/30,x=+(x1+s*(T-T1)).toFixed(2),v=T1+(x-x1)*(T2-T1)/(x2-x1);
 return{p:{T1,T2,x1,x2,x},q:R`某線性溫度計在 $${T1}\,{}^\circ\mathrm C$ 時讀數 $${x1}$，在 $${T2}\,{}^\circ\mathrm C$ 時讀數 $${x2}$。讀數是 $${x}$ 時溫度是多少？`,
  o:O(DC,v,[[(x-x1)*(T2-T1)/(x2-x1),"只算了比 $T_1$ 高多少度，忘了加回起點溫度。"],[T1+(x-x1),"以為讀數每差 1 就是 1℃；要用兩點算出每格代表幾度。"],[T1+(x-x1)*(x2-x1)/(T2-T1),"比例倒過來了：每一格讀數代表 $(T_2-T_1)/(x_2-x_1)$ 度。"],[T2-(x-x1)*(T2-T1)/(x2-x1),"從錯的端點量起。"]]),
  w:[R`讀數和溫度成直線：$\dfrac{T-T_1}{T_2-T_1}=\dfrac{x-x_1}{x_2-x_1}$（講義例 1）。`,R`$T=${T1}+(${x}-${x1})\times\dfrac{${T2-T1}}{${num(x2-x1)}}=${num(v)}\,{}^\circ\mathrm C$。`]}}},
{id:"c12_mix", card:"c12c2", name:"金屬放入水中的末溫", ans:p=>(p.m1*p.s*p.T1+p.m2*p.T2)/(p.m1*p.s+p.m2), gen:(k,pick)=>{
 const[n,s]=pick(MET),m1=pick([100,150,200,250,300,400,500]),T1=pick([80,90,95,100,120,150]),m2=pick([50,80,100,150,200,250]),T2=pick([10,15,20,25]),v=(m1*s*T1+m2*T2)/(m1*s+m2);
 return{p:{m1,s,T1,m2,T2},q:R`$${m1}\,\mathrm g$、$${T1}\,{}^\circ\mathrm C$ 的${n}塊（比熱 $${s}\,\mathrm{cal/g\cdot{}^\circ C}$）放進 $${m2}\,\mathrm g$、$${T2}\,{}^\circ\mathrm C$ 的水中，不計熱散失，末溫是多少？`,
  o:O(DC,v,[[(T1+T2)/2,"直接把兩個溫度平均；要用 $ms$（熱容量）加權。"],[(m1*T1+m2*T2)/(m1+m2),"只用質量加權，忘了金屬的比熱比水小很多。"],[(m1*T1+m2*s*T2)/(m1+m2*s),"比熱放錯了：比熱是金屬的，水的比熱是 1。"],[(m1*s*T1+m2*T2)/(m1+m2),"分母忘了乘比熱；分母是總熱容量 $m_1s+m_2$。"]]),
  w:[R`放熱 = 吸熱：$${m1}\times${s}\times(${T1}-T)=${m2}\times1\times(T-${T2})$（講義例 2）。`,R`$T=\dfrac{${num(m1*s)}\times${T1}+${m2}\times${T2}}{${num(m1*s)}+${m2}}=${num(v)}\,{}^\circ\mathrm C$。`]}}},
{id:"c12_ice", card:"c12c2", name:"冰放入水中：末溫或剩下的冰", ans:p=>{const Q1=p.mi*(0.5*p.Ti+80),Q2=p.mw*p.Tw;return p.ty?p.mi-(Q2-0.5*p.mi*p.Ti)/80:(Q2-Q1)/(p.mi+p.mw);}, gen:(k,pick)=>{const ty=k(0,1),UG=U(R`\mathrm g`);
 for(;;){const mi=pick([20,30,40,50,60,80,100]),Ti=pick([5,10,15,20]),mw=pick([100,150,200,250,300,400]),Tw=pick([20,25,30,40,50,60]),Q1=mi*(0.5*Ti+80),Q2=mw*Tw,Qh=0.5*mi*Ti;
  const st=[R`冰升到 0℃：$${mi}\times0.5\times${Ti}=${num(Qh)}\,\mathrm{cal}$；全部融化還要 $${mi}\times80=${mi*80}\,\mathrm{cal}$。`,R`水降到 0℃ 最多放出 $${mw}\times${Tw}=${Q2}\,\mathrm{cal}$。`];
  const q0=R`把 $${mi}\,\mathrm g$、$-${Ti}\,{}^\circ\mathrm C$ 的冰放進 $${mw}\,\mathrm g$、$${Tw}\,{}^\circ\mathrm C$ 的水中（冰比熱 $0.5$、熔化熱 $80\,\mathrm{cal/g}$），不計熱散失，`;
  if(!ty){if(Q2<1.15*Q1)continue;const v=(Q2-Q1)/(mi+mw);return{p:{mi,Ti,mw,Tw,ty},q:q0+"末溫是多少？",
   o:O(DC,v,[[(Q2-mi*80)/(mi+mw),"忘了冰要先從負溫度升到 0℃。"],[(Q2-Qh)/(mi+mw),"忘了冰融化要吸收潛熱。"],[(Q2-Q1)/mw,"融化後的冰水也要一起升溫，分母要用總質量。"],[(mw*Tw-mi*Ti)/(mi+mw),"直接把溫度加權平均，沒有算潛熱，也忘了冰的比熱是 0.5。"]]),
   w:[...st,R`熱量夠讓冰全部融化（$${Q2}>${num(Q1)}$），剩下 $${num(Q2-Q1)}\,\mathrm{cal}$ 讓 $${mi+mw}\,\mathrm g$ 的水一起升溫（講義例 3）。`,R`$T=\dfrac{${num(Q2-Q1)}}{${mi+mw}}=${num(v)}\,{}^\circ\mathrm C$。`]};}
  if(Q2>0.85*Q1||Q2<Qh+8*mi)continue;const mel=(Q2-Qh)/80,v=mi-mel;return{p:{mi,Ti,mw,Tw,ty},q:q0+"達平衡時還剩多少公克的冰？",
   o:O(UG,v,[[mel,"算到的是融化掉的冰，題目問剩下多少。"],[mi-Q2/80,"忘了冰要先升到 0℃，這段也要吸熱。"],[mi-(Q2-mi*Ti)/80,"冰的比熱用了 1，應該是 0.5。"],[mi-(Q2+Qh)/80,"冰升溫的熱量應該扣掉，不是加上。"]]),
   w:[...st,R`水放的熱不夠讓冰全部融化，所以末溫是 0℃，冰水共存（講義例 4）。`,R`扣掉冰升溫後還有 $${num(Q2-Qh)}\,\mathrm{cal}$，可融化 $${num(Q2-Qh)}/80=${num(mel)}\,\mathrm g$，剩下 $${mi}-${num(mel)}=${num(v)}\,\mathrm g$。`]};}}},
{id:"c12_cond", card:"c12c3", name:"熱傳導速率", ans:p=>p.k*p.A*1e-4*p.dT/(p.L*1e-2), gen:(k,pick)=>{
 const[n,kk]=pick([["銅",401],["鋁",237],["鐵",80],["不鏽鋼",16],["玻璃",0.8],["磚",0.6]]),A=pick([10,20,25,50,100,200,400]),L=pick([0.2,0.5,1,2,3,5,10]),dT=pick([10,20,30,40,50,80,100]),v=kk*A*1e-4*dT/(L*1e-2),UW=U(R`\mathrm W`);
 return{p:{k:kk,A,L,dT},q:R`${n}板（$k=${kk}\,\mathrm{W/m\cdot K}$）面積 $${A}\,\mathrm{cm^2}$、厚 $${L}\,\mathrm{cm}$，兩面溫差 $${dT}\,{}^\circ\mathrm C$。熱傳導速率是多少？`,
  o:O(UW,v,[[v*1e4,"面積 cm² 沒有換成 m²（要乘 $10^{-4}$）。"],[v/100,"厚度 cm 沒有換成 m（要乘 $10^{-2}$）。"],[v*100,"面積和厚度都沒有換單位。"],[kk*A*1e-4*dT*L*1e-2,"厚度要放分母：越厚傳得越慢。"]]),
  w:[R`$H=kA\dfrac{\Delta T}{L}$，$A=${A}\times10^{-4}\,\mathrm{m^2}$、$L=${L}\times10^{-2}\,\mathrm m$。`,R`$H=${kk}\times${num(A*1e-4)}\times\dfrac{${dT}}{${num(L*1e-2)}}=${num(v)}\,\mathrm W$。`]}}},
{id:"c12_slab", card:"c12c3", name:"兩層平板的接面溫度", ans:p=>{const r1=p.L1/p.k1,r2=p.L2/p.k2;return p.Th-(p.Th-p.Tc)*r1/(r1+r2);}, gen:(k,pick)=>{
 const M=[["銅",400],["鋁",200],["鐵",80],["鉛",35],["不鏽鋼",16],["玻璃",0.8],["磚",0.6],["木頭",0.15]];let n1,k1,n2,k2,L1,L2,r1,r2;
 do{const i=k(0,7);let j=k(0,7);if(j===i)j=(i+1)%8;[n1,k1]=M[i];[n2,k2]=M[j];L1=pick([1,2,3,4,5]);L2=pick([1,2,3,4,5]);r1=L1/k1;r2=L2/k2;}while(r1/(r1+r2)<0.1||r1/(r1+r2)>0.9);
 const Th=pick([80,100,120,150,200]),Tc=pick([0,10,20,25]),v=Th-(Th-Tc)*r1/(r1+r2);
 return{p:{k1,k2,L1,L2,Th,Tc},q:R`${n1}板（$k_1=${k1}$，厚 $${L1}\,\mathrm{cm}$）和${n2}板（$k_2=${k2}$，厚 $${L2}\,\mathrm{cm}$）面積相同、緊貼在一起。${n1}板外側 $${Th}\,{}^\circ\mathrm C$，${n2}板外側 $${Tc}\,{}^\circ\mathrm C$，達穩定後接面溫度是多少？（$k$ 的單位 $\mathrm{W/m\cdot K}$）`,
  o:O(DC,v,[[(Th+Tc)/2,"直接取平均；兩層的熱阻不同，溫差分配也不同。"],[Th-(Th-Tc)*r2/(r1+r2),"溫差分配反了：熱阻 $L/k$ 大的那層溫差大。"],[Th-(Th-Tc)*L1/(L1+L2),"只看厚度，忘了導熱係數 $k$。"],[Th-(Th-Tc)*k2/(k1+k2),"只看 $k$，忘了厚度；而且 $k$ 大的那層溫差應該小。"]]),
  w:[R`串聯：兩層熱流相同，$\dfrac{k_1(T_h-T)}{L_1}=\dfrac{k_2(T-T_c)}{L_2}$（講義例 5、6）。`,R`熱阻比 $\dfrac{L_1}{k_1}:\dfrac{L_2}{k_2}=${num(r1)}:${num(r2)}$，第一層分到溫差 $${Th-Tc}\times\dfrac{${num(r1)}}{${num(r1+r2)}}=${num(Th-v)}\,{}^\circ\mathrm C$。`,R`$T=${Th}-${num(Th-v)}=${num(v)}\,{}^\circ\mathrm C$。`]}}},
{id:"c12_rad", card:"c12c4", name:"輻射功率與 T⁴", ans:p=>p.P*((p.t2+273)/(p.t1+273))**4, gen:(k,pick)=>{
 const t1=pick([27,77,127,227,327,527]),t2=t1+pick([50,100,200,300,400,500,773]),P=pick([10,20,50,100,200]),r=(t2+273)/(t1+273),v=P*r**4,UW=U(R`\mathrm W`);
 return{p:{t1,t2,P},q:R`某黑體在 $${t1}\,{}^\circ\mathrm C$ 時輻射功率 $${P}\,\mathrm W$。溫度升到 $${t2}\,{}^\circ\mathrm C$ 時（大小不變），輻射功率是多少？`,
  o:O(UW,v,[[P*(t2/t1)**4,"溫度要換成 K 才能代 $T^4$。"],[P*r*r,"功率和 $T^4$ 成正比，不是 $T^2$。"],[P*r,"功率和 $T^4$ 成正比，不是 $T$。"],[P*r**3,"功率和 $T^4$ 成正比，不是 $T^3$。"]]),
  w:[R`$P=\sigma\varepsilon AT^4$，$T$ 用 K：$${t1+273}\,\mathrm K\to${t2+273}\,\mathrm K$（講義例 14）。`,R`$P'=${P}\times\left(\dfrac{${t2+273}}{${t1+273}}\right)^4=${num(v)}\,\mathrm W$。`]}}},
{id:"c12_wien", card:"c12c4", name:"韋恩位移定律求溫度", ans:p=>2.898e-3/(p.l*1e-9), gen:(k,pick)=>{
 const l=k(25,95)*10,v=2.898e-3/(l*1e-9),UK=U(R`\mathrm K`),star=l<400?"一顆藍白色的恆星":l<600?"一顆類似太陽的恆星":"一顆偏紅的恆星";
 return{p:{l},q:R`${star}的輻射強度在波長 $${l}\,\mathrm{nm}$ 最強，它的表面溫度大約是多少？（$\lambda_{max}T=2.898\times10^{-3}\,\mathrm{m\cdot K}$）`,
  o:O(UK,v,[[v-273,"題目問 K，不用再減 273。"],[v/1000,"nm 當成 μm 了：$1\\,\\mathrm{nm}=10^{-9}\\,\\mathrm m$。"],[2.898e-3/l,"波長沒有把 nm 換成 m。"],[v/2,"多除了 2；韋恩定律是 $\lambda_{max}T=b$。"]]),
  w:[R`$T=\dfrac{b}{\lambda_{max}}=\dfrac{2.898\times10^{-3}}{${l}\times10^{-9}}$。`,R`$T=${num(v)}\,\mathrm K$；溫度越高，峰值波長越短（講義例 12）。`]}}},
{id:"c12_exp", card:"c12c5", name:"容器裝滿液體加熱的溢出量", ans:p=>p.V*(p.g-3*p.a)*p.dT, gen:(k,pick)=>{
 const[ln,g,gs]=pick([["水銀",1.8e-4,R`1.8\times10^{-4}`],["甘油",5.1e-4,R`5.1\times10^{-4}`],["酒精",1.1e-3,R`1.1\times10^{-3}`],["汽油",9.5e-4,R`9.5\times10^{-4}`]]),[cn,a,as]=pick([["玻璃",9e-6,R`9\times10^{-6}`],["鋁",23e-6,R`2.3\times10^{-5}`],["銅",17e-6,R`1.7\times10^{-5}`],["耐熱玻璃",3.2e-6,R`3.2\times10^{-6}`]]),V=pick([100,200,250,500,1000]),dT=pick([20,30,40,50,60,80]),v=V*(g-3*a)*dT,UV=U(R`\mathrm{cm^3}`);
 return{p:{V,g,a,dT},q:R`${cn}容器（線膨脹係數 $${as}\,/{}^\circ\mathrm C$）在室溫下裝滿 $${V}\,\mathrm{cm^3}$ 的${ln}（體膨脹係數 $${gs}\,/{}^\circ\mathrm C$）。溫度升高 $${dT}\,{}^\circ\mathrm C$ 時，溢出多少？`,
  o:O(UV,v,[[V*(g-a)*dT,"容器的體膨脹係數是 $3\alpha$，不是 $\alpha$。"],[V*g*dT,"忘了容器本身也會膨脹、容量變大。"],[V*(g+3*a)*dT,"容器膨脹讓容量變大，要減掉，不是加上。"],[V*(g/3-a)*dT,"把液體的體膨脹係數也除以 3；題目給的已經是體膨脹係數。"],[3*V*(g-3*a)*dT,"多乘了 3；題目給的液體係數已經是體膨脹係數。"]]),
  w:[R`液體增加 $V\gamma\Delta T$，容器容量增加 $V(3\alpha)\Delta T$（講義例 15）。`,R`溢出 $=${V}\times(${gs}-3\times${as})\times${dT}=${num(v)}\,\mathrm{cm^3}$。`]}}},
{id:"c12_clock", card:"c12c5", name:"擺鐘熱脹冷縮的快慢", ans:p=>0.5*p.a*Math.abs(p.dT)*(p.day?86400:3600), gen:(k,pick)=>{
 const[mn,a,as]=pick([["黃銅",19e-6,R`1.9\times10^{-5}`],["鋼",11e-6,R`1.1\times10^{-5}`],["鋁",23e-6,R`2.3\times10^{-5}`],["銅",17e-6,R`1.7\times10^{-5}`]]),t0=pick([15,20,25]),dT=pick([-15,-10,-8,8,10,12,15,20,25,30]),day=k(0,1),per=day?86400:3600,v=0.5*a*Math.abs(dT)*per,US=U(R`\mathrm s`),hot=dT>0;
 return{p:{a,dT,day},q:R`${mn}擺桿（$\alpha=${as}\,/{}^\circ\mathrm C$）的擺鐘在 $${t0}\,{}^\circ\mathrm C$ 時走得準。在 $${t0+dT}\,{}^\circ\mathrm C$ 的房間裡，${day?"一天":"一小時"}會${hot?"慢":"快"}多少秒？`,
  o:O(US,v,[[2*v,"週期和 $\\sqrt L$ 成正比，變化率是 $\\tfrac12\\alpha\\Delta T$，忘了乘 ½。"],[v*(day?1/24:24),day?"算成一小時的；題目問一天。":"算成一天的；題目問一小時。"],[4*v,"以為週期和 $L^2$ 成正比；其實是 $\\sqrt L$。"],[v/2,"多乘了一次 ½。"]]),
  w:[R`$T=2\pi\sqrt{L/g}$，$\dfrac{\Delta T}{T}\approx\tfrac12\alpha\Delta t=\tfrac12\times${as}\times${Math.abs(dT)}=${num(0.5*a*Math.abs(dT))}$。`,R`${hot?"變熱擺變長、週期變長，鐘變慢":"變冷擺變短、週期變短，鐘變快"}；${day?"一天 86400 s":"一小時 3600 s"}差 $${num(v)}\,\mathrm s$（講義例 16）。`]}}},
{id:"c12_icelayer", card:"c12c3", name:"湖面結冰的時間", ans:p=>p.t*((p.h2/p.h1)**2-1), gen:(k,pick)=>{
 const h1=pick([1,2,3,4,5]),h2=h1*pick([1.5,2,2.5,3,4]),t=pick([1,2,3,4,5,6,8,10]),r=h2/h1,v=t*(r*r-1),UH=U(R`\mathrm h`);
 return{p:{h1,h2,t},q:R`氣溫固定在零下，湖面冰層從 $0$ 長到 $${h1}\,\mathrm{cm}$ 花了 $${t}\,\mathrm h$。從 $${h1}\,\mathrm{cm}$ 再長到 $${num(h2)}\,\mathrm{cm}$ 還要多久？`,
  o:O(UH,v,[[t*r*r,"算到的是從 0 長到 $h_2$ 的總時間，要扣掉已經花的時間。"],[t*(r-1),"以為厚度隨時間均勻增加；冰越厚傳熱越慢，$t\\propto h^2$。"],[t*r,"以為 $t\\propto h$，而且沒有扣掉已經花的時間。"],[t*(r-1)**2,"先相減再平方；要各自平方再相減。"]]),
  w:[R`冰層厚度 $h$ 時，熱流 $kA\dfrac{\Delta T}{h}$ 讓水結冰：$\rho AL\,dh=kA\dfrac{\Delta T}{h}dt$，積分得 $t\propto h^2$（講義例 11）。`,R`$t_2=${t}\times\left(\dfrac{${num(h2)}}{${h1}}\right)^2=${num(t*r*r)}\,\mathrm h$，還要 $${num(t*r*r)}-${t}=${num(v)}\,\mathrm h$。`]}}},
{id:"c12_k_rad", card:"c12c4", name:"觀念：溫度變化對輻射功率與峰值波長", ans:p=>p.P?(p.n/p.d)**4:p.d/p.n, gen:(k,pick)=>{
 const[n,d]=pick([[2,1],[3,1],[3,2],[1,2],[4,3],[4,1]]),P=k(0,1),F=(a,b)=>b===1?`${a}`:`\\tfrac{${a}}{${b}}`,X=(a,b,w)=>{const o=[R`變成 $${F(a,b)}$ 倍`,a/b];if(w)o.push(w);return o;};
 const body=pick(["一個黑體","一顆恆星","燈泡的鎢絲"]),o=P?[X(n**4,d**4),X(n*n,d*d,"功率和 $T^4$ 成正比，不是 $T^2$。"),X(n,d,"功率和 $T^4$ 成正比，不是 $T$。"),X(d**4,n**4,"變大變小弄反了：溫度越高輻射越強。")]
  :[X(d,n),X(n,d,"波長和溫度成反比：溫度越高峰值波長越短。"),X(d**4,n**4,"峰值波長和 $1/T$ 成正比，不用四次方。"),X(d*d,n*n,"峰值波長和 $1/T$ 成正比，不用平方。")];
 return{p:{n,d,P},q:R`${body}的絕對溫度變成原來的 $${F(n,d)}$ 倍（大小不變），它的${P?"總輻射功率":"輻射峰值波長"}變成原來的幾倍？`,o,
  w:[P?R`$P=\sigma\varepsilon AT^4$，倍數 $=\left(${F(n,d)}\right)^4=${F(n**4,d**4)}$（講義例 14）。`:R`韋恩：$\lambda_{max}T=$ 常數，倍數 $=${F(d,n)}$（講義例 12）。`]}}},
{id:"c12_k_cond", card:"c12c3", name:"觀念：串聯平板的溫差與熱流", ans:p=>p.ask?"同":p.k1<p.k2?"1":"2", gen:(k,pick)=>{
 const M=[["銅",400],["鋁",200],["鐵",80],["玻璃",0.8],["磚",0.6],["木頭",0.15],["保麗龍",0.03]],i=k(0,6);let j=k(0,6);if(j===i)j=(i+2)%7;const[n1,k1]=M[i],[n2,k2]=M[j],ask=k(0,1),big=k1<k2?n1:n2,sm=k1<k2?n2:n1;
 const q=`厚度相同、面積相同的${n1}板和${n2}板緊貼在一起，一側接高溫、一側接低溫，達到穩定。${ask?"通過兩塊板的熱流（每秒傳過的熱量）哪個大？":"哪一塊板兩面的溫差比較大？"}`;
 const o=ask?[["一樣大","同"],[`${sm}板較大`,"x1","以為導熱好的熱流大；串聯時熱沒地方堆積，兩層熱流一定相同。"],[`${big}板較大`,"x2","串聯時每層熱流相同，就像串聯電路電流相同。"],["要看哪一塊靠近高溫端","x3","穩定後熱流和順序無關，每層都相同。"]]
  :[[`${big}板`,k1<k2?"1":"2"],[`${sm}板`,k1<k2?"2":"1","弄反了：熱流相同時，$k$ 小（熱阻大）的那層溫差大。"],["一樣大","同","厚度相同但 $k$ 不同，熱阻不同，溫差也不同。"],["要看哪一塊靠近高溫端","x3","溫差只看熱阻 $L/kA$，和放的順序無關。"]];
 return{p:{k1,k2,ask},q,o,w:[R`串聯：每層熱流 $H$ 相同；$\Delta T=H\cdot\dfrac{L}{kA}$，熱阻大的溫差大。`,`${n1} $k=${k1}$、${n2} $k=${k2}$：${big}的 $k$ 較小，溫差較大（講義例 7）。`]}}},
]});
})();
