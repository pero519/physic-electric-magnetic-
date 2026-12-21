/* Ch4 牛頓運動定律（講義 p.83–120）。g = 9.8 m/s² */
(() => { const { R, num, add } = BANK;
/* 選項：正解 + 依序挑和已選選項差 6% 以上的陷阱，湊滿 4 個 */
const O = (D, v, c) => { const o = [[D(v), v]]; for (const [x, w] of c) { if (o.length === 4) break; if (isFinite(x) && o.every(([, y]) => Math.abs(x - y) > 0.06 * Math.max(Math.abs(x), Math.abs(y)))) o.push([D(x), x, w]); } return o; };
const U = u => x => "$" + num(x) + (u ? "\\," + u : "") + "$";
const G = 9.8, rad = d => d * Math.PI / 180, S = d => Math.sin(rad(d)), C = d => Math.cos(rad(d)), T = d => Math.tan(rad(d)), DEG = x => Math.atan(x) * 180 / Math.PI;
const UA = U(R`\mathrm{m/s^2}`), UN = U(R`\mathrm N`), UV = U(R`\mathrm{m/s}`), US = U(R`\mathrm s`), UM = U(R`\mathrm m`), UD = U(R`{}^\circ`), U0 = U("");
add({ id: "c4", sub: "me", name: "Ch4 牛頓運動定律", when: "力學", learned: true,
cards: [
  ["c4c1", "牛頓三大定律", R`\Sigma\vec F=m\vec a,\qquad \vec F_{AB}=-\vec F_{BA}`, [R`第一定律：不受淨力就維持靜止或等速度，也用來定義「慣性座標系」。`, R`第三定律：作用力與反作用力同時出現、性質相同、作用在「不同」物體上，所以不能互相抵消。`, R`平衡力是作用在「同一個」物體上的兩個力，例如書受的重力和桌子的正向力。`, R`假想力（慣性力）沒有反作用力；運動電荷之間的磁力也不滿足第三定律（講義例 1、2）。`]],
  ["c4c2", "摩擦力", R`f_s\le\mu_sN,\qquad f_k=\mu_kN`, [R`靜摩擦力「需要多少給多少」，$\mu_sN$ 只是最大值；沒有滑動前 $f_s$ 等於外力。`, R`斜面上剛好要滑動：$\mu_s=\tan\theta_c$；等速下滑：$\mu_k=\tan\theta$（講義例 11）。`, R`疊放的兩物體一起加速，最大外力由上面物體的最大靜摩擦決定（講義例 14）。`]],
  ["c4c3", "斜面、連接體與視重", R`a=g(\sin\theta-\mu_k\cos\theta)`, [R`連接體：先把整體當一個物體求 $a$，再隔離其中一個求內力（講義例 6）。`, R`Atwood 機：$a=\dfrac{m_1-m_2}{m_1+m_2}g$，$T=\dfrac{2m_1m_2}{m_1+m_2}g$。`, R`電梯視重 $N=m(g+a)$，$a$ 以向上為正；看的是加速度方向，不是速度方向。`, R`沿斜面上滑時，摩擦力和重力分量同向：減速度 $g(\sin\theta+\mu_k\cos\theta)$。`]],
  ["c4c4", "圓周運動", R`F_c=\dfrac{mv^2}{r}`, [R`傾斜彎道（無摩擦）：$v=\sqrt{gr\tan\theta}$（講義例 21）。`, R`水平彎道靠靜摩擦：$v_{max}=\sqrt{\mu_sgr}$（講義例 22）。`, R`圓錐擺：$T=2\pi\sqrt{\dfrac{L\cos\theta}{g}}$，繩張力 $\dfrac{mg}{\cos\theta}$（講義例 20）。`, R`鉛直圓：最低點 $T=\dfrac{mv^2}{r}+mg$，最高點 $T=\dfrac{mv^2}{r}-mg$。`]],
  ["c4c5", "阻力與非慣性系", R`v_T=\dfrac{mg}{b}\quad(f=bv)`, [R`終端速度時合力為零：$mg=bv_T$（講義例 18、19）；速度為 $v$ 時 $a=g-\dfrac{bv}{m}$。`, R`加速車廂內懸掛的單擺偏向後方：$\tan\theta=\dfrac ag$。`, R`在非慣性系中要加上假想力 $-m\vec a$ 才能用牛頓定律。`]],
],
templates: [
{id:"c4_fric", card:"c4c2", name:"水平拉力與動摩擦的加速度", ans:p=>(p.F-p.mu*p.m*G)/p.m, gen:(k,pick)=>{
 let m,mu,F;do{m=pick([2,3,4,5,8,10]);mu=pick([0.1,0.15,0.2,0.25,0.3,0.4]);F=pick([10,15,20,25,30,40,50,60]);}while(F<1.3*mu*m*G);
 const f=mu*m*G,v=(F-f)/m;
 return{p:{m,mu,F},q:R`質量 $${m}\,\mathrm{kg}$ 的木塊放在水平地面上（$\mu_k=${mu}$），受 $${F}\,\mathrm N$ 的水平拉力而滑動。加速度是多少？`,
  o:O(UA,v,[[F/m,"忘了扣掉動摩擦力。"],[(F-mu*G)/m,R`摩擦力是 $\mu_kmg$，漏乘了質量。`],[(F+f)/m,"摩擦力和運動方向相反，要減掉，不是加上。"],[F/m-mu,R`摩擦力造成的減速是 $\mu_kg$，不是 $\mu_k$。`]]),
  w:[R`動摩擦力 $f_k=\mu_kmg=${mu}\cdot${m}\cdot9.8=${num(f)}\,\mathrm N$。`,R`$a=\dfrac{F-f_k}{m}=\dfrac{${F}-${num(f)}}{${m}}=${num(v)}\,\mathrm{m/s^2}$。`]}}},
{id:"c4_static", card:"c4c2", name:"推不動或推得動：摩擦力多大", ans:p=>p.F<=p.ms*p.m*G?p.F:p.mk*p.m*G, gen:(k,pick)=>{
 const m=pick([2,4,5,8,10,20]),ms=pick([0.4,0.5,0.6]),mk=+(ms-pick([0.1,0.2])).toFixed(2),fs=ms*m*G,ty=k(0,1),F=Math.round(fs*(ty?pick([1.2,1.5,1.8,2]):pick([0.3,0.45,0.6,0.75,0.85])));
 const q=R`質量 $${m}\,\mathrm{kg}$ 的箱子靜置在水平地面（$\mu_s=${ms}$、$\mu_k=${mk}$），用 $${F}\,\mathrm N$ 的水平力推它。此時地面給箱子的摩擦力多大？`,
  w0=R`最大靜摩擦 $\mu_smg=${ms}\cdot${m}\cdot9.8=${num(fs)}\,\mathrm N$。`;
 if(F<=fs)return{p:{m,ms,mk,F},q,o:O(UN,F,[[fs,R`靜摩擦力不一定等於 $\mu_sN$；$\mu_sN$ 只是最大值。`],[mk*m*G,"箱子沒有滑動，不能用動摩擦力。"],[0,"推了卻不動，正是因為靜摩擦力抵消了推力，不是零。"],[fs-F,"摩擦力不是「最大靜摩擦減推力」；靜止時合力為零，摩擦力等於推力。"]]),
  w:[w0,R`推力 $${F}<${num(fs)}$，推不動；靜止時合力為零，所以靜摩擦力 $=${F}\,\mathrm N$。`]};
 const v=mk*m*G;return{p:{m,ms,mk,F},q,o:O(UN,v,[[F,R`箱子已經滑動，摩擦力是 $\mu_kN$，不等於推力。`],[fs,"開始滑動後要改用動摩擦係數。"],[F-v,"那是合力，不是摩擦力。"],[mk*m,"漏乘了 g。"]]),
  w:[w0,R`推力 $${F}>${num(fs)}$，箱子會滑動。`,R`滑動時 $f_k=\mu_kmg=${mk}\cdot${m}\cdot9.8=${num(v)}\,\mathrm N$。`]}}},
{id:"c4_incline", card:"c4c3", name:"粗糙斜面上下滑或上滑的加速度", ans:p=>G*(S(p.th)+(p.up?1:-1)*p.mu*C(p.th)), gen:(k,pick)=>{
 let th,mu;do{th=pick([30,37,40,45,53,60]);mu=pick([0.1,0.15,0.2,0.25,0.3,0.4,0.5]);}while(T(th)<1.3*mu);
 const up=k(0,1),a1=G*(S(th)-mu*C(th)),a2=G*(S(th)+mu*C(th)),v=up?a2:a1;
 const q=up?R`木塊以初速沿傾角 $${th}{}^\circ$ 的粗糙斜面（$\mu_k=${mu}$）向上滑。上滑過程中加速度的量值是多少？`:R`木塊從傾角 $${th}{}^\circ$ 的粗糙斜面（$\mu_k=${mu}$）由靜止下滑。加速度是多少？`;
 return{p:{th,mu,up},q,o:O(UA,v,[[up?a1:a2,up?"上滑時摩擦力向下，和重力分量同向，要相加。":"下滑時摩擦力向上，要減掉。"],[G*S(th),"忘了摩擦力。"],[G*(C(th)-(up?-1:1)*mu*S(th)),R`sin 和 cos 用反了：重力沿斜面分量是 $mg\sin\theta$，正向力是 $mg\cos\theta$。`],[G*(S(th)+(up?1:-1)*mu*S(th)),R`正向力是 $mg\cos\theta$，摩擦力 $\mu_kmg\cos\theta$。`]]),
  w:[R`沿斜面：重力分量 $mg\sin\theta$ 向下；摩擦力 $\mu_kmg\cos\theta$ ${up?"也向下（和運動方向相反）":"向上"}。`,R`$a=g(\sin ${th}{}^\circ${up?"+":"-"}${mu}\cos ${th}{}^\circ)=${num(v)}\,\mathrm{m/s^2}$。`]}}},
{id:"c4_contact", card:"c4c3", name:"兩物體一起被推：接觸力", ans:p=>p.m2*p.F/(p.m1+p.m2), gen:(k,pick)=>{
 const m1=pick([1,2,3,4,5,6]),m2=pick([1,2,3,4,5,8]),th=pick([0,0,20,30,37]),M=m1+m2,F=Math.ceil((M*G*S(th)+pick([5,10,15,20]))/5)*5,a=F/M-G*S(th),v=m2*F/M;
 const where=th?R`光滑斜面（傾角 $${th}{}^\circ$）上`:"光滑水平面上";
 return{p:{m1,m2,F,th},q:R`${where}有兩木塊 $m_1=${m1}\,\mathrm{kg}$、$m_2=${m2}\,\mathrm{kg}$ 互相接觸，用 $${F}\,\mathrm N$ 的力${th?"沿斜面向上":"水平"}推 $m_1$，使兩者一起${th?"沿斜面向上":""}加速。$m_1$ 推 $m_2$ 的力多大？`,
  o:O(UN,v,[[m1*F/M,R`質量比例用反了：接觸力只負責推動 $m_2$，所以和 $m_2$ 成正比。`],[F,R`外力要推動兩個木塊；$m_2$ 只分到一部分。`],[m2*a,R`只算了 $m_2a$，忘了 $m_2$ 自己的重力分量 $m_2g\sin\theta$ 也要由接觸力抵抗。`],[m2*F/m1,R`分母要用總質量 $m_1+m_2$。`],[F/2,"兩木塊質量不同，力不會平分。"]]),
  w:[R`整體：$a=\dfrac{F-(m_1+m_2)g\sin\theta}{m_1+m_2}=${num(a)}\,\mathrm{m/s^2}$（講義例 6）。`,R`隔離 $m_2$：$N-m_2g\sin\theta=m_2a\Rightarrow N=\dfrac{m_2F}{m_1+m_2}=${num(v)}\,\mathrm N$，和傾角無關。`]}}},
{id:"c4_atwood", card:"c4c3", name:"Atwood 機的加速度或張力", ans:p=>p.ty?2*p.m1*p.m2*G/(p.m1+p.m2):(p.m1-p.m2)*G/(p.m1+p.m2), gen:(k,pick)=>{
 const m2=pick([1,2,3,4,5]),m1=m2+pick([1,2,3,4,6]),ty=k(0,1),M=m1+m2,a=(m1-m2)*G/M,Tn=2*m1*m2*G/M,q0=R`質量 $${m1}\,\mathrm{kg}$ 和 $${m2}\,\mathrm{kg}$ 的物體用輕繩跨過光滑輕滑輪懸掛，由靜止釋放。`;
 if(!ty)return{p:{m1,m2,ty},q:q0+"加速度是多少？",o:O(UA,a,[[(m1-m2)*G/m1,"兩個物體一起加速，分母要用總質量。"],[(m1-m2)*G,"忘了除以總質量。"],[G,"不是自由落體，另一個物體會拉住它。"],[(m1-m2)*G/m2,"分母要用總質量。"]]),
  w:[R`整體：$(m_1-m_2)g=(m_1+m_2)a$。`,R`$a=\dfrac{${m1}-${m2}}{${M}}\cdot9.8=${num(a)}\,\mathrm{m/s^2}$。`]};
 return{p:{m1,m2,ty},q:q0+"繩子張力多大？",o:O(UN,Tn,[[m1*G,R`重的物體在加速下降，張力小於 $m_1g$。`],[m2*G,R`輕的物體在加速上升，張力大於 $m_2g$。`],[(m1-m2)*G,"這是讓整體加速的淨力，不是張力。"],[M*G/2,R`張力不是兩重量的平均；要用 $T=m_2(g+a)$。`],[M*G,"把兩個重量加起來了；那是滑輪軸受的力（不加速時）。"]]),
  w:[R`$a=\dfrac{m_1-m_2}{m_1+m_2}g=${num(a)}\,\mathrm{m/s^2}$。`,R`隔離輕的物體：$T-m_2g=m_2a\Rightarrow T=\dfrac{2m_1m_2}{m_1+m_2}g=${num(Tn)}\,\mathrm N$。`]}}},
{id:"c4_bank", card:"c4c4", name:"傾斜彎道的設計速率或角度", ans:p=>p.ty?DEG(p.v*p.v/(G*p.r)):Math.sqrt(G*p.r*T(p.th)), gen:(k,pick)=>{
 const r=pick([30,50,80,100,150,200,250]),ty=k(0,1),q1=R`沒有摩擦力時`;
 if(!ty){const th=pick([8,10,12,15,18,20,25,30]),v=Math.sqrt(G*r*T(th));return{p:{r,th,ty},q:R`彎道半徑 $${r}\,\mathrm m$、路面傾角 $${th}{}^\circ$。${q1}，車子要以多快的速率轉彎才不會側滑？`,
  o:O(UV,v,[[Math.sqrt(G*r*S(th)),R`向心力是 $N\sin\theta$，鉛直 $N\cos\theta=mg$，相除得 $\tan\theta$，不是 $\sin\theta$。`],[G*r*T(th),"忘了開根號。"],[Math.sqrt(G*r/T(th)),R`比例倒過來了：$\tan\theta=\dfrac{v^2}{gr}$。`],[Math.sqrt(G*r),R`忘了乘 $\tan\theta$。`],[Math.sqrt(G*r*C(th)),R`要用 $\tan\theta$。`]]),
  w:[R`水平：$N\sin\theta=\dfrac{mv^2}{r}$；鉛直：$N\cos\theta=mg$，相除得 $v=\sqrt{gr\tan\theta}$（講義例 21）。`,R`$v=\sqrt{9.8\cdot${r}\cdot\tan${th}{}^\circ}=${num(v)}\,\mathrm{m/s}$。`]};}
 let v,x;do{v=pick([10,12,15,18,20,25]);x=v*v/(G*r);}while(x>1.2||x<0.05);const ang=DEG(x);
 return{p:{r,v,ty},q:R`彎道半徑 $${r}\,\mathrm m$，設計速率 $${v}\,\mathrm{m/s}$。${q1}要剛好能轉彎，路面傾角應為多少？`,
  o:O(UD,ang,[[Math.asin(Math.min(1,x))*180/Math.PI,R`應該是 $\tan\theta=\dfrac{v^2}{gr}$，不是 $\sin\theta$。`],[90-ang,R`比例倒過來了：$\tan\theta=\dfrac{v^2}{gr}$。`],[Math.atan(v/(G*r))*180/Math.PI,"速率忘了平方。"],[x*180/Math.PI,R`把 $\tan\theta$ 的值直接當成弧度。`]]),
  w:[R`$\tan\theta=\dfrac{v^2}{gr}=\dfrac{${v}^2}{9.8\cdot${r}}=${num(x)}$（講義例 21）。`,R`$\theta=\tan^{-1}${num(x)}=${num(ang)}{}^\circ$。`]}}},
{id:"c4_flat", card:"c4c4", name:"水平彎道：最大速率或最小半徑", ans:p=>p.ty?(p.v/3.6)**2/(p.mu*G):Math.sqrt(p.mu*G*p.r), gen:(k,pick)=>{
 const mu=pick([0.3,0.4,0.5,0.6,0.7,0.8]),ty=k(0,1);
 if(!ty){const r=pick([20,30,40,50,80,100,120]),v=Math.sqrt(mu*G*r);return{p:{mu,r,ty},q:R`汽車在半徑 $${r}\,\mathrm m$ 的水平彎道上轉彎，輪胎和路面的 $\mu_s=${mu}$。不打滑的最大速率是多少？`,
  o:O(UV,v,[[mu*G*r,"忘了開根號。"],[Math.sqrt(G*r/mu),R`$\mu_s$ 放錯位置：$\mu_smg=\dfrac{mv^2}{r}$。`],[Math.sqrt(mu*r),"漏了 g。"],[Math.sqrt(2*mu*G*r),R`向心力是 $\dfrac{mv^2}{r}$，不用乘 2。`]]),
  w:[R`靜摩擦力提供向心力：$\mu_smg\ge\dfrac{mv^2}{r}$（講義例 22）。`,R`$v_{max}=\sqrt{\mu_sgr}=\sqrt{${mu}\cdot9.8\cdot${r}}=${num(v)}\,\mathrm{m/s}$。`]};}
 const v=pick([36,54,72,90,108]),vs=v/3.6,r=vs*vs/(mu*G);return{p:{mu,v,ty},q:R`汽車以 $${v}\,\mathrm{km/h}$ 在水平彎道上轉彎，$\mu_s=${mu}$。彎道半徑至少要多少才不會打滑？`,
  o:O(UM,r,[[v*v/(mu*G),R`速率沒有換成 m/s（要除以 3.6）。`],[vs*vs/G,R`忘了 $\mu_s$。`],[mu*vs*vs/G,R`$\mu_s$ 要放分母。`],[vs*vs/(2*mu*G),"多除了 2。"],[vs/(mu*G),"速率忘了平方。"]]),
  w:[R`$${v}\,\mathrm{km/h}=${num(vs)}\,\mathrm{m/s}$。`,R`$r_{min}=\dfrac{v^2}{\mu_sg}=\dfrac{${num(vs)}^2}{${mu}\cdot9.8}=${num(r)}\,\mathrm m$（講義例 22）。`]}}},
{id:"c4_cone", card:"c4c4", name:"圓錐擺的週期或張力", ans:p=>p.ty?p.m*G/C(p.th):2*Math.PI*Math.sqrt(p.L*C(p.th)/G), gen:(k,pick)=>{
 const L=pick([0.5,0.8,1,1.2,1.5,2]),th=pick([20,30,37,45,53,60]),m=pick([0.2,0.5,1,2]),ty=k(0,1),q0=R`質量 $${m}\,\mathrm{kg}$ 的小球繫在長 $${L}\,\mathrm m$ 的細繩下，在水平面上做圓錐擺運動，繩與鉛直線夾 $${th}{}^\circ$。`;
 if(!ty){const P=2*Math.PI*Math.sqrt(L*C(th)/G);return{p:{L,th,m,ty},q:q0+"週期是多少？",
  o:O(US,P,[[2*Math.PI*Math.sqrt(L/G),R`那是單擺的週期；圓錐擺要用鉛直高度 $L\cos\theta$。`],[2*Math.PI*Math.sqrt(L*S(th)/G),R`$L\sin\theta$ 是軌道半徑；週期要用 $L\cos\theta$。`],[2*Math.PI*Math.sqrt(L/(G*C(th))),R`$\cos\theta$ 要放分子。`],[Math.sqrt(L*C(th)/G),R`忘了乘 $2\pi$。`]]),
  w:[R`$T\cos\theta=mg$、$T\sin\theta=m\omega^2L\sin\theta\Rightarrow\omega^2=\dfrac{g}{L\cos\theta}$（講義例 20）。`,R`週期 $=2\pi\sqrt{\dfrac{${L}\cos${th}{}^\circ}{9.8}}=${num(P)}\,\mathrm s$。`]};}
 const Tn=m*G/C(th);return{p:{L,th,m,ty},q:q0+"繩子張力多大？",
  o:O(UN,Tn,[[m*G*C(th),R`鉛直方向 $T\cos\theta=mg$，所以要除以 $\cos\theta$。`],[m*G,R`張力的鉛直分量才等於 $mg$，張力本身比較大。`],[m*G*T(th),"那是張力的水平分量（向心力）。"],[m*G/S(th),R`要除以 $\cos\theta$（繩和鉛直線的夾角）。`]]),
  w:[R`鉛直方向沒有加速度：$T\cos\theta=mg$。`,R`$T=\dfrac{${m}\cdot9.8}{\cos${th}{}^\circ}=${num(Tn)}\,\mathrm N$。`]}}},
{id:"c4_vcirc", card:"c4c4", name:"鉛直圓周最高點或最低點的繩張力", ans:p=>p.m*p.v*p.v/p.r+(p.top?-1:1)*p.m*G, gen:(k,pick)=>{
 const m=pick([0.2,0.3,0.5,1,2]),r=pick([0.5,0.8,1,1.2,1.5]),top=k(0,1);let v;do{v=pick([3,4,5,6,7,8,10]);}while(top&&v*v<1.3*G*r);
 const c=m*v*v/r,Tn=c+(top?-1:1)*m*G;
 return{p:{m,r,v,top},q:R`質量 $${m}\,\mathrm{kg}$ 的小球繫在長 $${r}\,\mathrm m$ 的繩子上做鉛直圓周運動。經過${top?"最高點":"最低點"}時速率 $${v}\,\mathrm{m/s}$，此時繩子張力多大？`,
  o:O(UN,Tn,[[c+(top?1:-1)*m*G,top?"最高點重力向下、指向圓心，會幫忙提供向心力，要減掉。":"最低點重力背離圓心，張力要多出 mg。"],[c,"忘了重力。"],[m*v/r+(top?-1:1)*m*G,R`向心力是 $\dfrac{mv^2}{r}$，速率要平方。`],[m*G,R`張力要提供向心力，不只是抵抗重力。`]]),
  w:[R`指向圓心的合力 $=\dfrac{mv^2}{r}=\dfrac{${m}\cdot${v}^2}{${r}}=${num(c)}\,\mathrm N$。`,top?R`最高點：$T+mg=\dfrac{mv^2}{r}\Rightarrow T=${num(c)}-${num(m*G)}=${num(Tn)}\,\mathrm N$。`:R`最低點：$T-mg=\dfrac{mv^2}{r}\Rightarrow T=${num(c)}+${num(m*G)}=${num(Tn)}\,\mathrm N$。`]}}},
{id:"c4_term", card:"c4c5", name:"線性阻力：終端速度或當下加速度", ans:p=>p.ty?G-p.b*p.v/p.m:p.m*G/p.b, gen:(k,pick)=>{
 const m=pick([0.5,1,2,4,5,10]),b=pick([0.5,1,2,4,5,8,10]),vT=m*G/b,ty=k(0,1),q0=R`質量 $${m}\,\mathrm{kg}$ 的物體在空氣中由靜止落下，阻力 $f=bv$，$b=${b}\,\mathrm{kg/s}$。`;
 if(!ty)return{p:{m,b,ty},q:q0+"終端速度是多少？",o:O(UV,vT,[[m/b,"漏乘 g。"],[Math.sqrt(m*G/b),R`阻力和 $v$ 成正比（不是 $v^2$），不用開根號。`],[b/(m*G),"比例倒過來了。"],[m*G*b,R`應該是 $mg=bv_T$，除以 $b$。`]]),
  w:[R`終端速度時加速度為零：$mg=bv_T$（講義例 18）。`,R`$v_T=\dfrac{mg}{b}=\dfrac{${m}\cdot9.8}{${b}}=${num(vT)}\,\mathrm{m/s}$。`]};
 const fr=pick([0.2,0.25,0.4,0.5,0.6,0.75]),v=+(fr*vT).toPrecision(3),a=G-b*v/m;
 return{p:{m,b,v,ty},q:q0+R`速率為 $${num(v)}\,\mathrm{m/s}$ 時，加速度是多少？`,o:O(UA,a,[[G,"忘了阻力。"],[b*v/m,R`這是阻力造成的減速部分；加速度是 $g-\dfrac{bv}{m}$。`],[G+b*v/m,"阻力向上，和重力反向，要減掉。"],[G-b*v,"阻力要除以質量才是加速度。"]]),
  w:[R`$ma=mg-bv\Rightarrow a=g-\dfrac{bv}{m}$。`,R`$a=9.8-\dfrac{${b}\cdot${num(v)}}{${m}}=${num(a)}\,\mathrm{m/s^2}$。`]}}},
{id:"c4_car", card:"c4c5", name:"加速車廂內的單擺偏角", ans:p=>p.ty?DEG(p.a/G):G*T(p.th), gen:(k,pick)=>{
 const ty=k(0,1);
 if(!ty){const th=pick([5,8,10,12,15,20,25,30,37]),a=G*T(th);return{p:{th,ty},q:R`汽車在水平路面上直線加速，車頂懸掛的小球穩定時，繩子和鉛直線夾 $${th}{}^\circ$（偏向車尾）。汽車加速度多大？`,
  o:O(UA,a,[[G*S(th),R`水平 $T\sin\theta=ma$、鉛直 $T\cos\theta=mg$，相除得 $\tan\theta$。`],[G/T(th),R`比例倒過來了：$\tan\theta=\dfrac ag$。`],[G*C(th),R`應該是 $g\tan\theta$。`],[G*rad(th),"把角度直接當弧度乘上去。"]]),
  w:[R`水平：$T\sin\theta=ma$；鉛直：$T\cos\theta=mg$。`,R`$a=g\tan\theta=9.8\tan${th}{}^\circ=${num(a)}\,\mathrm{m/s^2}$。`]};}
 const a=pick([0.5,1,1.5,2,2.5,3,4,5]),th=DEG(a/G);return{p:{a,ty},q:R`汽車在水平路面上以 $${a}\,\mathrm{m/s^2}$ 等加速度前進，車頂懸掛的小球穩定時繩子和鉛直線夾幾度？`,
  o:O(UD,th,[[90-th,R`那是和水平面的夾角；$\tan\theta=\dfrac ag$ 量的是和鉛直線的夾角。`],[Math.asin(a/G)*180/Math.PI,R`應該是 $\tan\theta=\dfrac ag$，不是 $\sin\theta$。`],[a/G*180/Math.PI*2,R`把 $\dfrac ag$ 當成弧度又多乘了 2；要用 $\tan^{-1}\dfrac ag$。`],[a/G*100,"把比值直接當成角度。"]]),
  w:[R`在車廂中看：重力 $mg$ 和假想力 $ma$ 的合力沿著繩子。`,R`$\tan\theta=\dfrac ag=\dfrac{${a}}{9.8}\Rightarrow\theta=${num(th)}{}^\circ$。`]}}},
{id:"c4_slab", card:"c4c2", name:"疊放木塊一起加速的最大外力", ans:p=>p.ty?p.mu*G*p.m*(p.M+p.m)/p.M:p.mu*G*(p.M+p.m), gen:(k,pick)=>{
 const M=pick([2,3,4,5,8,10,20,50]),m=pick([1,2,3,5,10]),mu=pick([0.2,0.3,0.4,0.5,0.55,0.6]),ty=k(0,1),s=M+m,on=ty?"上面的木塊":"下面的木板";
 const v=ty?mu*G*m*s/M:mu*G*s,amax=ty?mu*G*m/M:mu*G;
 return{p:{M,m,mu,ty},q:R`質量 $${m}\,\mathrm{kg}$ 的木塊放在 $${M}\,\mathrm{kg}$ 的木板上，兩者間 $\mu_s=${mu}$，木板和地面間沒有摩擦。用水平力拉${on}，要兩者一起加速不相對滑動，拉力最大多少？`,
  o:O(UN,v,[[mu*m*G,ty?R`拉到 $\mu_smg$ 時木板也在加速，木塊受的合力是 $F-\mu_smg$，不是零。`:R`$\mu_smg$ 只是木塊受的最大摩擦力；拉力還要推動木板。`],[mu*M*G,"摩擦力的正向力來自上面的木塊，不是木板。"],[ty?mu*G*s:mu*G*m*s/M,ty?R`拉的是上面木塊時，摩擦力要帶動木板，最大共同加速度是 $\dfrac{\mu_smg}{M}$。`:R`拉的是下面木板時，摩擦力要帶動上面的木塊，最大共同加速度是 $\mu_sg$。`],[mu*G*m*M/s,"關係式寫錯了：先求最大共同加速度，再乘總質量。"]]),
  w:[ty?R`摩擦力帶動木板：最大共同加速度 $a=\dfrac{\mu_smg}{M}=${num(amax)}\,\mathrm{m/s^2}$。`:R`摩擦力帶動木塊：最大共同加速度 $a=\dfrac{\mu_smg}{m}=\mu_sg=${num(amax)}\,\mathrm{m/s^2}$（講義例 14）。`,R`整體：$F=(M+m)a=${s}\cdot${num(amax)}=${num(v)}\,\mathrm N$。`]}}},
{id:"c4_mus", card:"c4c2", name:"斜面剛好滑動求摩擦係數", ans:p=>T(p.th), gen:(k,pick)=>{
 const th=pick([10,15,20,25,30,35,37,40,50,53]),ty=k(0,1),v=T(th);
 return{p:{th,ty},q:ty?R`木塊放在斜面上，輕推一下後剛好能「等速」下滑，斜面傾角 $${th}{}^\circ$。動摩擦係數 $\mu_k$ 是多少？`:R`把木板一端慢慢抬高，當傾角到 $${th}{}^\circ$ 時，上面的木塊剛好開始滑動。靜摩擦係數 $\mu_s$ 是多少？`,
  o:O(U0,v,[[S(th),R`$\mu=\dfrac{mg\sin\theta}{mg\cos\theta}=\tan\theta$，不是 $\sin\theta$。`],[C(th),R`應該是 $\tan\theta$。`],[1/T(th),R`比例倒過來了：摩擦力對應 $\sin\theta$ 的分量，正向力對應 $\cos\theta$。`],[rad(th),"把角度的弧度值當成摩擦係數。"]]),
  w:[ty?R`等速：合力為零，$\mu_kmg\cos\theta=mg\sin\theta$。`:R`剛好要滑：$f_{s,max}=\mu_smg\cos\theta=mg\sin\theta$（講義例 11）。`,R`$\mu=\tan${th}{}^\circ=${num(v)}$。`]}}},
{id:"c4_k_third", card:"c4c1", name:"觀念：作用力與反作用力", ans:()=>"a", gen:(k,pick)=>{
 const SC=[
  ["書靜置在桌上。「地球對書的重力」的反作用力是？","書對地球的萬有引力",[["桌子對書的正向力","這和重力是一對平衡力，都作用在書上；反作用力要作用在另一個物體上。"],["書對桌子的正向力","這是「桌子對書的正向力」的反作用力。"],["桌子對地球的壓力","和書受的重力無關。"]]],
  ["書靜置在桌上。「桌子對書的正向力」的反作用力是？","書向下壓桌子的力",[["地球對書的重力","兩者都作用在書上，是平衡力，不是作用與反作用。"],["書對地球的萬有引力","這是地球對書的重力的反作用力。"],["地面對桌子的支撐力","施力者是地面，不是書。"]]],
  ["馬拉車前進。「馬拉車的力」的反作用力是？","車向後拉馬的力",[["地面對車的摩擦力","作用與反作用一定是兩個物體「互相」施力。"],["地面向前推馬的摩擦力","這是馬蹄向後推地面的反作用力。"],["不存在，因為車在前進","第三定律永遠成立，和物體有沒有加速無關。"]]],
  ["人走路向前。「腳向後推地面的力」的反作用力是？","地面向前推腳的靜摩擦力",[["人受的重力","作用與反作用力是同一種性質的力。"],["地面對人的正向力","方向向上，對應的是人向下壓地面的力。"],["人向前的慣性力","慣性力是假想力，沒有反作用力，也不會推動人。"]]],
  ["月球繞地球運轉。「地球吸月球的力」和「月球吸地球的力」的大小關係？","一樣大",[["地球吸月球的力較大","作用與反作用力大小永遠相等，和質量無關。"],["月球吸地球的力較大","作用與反作用力大小永遠相等。"],["月球受的力較大，因為它的加速度較大","月球加速度大是因為質量小（$a=F/m$），不是受力較大。"]]],
  ["卡車和小汽車正面相撞，撞擊瞬間誰受的力較大？","兩者一樣大",[["小汽車受的力較大","作用與反作用力大小相等；小汽車損壞嚴重是因為質量小、加速度大。"],["卡車受的力較大","作用與反作用力大小相等。"],["速度較快的那輛車施力較大","作用與反作用力大小相等，和速度無關。"]]],
  ["手提水桶靜止不動。「手拉水桶的力」的反作用力是？","水桶向下拉手的力",[["水桶受的重力","兩者都作用在水桶上，是平衡力。"],["地球對手的重力","和手拉水桶無關。"],["水桶對地球的萬有引力","這是水桶重力的反作用力。"]]],
  ["火箭在太空中噴出氣體而加速。推動火箭前進的力是？","噴出的氣體反推火箭的力",[["火箭推氣體的力","這個力作用在氣體上，不是作用在火箭上。"],["氣體推周圍空氣的力","太空中沒有空氣，火箭照樣能加速。"],["火箭的慣性力","慣性力是假想力，不會推動物體。"]]],
 ["游泳的人用手向後划水而前進。推動人前進的力是？","水向前推手的力",[["手向後推水的力","這個力作用在水上，不是作用在人身上。"],["人受的浮力","浮力是鉛直向上的，不會推人前進。"],["人前進的慣性","慣性不是力，不會推動物體。"]]],
  ["用槍射出子彈時，「槍推子彈的力」和「子彈推槍的力」的大小關係？","一樣大",[["槍推子彈的力較大","作用與反作用力大小永遠相等；子彈飛得快是因為質量小。"],["子彈推槍的力較大","作用與反作用力大小永遠相等。"],["看子彈速度而定","作用與反作用力大小永遠相等，和速度無關。"]]],
 ],[q,a,ds]=SC[k(0,SC.length-1)];
 return{p:{},q,o:[[a,"a"],...ds.map(([t,w],i)=>[t,"bcd"[i],w])],w:["作用與反作用力：兩個物體互相施力，大小相等、方向相反、同時出現、性質相同，分別作用在兩個物體上。","平衡力則是作用在同一個物體上、合力為零的力。"]}}},
{id:"c4_k_elev", card:"c4c3", name:"觀念：電梯中的體重計讀數", ans:p=>p.c, gen:(k,pick)=>{
 const M={ua:["電梯向上加速",">",R`加速度向上，$N=m(g+a)>mg$。`],dd:["電梯向下運動、正在減速",">",R`向下運動卻在減速，加速度向上，$N>mg$。`],da:["電梯向下加速","<",R`加速度向下，$N=m(g-a)<mg$。`],ud:["電梯向上運動、正在減速","<",R`向上運動卻在減速，加速度向下，$N<mg$。`],cu:["電梯等速上升","=",R`等速時加速度為零，讀數等於 $mg$；看的是加速度方向，不是速度方向。`],cd:["電梯等速下降","=",R`等速時加速度為零，讀數等於 $mg$。`]};
 const s=pick([">","<","="]),good=Object.keys(M).filter(x=>M[x][1]===s),c=pick(good),others=Object.keys(M).filter(x=>M[x][1]!==s),ds=[];
 while(ds.length<3){const x=pick(others);if(!ds.includes(x))ds.push(x);}
 const word={">":"大於","<":"小於","=":"等於"}[s];
 return{p:{c},q:R`某人站在電梯內的體重計上。下列哪一種情況，體重計讀數「${word}」他的真實體重 $mg$？`,o:[[M[c][0],c],...ds.map(x=>[M[x][0],x,M[x][2]])],
  w:[R`體重計讀數 = 正向力 $N=m(g+a)$，$a$ 以向上為正。`,M[c][2]]}}},
]});
})();
