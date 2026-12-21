/* Ch22 幾何光學（講義 p.723–748） */
(() => { const { R, num, add } = BANK;
const O = (D, v, c, t = 0.06) => { const o = [[D(v), v]]; for (const [x, w] of c) { if (o.length === 4) break; if (isFinite(x) && o.every(([, y]) => Math.abs(x - y) > t * Math.max(Math.abs(x), Math.abs(y)))) o.push([D(x), x, w]); } return o; };
const U = u => x => "$" + num(x) + (u ? "\\," + u : "") + "$";
const three = (pick, F) => { const ds = []; while (ds.length < 3) { const x = pick(F); if (!ds.includes(x)) ds.push(x); } return ds; };
const PI = Math.PI, sq = Math.sqrt, C = 3e8, D2R = x => x * PI / 180, R2D = x => x * 180 / PI, asin = x => R2D(Math.asin(x)), atan = x => R2D(Math.atan(x));
const UD = U(R`{}^\circ`), UM = U(R`\mathrm m`), UC = U(R`\mathrm{cm}`), UX = U(R`\text{倍}`), UV = U(R`\mathrm{m/s}`), UNM = U(R`\mathrm{nm}`), UMM = U(R`\mathrm{mm}`), UN0 = U("");
const MED = [["水", 1.33], ["玻璃", 1.5], ["鑽石", 2.42], ["冕牌玻璃", 1.52], ["酒精", 1.36], ["石英", 1.46]];
add({ id: "c22", sub: "wo", name: "Ch22 幾何光學", when: "波動光學", learned: true,
cards: [
  ["c22c1", "反射、折射與司乃耳定律", R`\theta_1'=\theta_1,\qquad n_1\sin\theta_1=n_2\sin\theta_2`, [R`$n=\dfrac cv\ge1$；$\dfrac{n_2}{n_1}=\dfrac{v_1}{v_2}=\dfrac{\lambda_1}{\lambda_2}$，頻率不變。`, R`惠更斯原理、費馬原理（光走時間最短的路徑）都能推出反射與折射定律（講義例 2、3）。`, R`多層平行介質：$n\sin\theta$ 在每一層都相同，最後角度只看頭尾兩層（講義例 4）。`]],
  ["c22c2", "視深、全反射與色散", R`\dfrac{h'}{h}=\dfrac{n_{\text{觀察者}}}{n_{\text{物}}},\qquad \sin\theta_c=\dfrac{n_{\text{疏}}}{n_{\text{密}}}`, [R`垂直看水中 $2.4\,\mathrm m$ 深的物體：$\dfrac{2.4}{1.33}=1.8\,\mathrm m$（講義例 5）。`, R`水下點光源照亮水面的圓：半徑 $r=h\tan\theta_c$（講義例 6）。`, R`光纖（芯 $n_1$、殼 $n_2$）：從空氣入射的最大角 $\sin\theta_{max}=\sqrt{n_1^2-n_2^2}$（講義例 7）。`, R`色散：紅光波長長、$n$ 小、介質中速度快、偏折小；紫光相反。`]],
  ["c22c3", "布魯斯特角", R`\tan\theta_B=\dfrac{n_2}{n_1},\qquad \theta_B+\theta_r=90^\circ`, [R`以布魯斯特角入射時，反射光是完全偏振光，振動方向垂直入射面。`, R`若入射光的 $\vec E$ 在入射面內，以 $\theta_B$ 入射時完全沒有反射（講義例 8）。`, R`反射光和折射光互相垂直。`]],
  ["c22c4", "球面鏡成像", R`\dfrac1p+\dfrac1q=\dfrac1f,\qquad f=\dfrac R2,\qquad M=-\dfrac qp`, [R`凹面鏡 $f>0$、凸面鏡 $f<0$；實像 $q>0$（鏡前）、虛像 $q<0$。`, R`$M<0$ 倒立、$M>0$ 正立；凸面鏡永遠成正立縮小虛像（講義例 10）。`, R`平面鏡：正立、等大、虛像，$q=-p$。`, R`$R=500\,\mathrm{mm}$、$p=1000\,\mathrm{mm}$ → $q=\dfrac{1000}{3}\,\mathrm{mm}$、$M=-\tfrac13$（講義例 9）。`]],
  ["c22c5", "透鏡與折射面成像", R`\dfrac1f=\left(\dfrac{n_L}{n_E}-1\right)\left(\dfrac1{r_1}-\dfrac1{r_2}\right)`, [R`薄透鏡同樣用 $\dfrac1p+\dfrac1q=\dfrac1f$；凸透鏡 $f>0$、凹透鏡 $f<0$；實像在透鏡另一側 $q>0$。`, R`單一球面：$\dfrac{n_0}{p}+\dfrac{n_1}{q}=\dfrac{n_1-n_0}{r}$，$M=-\dfrac{n_0q}{n_1p}$（講義例 13）。`, R`兩片透鏡：第一片的像當第二片的物，$M=M_1M_2$（講義例 12）。`, R`$n=1.5$ 的透鏡放進 $n=1.25$ 的水中，焦距變為 $\dfrac{0.5}{0.2}=2.5$ 倍（講義例 15）。`]],
],
templates: [
{id:"c22_snell", card:"c22c1", name:"司乃耳定律求折射角", ans:p=>asin(p.n1*Math.sin(D2R(p.t))/p.n2), gen:(k,pick)=>{
 let a,b,t;do{a=pick([["空氣",1],...MED]);b=pick([["空氣",1],...MED]);t=pick([20,30,40,45,50,60]);}while(a[1]===b[1]||a[1]*Math.sin(D2R(t))/b[1]>=0.98);
 const x=asin(a[1]*Math.sin(D2R(t))/b[1]);
 return{p:{n1:a[1],n2:b[1],t},q:R`光由${a[0]}（$n=${a[1]}$）以入射角 $${t}{}^\circ$ 射入${b[0]}（$n=${b[1]}$）。折射角是多少？`,
  o:O(UD,x,[[asin(b[1]*Math.sin(D2R(t))/a[1]),"n₁ sin θ₁ = n₂ sin θ₂，折射率放反了。"],[t*a[1]/b[1],"司乃耳定律是 sin θ 成比例，不是角度本身成比例。"],[t,"跨過界面會偏折，除非垂直入射。"],[90-x,"折射角從法線量起。"]],0.04),
  w:[R`$n_1\sin\theta_1=n_2\sin\theta_2$。`,R`$\sin\theta_2=\dfrac{${a[1]}\sin${t}{}^\circ}{${b[1]}}=${num(a[1]*Math.sin(D2R(t))/b[1])}$，$\theta_2=${num(x)}{}^\circ$。`]}}},
{id:"c22_lay", card:"c22c1", name:"多層平行介質的折射", ans:p=>asin(p.n[0]*Math.sin(D2R(p.t))/p.n[p.n.length-1]), gen:(k,pick)=>{
 let n,t;do{n=[pick([1.2,1.33,1.5,1.6,2]),pick([1.1,1.4,1.7,1.9]),pick([1,1.2,1.33,1.5,1.8])];t=pick([20,30,40,45,60]);}while(n[0]*Math.sin(D2R(t))/n[2]>=0.98||n[0]*Math.sin(D2R(t))/n[1]>=0.98||n[0]===n[2]);
 const x=asin(n[0]*Math.sin(D2R(t))/n[2]);
 return{p:{n,t},q:R`三層平行透明介質，折射率由上而下依序為 $${n[0]}$、$${n[1]}$、$${n[2]}$。光在最上層以 $${t}{}^\circ$ 入射到第一個界面，進入最下層時的折射角是多少？`,
  o:O(UD,x,[[asin(n[0]*Math.sin(D2R(t))/n[1]),"那只是在中間層的角度；n sin θ 一路守恆到最下層。"],[asin(n[2]*Math.sin(D2R(t))/n[0]),"折射率比倒過來了。"],[asin(n[1]*Math.sin(D2R(t))/n[2]),"守恆的是 n sin θ，要從第一層的 n₁ sin θ₁ 開始。"],[t*n[0]/n[2],"要用 sin θ 計算。"]],0.04),
  w:[R`平行界面：$n_1\sin\theta_1=n_2\sin\theta_2=n_3\sin\theta_3$，中間層不影響最後角度（講義例 4）。`,R`$\sin\theta_3=\dfrac{${n[0]}\sin${t}{}^\circ}{${n[2]}}$，$\theta_3=${num(x)}{}^\circ$。`]}}},
{id:"c22_med", card:"c22c1", name:"光在介質中的速率與波長", ans:p=>p.a?p.l/p.n:C/p.n, gen:(k,pick)=>{
 const [nm,n]=pick(MED),l=pick([400,450,500,550,589,600,633,700]),a=pick([0,1]),v=a?l/n:C/n;
 return{p:{n,l,a},q:a?R`波長 $${l}\,\mathrm{nm}$（真空中）的光進入${nm}（$n=${n}$），在其中的波長是多少？`:R`光在${nm}（$n=${n}$）中的傳播速率是多少？`,
  o:a?O(UNM,v,[[l*n,"進入折射率大的介質，波長變短：λ/n。"],[l,"頻率不變，但速度變慢，波長也會改變。"],[l/(n*n),"只要除一次 n。"],[l/sq(n),"λₙ = λ/n，不用開根號。"]])
   :O(UV,v,[[C*n,"n = c/v，介質中變慢。"],[C,"那是真空中的光速。"],[C/(n*n),"只要除一次 n。"],[C/sq(n),"v = c/n，不用開根號。"]]),
  w:[R`$n=\dfrac cv$；頻率不變，所以 $\lambda_n=\dfrac{\lambda}{n}$。`,a?R`$\lambda_n=\dfrac{${l}}{${n}}=${num(v)}\,\mathrm{nm}$。`:R`$v=\dfrac{3\times10^8}{${n}}=${num(v)}\,\mathrm{m/s}$。`]}}},
{id:"c22_dep", card:"c22c2", name:"視深", ans:p=>p.a?p.h*p.n:p.h/p.n, gen:(k,pick)=>{
 const [nm,n]=pick(MED.slice(0,2).concat([["酒精",1.36],["油",1.47]])),h=pick([0.6,1,1.2,1.5,2,2.4,3,4]),a=pick([0,0,1]),v=a?h*n:h/n;
 return{p:{n,h,a},q:a?R`從${nm}（$n=${n}$）正上方垂直往下看，池底看起來在 $${h}\,\mathrm m$ 深處。實際深度是多少？`:R`一枚硬幣在${nm}（$n=${n}$）中 $${h}\,\mathrm m$ 深處。從正上方垂直往下看，硬幣看起來在多深的地方？`,
  o:a?O(UM,v,[[h/n,"看到的是視深（較淺），實際深度要乘 n。"],[h,"折射會讓池底看起來變淺。"],[h*n*n,"只要乘一次 n。"],[h+n-1,"視深比例是 h/h′ = n，是乘法關係。"]])
   :O(UM,v,[[h*n,"從空氣看水中物體，看起來會變淺，要除 n。"],[h,"折射會讓物體看起來變淺。"],[h/(n*n),"只要除一次 n。"],[h*(n-1),"視深 = h/n。"]]),
  w:[R`垂直觀看（小角度）：$\dfrac{h'}{h}=\dfrac{n_{\text{空氣}}}{n}$（講義例 5）。`,a?R`$h=${h}\cdot${n}=${num(v)}\,\mathrm m$。`:R`$h'=\dfrac{${h}}{${n}}=${num(v)}\,\mathrm m$。`]}}},
{id:"c22_crit", card:"c22c2", name:"全反射臨界角", ans:p=>asin(p.n2/p.n1), gen:(k,pick)=>{
 let a,b;do{a=pick([...MED,["光纖芯",1.6]]);b=pick([["空氣",1],["水",1.33],["光纖殼",1.45],["空氣",1]]);}while(a[1]<=b[1]+0.05);
 const x=asin(b[1]/a[1]);
 return{p:{n1:a[1],n2:b[1]},q:R`光由${a[0]}（$n=${a[1]}$）射向和${b[0]}（$n=${b[1]}$）的界面，發生全反射的臨界角是多少？`,
  o:O(UD,x,[[90-x,"臨界角從法線量起，sin θ_c = n₂/n₁。"],[atan(b[1]/a[1]),"那是布魯斯特角的形式（tan），臨界角用 sin。"],[atan(a[1]/b[1]),"臨界角用 sin θ_c = n₂/n₁，不是 tan。"],[b[1]===1?asin(1/a[1]/1.33):asin(1/a[1]),b[1]===1?"另一側是空氣，n₂ = 1，不是水。":"另一側不是空氣，要用 n₂/n₁。"]],0.04),
  w:[R`全反射只發生在由密到疏：$\sin\theta_c=\dfrac{n_2}{n_1}$。`,R`$\sin\theta_c=\dfrac{${b[1]}}{${a[1]}}$，$\theta_c=${num(x)}{}^\circ$。`]}}},
{id:"c22_disk", card:"c22c2", name:"水下點光源照亮的圓", ans:p=>p.h*Math.tan(Math.asin(1/p.n)), gen:(k,pick)=>{
 const n=pick([1.33,1.41,1.5,1.6,2]),h=pick([0.1,0.5,1,1.5,2,3]),tc=Math.asin(1/n),r=h*Math.tan(tc);
 return{p:{n,h},q:R`在折射率 $${n}$ 的液體中、深 $${h}\,\mathrm m$ 處有一點光源。從液面上方看，液面上有光透出的圓形區域半徑是多少？`,
  o:O(UM,r,[[h*Math.sin(tc),"半徑 r = h tan θ_c，不是 h sin θ_c。"],[h/Math.tan(tc),"tan θ_c = r/h，比例倒過來了。"],[h/n,"那是視深，不是照亮的範圍。"],[h*Math.tan(Math.asin(1/n)/2)*2,"半徑由臨界角決定：r = h tan θ_c。"],[h*Math.cos(tc),"r = h tan θ_c。"]]),
  w:[R`超過臨界角的光全反射回液體：$\sin\theta_c=\dfrac1n$，$\theta_c=${num(R2D(tc))}{}^\circ$（講義例 6）。`,R`$r=h\tan\theta_c=${num(r)}\,\mathrm m$。`]}}},
{id:"c22_fib", card:"c22c2", name:"光纖的最大入射角", ans:p=>asin(sq(p.n1*p.n1-p.n2*p.n2)/p.n0), gen:(k,pick)=>{
 let n1,n2;do{n1=pick([1.3,1.4,1.45,1.5,1.6,1.62]);n2=pick([1.2,1.3,1.38,1.4,1.45,1.5]);}while(n2>=n1||n1*n1-n2*n2>=0.95);
 const n0=1,x=asin(sq(n1*n1-n2*n2));
 return{p:{n1,n2,n0},q:R`光纖的芯折射率 $${n1}$、外殼折射率 $${n2}$。光從空氣射入光纖端面，要在芯和殼的界面發生全反射，最大入射角是多少？`,
  o:O(UD,x,[[asin(n2/n1),"那是芯殼界面的臨界角；還要經過端面的折射。"],[asin(n1-n2),"sin θ_max = √(n₁² − n₂²)，要平方再相減。"],[90-asin(n2/n1),"那是端面內的折射角；還要用司乃耳定律換回空氣中的入射角。"],[asin(sq(n1*n1-n2*n2)/n1),"空氣中 n₀ = 1，n₀ sin θ = n₁ cos θ_c = √(n₁² − n₂²)。"]],0.04),
  w:[R`芯殼界面要 $\sin\phi\ge\dfrac{n_2}{n_1}$；端面 $\sin\theta=n_1\sin(90^\circ-\phi)=n_1\cos\phi$（講義例 7）。`,R`$\sin\theta_{max}=\sqrt{n_1^2-n_2^2}=${num(sq(n1*n1-n2*n2))}$，$\theta_{max}=${num(x)}{}^\circ$。`]}}},
{id:"c22_brew", card:"c22c3", name:"布魯斯特角", ans:p=>p.a?90-atan(p.n2/p.n1):atan(p.n2/p.n1), gen:(k,pick)=>{
 let a,b;do{a=pick([["空氣",1],["水",1.33],["空氣",1]]);b=pick(MED);}while(a[1]===b[1]);
 const A=pick([0,0,1]),x=atan(b[1]/a[1]),v=A?90-x:x;
 return{p:{n1:a[1],n2:b[1],a:A},q:A?R`光由${a[0]}（$n=${a[1]}$）射向${b[0]}（$n=${b[1]}$），入射角恰使反射光成為完全偏振光。此時的折射角是多少？`:R`光由${a[0]}（$n=${a[1]}$）射向${b[0]}（$n=${b[1]}$），反射光成為完全偏振光的入射角是多少？`,
  o:A?O(UD,v,[[x,"那是布魯斯特角（入射角）；折射角 = 90° − θ_B。"],[asin(a[1]/b[1]),"布魯斯特條件是反射光與折射光垂直，不是全反射。"],[90-atan(a[1]/b[1]),"tan θ_B = n₂/n₁，比例放反了。"],[atan(a[1]/b[1])/2,"θ_B + θ_r = 90°。"]],0.04)
   :O(UD,v,[[atan(a[1]/b[1]),"tan θ_B = n₂/n₁，比例放反了。"],[a[1]<b[1]?NaN:asin(b[1]/a[1]),"那是臨界角的形式。"],[asin(a[1]/b[1]),"布魯斯特角用 tan，不是 sin。"],[90-x,"那是此時的折射角。"],[R2D(Math.acos(a[1]/b[1])),"tan θ_B = n₂/n₁。"]],0.04),
  w:[R`$\tan\theta_B=\dfrac{n_2}{n_1}$，此時反射光與折射光垂直：$\theta_B+\theta_r=90^\circ$（講義例 8）。`,R`$\theta_B=\tan^{-1}\dfrac{${b[1]}}{${a[1]}}=${num(x)}{}^\circ$${A?R`，$\theta_r=${num(v)}{}^\circ$`:""}。`]}}},
{id:"c22_mir", card:"c22c4", name:"球面鏡成像：像距與放大率", ans:p=>{const q=1/(1/p.f-1/p.p);return p.a?-q/p.p:q;}, gen:(k,pick)=>{
 let f,p0;do{f=pick([10,15,20,25,-10,-15,-20,-30]);p0=pick([5,8,12,15,20,30,40,60]);}while(Math.abs(p0-f)<2);
 const a=pick([0,1]),q=1/(1/f-1/p0),M=-q/p0,v=a?M:q,tp=f>0?"凹面鏡":"凸面鏡";
 return{p:{f,p:p0,a},q:R`物體放在焦距 $${Math.abs(f)}\,\mathrm{cm}$ 的${tp}前 $${p0}\,\mathrm{cm}$ 處。${a?"成像的橫向放大率是多少？（正為正立、負為倒立）":"像距是多少？（鏡前為正、鏡後為負）"}`,
  o:a?O(UN0,v,[[-M,"M = −q/p；正負號代表正立或倒立，弄反了。"],[1/(1/(-f)-1/p0)/p0*-1,`${tp}的焦距要取${f>0?"正":"負"}值。`],[-p0/q,"M = −q/p，比例倒過來了。"],[f/p0,"M = −q/p，要先求出像距。"],[M*2,"M = −q/p，不用乘 2。"]])
   :O(UC,v,[[1/(1/f+1/p0),"1/q = 1/f − 1/p，是相減。"],[1/(-1/f-1/p0),`${tp}的焦距要取${f>0?"正":"負"}值。`],[-q,"成像公式算出的正負代表實像或虛像，正負號弄反了。"],[1/(1/(2*f)-1/p0),"焦距已經是 f，不用再乘 2（f = R/2）。"],[p0-f,"要用 1/p + 1/q = 1/f。"]]),
  w:[R`$\dfrac1q=\dfrac1f-\dfrac1p=\dfrac1{${f}}-\dfrac1{${p0}}$，$q=${num(q)}\,\mathrm{cm}$（${q>0?"實像":"虛像"}）。`,R`$M=-\dfrac qp=${num(M)}$（${M>0?"正立":"倒立"}、${Math.abs(M)>1?"放大":"縮小"}）。`]}}},
{id:"c22_lens", card:"c22c5", name:"薄透鏡成像", ans:p=>{const q=1/(1/p.f-1/p.p);return p.a?-q/p.p:q;}, gen:(k,pick)=>{
 let f,p0;do{f=pick([5,10,15,20,30,-10,-15,-20]);p0=pick([4,6,8,12,20,25,30,40,60]);}while(Math.abs(p0-f)<2);
 const a=pick([0,1]),q=1/(1/f-1/p0),M=-q/p0,v=a?M:q,tp=f>0?"凸透鏡":"凹透鏡";
 return{p:{f,p:p0,a},q:R`物體放在焦距 $${Math.abs(f)}\,\mathrm{cm}$ 的${tp}前 $${p0}\,\mathrm{cm}$ 處。${a?"成像的橫向放大率是多少？（正為正立、負為倒立）":"像距是多少？（成像在透鏡另一側為正）"}`,
  o:a?O(UN0,v,[[-M,"M = −q/p；正負號弄反了。"],[1/(1/(-f)-1/p0)/p0*-1,`${tp}的焦距要取${f>0?"正":"負"}值。`],[-p0/q,"M = −q/p，比例倒過來了。"],[f/p0,"要先求出像距。"],[M/2,"M = −q/p。"]])
   :O(UC,v,[[1/(1/f+1/p0),"1/q = 1/f − 1/p，是相減。"],[1/(-1/f-1/p0),`${tp}的焦距要取${f>0?"正":"負"}值。`],[-q,"正負號弄反了：透鏡的實像在另一側。"],[p0-f,"要用 1/p + 1/q = 1/f。"],[f*p0/(p0+f),"1/q = 1/f − 1/p，不是相加。"]]),
  w:[R`$\dfrac1q=\dfrac1f-\dfrac1p=\dfrac1{${f}}-\dfrac1{${p0}}$，$q=${num(q)}\,\mathrm{cm}$（${q>0?"另一側的實像":"同側的虛像"}，講義例 11）。`,R`$M=-\dfrac qp=${num(M)}$。`]}}},
{id:"c22_lm", card:"c22c5", name:"造鏡者公式", ans:p=>1/((p.n-1)*(1/p.r1-1/p.r2)), gen:(k,pick)=>{
 let r1,r2;do{r1=pick([2,5,10,15,20,-10,-20]);r2=pick([-2,-3,-5,-10,-15,-20,10,30]);}while(r1===r2||Math.abs(1/r1-1/r2)<0.02);
 const n=pick([1.5,1.52,1.6,1.4]),f=1/((n-1)*(1/r1-1/r2));
 return{p:{n,r1,r2},q:R`一薄透鏡的折射率 $${n}$，第一面曲率半徑 $r_1=${r1}\,\mathrm{cm}$、第二面 $r_2=${r2}\,\mathrm{cm}$（曲率中心在出射側為正），置於空氣中。焦距是多少？`,
  o:O(UC,f,[[1/((n-1)*(1/r1+1/r2)),"公式是 (1/r₁ − 1/r₂)，第二面的正負要注意。"],[1/(n*(1/r1-1/r2)),"要乘 (n − 1)，不是 n。"],[(n-1)*(1/r1-1/r2),"那是 1/f，要取倒數。"],[1/((n-1)*(1/r1-1/r2))/2,"造鏡者公式算出的就是 f，沒有 ½。"],[-f,"正負號弄反了。"]]),
  w:[R`$\dfrac1f=(n-1)\left(\dfrac1{r_1}-\dfrac1{r_2}\right)=(${n}-1)\left(\dfrac1{${r1}}-\dfrac1{${r2}}\right)$（講義例 14）。`,R`$f=${num(f)}\,\mathrm{cm}$（${f>0?"會聚":"發散"}透鏡）。`]}}},
{id:"c22_wat", card:"c22c5", name:"透鏡放進液體中的焦距", ans:p=>p.f*(p.n-1)/(p.n/p.m-1), gen:(k,pick)=>{
 let n,m;do{n=pick([1.5,1.6,1.52,1.7]);m=pick([1.25,1.33,1.36,1.4]);}while(m>=n);
 const f=pick([10,15,20,25,30]),x=f*(n-1)/(n/m-1);
 return{p:{n,m,f},q:R`折射率 $${n}$ 的薄透鏡在空氣中的焦距為 $${f}\,\mathrm{cm}$。把它放進折射率 $${m}$ 的液體中，焦距變為多少？`,
  o:O(UC,x,[[f*(n/m-1)/(n-1),"在液體中 (n_L/n_E − 1) 變小，焦距變長，比例倒過來了。"],[f*m,"焦距不是直接乘液體折射率；要用 (n_L/n_E − 1)。"],[f*(n-1)/(n-m),"要用相對折射率 n_L/n_E − 1，不是 n_L − n_E。"],[f,"周圍介質改變，焦距也會變。"],[f*n/m,"要比較的是 (n − 1) 項。"]]),
  w:[R`$\dfrac1f=\left(\dfrac{n_L}{n_E}-1\right)\left(\dfrac1{r_1}-\dfrac1{r_2}\right)$，曲率不變（講義例 15）。`,R`$\dfrac{f'}{f}=\dfrac{${n}-1}{${n}/${m}-1}$，$f'=${num(x)}\,\mathrm{cm}$。`]}}},
{id:"c22_two", card:"c22c5", name:"雙透鏡系統的最終成像", ans:p=>{const q1=1/(1/p.f1-1/p.p);const p2=p.d-q1;return 1/(1/p.f2-1/p2);}, gen:(k,pick)=>{
 let f1,f2,p0,d,q1,p2,q2;do{f1=pick([10,15,20]);f2=pick([10,15,20,-10]);p0=pick([20,30,40,60]);d=pick([30,40,50,60,80]);q1=1/(1/f1-1/p0);p2=d-q1;q2=1/(1/f2-1/p2);}while(p0<=f1||Math.abs(p2)<3||Math.abs(p2-f2)<3||Math.abs(q2)>200);
 return{p:{f1,f2,p:p0,d},q:R`焦距 $${f1}\,\mathrm{cm}$ 的凸透鏡與焦距 $${Math.abs(f2)}\,\mathrm{cm}$ 的${f2>0?"凸":"凹"}透鏡相距 $${d}\,\mathrm{cm}$。物體放在第一片透鏡前 $${p0}\,\mathrm{cm}$，最終成像在第二片透鏡後方多遠？（後方為正、前方為負）`,
  o:O(UC,q2,[[q1,"那是第一片的像；還要當第二片的物再成像一次。"],[1/(1/f2-1/(d+q1)),"第二片的物距是 d − q₁。"],[1/(1/f2-1/p0),"第二片的物是第一片的像，不是原物。"],[1/(1/f1+1/f2-1/p0)-d,"兩片相距 d，不能直接合併焦距。"],[-q2,"正負號弄反了。"]]),
  w:[R`第一片：$\dfrac1{q_1}=\dfrac1{${f1}}-\dfrac1{${p0}}$，$q_1=${num(q1)}\,\mathrm{cm}$；第二片物距 $p_2=d-q_1=${num(p2)}\,\mathrm{cm}$${p2<0?"（虛物）":""}（講義例 12）。`,R`$\dfrac1{q_2}=\dfrac1{${f2}}-\dfrac1{p_2}$，$q_2=${num(q2)}\,\mathrm{cm}$。`]}}},
{id:"c22_ball", card:"c22c5", name:"單一球面折射成像", ans:p=>p.n1/((p.n1-p.n0)/p.r-p.n0/p.p), gen:(k,pick)=>{
 let n0,n1,r,p0,q;do{n0=pick([1,1,1.33]);n1=pick([1.5,1.33,1.6,2]);r=pick([2,5,10,-5,-10]);p0=pick([5,6,10,15,20,30,40]);q=n1/((n1-n0)/r-n0/p0);}while(n0>=n1||!isFinite(q)||Math.abs(q)>300);
 return{p:{n0,n1,r,p:p0},q:R`物體位於折射率 $${n0}$ 的介質中，距一球面 $${p0}\,\mathrm{cm}$；球面另一側是折射率 $${n1}$ 的介質，曲率半徑 $r=${r}\,\mathrm{cm}$（曲率中心在另一側為正）。像距是多少？（像在另一側為正）`,
  o:O(UC,q,[[1/((n1-n0)/r-n0/p0),"左邊是 n₁/q，要乘 n₁。"],[n1/((n1-n0)/r+n0/p0),"n₀/p + n₁/q = (n₁ − n₀)/r，移項後是減。"],[n1/((n1-n0)/r-1/p0),"物的那項是 n₀/p。"],[n1/((n1+n0)/r-n0/p0),"右邊是 (n₁ − n₀)/r。"],[n1/((n1-n0)/(-r)-n0/p0),"曲率中心在折射側時 r 為正。"]]),
  w:[R`$\dfrac{n_0}{p}+\dfrac{n_1}{q}=\dfrac{n_1-n_0}{r}$（講義例 13）。`,R`$\dfrac{${n1}}{q}=\dfrac{${num(n1-n0)}}{${r}}-\dfrac{${n0}}{${p0}}$，$q=${num(q)}\,\mathrm{cm}$。`]}}},
{id:"c22_k_refr", card:"c22c2", name:"觀念：折射、全反射與色散", ans:()=>"a", gen:(k,pick)=>{
 const T=["光進入折射率較大的介質時，頻率不變、波長變短","全反射只會在光由折射率大的介質射向折射率小的介質時發生","在玻璃中，紅光比紫光跑得快","三稜鏡中紫光的偏折角比紅光大","以布魯斯特角入射時，反射光與折射光互相垂直","從岸上看水中的魚，魚看起來比實際淺","光在兩點之間會走所需時間最短的路徑"];
 const F=[["光進入玻璃後頻率變小","頻率由光源決定，跨過界面不變；改變的是速度和波長。"],["光由空氣射入水中時可能發生全反射","全反射要由密到疏（大 n 到小 n）。"],["在玻璃中，紫光的折射率比紅光小","紫光折射率較大、偏折較多。"],["以布魯斯特角入射時，反射光是非偏振光","反射光是完全偏振光。"],["從岸上看水中的魚，魚看起來比實際深","看起來較淺：h′ = h/n。"],["光在介質中的速率比真空中快","v = c/n，n ≥ 1，介質中較慢。"],["光由空氣進入水中後會偏離法線","進入折射率較大的介質會偏向法線。"]];
 const a=pick(T),ds=three(pick,F);
 return{p:{},q:"下列關於光的折射的敘述何者正確？",o:[[a,"a"],...ds.map((x,i)=>[x[0],"bcd"[i],x[1]])],w:[R`$n=c/v$，頻率不變；全反射需由密到疏；紅光 $n$ 小、跑得快、偏折小。`,R`布魯斯特角 $\theta_B+\theta_r=90^\circ$；費馬原理：時間最短（講義例 2、3）。`]}}},
{id:"c22_k_img", card:"c22c4", name:"觀念：面鏡與透鏡成像", ans:()=>"a", gen:(k,pick)=>{
 const T=["凸面鏡對實物永遠成正立、縮小的虛像","平面鏡成正立、等大的虛像","物體在凹面鏡焦點內時，成正立放大的虛像","凹透鏡對實物永遠成正立、縮小的虛像","凸透鏡的物距等於 2f 時，成倒立等大的實像","放大率 M < 0 代表倒立的像","物體沿主軸靠近凹面鏡（在焦點外）時，實像會遠離鏡面"];
 const F=[["凸面鏡可以成倒立的實像","凸面鏡（f < 0）對實物只能成正立縮小虛像。"],["平面鏡成的是實像","平面鏡成虛像，光線沒有真的會聚。"],["物體在凹面鏡焦點內時，成倒立的實像","焦點內成正立放大的虛像（放大鏡、化妝鏡）。"],["凸透鏡永遠成倒立的實像","物體在焦點內時成正立放大的虛像。"],["放大率 M > 0 代表倒立的像","M > 0 為正立。"],["凹面鏡的焦距是曲率半徑的 2 倍","f = R/2。"],["物體沿主軸靠近凹面鏡（在焦點外）時，實像也靠近鏡面","dq/dp = −(q/p)²，物靠近時像遠離。"]];
 const a=pick(T),ds=three(pick,F);
 return{p:{},q:"下列關於面鏡與透鏡成像的敘述何者正確？",o:[[a,"a"],...ds.map((x,i)=>[x[0],"bcd"[i],x[1]])],w:[R`$\dfrac1p+\dfrac1q=\dfrac1f$、$M=-\dfrac qp$；凸面鏡、凹透鏡永遠成正立縮小虛像（講義例 10）。`,R`$\dfrac{dq}{dp}=-\left(\dfrac qp\right)^2$：物、像移動方向相反。`]}}},
]});
})();
