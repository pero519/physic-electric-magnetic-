/* Ch6 衝量與動量（講義 p.155–190）。g = 9.8 m/s² */
(() => { const { R, num, add } = BANK;
/* 選項：正解 + 依序挑和已選選項差 6% 以上的陷阱，湊滿 4 個 */
const O = (D, v, c) => { const o = [[D(v), v]]; for (const [x, w] of c) { if (o.length === 4) break; if (isFinite(x) && o.every(([, y]) => Math.abs(x - y) > 0.06 * Math.max(Math.abs(x), Math.abs(y)))) o.push([D(x), x, w]); } return o; };
const U = u => x => "$" + num(x) + (u ? "\\," + u : "") + "$";
const G = 9.8, UJ = U(R`\mathrm J`), UN = U(R`\mathrm N`), UV = U(R`\mathrm{m/s}`), UM = U(R`\mathrm m`), UW = U(R`\mathrm W`), UR = U(R`\mathrm{kg/s}`);
add({ id: "c6", sub: "me", name: "Ch6 衝量與動量", when: "力學", learned: true,
cards: [
  ["c6c1", "衝量", R`\vec J=\int\vec F\,dt=\Delta\vec p`, [R`反彈：速度方向相反，$|\Delta p|=m(v_1+v_2)$（講義例 1）；質量用 kg。`, R`$F$–$t$ 圖的面積 = 衝量（講義例 2、4）。`, R`平均力 $\bar F=\dfrac{\Delta p}{\Delta t}$；時間越短，力越大。`]],
  ["c6c2", "動量守恆", R`\Sigma\vec F_{ext}=0\Rightarrow\Sigma\vec p_i=\Sigma\vec p_f`, [R`彈簧連接的兩物體：彈簧壓縮最大時兩者「共速」（講義例 6）。`, R`由靜止彈開：動量大小相等，動能和質量成反比，$K_A=\dfrac{m_B}{m_A+m_B}E$（講義例 7）。`, R`內力不改變系統總動量。`]],
  ["c6c3", "碰撞", R`v_A'=\dfrac{m_A-m_B}{m_A+m_B}v_A,\quad v_B'=\dfrac{2m_A}{m_A+m_B}v_A`, [R`彈性碰撞（$B$ 原本靜止）：等質量交換速度；輕撞重幾乎原速反彈；重撞輕 $v_B'\approx2v_A$。`, R`完全非彈性：碰後共速，動能損失最大，比例 $\dfrac{m_B}{m_A+m_B}$（$B$ 靜止）。`, R`衝擊擺：$v=\dfrac{M+m}{m}\sqrt{2gy}$；碰撞瞬間動量守恆，上擺過程力學能守恆（講義例 12）。`, R`等質量二維彈性碰撞（一靜止）：碰後兩者夾 $90{}^\circ$（講義例 15）；恢復係數只用於一維。`]],
  ["c6c4", "變質量系統", R`v_f-v_i=v_{rel}\ln\dfrac{M_i}{M_f},\qquad F_{thrust}=v_{rel}\left|\dfrac{dM}{dt}\right|`, [R`火箭懸停：$v_{rel}\dfrac{dM}{dt}=Mg$；以 $a$ 上升：$=M(g+a)$（講義例 17）。`, R`輸送帶：維持等速所需的力 $F=v\dfrac{dm}{dt}$，功率 $P=v^2\dfrac{dm}{dt}$（一半變成摩擦熱）。`, R`運煤駁船：$F=\dfrac{dM}{dt}(v_{\text{快}}-v_{\text{慢}})$（講義例 19）。`]],
  ["c6c5", "質心", R`\vec r_{cm}=\dfrac{\Sigma m_i\vec r_i}{\Sigma m_i},\qquad \Sigma\vec F_{ext}=M\vec a_{cm}`, [R`爆炸、在船上走動都是內力，質心運動不變（講義例 23–26）。`, R`人在光滑水面的船上走 $L$：船後退 $\dfrac{mL}{M+m}$。`, R`砲彈在最高點炸成兩塊，一塊垂直落下，另一塊的落點由質心落點反推。`]],
  ["c6c6", "角動量", R`\vec L=\vec r\times\vec p,\qquad \Sigma\vec\tau=\dfrac{d\vec L}{dt}`, [R`$L=mvr\sin\theta$；外力矩為零時角動量守恆。`, R`繩穿過桌面小孔拉進圓周運動的物體：$v=\dfrac{r_iv_i}{r}$，拉力作功等於動能增加（講義例 21）。`]],
],
templates: [
{id:"c6_imp", card:"c6c1", name:"球反彈的平均力", ans:p=>p.m/1000*(p.v1+p.v2)/p.dt, gen:(k,pick)=>{
 const m=pick([50,100,145,150,200,250,400]),v1=pick([10,15,20,25,30,40]);let v2;do{v2=pick([5,8,10,15,20,25,30]);}while(v2===v1);
 const dt=pick([0.005,0.01,0.02,0.04,0.05]),kg=m/1000,F=kg*(v1+v2)/dt;
 return{p:{m,v1,v2,dt},q:R`質量 $${m}\,\mathrm g$ 的球以 $${v1}\,\mathrm{m/s}$ 水平撞牆，以 $${v2}\,\mathrm{m/s}$ 反彈，接觸時間 $${dt}\,\mathrm s$。牆對球的平均力多大？`,
  o:O(UN,F,[[kg*Math.abs(v1-v2)/dt,"反彈時速度方向相反，速度變化要相加。"],[kg*v1/dt,"只算了停下來的部分，忘了還要反彈。"],[m*(v1+v2)/dt,"質量要換成 kg。"],[kg*(v1+v2)*dt,"平均力是衝量除以時間，不是乘。"]]),
  w:[R`取反彈方向為正：$\Delta p=m(v_2+v_1)=${kg}\cdot${v1+v2}=${num(kg*(v1+v2))}\,\mathrm{kg\cdot m/s}$（講義例 1）。`,R`$\bar F=\dfrac{\Delta p}{\Delta t}=${num(F)}\,\mathrm N$。`]}}},
{id:"c6_ft", card:"c6c1", name:"F–t 圖面積求末速", ans:p=>0.5*p.Fm*p.t/1000/p.m-p.v0, gen:(k,pick)=>{
 let Fm,t,m,v0,J;do{Fm=pick([200,300,400,500,600,800,1000]);t=pick([2,4,5,6,8,10]);m=pick([0.1,0.2,0.4,0.5]);v0=pick([0,0,2,3,4,5]);J=0.5*Fm*t/1000;}while(J/m<1.4*v0||J/m>60);
 const v=J/m-v0;
 return{p:{Fm,t,m,v0},q:R`質量 $${m}\,\mathrm{kg}$ 的球${v0?R`以 $${v0}\,\mathrm{m/s}$ 向左飛來`:"原本靜止"}，被球棒向右打擊。打擊力在 $${t}\,\mathrm{ms}$ 內由 0 線性增加到 $${Fm}\,\mathrm N$ 再線性減回 0（$F$–$t$ 圖為三角形）。打擊後球向右的速率是多少？`,
  o:O(UV,v,[[2*J/m-v0,"三角形面積要乘 ½。"],[J/m+v0,v0?"初速向左，取向右為正時是負的，要減掉。":"這題原本靜止。"],[v0?J/m:1000*J/m,v0?"忘了初速度；衝量等於動量的「變化」。":"時間 ms 要換成 s。"],[1000*J/m-v0,"時間 ms 要換成 s。"],[Fm*t/1000/m,"三角形面積要乘 ½。"]]),
  w:[R`衝量 = 面積 $=\tfrac12\cdot${Fm}\cdot${t}\times10^{-3}=${num(J)}\,\mathrm{N\cdot s}$（講義例 2）。`,v0?R`向右為正：$mv=mv_0+J\Rightarrow v=-${v0}+\dfrac{${num(J)}}{${m}}=${num(v)}\,\mathrm{m/s}$。`:R`$v=\dfrac{J}{m}=\dfrac{${num(J)}}{${m}}=${num(v)}\,\mathrm{m/s}$。`]}}},
{id:"c6_stick", card:"c6c3", name:"黏住後壓縮彈簧", ans:p=>p.m1*p.v/(p.m1+p.m2)*Math.sqrt((p.m1+p.m2)/p.k), gen:(k,pick)=>{
 const m1=pick([1,2,3,4,5]),m2=pick([1,2,3,5,8]),v=pick([2,4,5,6,8,10]),kk=pick([200,400,500,800,1000,1250]),M=m1+m2,V=m1*v/M,x=V*Math.sqrt(M/kk);
 return{p:{m1,m2,v,k:kk},q:R`光滑水平面上，$${m1}\,\mathrm{kg}$ 的木塊以 $${v}\,\mathrm{m/s}$ 撞上靜止的 $${m2}\,\mathrm{kg}$ 木塊並黏在一起；$${m2}\,\mathrm{kg}$ 木塊的另一側連著一端固定的彈簧（$k=${kk}\,\mathrm{N/m}$）。彈簧最大壓縮量是多少？`,
  o:O(UM,x,[[v*Math.sqrt(m1/kk),"完全非彈性碰撞時動能有損失，不能把一開始的動能全部算成彈性位能。"],[v*Math.sqrt(M/kk),"碰撞後速度會變小，要先用動量守恆求共同速度。"],[V*Math.sqrt(m1/kk),"黏在一起後是兩個木塊一起壓彈簧，要用總質量。"],[V*V*M/kk,R`$\tfrac12Mv^2=\tfrac12kx^2$，要開根號。`]]),
  w:[R`碰撞：$V=\dfrac{m_1v}{m_1+m_2}=${num(V)}\,\mathrm{m/s}$（動量守恆，動能不守恆）。`,R`壓縮：$\tfrac12(m_1+m_2)V^2=\tfrac12kx^2\Rightarrow x=V\sqrt{\dfrac{${M}}{${kk}}}=${num(x)}\,\mathrm m$（講義例 11）。`]}}},
{id:"c6_spring2", card:"c6c2", name:"彈簧夾在兩物體間：共速與最大壓縮", ans:p=>{const M=p.m1+p.m2,V=(p.m1*p.v1+p.m2*p.v2)/M;return p.ty?V:(p.v1-p.v2)*Math.sqrt(p.m1*p.m2/M/p.k);}, gen:(k,pick)=>{
 const m1=pick([1,2,3,4]),m2=pick([2,3,5,6]),v1=pick([6,8,10,12]),v2=pick([0,1,2,3,4]),kk=pick([400,500,800,1000,1120]),ty=k(0,1),M=m1+m2,V=(m1*v1+m2*v2)/M,mu=m1*m2/M,x=(v1-v2)*Math.sqrt(mu/kk);
 const q0=R`光滑水平面上，$${m1}\,\mathrm{kg}$ 的木塊以 $${v1}\,\mathrm{m/s}$ 追撞${v2?R`前方以 $${v2}\,\mathrm{m/s}$ 同向運動`:"前方靜止"}的 $${m2}\,\mathrm{kg}$ 木塊；後者的後面裝了一根輕彈簧（$k=${kk}\,\mathrm{N/m}$）。`;
 if(ty)return{p:{m1,m2,v1,v2,k:kk,ty},q:q0+"彈簧壓縮最大的瞬間，兩木塊的速度是多少？",o:O(UV,V,[[(v1+v2)/2,"共同速度要用動量守恆，不是速度平均。"],[m1*v1/M,v2?R`忘了 $${m2}\,\mathrm{kg}$ 木塊本來也有動量。`:"兩木塊共速，總質量要算進去。"],[(m1*v1-m2*v2)/M,"兩者同向，動量要相加。"],[0,"彈簧壓縮最大時是「相對速度為零」，不是兩者都靜止。"]]),
  w:[R`壓縮最大時兩者共速（相對速度為零）。`,R`$V=\dfrac{m_1v_1+m_2v_2}{m_1+m_2}=${num(V)}\,\mathrm{m/s}$（講義例 6）。`]};
 return{p:{m1,m2,v1,v2,k:kk,ty},q:q0+"彈簧的最大壓縮量是多少？",o:O(UM,x,[[v1*Math.sqrt(m1/kk),"壓縮最大時兩木塊還在一起運動，動能沒有全部變成彈性位能。"],[(v1-v2)*Math.sqrt(M/kk),R`要用折合質量 $\dfrac{m_1m_2}{m_1+m_2}$，不是總質量。`],[Math.sqrt((m1*v1*v1+m2*v2*v2)/kk),"忘了最大壓縮時兩者仍共速運動，還有動能。"],[(v1-v2)*Math.sqrt(m1/kk),R`要用折合質量 $\dfrac{m_1m_2}{m_1+m_2}$。`]]),
  w:[R`共速 $V=${num(V)}\,\mathrm{m/s}$；能量守恆：$\tfrac12kx^2=K_i-\tfrac12(m_1+m_2)V^2$。`,R`$\tfrac12kx^2=\tfrac12\dfrac{m_1m_2}{m_1+m_2}(v_1-v_2)^2\Rightarrow x=${num(x)}\,\mathrm m$（講義例 6）。`]}}},
{id:"c6_elastic", card:"c6c3", name:"一維彈性碰撞的末速", ans:p=>p.ty?2*p.mA*p.v/(p.mA+p.mB):(p.mA-p.mB)*p.v/(p.mA+p.mB), gen:(k,pick)=>{
 let mA,mB;do{mA=pick([1,2,3,4,5,6]);mB=pick([1,2,3,4,5,8]);}while(mA===mB);
 const v=pick([2,3,4,5,6,8,10]),ty=k(0,1),M=mA+mB,a=(mA-mB)*v/M,b=2*mA*v/M,q0=R`光滑水平面上，$${mA}\,\mathrm{kg}$ 的 A 以 $${v}\,\mathrm{m/s}$ 和靜止的 $${mB}\,\mathrm{kg}$ 的 B 發生一維彈性碰撞。以 A 原本的運動方向為正，`;
 if(!ty)return{p:{mA,mB,v,ty},q:q0+"碰撞後 A 的速度是多少？",o:O(UV,a,[[-a,"正負號弄反了：A 比 B 重時繼續前進，比 B 輕時反彈。"],[mA*v/M,"那是完全非彈性碰撞（黏在一起）的速度。"],[0,"只有等質量時 A 才會停下來。"],[2*mB*v/M,R`公式記錯了：$v_A'=\dfrac{m_A-m_B}{m_A+m_B}v_A$。`]]),
  w:[R`$v_A'=\dfrac{m_A-m_B}{m_A+m_B}v_A=\dfrac{${mA}-${mB}}{${M}}\cdot${v}=${num(a)}\,\mathrm{m/s}$。`,a<0?"負號表示 A 反彈（輕撞重）。":"A 比 B 重，碰後繼續前進。"]};
 return{p:{mA,mB,v,ty},q:q0+"碰撞後 B 的速度是多少？",o:O(UV,b,[[2*mB*v/M,R`分子是 $2m_A$（撞擊者的質量），不是 $2m_B$。`],[mA*v/M,"那是完全非彈性碰撞（黏在一起）的速度。"],[mA*v/mB,"以為 A 會停下、動量全部給 B；只有等質量時才會這樣。"],[v,"只有等質量時才會交換速度。"]]),
  w:[R`$v_B'=\dfrac{2m_A}{m_A+m_B}v_A=\dfrac{2\cdot${mA}}{${M}}\cdot${v}=${num(b)}\,\mathrm{m/s}$。`,R`檢查：$m_Av_A=${mA*v}$，碰後 $${mA}(${num(a)})+${mB}(${num(b)})=${num(mA*a+mB*b)}$，動量守恆。`]}}},
{id:"c6_ballistic", card:"c6c3", name:"衝擊擺求子彈速率", ans:p=>(p.M+p.m/1000)/(p.m/1000)*Math.sqrt(2*G*p.y/100), gen:(k,pick)=>{
 const m=pick([5,8,10,12,20]),M=pick([1,1.5,2,2.5,4]),y=pick([5,8,10,12,15,20]),kg=m/1000,u=Math.sqrt(2*G*y/100),v=(M+kg)/kg*u;
 return{p:{m,M,y},q:R`$${m}\,\mathrm g$ 的子彈水平射入懸掛的 $${M}\,\mathrm{kg}$ 木塊並留在其中，木塊上擺 $${y}\,\mathrm{cm}$ 高。子彈原本的速率是多少？`,
  o:O(UV,v,[[u,"那是碰撞後木塊（含子彈）的速率。"],[(M+kg)/kg*Math.sqrt(2*G*y),"高度 cm 要換成 m。"],[Math.sqrt((M+kg)/kg)*u,"碰撞時動能不守恆，要用動量守恆求子彈速率。"],[(M+kg)/kg*Math.sqrt(G*y/100),R`上擺：$\tfrac12V^2=gy$，$V=\sqrt{2gy}$，漏了 2。`]]),
  w:[R`上擺（力學能守恆）：$V=\sqrt{2gy}=\sqrt{2\cdot9.8\cdot${num(y/100)}}=${num(u)}\,\mathrm{m/s}$。`,R`碰撞（動量守恆）：$mv=(M+m)V\Rightarrow v=\dfrac{${num(M+kg)}}{${kg}}\cdot${num(u)}=${num(v)}\,\mathrm{m/s}$（講義例 12）。`]}}},
{id:"c6_release", card:"c6c2", name:"彈簧彈開兩物體：動能分配", ans:p=>p.E*p.mB/(p.mA+p.mB), gen:(k,pick)=>{
 let mA,mB;do{mA=pick([1,2,3,4,5,6]);mB=pick([1,2,3,4,6,8]);}while(mA===mB);
 const E=pick([12,18,24,30,36,48,60]),M=mA+mB,v=E*mB/M;
 return{p:{mA,mB,E},q:R`光滑水平面上，$${mA}\,\mathrm{kg}$ 的 A 和 $${mB}\,\mathrm{kg}$ 的 B 中間夾著壓縮的輕彈簧（儲存 $${E}\,\mathrm J$），用細線綁住靜止。燒斷細線後，A 得到多少動能？`,
  o:O(UJ,v,[[E*mA/M,R`比例用反了：動量大小相等，$K=\dfrac{p^2}{2m}$，質量小的動能大。`],[E/2,"質量不同，動能不會平分。"],[E*mB/mA,"分母要用總質量；兩者動能加起來才是總能量。"],[E,"B 也會分到動能。"]]),
  w:[R`動量守恆：$p_A=p_B$；$K=\dfrac{p^2}{2m}\Rightarrow K_A:K_B=m_B:m_A$（講義例 7）。`,R`$K_A=${E}\cdot\dfrac{${mB}}{${M}}=${num(v)}\,\mathrm J$。`]}}},
{id:"c6_rocket", card:"c6c4", name:"火箭方程式求速度增加", ans:p=>p.u*Math.log(p.Mi/p.Mf), gen:(k,pick)=>{
 const u=pick([1500,2000,2500,3000,4000]),Mi=pick([10,20,30,50,100]),f=pick([0.2,0.25,0.3,0.4,0.5]),Mf=+(Mi*f).toFixed(2),v=u*Math.log(Mi/Mf);
 return{p:{u,Mi,Mf},q:R`太空中的火箭（忽略重力）總質量 $${Mi}\,\mathrm t$，燃料燒完後剩 $${num(Mf)}\,\mathrm t$；燃氣相對火箭的噴出速率 $${u}\,\mathrm{m/s}$。火箭速度增加多少？`,
  o:O(UV,v,[[u*Mi/Mf,R`要取對數：$\Delta v=v_{rel}\ln\dfrac{M_i}{M_f}$。`],[u*(Mi-Mf)/Mi,"那是把變質量當成一次噴出的近似，要積分得到 ln。"],[u*Math.log10(Mi/Mf),"要用自然對數 ln，不是 log₁₀。"],[u*(Mi-Mf)/Mf,R`要積分：$\int\dfrac{dM}{M}=\ln\dfrac{M_i}{M_f}$。`]]),
  w:[R`$\Delta v=v_{rel}\ln\dfrac{M_i}{M_f}=${u}\ln\dfrac{${Mi}}{${num(Mf)}}$。`,R`$=${u}\cdot${num(Math.log(Mi/Mf))}=${num(v)}\,\mathrm{m/s}$（講義例 16）。`]}}},
{id:"c6_hover", card:"c6c4", name:"火箭懸停或上升的燃料消耗率", ans:p=>p.M*(G+p.a)/p.u, gen:(k,pick)=>{
 const M=pick([1000,2000,3000,5000,6000]),u=pick([500,800,1000,1500,2000]),a=pick([0,0,G,2*G,5,10]),R0=M*(G+a)/u;
 const dist=a?[[M*a/u,"忘了推力還要先抵銷重力：$v_{rel}\\dfrac{dM}{dt}-Mg=Ma$。"],[M*G/u,"那是懸停所需；要加速上升還要更多。"],[a===G?2*M*(G+a)/u:Math.abs(M*(G-a))/u,a===G?"推力就是 $v_{rel}\\dfrac{dM}{dt}$，不用再乘 2。":"推力要抵銷重力再提供加速度，是 $g+a$，不是 $g-a$。"],[M*(G+a)*u,R`推力 $=v_{rel}\dfrac{dM}{dt}$，要除以 $v_{rel}$。`]]:[[M/u,"漏乘 g。"],[M*G*u/1e6,R`推力 $=v_{rel}\dfrac{dM}{dt}$，要除以 $v_{rel}$。`],[u/(M*G),"比例倒過來了。"],[2*M*G/u,"懸停時推力等於重量，不用乘 2。"]];
 return{p:{M,u,a},q:a?R`質量 $${M}\,\mathrm{kg}$ 的火箭要以 $${a===G?"g":a===2*G?"2g":num(a)+R`\,\mathrm{m/s^2}`}$ 的加速度鉛直上升，燃氣噴出速率 $${u}\,\mathrm{m/s}$。每秒要噴出多少燃氣？`:R`質量 $${M}\,\mathrm{kg}$ 的火箭要在空中懸停，燃氣噴出速率 $${u}\,\mathrm{m/s}$。每秒要噴出多少燃氣？`,
  o:O(UR,R0,dist),
  w:[R`推力 $v_{rel}\dfrac{dM}{dt}$；$v_{rel}\dfrac{dM}{dt}-Mg=Ma$（講義例 17）。`,R`$\dfrac{dM}{dt}=\dfrac{M(g+a)}{v_{rel}}=\dfrac{${M}\cdot${num(G+a)}}{${u}}=${num(R0)}\,\mathrm{kg/s}$。`]}}},
{id:"c6_boat", card:"c6c5", name:"人在船上走動：船移動多少", ans:p=>(p.ty?p.M:p.m)*p.L/(p.M+p.m), gen:(k,pick)=>{
 const m=pick([40,50,60,70,80]),M=pick([60,80,100,120,150,200]),L=pick([2,3,4,5,6,8]),ty=k(0,1),s=M+m,d=m*L/s,D=M*L/s;
 return{p:{m,M,L,ty},q:R`$${m}\,\mathrm{kg}$ 的人站在靜止於水面、長 $${L}\,\mathrm m$ 的 $${M}\,\mathrm{kg}$ 小船一端，走到另一端。不計水的阻力，${ty?"人相對於岸邊移動多少？":"船相對於岸邊後退多少？"}`,
  o:O(UM,ty?D:d,[[ty?d:D,ty?"那是船後退的距離；人相對岸邊移動 $L$ 減掉船後退的量。":"質量比例用反了：輕的移動多，船後退 $\\dfrac{mL}{M+m}$。"],[ty?L:m*L/M,ty?"船也會後退，人相對岸邊移動不到 L。":"分母要用總質量：人相對船走 L，不是相對岸邊。"],[L/2,"質量不同，移動距離不會平分。"],[ty?L+d:0,ty?"船是往反方向退，要減掉。":"人走動是內力，質心不動，所以船一定會後退。"]]),
  w:[R`沒有水平外力，質心不動：$m\Delta x_{\text{人}}+M\Delta x_{\text{船}}=0$，且 $\Delta x_{\text{人}}-\Delta x_{\text{船}}=L$（講義例 23、25）。`,R`船後退 $\dfrac{mL}{M+m}=${num(d)}\,\mathrm m$；人前進 $\dfrac{ML}{M+m}=${num(D)}\,\mathrm m$。`]}}},
{id:"c6_cannon", card:"c6c5", name:"砲彈在最高點爆炸：另一塊的落點", ans:p=>((p.m1+p.m2)*p.R-p.m1*p.R/2)/p.m2, gen:(k,pick)=>{
 const m1=pick([1,2,3,4,5]),m2=pick([1,2,3,4,5]),Rr=pick([200,300,400,500,600,800]),M=m1+m2,v=(M*Rr-m1*Rr/2)/m2;
 return{p:{m1,m2,R:Rr},q:R`砲彈若不爆炸會落在 $${Rr}\,\mathrm m$ 遠處。它在最高點炸成 $${m1}\,\mathrm{kg}$ 和 $${m2}\,\mathrm{kg}$ 兩塊，$${m1}\,\mathrm{kg}$ 那塊爆炸後速度為零、垂直落下。不計空氣阻力，$${m2}\,\mathrm{kg}$ 那塊落在離發射點多遠？`,
  o:O(UM,v,[[1.5*Rr,"那是兩塊等質量時的答案；這題質量不同。"],[M*Rr/m2,R`垂直落下的那塊落在 $\tfrac12R$ 處，不是原點。`],[Rr,"爆炸不改變的是「質心」的落點，不是每一塊的落點。"],[2*Rr,"用質心公式時要用質量加權。"]]),
  w:[R`爆炸是內力，質心仍落在 $${Rr}\,\mathrm m$；垂直落下的那塊落在最高點正下方 $\tfrac12R=${Rr/2}\,\mathrm m$（兩塊同時落地）。`,R`$${M}\cdot${Rr}=${m1}\cdot${Rr/2}+${m2}x\Rightarrow x=${num(v)}\,\mathrm m$（講義例 26）。`]}}},
{id:"c6_ang", card:"c6c6", name:"穿孔拉繩：角動量守恆", ans:p=>{const v=p.ri*p.vi/p.r;return p.ty?0.5*p.m*(v*v-p.vi*p.vi):v;}, gen:(k,pick)=>{
 const ri=pick([0.4,0.5,0.6,0.8,1]),vi=pick([1,1.5,2,3,4]),r=+(ri*pick([0.25,0.4,0.5,0.6,0.75])).toFixed(2),m=pick([0.1,0.2,0.3,0.5]),ty=k(0,1),v=ri*vi/r;
 const q0=R`光滑桌面上 $${m}\,\mathrm{kg}$ 的小球繫在穿過桌面中央小孔的細繩上，以半徑 $${ri}\,\mathrm m$、速率 $${vi}\,\mathrm{m/s}$ 做圓周運動。從下方慢慢拉繩，使半徑變為 $${r}\,\mathrm m$。`;
 if(!ty)return{p:{ri,vi,r,m,ty},q:q0+"此時小球速率是多少？",o:O(UV,v,[[vi,"繩子拉力對小球作功，速率會改變；守恆的是角動量。"],[vi*(ri/r)**2,R`角動量 $mvr$ 守恆，$v\propto\dfrac1r$，不是 $\dfrac1{r^2}$。`],[vi*Math.sqrt(ri/r),"動能不守恆（拉力作正功），要用角動量守恆。"],[vi*r/ri,"比例倒過來了：半徑變小、速率變大。"]]),
  w:[R`拉力指向小孔，對小孔的力矩為零 → 角動量守恆：$mv_ir_i=mvr$（講義例 21）。`,R`$v=\dfrac{${ri}\cdot${vi}}{${r}}=${num(v)}\,\mathrm{m/s}$。`]};
 const W=0.5*m*(v*v-vi*vi);return{p:{ri,vi,r,m,ty},q:q0+"拉繩過程中拉力作了多少功？",o:O(UJ,W,[[0.5*m*v*v,"作功等於動能的「增加量」，要扣掉初動能。"],[0.5*m*vi*vi*(ri/r-1),R`$v=\dfrac{r_iv_i}{r}$，動能和 $\left(\dfrac{r_i}{r}\right)^2$ 成正比。`],[m*(v*v-vi*vi),R`動能是 $\tfrac12mv^2$，忘了 ½。`],[0,"拉力和位移不垂直（繩子被往內拉），有作功。"]]),
  w:[R`角動量守恆：$v=\dfrac{r_iv_i}{r}=${num(v)}\,\mathrm{m/s}$。`,R`$W=\tfrac12mv_i^2\left[\left(\dfrac{r_i}{r}\right)^2-1\right]=${num(W)}\,\mathrm J$（講義例 21）。`]}}},
{id:"c6_belt", card:"c6c4", name:"輸送帶：維持等速的力或功率", ans:p=>p.ty?p.R*p.v*p.v:p.R*p.v, gen:(k,pick)=>{
 const Rt=pick([2,3,4,5,8,10,15,20]),v=pick([1.5,2,2.5,3,4,5]),ty=k(0,1),F=Rt*v,P=Rt*v*v;
 const q0=R`沙子以 $${Rt}\,\mathrm{kg/s}$ 的速率鉛直落到以 $${v}\,\mathrm{m/s}$ 等速運動的水平輸送帶上。`;
 if(!ty)return{p:{R:Rt,v,ty},q:q0+"要維持輸送帶等速，馬達需要額外施多大的水平力？",o:O(UN,F,[[Rt*G,"那是沙子的重量（鉛直方向），水平力要讓沙子獲得水平動量。"],[Rt*v/2,"水平力等於每秒給沙子的水平動量，不用除以 2。"],[Rt*v*v,"那是功率，不是力。"],[Rt*v*v/2,"力等於動量變化率，不是動能變化率。"]]),
  w:[R`每秒有 $${Rt}\,\mathrm{kg}$ 的沙子從水平速度 0 加速到 $${v}\,\mathrm{m/s}$。`,R`$F=\dfrac{dp}{dt}=v\dfrac{dm}{dt}=${v}\cdot${Rt}=${num(F)}\,\mathrm N$。`]};
 return{p:{R:Rt,v,ty},q:q0+"馬達需要額外提供多少功率？",o:O(UW,P,[[P/2,R`沙子每秒增加的動能是 $\tfrac12v^2\dfrac{dm}{dt}$，但另外有一樣多的能量在沙子與皮帶相對滑動時變成熱。`],[F,"那是力，功率要再乘速率。"],[Rt*G*v,"水平運動中重力不作功。"],[2*P,"功率 $P=Fv=v^2\\dfrac{dm}{dt}$，不用再乘 2。"]]),
  w:[R`$F=v\dfrac{dm}{dt}=${num(F)}\,\mathrm N$，$P=Fv=v^2\dfrac{dm}{dt}=${num(P)}\,\mathrm W$。`,R`其中一半 $\tfrac12v^2\dfrac{dm}{dt}$ 變成沙子的動能，另一半變成摩擦熱。`]}}},
{id:"c6_inelke", card:"c6c3", name:"完全非彈性碰撞的動能損失", ans:p=>0.5*p.mA*p.v*p.v*p.mB/(p.mA+p.mB), gen:(k,pick)=>{
 const mA=pick([1,2,3,4,5,6]),mB=pick([1,2,3,4,5,8]),v=pick([2,3,4,5,6,8,10]),M=mA+mB,K=0.5*mA*v*v,V=mA*v/M,L=K*mB/M;
 return{p:{mA,mB,v},q:R`光滑水平面上，$${mA}\,\mathrm{kg}$ 的木塊以 $${v}\,\mathrm{m/s}$ 撞上靜止的 $${mB}\,\mathrm{kg}$ 木塊並黏在一起。碰撞損失多少動能？`,
  o:O(UJ,L,[[K*mA/M,R`那是碰後剩下的動能；損失的是 $\dfrac{m_B}{m_A+m_B}K$。`],[K,"碰後兩者仍一起運動，動能沒有全部損失。"],[0,"動量守恆不代表動能守恆；完全非彈性碰撞動能損失最大。"],[K-0.5*mA*V*V,R`碰後是兩個木塊一起運動，動能要用總質量 $\tfrac12(m_A+m_B)V^2$。`]]),
  w:[R`動量守恆：$V=\dfrac{m_Av}{m_A+m_B}=${num(V)}\,\mathrm{m/s}$。`,R`損失 $=\tfrac12m_Av^2-\tfrac12(m_A+m_B)V^2=${num(K)}-${num(K-L)}=${num(L)}\,\mathrm J$。`]}}},
{id:"c6_k_elastic", card:"c6c3", name:"觀念：彈性碰撞的特殊情形", ans:p=>p.c, gen:(k,pick)=>{
 const S={e:["撞球母球正面撞擊靜止的同質量子球","兩台同型碰碰車（彈性）正面相撞，其中一台原本靜止","中子和靜止的中子發生彈性正面碰撞","兩顆相同的鋼珠，一顆撞擊另一顆靜止的（彈性正面碰撞）"],s:["乒乓球正面彈性撞擊靜止的保齡球","網球垂直撞向牆壁（視為靜止的大質量物體），彈性碰撞","電子和靜止的原子核發生彈性正面碰撞"],l:["保齡球正面彈性撞擊靜止的乒乓球","卡車正面彈性撞上靜止的網球","α 粒子和靜止的電子發生彈性正面碰撞"]};
 const L={e:"A 停下，B 以 v 前進",s:"A 以約 v 的速率反彈，B 幾乎不動",l:"A 幾乎以原速 v 繼續前進，B 以約 2v 前進",i:"A、B 一起以 v/2 前進"};
 const why={e:"只有等質量的彈性碰撞才會交換速度。",s:R`只有輕撞重（$m_A\ll m_B$）才會幾乎原速反彈。`,l:R`只有重撞輕（$m_A\gg m_B$）才會這樣。`,i:"一起運動是完全非彈性碰撞；彈性碰撞動能守恆，不會黏在一起。"};
 const c=pick(["e","s","l"]),sc=pick(S[c]);
 return{p:{c},q:R`${sc}。設前者為 A、以速率 $v$ 撞擊，後者為 B。碰撞後最接近哪一種情形？`,o:[[L[c],c],...["e","s","l","i"].filter(x=>x!==c).map(x=>[L[x],x,why[x]])],
  w:[R`$v_A'=\dfrac{m_A-m_B}{m_A+m_B}v$，$v_B'=\dfrac{2m_A}{m_A+m_B}v$。`,{e:R`$m_A=m_B$：$v_A'=0$，$v_B'=v$，交換速度。`,s:R`$m_A\ll m_B$：$v_A'\approx-v$，$v_B'\approx0$。`,l:R`$m_A\gg m_B$：$v_A'\approx v$，$v_B'\approx2v$。`}[c]]}}},
{id:"c6_k_cm", card:"c6c5", name:"觀念：質心與動量守恆的敘述", ans:()=>"a", gen:(k,pick)=>{
 const T=["砲彈在空中爆炸，落地前所有碎片的質心仍沿原來的拋物線運動","人在光滑水面的船上走動，人和船整體的質心位置不變","完全非彈性碰撞中，系統的總動量守恆、總動能減少","系統的總動量只有外力能改變","彈性碰撞中，系統的總動量和總動能都守恆","等質量的二維彈性碰撞（一顆原本靜止），碰後兩者的速度方向互相垂直"];
 const F=[["砲彈爆炸後，碎片的質心會因爆炸而偏離原本的拋物線","爆炸力是內力，不會改變質心的運動。"],["人在光滑水面的船上往前走，人和船的質心也會往前移","沒有水平外力，質心不動；人往前走，船就往後退。"],["完全非彈性碰撞的動量不守恆，因為動能減少了","動量守恆看外力，和動能有沒有損失無關。"],["內力可以改變系統的總動量","內力成對出現、互相抵消，不改變總動量。"],["二維碰撞也能沿原方向直接用恢復係數 e = 1 計算","恢復係數只用在一維（沿連心線）的碰撞；二維要用動量分量和動能守恆。"],["等質量的二維彈性碰撞（一顆原本靜止），碰後兩者的夾角是 60°","碰後兩者速度互相垂直，夾 90°（講義例 15）。"]];
 const a=pick(T),ds=[];while(ds.length<3){const x=pick(F);if(!ds.includes(x))ds.push(x);}
 return{p:{},q:"下列敘述何者正確？",o:[[a,"a"],...ds.map((x,i)=>[x[0],"bcd"[i],x[1]])],w:[R`$\Sigma\vec F_{ext}=M\vec a_{cm}=\dfrac{d\vec P}{dt}$：只有外力能改變質心運動和總動量。`,"內力（爆炸、碰撞、走動）只會讓系統內部重新分配動量。"]}}},
]});
})();
