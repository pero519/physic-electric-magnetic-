/* Ch5 功與能（講義 p.123–152）。g = 9.8 m/s²；1 hp = 746 W */
(() => { const { R, num, add } = BANK;
/* 選項：正解 + 依序挑和已選選項差 6% 以上的陷阱，湊滿 4 個 */
const O = (D, v, c) => { const o = [[D(v), v]]; for (const [x, w] of c) { if (o.length === 4) break; if (isFinite(x) && o.every(([, y]) => Math.abs(x - y) > 0.06 * Math.max(Math.abs(x), Math.abs(y)))) o.push([D(x), x, w]); } return o; };
const U = u => x => "$" + num(x) + (u ? "\\," + u : "") + "$";
const G = 9.8, UJ = U(R`\mathrm J`), UN = U(R`\mathrm N`), UV = U(R`\mathrm{m/s}`), UM = U(R`\mathrm m`), UW = U(R`\mathrm W`), UKW = U(R`\mathrm{kW}`), UHP = U(R`\mathrm{hp}`);
const VEC = (a, b) => `${a}\\,\\hat i${b < 0 ? "-" : "+"}${Math.abs(b)}\\,\\hat j`;
const POLY = (a, b, c) => [a ? `${a === 1 ? "" : a}x^2` : "", b ? `${b === 1 ? "" : b}x` : "", c ? `${c}` : ""].filter(Boolean).join("+");
add({ id: "c5", sub: "me", name: "Ch5 功與能", when: "力學", learned: true,
cards: [
  ["c5c1", "功與功能定理", R`W=\int\vec F\cdot d\vec r,\qquad \Sigma W=\Delta K`, [R`定力：$W=\vec F\cdot\Delta\vec r=F_x\Delta x+F_y\Delta y$（講義例 1）；功是純量，可正可負。`, R`變力要積分：$W=\int_{x_1}^{x_2}F(x)\,dx$（講義例 3）。`, R`向心力、正向力和位移垂直，不作功。`]],
  ["c5c2", "保守力與位能", R`F=-\dfrac{dU}{dx},\qquad \oint\vec F\cdot d\vec r=0`, [R`保守力：作功和路徑無關、繞一圈作功為零、$\nabla\times\vec F=0$（講義例 7）。`, R`$U=mgy$、$U=\tfrac12kx^2$、$U=-\dfrac{GMm}{r}$。`, R`摩擦力、空氣阻力不是保守力，沒有位能。`]],
  ["c5c3", "力學能守恆", R`K_i+U_i=K_f+U_f+|W_f|`, [R`只有保守力作功時力學能守恆；有摩擦時 $W_{nc}=\Delta E$（講義例 10、11）。`, R`物體落到彈簧上：重力在壓縮過程中也作功，$mg(h+x)=\tfrac12kx^2$（講義例 12）。`, R`彈簧彈出後在粗糙面滑行：$\tfrac12kx^2=\mu_kmgd$。`]],
  ["c5c4", "鉛直圓周與迴圈", R`h_{min}=\tfrac52R,\qquad T_{\text{低}}-T_{\text{高}}=6mg`, [R`完成迴圈：頂點至少 $v=\sqrt{gR}$，由能量守恆得釋放高度 $h\ge2.5R$（講義例 13、14）。`, R`繩子拉的鉛直圓：最低點和最高點張力差 $6mg$，和速率無關（講義例 16）。`, R`從光滑半球頂端滑下，在 $\cos\theta=\tfrac23$（離球心高 $\tfrac23R$）處離開（講義例 15）。`]],
  ["c5c5", "功率", R`P=\dfrac{dW}{dt}=\vec F\cdot\vec v`, [R`平均功率 $=\dfrac{\Delta K}{t}$（講義例 18）；$1\,\mathrm{hp}=746\,\mathrm W$。`, R`瞬時功率 $P=Fv$，$v$ 是當下的速率（講義例 19）。`, R`$1\,\mathrm{kWh}=3.6\times10^6\,\mathrm J$；km/h 換 m/s 要除以 3.6。`]],
  ["c5c6", "位能曲線與平衡", R`\dfrac{dU}{dx}=0\ \text{平衡};\ \dfrac{d^2U}{dx^2}>0\ \text{穩定}`, [R`$U''>0$ 穩定（谷底）、$U''<0$ 不穩定（山頂）、$U$ 是常數為隨遇平衡。`, R`轉折點：$K=0$，$E=U(x)$；最大動能 $K_{max}=E-U_{min}$（講義例 23–26）。`, R`$U=-\dfrac{A}{x}+\dfrac{B}{x^2}$ 的平衡點 $x=\dfrac{2B}{A}$（講義例 23）。`]],
],
templates: [
{id:"c5_dot", card:"c5c1", name:"定力作功（向量內積）", ans:p=>p.Fx*p.dx+p.Fy*p.dy, gen:(k,pick)=>{
 let Fx,Fy,dx,dy,W;do{Fx=k(-8,8);Fy=k(-8,8);dx=k(-9,9);dy=k(-9,9);W=Fx*dx+Fy*dy;}while(!Fx||!Fy||!dx||!dy||Math.abs(W)<5);
 const mag=Math.hypot(Fx,Fy)*Math.hypot(dx,dy);
 return{p:{Fx,Fy,dx,dy},q:R`物體受定力 $\vec F=(${VEC(Fx,Fy)})\,\mathrm N$ 作用，位移 $\Delta\vec r=(${VEC(dx,dy)})\,\mathrm m$。這個力作功多少？`,
  o:O(UJ,W,[[mag,R`功是內積，不是兩向量大小相乘；要考慮夾角。`],[Fx*dx-Fy*dy,R`內積是 $F_x\Delta x+F_y\Delta y$，兩項相加。`],[-W,"正負號弄反了。"],[(Fx+Fy)*(dx+dy),"內積不是分量和相乘；是對應分量相乘再相加。"],[Fx*dy+Fy*dx,"分量配錯了：x 配 x、y 配 y。"]]),
  w:[R`$W=\vec F\cdot\Delta\vec r=F_x\Delta x+F_y\Delta y$（講義例 1）。`,R`$W=(${Fx})(${dx})+(${Fy})(${dy})=${W}\,\mathrm J$。`]}}},
{id:"c5_wke", card:"c5c1", name:"功能定理求末速", ans:p=>Math.sqrt(p.v0*p.v0+2*(p.F-p.mu*p.m*G)*p.d/p.m), gen:(k,pick)=>{
 let m,F,mu;do{m=pick([1,2,3,4,5]);F=pick([10,15,20,25,30,40]);mu=pick([0.1,0.2,0.25,0.3]);}while(F<1.5*mu*m*G);
 const v0=pick([0,1,2,3,4]),d=pick([2,3,4,5,8,10]),f=mu*m*G,Wn=(F-f)*d,v=Math.sqrt(v0*v0+2*Wn/m);
 return{p:{m,F,mu,v0,d},q:R`質量 $${m}\,\mathrm{kg}$ 的木塊以初速 $${v0}\,\mathrm{m/s}$ 在水平面上，受 $${F}\,\mathrm N$ 的水平拉力（沿運動方向），$\mu_k=${mu}$。移動 $${d}\,\mathrm m$ 後速率是多少？`,
  o:O(UV,v,[[Math.sqrt(v0*v0+2*F*d/m),"忘了摩擦力也作（負）功。"],[Math.sqrt(2*Wn/m),R`忘了初動能；功能定理是 $\Sigma W=K_f-K_i$。`],[Math.sqrt(v0*v0+Wn/m),R`動能是 $\tfrac12mv^2$，解 $v$ 時要乘 2。`],[v0+Math.sqrt(2*Wn/m),"速率不能直接相加，要用動能相加。"]]),
  w:[R`合力作功 $\Sigma W=(F-\mu_kmg)d=(${F}-${num(f)})\cdot${d}=${num(Wn)}\,\mathrm J$。`,R`$\tfrac12mv^2=\tfrac12mv_0^2+\Sigma W\Rightarrow v=\sqrt{${v0}^2+\dfrac{2\cdot${num(Wn)}}{${m}}}=${num(v)}\,\mathrm{m/s}$。`]}}},
{id:"c5_poly", card:"c5c1", name:"變力作功（積分）", ans:p=>{const W=p.a*p.x**3/3+p.b*p.x**2/2+p.c*p.x;return p.ty?Math.sqrt(2*W/p.m):W;}, gen:(k,pick)=>{
 const a=k(1,6),b=k(0,5),c=k(0,4),x=pick([1,2,3,4]),ty=k(0,1),m=pick([1,2,4,5]),W=a*x**3/3+b*x**2/2+c*x,Fx=a*x*x+b*x+c,Wn=a*x**3+b*x**2+c*x;
 const q0=R`沿 x 軸的力 $F(x)=${POLY(a,b,c)}$（SI 單位）作用在物體上，使它從 $x=0$ 移到 $x=${x}\,\mathrm m$。`,
  st=R`$W=\int_0^{${x}}(${POLY(a,b,c)})\,dx=\left[${a===1?"":a}\tfrac{x^3}{3}${b?`+${b===1?"":b}\\tfrac{x^2}{2}`:""}${c?`+${c===1?"":c}x`:""}\right]_0^{${x}}=${num(W)}\,\mathrm J$（講義例 3）。`;
 if(!ty)return{p:{a,b,c,x,ty},q:q0+"這個力作功多少？",o:O(UJ,W,[[Fx*x,"力會變，不能用末端的力乘位移；要積分。"],[Wn,R`積分時忘了除以次方：$\int x^n\,dx=\dfrac{x^{n+1}}{n+1}$。`],[Fx*x/2,"把變力當成從 0 線性增加取平均；二次函數不能這樣算。"],[2*a*x+b,"那是微分，不是積分。"]]),w:[st]};
 const v=Math.sqrt(2*W/m);return{p:{a,b,c,x,ty,m},q:q0+R`物體質量 $${m}\,\mathrm{kg}$、原本靜止，其他力不計，到達 $x=${x}\,\mathrm m$ 時速率是多少？`,
  o:O(UV,v,[[Math.sqrt(2*Fx*x/m),"力會變，不能用末端的力乘位移；要積分求功。"],[Math.sqrt(W/m),R`$W=\tfrac12mv^2$，解 $v$ 要乘 2。`],[Math.sqrt(2*Wn/m),R`積分時忘了除以次方。`],[2*W/m,"忘了開根號。"]]),
  w:[st,R`$\tfrac12mv^2=W\Rightarrow v=\sqrt{\dfrac{2\cdot${num(W)}}{${m}}}=${num(v)}\,\mathrm{m/s}$。`]}}},
{id:"c5_drop", card:"c5c3", name:"物體落到彈簧上的最大壓縮量", ans:p=>{const w=p.m*G;return(w+Math.sqrt(w*w+2*p.k*w*p.h))/p.k;}, gen:(k,pick)=>{
 const m=pick([0.5,1,2,3,5]),h=pick([0.2,0.5,0.8,1,1.5,2]),kk=pick([200,400,500,800,1000,2000]),w=m*G,x=(w+Math.sqrt(w*w+2*kk*w*h))/kk;
 return{p:{m,h,k:kk},q:R`質量 $${m}\,\mathrm{kg}$ 的物體從彈簧（$k=${kk}\,\mathrm{N/m}$）正上方 $${h}\,\mathrm m$ 處由靜止落下。彈簧的最大壓縮量是多少？`,
  o:O(UM,x,[[Math.sqrt(2*w*h/kk),R`忘了壓縮的過程中物體還在下降，重力多作了 $mgx$ 的功。`],[w/kk,"那是平衡位置的壓縮量，物體會衝過頭。"],[2*w/kk,"那是從彈簧頂端靜止放下的最大壓縮量，忘了落下的高度。"],[Math.sqrt(w*h/kk),R`彈性位能是 $\tfrac12kx^2$，而且重力在壓縮段也作功。`]]),
  w:[R`最低點速率為零：$mg(h+x)=\tfrac12kx^2$（講義例 12）。`,R`$\tfrac12(${kk})x^2-${num(w)}x-${num(w*h)}=0$，取正根 $x=\dfrac{mg+\sqrt{(mg)^2+2kmgh}}{k}=${num(x)}\,\mathrm m$。`]}}},
{id:"c5_slide", card:"c5c3", name:"彈簧彈出後在粗糙面滑行距離", ans:p=>p.k*p.x*p.x/(2*p.mu*p.m*G), gen:(k,pick)=>{
 const kk=pick([100,200,400,500,800,1000]),x=pick([0.05,0.1,0.15,0.2,0.25]),m=pick([0.2,0.5,1,2]),mu=pick([0.2,0.25,0.3,0.4,0.5]),E=kk*x*x/2,d=E/(mu*m*G);
 return{p:{k:kk,x,m,mu},q:R`彈簧（$k=${kk}\,\mathrm{N/m}$）壓縮 $${x}\,\mathrm m$，把 $${m}\,\mathrm{kg}$ 的木塊彈出。彈簧所在的區域光滑，木塊離開後進入 $\mu_k=${mu}$ 的粗糙水平面。木塊滑行多遠停下？`,
  o:O(UM,d,[[2*d,R`彈性位能是 $\tfrac12kx^2$，忘了 ½。`],[kk*x/(2*mu*m*G),"壓縮量忘了平方。"],[kk*x*x/(2*m*G),R`忘了 $\mu_k$。`],[kk*x*x/(2*mu*m),"漏了 g。"]]),
  w:[R`彈性位能全部變成動能，再被摩擦力消耗：$\tfrac12kx^2=\mu_kmgd$。`,R`$d=\dfrac{\tfrac12\cdot${kk}\cdot${x}^2}{${mu}\cdot${m}\cdot9.8}=\dfrac{${num(E)}}{${num(mu*m*G)}}=${num(d)}\,\mathrm m$。`]}}},
{id:"c5_loop", card:"c5c4", name:"迴圈軌道：最小高度或軌道正向力", ans:p=>p.ty===0?2.5*p.R:p.ty===1?p.m*G*(2*p.h/p.R-5):p.m*G*(1+2*p.h/p.R), gen:(k,pick)=>{
 const Rr=pick([0.2,0.3,0.4,0.5,0.8,1]),ty=k(0,2),m=pick([0.05,0.1,0.2,0.5]);
 if(ty===0){const v=2.5*Rr;return{p:{R:Rr,ty},q:R`小球從光滑軌道上由靜止滑下，進入半徑 $${Rr}\,\mathrm m$ 的鉛直圓形迴圈。要能通過迴圈頂端，釋放高度（從迴圈底部量起）至少多少？`,
  o:O(UM,v,[[2*Rr,R`以為頂點速率可以是零；頂點要有 $v\ge\sqrt{gR}$，靠重力提供向心力。`],[3*Rr,R`頂點動能寫成 $mv^2$ 忘了 ½：$mgh=mg(2R)+mgR$。`],[1.5*Rr,"高度要從迴圈底部量起，不是從圓心。"],[5*Rr,R`動能是 $\tfrac12mv^2$，不是 $mv^2$ 再乘 2。`]]),
  w:[R`頂點臨界：$mg=\dfrac{mv^2}{R}\Rightarrow v^2=gR$。`,R`能量守恆：$mgh=mg(2R)+\tfrac12mgR\Rightarrow h=\tfrac52R=${num(v)}\,\mathrm m$（講義例 14）。`]};}
 const h=+(Rr*pick([3,3.5,4,4.5,5,6])).toFixed(2),q0=R`質量 $${m}\,\mathrm{kg}$ 的小球從高 $${h}\,\mathrm m$ 處沿光滑軌道由靜止滑下，進入半徑 $${Rr}\,\mathrm m$ 的鉛直迴圈（高度從迴圈底部量起）。`;
 if(ty===1){const v=m*G*(2*h/Rr-5);return{p:{R:Rr,h,m,ty},q:q0+"小球經過迴圈頂端時，軌道對它的正向力多大？",
  o:O(UN,v,[[m*G*(2*h/Rr-3),"頂點重力和正向力都向下（指向圓心），要相減：$N=\\dfrac{mv^2}{R}-mg$。"],[m*G*(2*h/Rr-4),"忘了扣掉重力；頂點的向心力由 $N+mg$ 提供。"],[m*G*(2*h/Rr-1),"頂點比底部高 2R，速率要用 $v^2=2g(h-2R)$。"],[m*G,"正向力不等於重量。"]]),
  w:[R`頂點：$v^2=2g(h-2R)=${num(2*G*(h-2*Rr))}\,\mathrm{m^2/s^2}$。`,R`$N+mg=\dfrac{mv^2}{R}\Rightarrow N=mg\left(\dfrac{2h}{R}-5\right)=${num(v)}\,\mathrm N$。`]};}
 const v=m*G*(1+2*h/Rr);return{p:{R:Rr,h,m,ty},q:q0+"小球經過迴圈最低點時，軌道對它的正向力多大？",
  o:O(UN,v,[[m*G*2*h/Rr,R`忘了加上重力：最低點 $N-mg=\dfrac{mv^2}{R}$。`],[m*G*(2*h/Rr-1),"最低點重力背離圓心，正向力要「加上」mg。"],[m*G,"正向力還要提供向心力。"],[m*G*(1+h/Rr),R`$v^2=2gh$，忘了乘 2。`]]),
  w:[R`最低點：$v^2=2gh=${num(2*G*h)}\,\mathrm{m^2/s^2}$。`,R`$N-mg=\dfrac{mv^2}{R}\Rightarrow N=mg\left(1+\dfrac{2h}{R}\right)=${num(v)}\,\mathrm N$。`]}}},
{id:"c5_rope", card:"c5c4", name:"繩子鉛直圓周：最高點張力", ans:p=>p.ty?6*p.m*G:p.m*(p.v*p.v-4*G*p.L)/p.L-p.m*G, gen:(k,pick)=>{
 const m=pick([0.1,0.2,0.3,0.5,1]),L=pick([0.4,0.5,0.6,0.8,1]),ty=k(0,1);let v;do{v=pick([5,6,7,8,9,10,12]);}while(v*v<6*G*L);
 const vt2=v*v-4*G*L,Tt=m*vt2/L-m*G,Tb=m*v*v/L+m*G;
 const q0=R`質量 $${m}\,\mathrm{kg}$ 的小球繫在長 $${L}\,\mathrm m$ 的輕繩上做鉛直圓周運動，最低點速率 $${v}\,\mathrm{m/s}$。`;
 if(!ty)return{p:{m,L,v,ty},q:q0+"小球到達最高點時繩子張力多大？",o:O(UN,Tt,[[m*v*v/L-m*G,"到最高點時速率會變小，要先用能量守恆求最高點速率。"],[m*vt2/L+m*G,"最高點重力指向圓心，張力要減掉 mg。"],[m*(v*v-2*G*L)/L-m*G,"最高點比最低點高 2L（直徑），不是 L。"],[Tb,"那是最低點的張力。"]]),
  w:[R`能量守恆：$v_{\text{高}}^2=v^2-4gL=${num(vt2)}\,\mathrm{m^2/s^2}$。`,R`$T+mg=\dfrac{mv_{\text{高}}^2}{L}\Rightarrow T=${num(Tt)}\,\mathrm N$（講義例 16）。`]};
 const v6=6*m*G;return{p:{m,L,v,ty},q:q0+"最低點與最高點的繩張力差是多少？",o:O(UN,v6,[[2*m*G,"只算了兩點重力方向的差（$2mg$），忘了速率也不同。"],[4*m*G,"漏了重力方向不同的 $2mg$。"],[5*m*G,"那是最低點至少要有的 $v^2=5gL$ 搞混了。"],[m*v*v/L,"張力差和速率無關。"]]),
  w:[R`$T_{\text{低}}-T_{\text{高}}=\dfrac{m(v_{\text{低}}^2-v_{\text{高}}^2)}{L}+2mg=\dfrac{m(4gL)}{L}+2mg=6mg$。`,R`$6mg=6\cdot${m}\cdot9.8=${num(v6)}\,\mathrm N$，和速率、繩長都無關（講義例 16）。`]}}},
{id:"c5_hemi", card:"c5c4", name:"從半球頂端滑下的離開點", ans:p=>p.ty?Math.sqrt(2*G*p.R/3):2*p.R/3, gen:(k,pick)=>{
 const Rr=pick([0.3,0.45,0.6,0.9,1.2,1.5,2,3]),ty=k(0,1),q0=R`小物體從半徑 $${Rr}\,\mathrm m$ 的光滑半球頂端，由靜止（輕微擾動）開始滑下。`;
 if(!ty){const v=2*Rr/3;return{p:{R:Rr,ty},q:q0+"物體在離球心多高的地方離開球面？",o:O(UM,v,[[Rr/3,"那是從頂端下降的高度，題目問離球心多高。"],[Rr/2,R`離開條件 $N=0$：$mg\cos\theta=\dfrac{mv^2}{R}$，解得 $\cos\theta=\tfrac23$。`],[Rr*Math.SQRT1_2,R`不是 $45{}^\circ$；$\cos\theta=\tfrac23$。`],[3*Rr/4,R`能量式寫錯：$v^2=2gR(1-\cos\theta)$。`]]),
  w:[R`離開時 $N=0$：$mg\cos\theta=\dfrac{mv^2}{R}$；能量：$v^2=2gR(1-\cos\theta)$。`,R`$\cos\theta=\tfrac23$，高度 $R\cos\theta=${num(v)}\,\mathrm m$（$\theta=48.2{}^\circ$，講義例 15）。`]};}
 const v=Math.sqrt(2*G*Rr/3);return{p:{R:Rr,ty},q:q0+"物體離開球面時速率是多少？",o:O(UV,v,[[Math.sqrt(G*Rr),R`離開時只有重力的徑向分量 $mg\cos\theta$ 提供向心力，不是 $mg$。`],[Math.sqrt(2*G*Rr),"物體並不是滑到底才離開。"],[Math.sqrt(G*Rr/3),R`$v^2=2gR(1-\cos\theta)$，忘了乘 2。`],[Math.sqrt(4*G*Rr/3),R`下降高度是 $R(1-\cos\theta)=\tfrac13R$，不是 $\tfrac23R$。`]]),
  w:[R`$N=0$ 時 $\cos\theta=\tfrac23$，下降 $\tfrac13R$。`,R`$v=\sqrt{2g\cdot\tfrac13R}=\sqrt{\tfrac23\cdot9.8\cdot${Rr}}=${num(v)}\,\mathrm{m/s}$。`]}}},
{id:"c5_pinst", card:"c5c5", name:"拉力的瞬時功率", ans:p=>p.F*(p.F-p.mu*p.m*G)/p.m*p.t, gen:(k,pick)=>{
 let m,F,mu;do{m=pick([1,2,3,4,5]);F=pick([8,10,12,15,20,25]);mu=pick([0.1,0.2,0.25,0.3]);}while(F<1.5*mu*m*G);
 const t=pick([1,2,3,4,5]),a=(F-mu*m*G)/m,v=a*t,P=F*v;
 return{p:{m,F,mu,t},q:R`質量 $${m}\,\mathrm{kg}$ 的木塊靜置在水平面上（$\mu_k=${mu}$），受 $${F}\,\mathrm N$ 的水平拉力。第 $${t}\,\mathrm s$ 末，拉力的瞬時功率是多少？`,
  o:O(UW,P,[[(F-mu*m*G)*v,"問的是拉力的功率，要用拉力 F，不是合力。"],[P/2,R`那是 $0$ 到 $t$ 的平均功率；瞬時功率用當下的速率。`],[F*F/m*t,"算速度時忘了摩擦力。"],[F*a,R`功率是 $Fv$，不是 $Fa$。`]]),
  w:[R`$a=\dfrac{F-\mu_kmg}{m}=${num(a)}\,\mathrm{m/s^2}$，$v=at=${num(v)}\,\mathrm{m/s}$（講義例 19）。`,R`$P=Fv=${F}\cdot${num(v)}=${num(P)}\,\mathrm W$。`]}}},
{id:"c5_pavg", card:"c5c5", name:"汽車加速的平均功率", ans:p=>{const P=0.5*p.m*(p.v/3.6)**2/p.t;return p.hp?P/746:P/1000;}, gen:(k,pick)=>{
 const m=pick([800,1000,1200,1500,1800,2000]),v=pick([54,72,90,100,108]),t=pick([5,6,8,10,12]),hp=k(0,1),vs=v/3.6,P=0.5*m*vs*vs/t,D=hp?UHP:UKW,s=hp?1/746:1/1000;
 return{p:{m,v,t,hp},q:R`質量 $${m}\,\mathrm{kg}$ 的汽車在 $${t}\,\mathrm s$ 內由靜止加速到 $${v}\,\mathrm{km/h}$，不計阻力，引擎平均功率是多少${hp?R`馬力（$1\,\mathrm{hp}=746\,\mathrm W$）`:" kW"}？`,
  o:O(D,P*s,[[0.5*m*v*v/t*s,"速率沒有換成 m/s（要除以 3.6）。"],[2*P*s,R`動能是 $\tfrac12mv^2$，忘了 ½。`],[m*vs/t*s,R`$mv/t$ 是平均力，不是功率。`],[hp?P/1000:P/746,hp?"題目問馬力，要除以 746，不是 1000。":"題目問 kW，要除以 1000，不是 746。"]]),
  w:[R`$${v}\,\mathrm{km/h}=${num(vs)}\,\mathrm{m/s}$，$\Delta K=\tfrac12(${m})(${num(vs)})^2=${num(0.5*m*vs*vs)}\,\mathrm J$。`,R`$\bar P=\dfrac{\Delta K}{t}=${num(P)}\,\mathrm W=${num(P*s)}\,${hp?R`\mathrm{hp}`:R`\mathrm{kW}`}$（講義例 18）。`]}}},
{id:"c5_eq", card:"c5c6", name:"由位能函數求平衡位置", ans:p=>p.ty?Math.log(p.a/p.b)/p.a:2*p.B/p.A, gen:(k,pick)=>{
 const ty=k(0,1);
 if(!ty){let A,B;do{A=k(2,9);B=k(1,9);}while(2*B===A||B===A);const v=2*B/A;return{p:{A,B,ty},q:R`粒子沿 x 軸運動，位能 $U(x)=-\dfrac{${A}}{x}+\dfrac{${B}}{x^2}$（SI 單位，$x>0$）。平衡位置在哪裡？`,
  o:O(UM,v,[[B/A,R`對 $\dfrac{B}{x^2}$ 微分是 $-\dfrac{2B}{x^3}$，忘了係數 2。`],[A/(2*B),"解出來的比值倒過來了。"],[Math.sqrt(B/A),"平衡位置要解 dU/dx = 0，不是令兩項相等再開根號。"],[2*A/B,"係數放錯了位置。"]]),
  w:[R`$\dfrac{dU}{dx}=\dfrac{${A}}{x^2}-\dfrac{${2*B}}{x^3}=0$（講義例 23）。`,R`$x=\dfrac{2B}{A}=\dfrac{${2*B}}{${A}}=${num(v)}\,\mathrm m$；$U''>0$，是穩定平衡。`]};}
 let a,b;do{a=pick([1,2,3,4,5]);b=pick([0.5,1,1.5,2]);}while(a<=1.5*b);const v=Math.log(a/b)/a;
 return{p:{a,b,ty},q:R`粒子的位能 $U(x)=U_0\left(e^{-${a}x}+${b===1?"":b}x\right)$（$x$ 單位 m）。平衡位置在哪裡？`,
  o:O(UM,v,[[Math.log(a/b),R`$\dfrac{dU}{dx}=0$ 解出 $x$ 時要除以 ${a}。`],[Math.log(a*b)/a,R`$e^{-ax}=\dfrac ba$，取對數是 $\ln\dfrac ab$。`],[b/a,"指數方程式要取對數。"],[Math.log(1/b)/a,R`微分 $e^{-ax}$ 會多出係數 $-a$。`]]),
  w:[R`$\dfrac{dU}{dx}=U_0(-${a}e^{-${a}x}+${b})=0\Rightarrow e^{-${a}x}=\dfrac{${b}}{${a}}$（講義例 22）。`,R`$x=\dfrac{1}{${a}}\ln\dfrac{${a}}{${b}}=${num(v)}\,\mathrm m$；$U''=${a}^2U_0e^{-${a}x}>0$，是穩定平衡。`]}}},
{id:"c5_fu", card:"c5c2", name:"由位能求保守力", ans:p=>-p.n*p.c*p.x**(p.n-1), gen:(k,pick)=>{
 const n=pick([2,3,4]),c=k(1,6),x=pick([0.5,1.5,2,3]),v=-n*c*x**(n-1);
 return{p:{n,c,x},q:R`保守力的位能 $U(x)=${c===1?"":c}x^{${n}}$（SI 單位）。在 $x=${x}\,\mathrm m$ 處這個力是多少（以 $+x$ 方向為正）？`,
  o:O(UN,v,[[-v,R`$F=-\dfrac{dU}{dx}$，忘了負號。`],[-c*x**n,"那是位能本身，要先微分。"],[-c*x**(n+1)/(n+1),"要微分，不是積分。"],[-n*c*x**n,"微分後次方要減 1。"]]),
  w:[R`$F=-\dfrac{dU}{dx}=-${n*c}x^{${n-1}}$。`,R`$F(${x})=-${n*c}\cdot${x}^{${n-1}}=${num(v)}\,\mathrm N$。`]}}},
{id:"c5_k_cons", card:"c5c2", name:"觀念：哪個是保守力", ans:()=>"a", gen:(k,pick)=>{
 const C=[["重力","重力作功只和高度差有關，和路徑無關。"],["彈簧的彈力","彈力作功只和起點、終點的伸長量有關。"],["萬有引力","萬有引力是連心力，作功和路徑無關。"],["兩點電荷間的靜電力","靜電力是連心力，可以定義電位能。"],[R`$\vec F=ax\,\hat i+by\,\hat j+cz\,\hat k$`,R`旋度為零（每個分量只和自己的座標有關），是保守力（講義例 7）。`],[R`$\vec F=y\,\hat i+x\,\hat j$`,R`$\dfrac{\partial F_y}{\partial x}=\dfrac{\partial F_x}{\partial y}=1$，旋度為零，$U=-xy$。`]];
 const N=[["動摩擦力","摩擦力作功和路徑長度有關，走越遠消耗越多，繞一圈作功不為零。"],["空氣阻力","阻力方向永遠和速度相反，繞一圈作功不為零。"],["液體的黏滯阻力","方向永遠和速度相反，會耗散能量。"],["人手的推力","可以隨意改變大小和方向，繞一圈作功不一定為零。"],[R`$\vec F=y\,\hat i-x\,\hat j$`,R`$\dfrac{\partial F_y}{\partial x}=-1\ne\dfrac{\partial F_x}{\partial y}=1$，旋度不為零。`],[R`$\vec F=xy\,\hat i$`,R`$\dfrac{\partial F_x}{\partial y}=x\ne0=\dfrac{\partial F_y}{\partial x}$，旋度不為零。`]];
 const not=k(0,1),[good,bad]=not?[N,C]:[C,N],a=good[k(0,good.length-1)],ds=[];while(ds.length<3){const x=bad[k(0,bad.length-1)];if(!ds.includes(x))ds.push(x);}
 return{p:{},q:not?"下列何者「不是」保守力？":"下列何者是保守力？",o:[[a[0],"a"],...ds.map((x,i)=>[x[0],"bcd"[i],x[1]])],
  w:[R`保守力：作功和路徑無關 ⇔ 繞一圈作功為零 ⇔ $\nabla\times\vec F=0$ ⇔ 可以寫成 $\vec F=-\nabla U$。`,a[1]]}}},
{id:"c5_k_stab", card:"c5c6", name:"觀念：平衡點的穩定性", ans:p=>p.c, gen:(k,pick)=>{
 const x0=k(1,4),A=k(1,5),Cc=k(0,9),c=pick(["s","u","n","x"]);
 const L={s:"穩定平衡",u:"不穩定平衡",n:"隨遇平衡",x:"不是平衡點"},U={s:R`U(x)=${A}(x-${x0})^2+${Cc}`,u:R`U(x)=${Cc}-${A}(x-${x0})^2`,n:R`U(x)=${Cc}\ \text{（常數）}`,x:R`U(x)=${A}x+${Cc}`};
 const why={s:R`$U''>0$（谷底）才是穩定平衡。`,u:R`$U''<0$（山頂）才是不穩定平衡。`,n:R`$U$ 在附近是常數才是隨遇平衡。`,x:R`這裡 $\dfrac{dU}{dx}=0$，受力為零，是平衡點。`};
 return{p:{c},q:R`粒子的位能 $${U[c]}$（SI 單位）。在 $x=${x0}\,\mathrm m$ 處，粒子處於什麼狀態？`,o:[[L[c],c],...["s","u","n","x"].filter(x=>x!==c).map(x=>[L[x],x,why[x]])],
  w:[R`平衡：$F=-\dfrac{dU}{dx}=0$；穩定看 $\dfrac{d^2U}{dx^2}$ 的正負。`,{s:R`$U'=0$、$U''=${2*A}>0$：谷底，稍微偏離會被拉回，是穩定平衡。`,u:R`$U'=0$、$U''=-${2*A}<0$：山頂，稍微偏離就跑掉，是不穩定平衡。`,n:R`$U$ 是常數，$U'=U''=0$，放在哪都平衡，是隨遇平衡。`,x:R`$U'=${A}\ne0$，受力 $F=-${A}\,\mathrm N$，不是平衡點。`}[c]]}}},
]});
})();
