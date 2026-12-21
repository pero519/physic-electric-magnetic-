/* Ch23 波動光學（講義 p.751–791） */
(() => { const { R, num, add } = BANK;
const O = (D, v, c, t = 0.06) => { const o = [[D(v), v]]; for (const [x, w] of c) { if (o.length === 4) break; if (isFinite(x) && o.every(([, y]) => Math.abs(x - y) > t * Math.max(Math.abs(x), Math.abs(y)))) o.push([D(x), x, w]); } return o; };
const U = u => x => "$" + num(x) + (u ? "\\," + u : "") + "$";
const three = (pick, F) => { const ds = []; while (ds.length < 3) { const x = pick(F); if (!ds.includes(x)) ds.push(x); } return ds; };
const PI = Math.PI, sq = Math.sqrt, D2R = x => x * PI / 180, R2D = x => x * 180 / PI;
const UMM = U(R`\mathrm{mm}`), UCM = U(R`\mathrm{cm}`), UNM = U(R`\mathrm{nm}`), UUM = U(R`\mu\mathrm m`), UM = U(R`\mathrm m`), UKM = U(R`\mathrm{km}`), UD = U(R`{}^\circ`), URAD = U(R`\mathrm{rad}`), UX = U(""), UI0 = U(R`I_0`), UN = U(R`\text{條}`), UCT = U(R`\text{個}`);
add({ id: "c23", sub: "wo", name: "Ch23 波動光學", when: "波動光學", learned: true,
cards: [
  ["c23c1", "雙狹縫干涉", R`d\sin\theta=m\lambda\ (\text{亮}),\qquad y_m=\dfrac{mL\lambda}{d},\qquad \Delta y=\dfrac{L\lambda}{d}`, [R`暗紋 $d\sin\theta=(m+\tfrac12)\lambda$；要同調、同相光源，且 $L\gg d$。`, R`強度 $I=4I_0\cos^2\dfrac\phi2$，$\phi=\dfrac{2\pi d\sin\theta}{\lambda}\approx\dfrac{2\pi dy}{L\lambda}$（講義例 5、6）。`, R`一縫前放厚 $t$、折射率 $n$ 的薄片：光程差 $(n-1)t$，條紋往薄片那一側移動（講義例 4）。`, R`兩縫強度不同時，亮紋變暗、暗紋不再全暗（講義例 8）。`]],
  ["c23c2", "薄膜干涉", R`\text{一次反相：}2nd=(m+\tfrac12)\lambda\ \text{亮};\quad 2nd=m\lambda\ \text{暗}`, [R`由疏到密反射會反相（差 $\lambda/2$），由密到疏不反相；薄膜內波長 $\lambda/n$。`, R`疏—密—疏（肥皂膜、水上油膜 $n_{\text{油}}>n_{\text{水}}$）：一次反相。疏—密—更密（鏡頭增透膜）：兩次反相，條件對調（講義例 9）。`, R`透射光的亮暗條件和反射光相反（講義例 10）。`, R`楔形空氣膜：相鄰暗紋厚度差 $\lambda/2$；牛頓環 $r=\sqrt{(m+\tfrac12)\lambda R}$（講義例 11–13）。`]],
  ["c23c3", "邁克生干涉儀", R`2\Delta L=m\lambda,\qquad 2t(n-1)=m\lambda`, [R`鏡子移動 $\lambda/2$，條紋移動一條。`, R`一臂放入厚 $t$、折射率 $n$ 的薄片：光程增加 $2t(n-1)$（講義例 14）。`, R`邁克生—莫雷實驗找不到以太，支持狹義相對論（講義例 15）。`]],
  ["c23c4", "單狹縫繞射", R`a\sin\theta=m\lambda\ (\text{暗}),\qquad I=I_0\left(\dfrac{\sin\alpha}{\alpha}\right)^2,\ \alpha=\dfrac{\pi a\sin\theta}{\lambda}`, [R`中央亮紋寬 $\dfrac{2L\lambda}{a}$，是旁邊亮紋（$\dfrac{L\lambda}{a}$）的 2 倍。`, R`次極大約 $0.045I_0$、$0.016I_0$、$0.008I_0$。`, R`夫朗和斐繞射：光源和屏幕都在無限遠，入射到狹縫的是平行光（講義例 16）。`, R`第 1 到第 5 暗紋相距 $\dfrac{4L\lambda}{a}$（講義例 17）。`]],
  ["c23c5", "雙縫干涉＋繞射", R`I=I_0\cos^2\beta\left(\dfrac{\sin\alpha}{\alpha}\right)^2,\quad \beta=\dfrac{\pi d\sin\theta}{\lambda}`, [R`干涉亮紋 $m=\dfrac{d}{a}m'$ 處剛好落在繞射暗紋，會「缺級」（講義例 21）。`, R`中央繞射包絡內的亮紋數：$2\left\lfloor\dfrac da\right\rfloor+1$（$d/a$ 不是整數時，講義例 20）。`, R`由繞射暗紋角度求 $a$，由干涉亮紋角度求 $d$（講義例 19）。`]],
  ["c23c6", "圓孔、光柵與 X 光繞射", R`\theta_R\approx1.22\dfrac{\lambda}{d},\qquad d\sin\theta=m\lambda,\qquad \mathcal R=\dfrac{\lambda}{\Delta\lambda}=Nm`, [R`瑞利準則：兩點角距 $\ge1.22\lambda/d$ 才分辨得出（講義例 22、23）。`, R`光柵：色散 $D=\dfrac{m}{d\cos\theta}$；亮紋半寬 $\dfrac{\lambda}{Nd\cos\theta}$；縫數越多亮紋越細。`, R`鈉雙線 589.00 / 589.59 nm：一階要 $N\ge999$ 條才分得開（講義例 25）。`, R`布拉格繞射：$2d\sin\theta=m\lambda$，$\theta$ 是和晶面的夾角。`]],
],
templates: [
{id:"c23_ds", card:"c23c1", name:"雙狹縫：亮紋、暗紋位置與間距", ans:p=>{const m=[p.m,p.m+0.5,1][p.a];return m*p.L*p.l*1e-9/(p.d*1e-3)*1000;}, gen:(k,pick)=>{
 const d=pick([0.1,0.2,0.25,0.3,0.45,0.5,1]),L=pick([1,1.2,1.5,2,2.5,3]),l=pick([450,480,500,550,560,589,600,633,650]),a=pick([0,1,2]),m=pick([1,2,3,4]);
 const f=L*l*1e-9/(d*1e-3)*1000,v=[m,m+0.5,1][a]*f,ord=["一","二","三","四"][m-1];
 const nm=[`中央亮紋到第${ord}條亮紋（不含中央）的距離`,`中央亮紋到第${["一","二","三","四","五"][m]}條暗紋的距離`,"相鄰兩條亮紋的間距"][a];
 return{p:{d,L,l,a,m},q:R`雙狹縫間距 $${d}\,\mathrm{mm}$，屏幕距離 $${L}\,\mathrm m$，用波長 $${l}\,\mathrm{nm}$ 的光照射。${nm}是多少？`,
  o:O(UMM,v,a===0?[[(m+0.5)*f,"亮紋是 mλ，(m + ½)λ 是暗紋。"],[(m-0.5)*f,"亮紋是 mλ，(m − ½)λ 是暗紋。"],[m*f/2,"y = mLλ/d，沒有 ½。"],[f,"那是一個條紋間距，要乘 m。"],[m*f*1000,"單位換算錯了。"]]
   :a===1?[[m*f,"那是亮紋；第 m+1 條暗紋在 (m + ½)Lλ/d。"],[(m+1)*f,"暗紋在亮紋中間：(m + ½)Lλ/d。"],[(m-0.5)*f,"第一條暗紋是 m = 0 → ½ Lλ/d，這裡是第 m+1 條。"],[(m+0.5)*f/2,"沒有再除 2。"]]
   :[[f/2,"那是亮紋到相鄰暗紋的距離。"],[2*f,"條紋間距是 Lλ/d，不用乘 2。"],[d*1e-3*L/(l*1e-9)*1e-6,"Δy = Lλ/d，比例弄錯了。"],[f*10,"mm 和 m 的換算錯了。"]]),
  w:[R`$\Delta y=\dfrac{L\lambda}{d}=\dfrac{${L}\times${l}\times10^{-9}}{${d}\times10^{-3}}=${num(f)}\,\mathrm{mm}$。`,[R`第 $m$ 條亮紋 $y=m\Delta y=${num(v)}\,\mathrm{mm}$。`,R`暗紋 $y=(m+\tfrac12)\Delta y$；第 $${m+1}$ 條暗紋 $m=${m}$，$y=${num(v)}\,\mathrm{mm}$。`,R`相鄰亮紋間距就是 $\Delta y=${num(v)}\,\mathrm{mm}$。`][a]]}}},
{id:"c23_dsI", card:"c23c1", name:"雙狹縫：屏上某點的強度", ans:p=>Math.cos(PI*p.d*1e-3*p.y*1e-3/(p.L*p.l*1e-9))**2, gen:(k,pick)=>{
 let d,L,l,y,ph;do{d=pick([0.2,0.3,0.45,0.5]);L=pick([1,1.5,2,2.5]);l=pick([480,500,560,600,650]);y=pick([0.2,0.5,0.8,1,1.5,2]);ph=PI*d*1e-3*y*1e-3/(L*l*1e-9);}while(Math.abs(Math.cos(ph))**2<0.05||Math.abs(Math.cos(ph))**2>0.97);
 const x=Math.cos(ph)**2;
 return{p:{d,L,l,y},q:R`雙狹縫間距 $${d}\,\mathrm{mm}$、屏幕距離 $${L}\,\mathrm m$、波長 $${l}\,\mathrm{nm}$。距中央亮紋 $${y}\,\mathrm{mm}$ 處的強度是中央亮紋強度的幾倍？`,
  o:O(UX,x,[[Math.abs(Math.cos(ph)),"強度是 cos²(φ/2)，要平方。"],[Math.cos(2*ph)**2,"I ∝ cos²(φ/2)，φ = 2πdy/(Lλ)，要取一半。"],[Math.sin(ph)**2,"中央是亮紋，用 cos²。"],[Math.cos(ph/2)**2,"φ/2 = πdy/(Lλ)，不是再除 2。"],[4*x,"相對中央亮紋（4I₀）的比值，不用乘 4。"]],0.04),
  w:[R`$\dfrac{I}{I_{max}}=\cos^2\dfrac{\phi}{2}$，$\dfrac{\phi}{2}=\dfrac{\pi dy}{L\lambda}=${num(ph)}\,\mathrm{rad}$（講義例 5）。`,R`$\cos^2(${num(ph)})=${num(x)}$。`]}}},
{id:"c23_two", card:"c23c1", name:"兩種波長的條紋重合", ans:p=>p.l*(p.m1)/(p.m2), gen:(k,pick)=>{
 let m1,m2,l,x;do{m1=pick([2,3,4,5,2.5,3.5,1.5]);m2=pick([2,3,4,5,6]);l=pick([400,450,480,500,540,600,640,700]);x=l*m1/m2;}while(m1===m2||x<380||x>760);
 const t1=Number.isInteger(m1)?`第 ${m1} 條亮紋`:`第 ${m1+0.5} 條暗紋`;
 return{p:{l,m1,m2},q:R`以雙狹縫做實驗，波長 $${l}\,\mathrm{nm}$ 的光的${t1}，恰與另一波長 $\lambda_2$ 的第 $${m2}$ 條亮紋（不含中央）重合。$\lambda_2$ 是多少？`,
  o:O(UNM,x,[[l*m2/m1,"同一位置 m₁λ₁ = m₂λ₂，比例倒過來了。"],[Number.isInteger(m1)?l*(m1+0.5)/m2:l*(m1+0.5)/m2,Number.isInteger(m1)?"亮紋是 mλ，不是 (m + ½)λ。":"第 n 條暗紋的光程差是 (n − ½)λ，不是 nλ。"],[Number.isInteger(m1)?l*(m1-0.5)/m2:l*(m1-0.5)/m2,"亮紋、暗紋的條件不要混用。"],[l*m1/(m2+0.5),"λ₂ 這邊是亮紋：m₂λ₂。"]],0.04),
  w:[R`重合即光程差相等：${Number.isInteger(m1)?"亮紋":R`暗紋 $(m+\tfrac12)\lambda_1$，`} $${m1}\lambda_1=${m2}\lambda_2$（講義例 2）。`,R`$\lambda_2=\dfrac{${m1}\times${l}}{${m2}}=${num(x)}\,\mathrm{nm}$。`]}}},
{id:"c23_slab", card:"c23c1", name:"一縫加薄片：條紋移動", ans:p=>p.a?p.t*(p.n-1)/p.l:p.m*p.l/(p.n-1), gen:(k,pick)=>{
 const n=pick([1.4,1.5,1.58,1.6,2.3]),l=pick([500,550,589,600,650]),a=pick([0,1]),m=pick([0.5,1,2,3,5]),t=pick([2,3,5,6,10])*1000,v=a?t*(n-1)/l:m*l/(n-1);
 const mv=m===0.5?"第一條暗紋的位置":`原本第 ${m} 條亮紋的位置`;
 return{p:{n,l,a,m,t},q:a?R`雙狹縫實驗中，在其中一縫前蓋上厚 $${t/1000}\,\mu\mathrm m$、折射率 $${n}$ 的薄片（光 $${l}\,\mathrm{nm}$）。中央亮紋移動了幾個條紋間距？`:R`雙狹縫實驗中，在其中一縫前蓋上折射率 $${n}$ 的薄片（光 $${l}\,\mathrm{nm}$），中央亮紋移到${mv}。薄片厚度最小是多少？`,
  o:a?O(UX,v,[[t*n/l,"光程差是 (n − 1)t，不是 nt。"],[t*(n-1)/l*2,"這裡光只穿過薄片一次，不像邁克生是來回。"],[t/(l*(n-1)),"(n − 1)t/λ，比例弄錯了。"],[t*(n-1)/(l*n),"用真空波長 λ 計算光程差。"]])
   :O(UNM,v,[[m*l/n,"光程差是 (n − 1)t，不是 nt。"],[m*l/(2*(n-1)),"光只穿過薄片一次，不用 ×2。"],[m*l*(n-1),"t = mλ/(n − 1)，是除。"],[m*l/(n-1)/n,"用真空波長，不用再除 n。"]]),
  w:[R`薄片使該路徑多了光程 $(n-1)t$；每多一個 $\lambda$，條紋移一個間距（講義例 4）。`,a?R`移動 $\dfrac{(n-1)t}{\lambda}=\dfrac{${num(n-1)}\times${t}}{${l}}=${num(v)}$ 條。`:R`$(n-1)t=${m}\lambda$，$t=${num(v)}\,\mathrm{nm}$。`]}}},
{id:"c23_film", card:"c23c2", name:"薄膜干涉：最小厚度", ans:p=>{const one=(p.n1<p.n)!==(p.n<p.n2);const h=(one===(p.b===1))?(p.j-0.5):p.j;return h*p.l/(2*p.n);}, gen:(k,pick)=>{
 let n1,n,n2,b,j,one,h;do{n1=1;n=pick([1.25,1.33,1.38,1.4,1.45,1.5,2]);n2=pick([1,1.33,1.5,1.6]);b=pick([0,1]);j=pick([1,2,3]);one=(n1<n)!==(n<n2);h=(one===(b===1))?(j-0.5):j;}while(n===n2);
 const l=pick([480,500,550,560,589,600,612,650]),t=h*l/(2*n);
 const s2=n2===1?"空氣中的薄膜":`鍍在折射率 $${n2}$ 的材料上`;
 return{p:{n1,n,n2,b,j,l},q:R`折射率 $${n}$ 的薄膜${s2}，由空氣中垂直照射波長 $${l}\,\mathrm{nm}$ 的光。要使反射光${b?"最強":"最弱"}，薄膜第 $${j}$ 小的厚度是多少？`,
  o:O(UNM,t,[[(one===(b===1)?j:(j-0.5))*l/(2*n),one?"只有上表面一次反相（疏→密），亮暗條件要對調。":"上下表面都反相（兩次），相位抵消，亮暗條件要對調。"],[h*l/2,"薄膜中的波長是 λ/n。"],[h*l/n,"來回光程是 2nd，要除 2。"],[h*l/(4*n),"2nd = mλ 或 (m + ½)λ，不是 4nd。"],[(h+1)*l/(2*n),"從最小的厚度往上數。"]]),
  w:[R`上表面（空氣→$${n}$）${n>1?"反相":"不反相"}；下表面（$${n}$→$${n2}$）${n<n2?"反相":"不反相"}：${one?"一次反相，反射亮 $2nd=(m+\\tfrac12)\\lambda$、暗 $2nd=m\\lambda$":"兩次（或零次）反相，反射亮 $2nd=m\\lambda$、暗 $2nd=(m+\\tfrac12)\\lambda$"}（講義例 9）。`,R`第 $${j}$ 小：$2nd=${num(h)}\lambda$，$d=${num(t)}\,\mathrm{nm}$。`]}}},
{id:"c23_wedge", card:"c23c2", name:"楔形空氣膜", ans:p=>p.a?p.l*1e-9/2*p.N*100*p.L/100*1e3:p.l*1e-9*p.Lw/(2*p.D*1e-6)*1e3, gen:(k,pick)=>{
 const l=pick([500,550,589,600,633]),a=pick([0,1]);
 if(a){const N=pick([5,8,10,12,15,20]),L=pick([5,10,15,20]),D=l*1e-9/2*N*100*L/100*1e3;
  return{p:{l,a,N,L},q:R`兩片長 $${L}\,\mathrm{cm}$ 的玻璃板一端接觸、另一端墊一根細絲，形成楔形空氣膜。用 $${l}\,\mathrm{nm}$ 的光垂直照射，觀察到每公分 $${N}$ 條暗紋。細絲直徑是多少？`,
   o:O(UMM,D,[[D*2,"相鄰暗紋的空氣膜厚度差是 λ/2，不是 λ。"],[D/2,"相鄰暗紋厚度差 λ/2，已經算過一次 ½。"],[D/L,"暗紋總數 = 每公分條數 × 長度（cm）。"],[D*1.5,"總暗紋數 × λ/2。"]]),
   w:[R`空氣膜下表面反射反相（一次反相），暗紋 $2t=m\lambda$，相鄰暗紋厚度差 $\dfrac\lambda2$（講義例 11）。`,R`$D=${N}\times${L}\times\dfrac{${l}\times10^{-9}}{2}=${num(D)}\,\mathrm{mm}$。`]};}
 const Lw=pick([0.05,0.1,0.12,0.16,0.2]),D0=pick([10,20,30,50]),dx=l*1e-9*Lw/(2*D0*1e-6)*1e3;
 return{p:{l,a,Lw,D:D0},q:R`兩片長 $${Lw*100}\,\mathrm{cm}$ 的玻璃板一端接觸，另一端相距 $${D0}\,\mu\mathrm m$，形成楔形空氣膜。用 $${l}\,\mathrm{nm}$ 的光垂直照射，相鄰暗紋的間距是多少？`,
  o:O(UMM,dx,[[dx*2,"相鄰暗紋厚度差是 λ/2，不是 λ。"],[dx/2,"Δx = λL/(2D)。"],[D0*1e-6*Lw/(l*1e-9)*1e-3,"比例倒過來了。"],[dx*1000,"單位換算錯了。"]]),
  w:[R`相鄰暗紋厚度差 $\dfrac\lambda2$，楔角 $\dfrac DL$：$\Delta x=\dfrac{\lambda L}{2D}$（講義例 12）。`,R`$\Delta x=\dfrac{${l}\times10^{-9}\times${Lw}}{2\times${D0}\times10^{-6}}=${num(dx)}\,\mathrm{mm}$。`]}}},
{id:"c23_newt", card:"c23c2", name:"牛頓環", ans:p=>p.a?Math.floor((p.r*1e-3)**2*p.n/(p.l*1e-9*p.R)+0.5):sq((p.m+0.5)*p.l*1e-9*p.R/p.n)*1e3, gen:(k,pick)=>{
 const l=pick([500,550,589,600]),R0=pick([1,2,3,5,10]),a=pick([0,1]),n=pick([1,1,1.33]),m=pick([0,1,2,4,9]),r=pick([5,8,10,12]);
 const med=n===1?"":`，兩者之間充滿折射率 $${n}$ 的液體`;
 if(a){let N=Math.floor((r*1e-3)**2*n/(l*1e-9*R0)+0.5);if(N<2)N=NaN;
  if(!isFinite(N))return{p:{l,R:R0,a:0,n,m,r},q:R`平凸透鏡（曲率半徑 $${R0}\,\mathrm m$）放在平板玻璃上${med}，以 $${l}\,\mathrm{nm}$ 的光垂直照射，觀察反射光。第 $${m+1}$ 個亮環的半徑是多少？`,o:O(UMM,sq((m+0.5)*l*1e-9*R0/n)*1e3,[[sq((m+1)*l*1e-9*R0/n)*1e3,"亮環是 (m + ½)，m 從 0 起算。"],[sq(m*l*1e-9*R0/n)*1e3||NaN,"那是暗環的條件。"],[(m+0.5)*l*1e-9*R0/n*1e3,"要開根號。"],[sq((m+0.5)*l*1e-9*R0)*1e3*(n===1?2:1),n===1?"r² = (m + ½)λR，不用乘 2。":"液體中波長變為 λ/n。"]]),w:[R`亮環 $r=\sqrt{(m+\tfrac12)\dfrac{\lambda}{n}R}$（講義例 13）。`,R`$r=${num(sq((m+0.5)*l*1e-9*R0/n)*1e3)}\,\mathrm{mm}$。`]};
  return{p:{l,R:R0,a,n,r},q:R`平凸透鏡（曲率半徑 $${R0}\,\mathrm m$）放在平板玻璃上${med}，以 $${l}\,\mathrm{nm}$ 的光垂直照射，觀察反射光。半徑 $${r}\,\mathrm{mm}$ 以內約有幾個亮環？`,
   o:O(UCT,N,[[Math.floor((r*1e-3)**2/(l*1e-9*R0)+0.5)===N?NaN:Math.floor((r*1e-3)**2/(l*1e-9*R0)+0.5),"液體中波長變為 λ/n，環變密。"],[Math.round(N/2),"r² = (m + ½)λR，不用再除 2。"],[2*N,"r² = (m + ½)λR，不是 r² = (m + ½)λR/2。"],[Math.round(sq(N)),"環數和 r² 成正比，不是和 r。"],[Math.round(N*1.5),"用 r² = (m + ½)λR/n 解 m。"]],0.02),
   w:[R`亮環 $r^2=(m+\tfrac12)\dfrac{\lambda}{n}R$，$m=0,1,2,\ldots$（講義例 13）。`,R`$m+\tfrac12\le\dfrac{nr^2}{\lambda R}=${num((r*1e-3)**2*n/(l*1e-9*R0))}$，共 $${N}$ 個亮環。`]};}
 const x=sq((m+0.5)*l*1e-9*R0/n)*1e3;
 return{p:{l,R:R0,a,n,m},q:R`平凸透鏡（曲率半徑 $${R0}\,\mathrm m$）放在平板玻璃上${med}，以 $${l}\,\mathrm{nm}$ 的光垂直照射，觀察反射光。第 $${m+1}$ 個亮環的半徑是多少？`,
  o:O(UMM,x,[[sq((m+1)*l*1e-9*R0/n)*1e3,"亮環是 (m + ½)，m 從 0 起算。"],[m?sq(m*l*1e-9*R0/n)*1e3:NaN,"那是暗環的條件。"],[sq((m+0.5)*l*1e-9*R0*n)*1e3,"液體中波長是 λ/n，要除 n。"],[(m+0.5)*l*1e-9*R0/n*1e3,"要開根號。"],[sq((m+0.5)*l*1e-9*R0/n/2)*1e3,"r² = (m + ½)λR，沒有 ½。"]]),
  w:[R`空氣（或液體）膜厚 $t\approx\dfrac{r^2}{2R}$，一次反相，亮環 $2nt=(m+\tfrac12)\lambda$ ⇒ $r=\sqrt{(m+\tfrac12)\dfrac{\lambda R}{n}}$（講義例 13）。`,R`$r=${num(x)}\,\mathrm{mm}$。`]}}},
{id:"c23_mich", card:"c23c3", name:"邁克生干涉儀", ans:p=>p.a?2*p.t*(p.n-1)/p.l:p.N*p.l/2/1000, gen:(k,pick)=>{
 const l=pick([500,550,580,589,600,633]),a=pick([0,1]);
 if(a){const n=pick([1.4,1.5,1.6]),t=pick([2,3,5,10])*1000,N=2*t*(n-1)/l;
  return{p:{l,a,n,t},q:R`在邁克生干涉儀的一臂中放入厚 $${t/1000}\,\mu\mathrm m$、折射率 $${n}$ 的透明薄片（光 $${l}\,\mathrm{nm}$）。條紋移動了幾條？`,
   o:O(UN,N,[[t*(n-1)/l,"光在臂中來回，穿過薄片兩次：2t(n − 1)。"],[2*t*n/l,"多出的光程是 2t(n − 1)，不是 2nt。"],[4*t*(n-1)/l,"來回只有兩次，2t(n − 1)。"],[2*t/(l*(n-1)),"比例錯了。"]]),
   w:[R`光來回穿過薄片：光程增加 $2t(n-1)$，每 $\lambda$ 移一條（講義例 14）。`,R`$N=\dfrac{2\times${t}\times${num(n-1)}}{${l}}=${num(N)}$ 條。`]};}
 const N=pick([10,20,50,100,200,500,792]),L=N*l/2/1000;
 return{p:{l,a,N},q:R`用 $${l}\,\mathrm{nm}$ 的光做邁克生干涉儀實驗，移動一面鏡子時觀察到 $${N}$ 條條紋通過。鏡子移動了多少？`,
  o:O(UUM,L,[[N*l/1000,"鏡子移動 ΔL，光程變化 2ΔL，所以 ΔL = Nλ/2。"],[N*l/4/1000,"ΔL = Nλ/2，不是 λ/4。"],[N*l/2/1e6,"單位換算錯了：nm → μm 是除 1000。"],[2*N*l/1000,"光程差 2ΔL = Nλ，ΔL = Nλ/2。"]]),
  w:[R`鏡子移動 $\Delta L$，光程差改變 $2\Delta L$；每 $\lambda$ 移一條：$2\Delta L=N\lambda$。`,R`$\Delta L=\dfrac{${N}\times${l}}{2}\,\mathrm{nm}=${num(L)}\,\mu\mathrm m$。`]}}},
{id:"c23_ss", card:"c23c4", name:"單狹縫繞射：暗紋與中央亮紋寬", ans:p=>p.a?2*p.L*p.l*1e-9/(p.w*1e-3)*1e3:p.m*p.L*p.l*1e-9/(p.w*1e-3)*1e3, gen:(k,pick)=>{
 const w=pick([0.025,0.05,0.1,0.2,0.25,0.5]),L=pick([0.4,1,1.5,2,3.5]),l=pick([500,538,550,600,633]),a=pick([0,1]),m=pick([1,2,3]),f=L*l*1e-9/(w*1e-3)*1e3,v=a?2*f:m*f;
 return{p:{w,L,l,a,m},q:a?R`寬 $${w}\,\mathrm{mm}$ 的單狹縫，用 $${l}\,\mathrm{nm}$ 的光照射，屏幕距離 $${L}\,\mathrm m$。中央亮紋的寬度是多少？`:R`寬 $${w}\,\mathrm{mm}$ 的單狹縫，用 $${l}\,\mathrm{nm}$ 的光照射，屏幕距離 $${L}\,\mathrm m$。第 $${m}$ 條暗紋距中央多遠？`,
  o:a?O(UMM,v,[[f,"那是半寬（中央到第一暗紋），中央亮紋寬 2Lλ/a。"],[4*f,"中央亮紋寬是 2Lλ/a。"],[2.44*f,"1.22 是圓孔的係數。"],[2*f/1000,"單位換算錯了。"]])
   :O(UMM,v,[[(m+0.5)*f,"單狹縫暗紋是 a sin θ = mλ，(m + ½) 是雙狹縫暗紋的寫法。"],[m*f/2,"y = mLλ/a，沒有 ½。"],[2*m*f,"y = mLλ/a，不用乘 2。"],[(m-0.5)*f,"單狹縫暗紋 a sin θ = mλ。"]]),
  w:[R`單狹縫暗紋 $a\sin\theta=m\lambda$，$y_m=\dfrac{mL\lambda}{a}$；中央亮紋寬 $\dfrac{2L\lambda}{a}$（講義例 17）。`,R`$\dfrac{L\lambda}{a}=${num(f)}\,\mathrm{mm}$，所求 $=${num(v)}\,\mathrm{mm}$。`]}}},
{id:"c23_ssI", card:"c23c4", name:"單狹縫繞射：某點的相對強度", ans:p=>{const al=PI*p.w*1e-3*p.y*1e-2/(p.L*p.l*1e-9);return (Math.sin(al)/al)**2;}, gen:(k,pick)=>{
 let w,L,l,y,al;do{w=pick([0.02,0.025,0.05,0.1]);L=pick([1,2,3.5]);l=pick([500,538,600,633]);y=pick([0.2,0.5,0.8,1.1,1.5,2]);al=PI*w*1e-3*y*1e-2/(L*l*1e-9);}while(al>2.8||al<0.3);
 const x=(Math.sin(al)/al)**2;
 return{p:{w,L,l,y},q:R`寬 $${w}\,\mathrm{mm}$ 的單狹縫，用 $${l}\,\mathrm{nm}$ 的光照射，屏幕距離 $${L}\,\mathrm m$。距中央 $${y}\,\mathrm{cm}$ 處的強度是中央強度的幾倍？`,
  o:O(UX,x,[[Math.sin(al)/al,"I = I₀(sin α/α)²，要平方。"],[Math.cos(al)**2,"那是雙狹縫干涉的形式。"],[(Math.sin(al/2)/(al/2))**2,"α = πa sin θ/λ，不用再除 2。"],[(Math.sin(2*al)/(2*al))**2,"α = πa sin θ/λ，不是 2π。"]],0.04),
  w:[R`$\alpha=\dfrac{\pi a\sin\theta}{\lambda}\approx\dfrac{\pi ay}{L\lambda}=${num(al)}\,\mathrm{rad}$（講義例 18）。`,R`$\dfrac{I}{I_0}=\left(\dfrac{\sin\alpha}{\alpha}\right)^2=${num(x)}$。`]}}},
{id:"c23_miss", card:"c23c5", name:"雙縫繞射：中央包絡內的亮紋數", ans:p=>{const r=p.d/p.a;return Number.isInteger(r)?2*r-1:2*Math.floor(r)+1;}, gen:(k,pick)=>{
 let a,d;do{a=pick([1,2,3,4,5]);d=pick([3,4,5,6,8,10,12,15,20]);}while(d<=a*1.5);
 const r=d/a,N=Number.isInteger(r)?2*r-1:2*Math.floor(r)+1;
 return{p:{a,d},q:R`雙狹縫每一縫寬 $${a}\,\mu\mathrm m$，兩縫中心相距 $${d}\,\mu\mathrm m$。中央繞射亮紋（第一個繞射暗紋以內）有幾條干涉亮紋？`,
  o:O(UN,N,Number.isInteger(r)?[[2*r+1,`d/a = ${r} 是整數，第 ±${r} 級亮紋剛好落在繞射暗紋上，缺級不算。`],[r,"兩側都有，要算 2m + 1。"],[2*r,"還要加上中央亮紋，再扣掉缺級的。"],[r-1,"兩側都要算。"]]:[[2*Math.floor(r)-1,`d/a 不是整數，第 ±${Math.floor(r)} 級沒有缺級。`],[Math.floor(r),"兩側都有，要算 2m + 1。"],[2*Math.ceil(r)+1,`第 ${Math.ceil(r)} 級已經超出第一個繞射暗紋。`],[2*Math.floor(r),"別忘了中央亮紋。"]],0.02),
  w:[R`繞射第一暗紋 $a\sin\theta=\lambda$；干涉亮紋 $d\sin\theta=m\lambda$ ⇒ 包絡內 $|m|<\dfrac da=${num(r)}$（講義例 20、21）。`,Number.isInteger(r)?R`$m=\pm${r}$ 恰在繞射暗紋上缺級，所以 $m=0,\pm1,\ldots,\pm${r-1}$，共 $${N}$ 條。`:R`$m=0,\pm1,\ldots,\pm${Math.floor(r)}$，共 $${N}$ 條。`]}}},
{id:"c23_ray", card:"c23c6", name:"圓孔繞射與瑞利準則", ans:p=>p.a?p.s*p.D*1e-3/(1.22*p.l*1e-9)/1000:1.22*p.l*1e-9/(p.D*1e-3), gen:(k,pick)=>{
 const l=pick([500,550,600]),a=pick([0,1]),D=a?pick([2,3,4,5,6]):pick([2,5,10,50,100,320]),s=pick([1,1.2,1.4,1.5,2]),th=1.22*l*1e-9/(D*1e-3),L=s/th/1000;
 return{p:{l,a,D,s},q:a?R`汽車兩頭燈相距 $${s}\,\mathrm m$，人眼瞳孔直徑 $${D}\,\mathrm{mm}$，光的波長 $${l}\,\mathrm{nm}$。只考慮繞射，人眼最遠在多遠還能分辨兩盞燈？`:R`直徑 $${D}\,\mathrm{mm}$ 的圓形孔徑（如鏡頭），用 $${l}\,\mathrm{nm}$ 的光，瑞利準則下的最小可分辨角是多少？`,
  o:a?O(UKM,L,[[s*D*1e-3/(l*1e-9)/1000,"圓孔要乘 1.22。"],[s*D*1e-3/(2.44*l*1e-9)/1000,"瑞利準則是 1.22λ/d。"],[L*1000,"單位換算：m → km。"],[1.22*s*D*1e-3/(l*1e-9)/1000,"θ = 1.22λ/d，1.22 在分子。"]])
   :O(URAD,th,[[l*1e-9/(D*1e-3),"圓孔要乘 1.22。"],[2.44*l*1e-9/(D*1e-3),"那是中央亮斑的全角寬；可分辨角是 1.22λ/d。"],[1.22*l*1e-9/(D*1e-3/2),"d 是直徑，不是半徑。"],[1.22*l*1e-9/(D*1e-3)*180/PI,"答案用弧度。"]]),
  w:[R`瑞利準則：$\theta_R=1.22\dfrac{\lambda}{d}=${num(th)}\,\mathrm{rad}$（講義例 22、23）。`,a?R`$L=\dfrac{s}{\theta_R}=${num(L)}\,\mathrm{km}$。`:R`角距小於此值的兩點分辨不出。`]}}},
{id:"c23_grat", card:"c23c6", name:"光柵：亮紋角度與最高級數", ans:p=>p.a?Math.floor(p.d/p.l):R2D(Math.asin(p.m*p.l/p.d)), gen:(k,pick)=>{
 let N,l,m,d,a;do{N=pick([300,400,500,600,800,1000,1200]);l=pick([450,500,550,589,600,650]);m=pick([1,2,3]);d=1e6/N;a=pick([0,1]);}while(!a&&m*l/d>=0.95||a&&Math.floor(d/l)<1||a&&Math.abs(d/l-Math.round(d/l))<0.02);
 const v=a?Math.floor(d/l):R2D(Math.asin(m*l/d));
 return{p:{d,l,m,a},q:a?R`每毫米 $${N}$ 條刻線的光柵，用 $${l}\,\mathrm{nm}$ 的光垂直照射，最多可以看到第幾級亮紋？`:R`每毫米 $${N}$ 條刻線的光柵，用 $${l}\,\mathrm{nm}$ 的光垂直照射，第 $${m}$ 級亮紋的繞射角是多少？`,
  o:a?O(UX,v,[[v+1,"sin θ 不能超過 1，要無條件捨去。"],[2*v+1,"問的是最高級數，不是亮紋總數。"],[Math.floor(d/(2*l))||NaN,"光柵方程式 d sin θ = mλ，沒有 2。"],[v>1?v-1:NaN,"m ≤ d/λ，取不超過的最大整數。"]],0.01)
   :O(UD,v,[[R2D(Math.asin(l/d))*m,"sin θ 和 m 成正比，角度本身不是。"],[R2D(m*l/d),"大角度不能用 sin θ ≈ θ。"],[R2D(Math.asin(m*l/(2*d))),"光柵方程式 d sin θ = mλ，沒有 2。"],[R2D(Math.acos(m*l/d)),"繞射角從法線量起，用 sin。"]],0.04),
  w:[R`$d=\dfrac{1\,\mathrm{mm}}{${N}}=${num(d)}\,\mathrm{nm}$；$d\sin\theta=m\lambda$。`,a?R`$m\le\dfrac d\lambda=${num(d/l)}$，最高 $${v}$ 級。`:R`$\sin\theta=\dfrac{${m}\times${l}}{${num(d)}}$，$\theta=${num(v)}{}^\circ$。`]}}},
{id:"c23_res", card:"c23c6", name:"光柵的鑑別率", ans:p=>Math.ceil(p.l/(p.dl*p.m)), gen:(k,pick)=>{
 const [l,dl,nm]=pick([[589.3,0.59,"鈉雙線 589.00 / 589.59 nm"],[656.3,0.18,"兩條相距 0.18 nm 的譜線（約 656.3 nm）"],[500,0.1,"兩條相距 0.1 nm 的譜線（約 500 nm）"],[600,0.05,"兩條相距 0.05 nm 的譜線（約 600 nm）"],[550,0.5,"兩條相距 0.5 nm 的譜線（約 550 nm）"],[450,0.2,"兩條相距 0.2 nm 的譜線（約 450 nm）"],[700,0.35,"兩條相距 0.35 nm 的譜線（約 700 nm）"],[480,0.06,"兩條相距 0.06 nm 的譜線（約 480 nm）"]]),m=pick([1,2,3,4]),N=Math.ceil(l/(dl*m));
 return{p:{l,dl,m},q:R`要在第 $${m}$ 級光譜中分辨${nm}，光柵被照到的刻線至少要幾條？`,
  o:O(UN,N,[[Math.ceil(l/dl),"鑑別率 R = Nm，高級數所需的刻線較少。"],[Math.ceil(l*m/dl),"N = λ/(mΔλ)，m 在分母。"],[Math.ceil(dl*1e6/(l*m)),"R = λ/Δλ，比例倒過來了。"],[Math.ceil(l/(2*dl*m)),"R = λ/Δλ = Nm，沒有 2。"]]),
  w:[R`鑑別率 $\mathcal R=\dfrac{\lambda_{avg}}{\Delta\lambda}=Nm$（講義例 25）。`,R`$N\ge\dfrac{${l}}{${dl}\times${m}}=${num(l/(dl*m))}$，至少 $${N}$ 條。`]}}},
{id:"c23_brag", card:"c23c6", name:"X 光的布拉格繞射", ans:p=>p.a?2*p.d*Math.sin(D2R(p.t))/p.m:R2D(Math.asin(p.m*p.l/(2*p.d))), gen:(k,pick)=>{
 let d,l,m,t,a;do{d=pick([0.2,0.25,0.28,0.3,0.4]);l=pick([0.05,0.07,0.1,0.12,0.15]);m=pick([1,2]);t=pick([10,15,20,30]);a=pick([0,1]);}while(!a&&m*l/(2*d)>=0.95);
 const v=a?2*d*Math.sin(D2R(t))/m:R2D(Math.asin(m*l/(2*d)));
 return{p:{d,l,m,t,a},q:a?R`晶面間距 $${d}\,\mathrm{nm}$ 的晶體，X 光以和晶面夾 $${t}{}^\circ$ 的角度入射時出現第 $${m}$ 級強反射。X 光波長是多少？`:R`波長 $${l}\,\mathrm{nm}$ 的 X 光照射晶面間距 $${d}\,\mathrm{nm}$ 的晶體，第 $${m}$ 級強反射時 X 光和晶面的夾角是多少？`,
  o:a?O(UNM,v,[[d*Math.sin(D2R(t))/m,"布拉格條件是 2d sin θ，光程差來回兩倍。"],[2*d*Math.cos(D2R(t))/m,"θ 是和晶面的夾角，用 sin。"],[2*d*Math.sin(D2R(t))*m,"λ = 2d sin θ/m，m 在分母。"],[4*d*Math.sin(D2R(t))/m,"2d sin θ = mλ。"]])
   :O(UD,v,[[R2D(Math.asin(m*l/d)),"布拉格條件是 2d sin θ = mλ。"],[90-v,"θ 是和晶面的夾角，不是和法線的夾角。"],[R2D(m*l/(2*d)),"要取反正弦。"],[R2D(Math.asin(l/(2*d)))*m,"sin θ 和 m 成正比，角度本身不是。"]],0.04),
  w:[R`布拉格繞射：$2d\sin\theta=m\lambda$，$\theta$ 是和晶面的夾角。`,a?R`$\lambda=\dfrac{2\times${d}\sin${t}{}^\circ}{${m}}=${num(v)}\,\mathrm{nm}$。`:R`$\sin\theta=\dfrac{${m}\times${l}}{2\times${d}}$，$\theta=${num(v)}{}^\circ$。`]}}},
{id:"c23_k_int", card:"c23c2", name:"觀念：干涉", ans:()=>"a", gen:(k,pick)=>{
 const T=["光由折射率小的介質射向折射率大的介質反射時，會產生半波長的相位變化","雙狹縫實驗用波長較長的光，條紋間距變大","把雙狹縫實驗整個放進水中，條紋間距變小","雙狹縫其中一縫的光強度變弱時，暗紋不再完全黑暗","薄膜干涉中透射光與反射光的亮暗條件相反","邁克生干涉儀的鏡子移動 λ/2，條紋移動一條","雙狹縫干涉需要同調光源"];
 const F=[["光由折射率大的介質射向折射率小的介質反射時，會反相","由密到疏反射不反相，由疏到密才反相。"],["雙狹縫間距加大，條紋間距也變大","Δy = Lλ/d，d 變大條紋變密。"],["把雙狹縫實驗放進水中，條紋間距變大","水中波長變為 λ/n，條紋變密。"],["雙狹縫其中一縫的光變弱時，條紋位置會移動","強度不同只影響明暗對比，不改變位置。"],["薄膜干涉中透射光與反射光的亮暗條件相同","能量守恆：反射強時透射弱，條件相反。"],["邁克生干涉儀的鏡子移動 λ，條紋移動一條","光來回走，移動 λ/2 就改變一個波長的光程。"],["在一縫前加一片薄玻璃，條紋會往沒加玻璃的那側移","條紋往加薄片的那側移動（要用較短的幾何路徑補回光程）。"]];
 const a=pick(T),ds=three(pick,F);
 return{p:{},q:"下列關於光的干涉的敘述何者正確？",o:[[a,"a"],...ds.map((x,i)=>[x[0],"bcd"[i],x[1]])],w:[R`$\Delta y=\dfrac{L\lambda}{d}$；介質中 $\lambda\to\lambda/n$；疏→密反射反相（講義例 8、9）。`,R`邁克生：$2\Delta L=m\lambda$；透射與反射亮暗條件相反（講義例 10）。`]}}},
{id:"c23_k_dif", card:"c23c4", name:"觀念：繞射與光柵", ans:()=>"a", gen:(k,pick)=>{
 const T=["單狹縫的中央亮紋寬度是旁邊亮紋的 2 倍","狹縫越窄，中央亮紋越寬","望遠鏡的口徑越大，分辨率越好","光柵的刻線越多，亮紋越細越亮","光柵的鑑別率 R = Nm","夫朗和斐繞射中入射到狹縫的是平行光","雙縫的 d/a 為整數時，會出現缺級"];
 const F=[["單狹縫的所有亮紋寬度都相同","中央亮紋寬 2Lλ/a，是其他亮紋的 2 倍。"],["狹縫越窄，中央亮紋越窄","寬度 2Lλ/a，a 越小越寬。"],["望遠鏡的口徑越大，最小可分辨角越大","θ_R = 1.22λ/d，口徑大角度小、分辨率好。"],["用紫光比用紅光觀察，最小可分辨角較大","紫光波長短，θ_R 較小、分辨率較好。"],["光柵的刻線越多，亮紋間距越大","亮紋位置只由 d 決定；N 越多亮紋越細。"],["單狹縫的暗紋條件是 a sin θ = (m + ½)λ","單狹縫暗紋是 a sin θ = mλ。"],["單狹縫的第一個次極大強度約為中央的一半","次極大只有約 0.045 I₀。"]];
 const a=pick(T),ds=three(pick,F);
 return{p:{},q:"下列關於繞射的敘述何者正確？",o:[[a,"a"],...ds.map((x,i)=>[x[0],"bcd"[i],x[1]])],w:[R`單狹縫暗紋 $a\sin\theta=m\lambda$；中央亮紋寬 $2L\lambda/a$；次極大約 $0.045I_0$。`,R`$\theta_R=1.22\lambda/d$；光柵 $\mathcal R=Nm$；$d/a$ 整數會缺級（講義例 16、21、25）。`]}}},
]});
})();
