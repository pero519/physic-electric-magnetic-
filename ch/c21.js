/* Ch21 電磁波與物質之磁性（講義 p.693–720） */
(() => { const { R, num, add } = BANK;
const O = (D, v, c, t = 0.06) => { const o = [[D(v), v]]; for (const [x, w] of c) { if (o.length === 4) break; if (isFinite(x) && o.every(([, y]) => Math.abs(x - y) > t * Math.max(Math.abs(x), Math.abs(y)))) o.push([D(x), x, w]); } return o; };
const U = u => x => "$" + num(x) + (u ? "\\," + u : "") + "$";
const three = (pick, F) => { const ds = []; while (ds.length < 3) { const x = pick(F); if (!ds.includes(x)) ds.push(x); } return ds; };
const PI = Math.PI, sq = Math.sqrt, C = 3e8, E0 = 8.85e-12, M0 = 4 * PI * 1e-7, D2R = x => x * PI / 180;
const UA = U(R`\mathrm A`), UVS = U(R`\mathrm{V/s}`), UT = U(R`\mathrm T`), UE = U(R`\mathrm{V/m}`), UM = U(R`\mathrm m`), UW = U(R`\mathrm W`), UI = U(R`\mathrm{W/m^2}`), UN = U(R`\mathrm N`), UPA = U(R`\mathrm{Pa}`), UX = U(""), UJ = U(R`\mathrm J`), UK = U(R`\mathrm K`);
add({ id: "c21", sub: "wo", name: "Ch21 電磁波與物質之磁性", when: "波動光學", learned: true,
cards: [
  ["c21c1", "位移電流與馬克士威方程式", R`i_d=\varepsilon_0\dfrac{d\Phi_E}{dt}=C\dfrac{dV}{dt}`, [R`平行板電容器充電時，板間的位移電流等於導線上的傳導電流（講義例 1、2）。`, R`圓形極板半徑 $R$：板間半徑 $r$ 的圓圈包住 $i_d\dfrac{r^2}{R^2}$，$B=\dfrac{\mu_0 i r}{2\pi R^2}$（講義例 3）。`, R`$\oint\vec E\cdot d\vec A=\dfrac{q}{\varepsilon_0}$、$\oint\vec B\cdot d\vec A=0$、$\oint\vec E\cdot d\vec s=-\dfrac{d\Phi_B}{dt}$、$\oint\vec B\cdot d\vec s=\mu_0 i+\mu_0\varepsilon_0\dfrac{d\Phi_E}{dt}$。`, R`$\nabla\cdot\vec B=0$ 代表沒有磁單極；$\nabla\cdot\vec B\ne0$ 的場不可能存在（講義例 5、6）。`]],
  ["c21c2", "電磁波的性質", R`c=\dfrac{1}{\sqrt{\mu_0\varepsilon_0}},\qquad \dfrac EB=c,\qquad v=\dfrac cn`, [R`$\vec E$、$\vec B$、傳播方向互相垂直，同相；傳播方向 $\parallel\vec E\times\vec B$（講義例 10）。`, R`$E=E_m\sin(kx-\omega t)$：$\lambda=\dfrac{2\pi}{k}$、$f=\dfrac{\omega}{2\pi}$、$v=\dfrac{\omega}{k}$（講義例 12）。`, R`波長由長到短：無線電、微波、紅外線、可見光（400–700 nm）、紫外線、X 射線、γ 射線。`, R`$30\,\mathrm{MHz}$ → $\lambda=10\,\mathrm m$；$E=600\,\mathrm{V/m}$ → $B=2\times10^{-6}\,\mathrm T$（講義例 11、13）。`]],
  ["c21c3", "能量密度、坡印廷向量與強度", R`\vec S=\dfrac{1}{\mu_0}\vec E\times\vec B,\qquad I=\dfrac{E_m^2}{2\mu_0c}=\dfrac{cB_m^2}{2\mu_0}`, [R`$u_E=u_B$，總能量密度 $u=\varepsilon_0E^2=\dfrac{B^2}{\mu_0}$。`, R`點光源 $I=\dfrac{P}{4\pi r^2}$；雷射 $I=\dfrac{P}{\pi r^2}$（講義例 16–18）。`, R`載流導線表面 $S=\dfrac{EB}{\mu_0}=\dfrac{i^2R}{2\pi a\ell}$，指向導線內部（講義例 15）。`, R`太陽常數：$I=\dfrac{3.86\times10^{26}}{4\pi(1.5\times10^{11})^2}\approx1.4\times10^3\,\mathrm{W/m^2}$（講義例 19）。`]],
  ["c21c4", "輻射壓", R`p_r=\dfrac{I}{c}\ (\text{全吸收}),\qquad p_r=\dfrac{2I}{c}\ (\text{全反射})`, [R`力 $F=p_rA$；反射的動量變化是吸收的 2 倍（講義例 21）。`, R`太陽的輻射力和重力都 $\propto\dfrac1{r^2}$，比值和距離無關，只和顆粒大小有關（講義例 20）。`, R`顆粒越小，$\dfrac{F_{rad}}{F_g}\propto\dfrac1{r}$ 越大，小微粒會被吹離太陽。`]],
  ["c21c5", "偏振", R`I=\tfrac12 I_0\ (\text{非偏振光}),\qquad I=I_0\cos^2\theta\ (\text{馬呂斯})`, [R`非偏振光通過第一片偏振片後強度減半，偏振方向沿偏振軸。`, R`兩片夾 $30^\circ$：$\tfrac12\cos^230^\circ=\tfrac38$（講義例 22）。`, R`兩片正交透光為 0；中間插一片 $45^\circ$ 的偏振片反而透光 $\tfrac18 I_0$。`]],
  ["c21c6", "物質的磁性", R`\vec H=\dfrac{\vec B}{\mu_0}-\vec M,\quad \vec M=\chi\vec H,\quad \mu_m=\mu_0(1+\chi)`, [R`$k_m=\dfrac{B}{B_0}$：順磁 $k_m>1$（Al、Pt、Mn…），反磁 $k_m<1$（Bi、Cu、Ag、Au…），鐵磁 $k_m\gg1$（Fe、Co、Ni）。`, R`軌道磁矩 $\vec\mu=-\dfrac{e}{2m}\vec L$；自旋磁矩 $\vec\mu_s=-\dfrac{e}{m}\vec S$。`, R`居禮定律 $M=C\dfrac{B_0}{T}$：溫度越高越難磁化；超過居禮溫度（Fe 1043 K、Ni 631 K）鐵磁變順磁。`, R`磁滯：飽和、殘磁 $B_r$、矯頑力；硬磁材料矯頑力大，可做永久磁鐵。加熱、敲打會消磁（講義例 23）。`]],
],
templates: [
{id:"c21_id", card:"c21c1", name:"平行板電容器的位移電流", ans:p=>E0*p.A*1e-4/(p.d*1e-3)*p.r, gen:(k,pick)=>{
 const A=pick([1,2,5,10,20,50]),d=pick([0.1,0.2,0.5,1,2]),r=pick([1e3,5e3,1e4,5e4,1e5,1e6]),C0=E0*A*1e-4/(d*1e-3),i=C0*r;
 return{p:{A,d,r},q:R`平行板電容器極板面積 $${A}\,\mathrm{cm^2}$、間距 $${d}\,\mathrm{mm}$，板間電壓以 $${num(r)}\,\mathrm{V/s}$ 的速率增加。板間的位移電流是多少？`,
  o:O(UA,i,[[E0*A/(d*1e-3)*r,"面積要換成 m²（1 cm² = 10⁻⁴ m²）。"],[E0*A*1e-4/d*r,"間距要換成 m。"],[A*1e-4/(d*1e-3)*r,"位移電流要乘 ε₀。"],[E0*d*1e-3/(A*1e-4)*r,"C = ε₀A/d，面積在分子。"],[i*4*PI,"i_d = ε₀ dΦ_E/dt，沒有 4π。"]]),
  w:[R`$i_d=\varepsilon_0\dfrac{d\Phi_E}{dt}=\varepsilon_0A\dfrac{dE}{dt}=\dfrac{\varepsilon_0A}{d}\dfrac{dV}{dt}=C\dfrac{dV}{dt}$（講義例 1）。`,R`$C=${num(C0)}\,\mathrm F$，$i_d=${num(i)}\,\mathrm A$。`]}}},
{id:"c21_idC", card:"c21c1", name:"由充電電流求電壓變化率", ans:p=>p.i/(p.C*1e-6), gen:(k,pick)=>{
 const C0=pick([0.1,0.2,0.5,1,2,4.7,10]),i=pick([0.5,1,2,3,4,5]),r=i/(C0*1e-6);
 return{p:{C:C0,i},q:R`一個 $${C0}\,\mu\mathrm F$ 的平行板電容器，以 $${i}\,\mathrm A$ 的電流充電。板間電壓的變化率是多少？`,
  o:O(UVS,r,[[i*C0*1e-6,"dV/dt = i/C，是除不是乘。"],[i/C0,"μF 要換成 10⁻⁶ F。"],[i/(C0*1e-9),"μ 是 10⁻⁶，不是 10⁻⁹（那是 n）。"],[i/(C0*1e-3),"μ 是 10⁻⁶，不是 10⁻³。"]]),
  w:[R`板間位移電流 = 導線的傳導電流：$i=C\dfrac{dV}{dt}$（講義例 2）。`,R`$\dfrac{dV}{dt}=\dfrac{i}{C}=\dfrac{${i}}{${C0}\times10^{-6}}=${num(r)}\,\mathrm{V/s}$。`]}}},
{id:"c21_idr", card:"c21c1", name:"圓形極板間的感應磁場", ans:p=>p.a?p.i*(p.r/p.R)**2:M0*p.i*(p.r/100)/(2*PI*(p.R/100)**2), gen:(k,pick)=>{
 let R0,r;do{R0=pick([2,3,4,5,6,10]);r=pick([0.5,1,1.5,2,3,4,5]);}while(r>=R0);
 const i=pick([0.5,1,2,3,5]),a=pick([0,1]),id=i*(r/R0)**2,B=M0*i*(r/100)/(2*PI*(R0/100)**2);
 return{p:{R:R0,r,i,a},q:a?R`半徑 $${R0}\,\mathrm{cm}$ 的圓形平行板電容器，以 $${i}\,\mathrm A$ 的電流充電。板間以中心軸為圓心、半徑 $${r}\,\mathrm{cm}$ 的圓所包圍的位移電流是多少？`:R`半徑 $${R0}\,\mathrm{cm}$ 的圓形平行板電容器，以 $${i}\,\mathrm A$ 的電流充電。板間距中心軸 $${r}\,\mathrm{cm}$ 處的磁場是多少？`,
  o:a?O(UA,id,[[i,"位移電流均勻分布在整個極板面積，只有一部分被包住。"],[i*r/R0,"包住的比例是面積比 (r/R)²。"],[i*(R0/r)**2,"比例倒過來了，包住的電流不會超過 i。"],[i*(1-(r/R0)**2),"那是圓外的部分。"]])
   :O(UT,B,[[M0*i/(2*PI*r/100),"那是長直導線的磁場；板間只包到部分位移電流。"],[M0*i*(r/100)**2/(2*PI*(R0/100)**3),"包住的電流是 i r²/R²，再除以周長 2πr。"],[M0*i*(r/100)/(PI*(R0/100)**2),"安培定律：B·2πr = μ₀ i r²/R²，分母有 2π。"],[M0*i*r/(2*PI*R0**2),"長度要換成 m。"]]),
  w:[R`位移電流均勻分布：半徑 $r$ 內 $i_d=i\dfrac{r^2}{R^2}$${a?"":R`；安培—馬克士威定律 $B\cdot2\pi r=\mu_0 i\dfrac{r^2}{R^2}$`}（講義例 3）。`,a?R`$i_d=${i}\cdot\left(\dfrac{${r}}{${R0}}\right)^2=${num(id)}\,\mathrm A$。`:R`$B=\dfrac{\mu_0 i r}{2\pi R^2}=${num(B)}\,\mathrm T$。`]}}},
{id:"c21_EB", card:"c21c2", name:"電磁波的電場與磁場振幅", ans:p=>p.a?p.x/C:p.x*C, gen:(k,pick)=>{
 const a=pick([0,1]),x=a?pick([30,60,100,150,300,450,600,750,900,1200,1500]):pick([0.2,0.5,0.8,1,1.5,2,2.12,2.5,3,4,5,8])*1e-6,v=a?x/C:x*C;
 return{p:{a,x},q:a?R`一電磁波的電場振幅為 $${x}\,\mathrm{V/m}$，在真空中傳播，磁場振幅是多少？`:R`一電磁波的磁場振幅為 $${num(x)}\,\mathrm T$，在真空中傳播，電場振幅是多少？`,
  o:a?O(UT,v,[[x*C,"B = E/c，是除不是乘。"],[x/sq(C),"E/B = c，不用開根號。"],[x*M0,"E/B = c，不是 μ₀。"],[x/C/C,"只要除一次 c。"]])
   :O(UE,v,[[x/C,"E = cB，是乘不是除。"],[x*C/M0*1e-6,"E = cB，不用除 μ₀。"],[x*C*C,"只要乘一次 c。"],[x/M0,"E/B = c，不是 1/μ₀。"]]),
  w:[R`電磁波 $E=cB$，$c=3\times10^8\,\mathrm{m/s}$（講義例 9）。`,a?R`$B=\dfrac{E}{c}=${num(v)}\,\mathrm T$。`:R`$E=cB=${num(v)}\,\mathrm{V/m}$。`]}}},
{id:"c21_wv", card:"c21c2", name:"由電場方程式求電磁波參數", ans:p=>[2*PI/p.k,p.w/(2*PI),p.w/p.k][p.a], gen:(k,pick)=>{
 const kk=pick([0.5,1,2,3,4,5]),n=pick([1,1.2,1.5,2,2.5,3]),a=pick([0,1,2]),E=pick([300,500,600]);
 const ww=kk*C/n,v=[2*PI/kk,ww/(2*PI),ww/kk][a],D=[UM,U(R`\mathrm{Hz}`),U(R`\mathrm{m/s}`)][a],nm=["波長","頻率","傳播速率"][a];
 const c=[[[1/kk,"λ = 2π/k。"],[PI/kk,"λ = 2π/k，不是 π/k。"],[2*PI*kk,"比例倒過來了。"],[C/ww,"λ = 2π/k，或 c/f，f 要先除 2π。"]],
  [[ww,"ω 是角頻率，f = ω/2π。"],[ww/PI,"少了 2。"],[2*PI/ww,"那是週期。"],[ww/kk,"那是波速。"]],
  [[C,"在介質中波速是 ω/k，不一定是 c。"],[kk/ww,"v = ω/k。"],[ww*kk,"v = ω/k，是除不是乘。"],[ww/(2*PI*kk),"ω/k 已經是波速。"]]][a];
 return{p:{k:kk,w:ww,a},q:R`在某介質中傳播的電磁波，電場為 $\vec E=${E}\sin(${kk===1?"":kk}x+${num(ww)}t)\,\hat k\ \mathrm{V/m}$（SI 制）。此波的${nm}是多少？`,
  o:O(D,v,c),w:[R`對照 $E_m\sin(kx+\omega t)$：$k=${kk}\,\mathrm{rad/m}$、$\omega=${num(ww)}\,\mathrm{rad/s}$，$kx+\omega t$ 往 $-x$ 方向傳播（講義例 12）。`,[R`$\lambda=\dfrac{2\pi}{k}=${num(v)}\,\mathrm m$。`,R`$f=\dfrac{\omega}{2\pi}=${num(v)}\,\mathrm{Hz}$。`,R`$v=\dfrac{\omega}{k}=${num(v)}\,\mathrm{m/s}$（$<c$，折射率 $${num(C/v)}$）。`][a]]}}},
{id:"c21_lam", card:"c21c2", name:"電磁波的頻率與波長", ans:p=>p.a?C/(p.l):C/(p.f*1e6), gen:(k,pick)=>{
 const a=pick([0,1]),f=pick([0.6,1,3,10,15,30,60,88,100,300,900,2400]),l=pick([400e-9,500e-9,600e-9,700e-9,1e-6,0.03,0.12,0.5,1,10,300]),v=a?C/l:C/(f*1e6);
 return{p:{a,f,l},q:a?R`一電磁波在真空中的波長是 $${num(l)}\,\mathrm m$，其頻率是多少？`:R`頻率 $${f}\,\mathrm{MHz}$ 的電磁波在真空中的波長是多少？`,
  o:a?O(U(R`\mathrm{Hz}`),v,[[l*C,"f = c/λ，是除不是乘。"],[C/l/(2*PI),"c = fλ，沒有 2π。"],[l/C,"f = c/λ，比例倒過來了。"],[C/l*1e-6,"單位已經是 Hz，不用再換。"]])
   :O(UM,v,[[C/f,"MHz 要換成 10⁶ Hz。"],[f*1e6/C,"λ = c/f，比例倒過來了。"],[C/(f*1e6)/(2*PI),"c = fλ，沒有 2π。"],[C/(f*1e3),"M 是 10⁶，不是 10³。"]]),
  w:[R`$c=f\lambda$，$c=3\times10^8\,\mathrm{m/s}$（講義例 13）。`,a?R`$f=\dfrac{c}{\lambda}=${num(v)}\,\mathrm{Hz}$。`:R`$\lambda=\dfrac{c}{f}=\dfrac{3\times10^8}{${f}\times10^6}=${num(v)}\,\mathrm m$。`]}}},
{id:"c21_I", card:"c21c3", name:"點光源的電場與磁場振幅", ans:p=>p.a?sq(2*M0*C*p.P/(4*PI*p.r*p.r))/C:sq(2*M0*C*p.P/(4*PI*p.r*p.r)), gen:(k,pick)=>{
 const P=pick([1,10,60,100,1000,1e4,1e5]),r=pick([0.5,1,2,5,10,100,1e3,1e4]),a=pick([0,1]),I=P/(4*PI*r*r),Em=sq(2*M0*C*I),v=a?Em/C:Em;
 return{p:{P,r,a},q:R`功率 $${num(P)}\,\mathrm W$ 的點光源向四面八方均勻發射電磁波。距離 $${num(r)}\,\mathrm m$ 處，電磁波的${a?"磁場":"電場"}振幅是多少？`,
  o:a?O(UT,v,[[sq(M0*C*I)/C,"I = E_m²/(2μ₀c)，振幅要乘 √2。"],[sq(2*M0*C*P/(4*PI*r))/C,"I = P/(4πr²)，r 要平方。"],[sq(2*M0*I/C),"B_m = E_m/c；I = cB_m²/(2μ₀)，c 在分子。"],[sq(2*M0*C*I),"那是電場振幅，B = E/c。"]])
   :O(UE,v,[[sq(M0*C*I),"I = E_m²/(2μ₀c)，那是 E_rms；振幅要乘 √2。"],[sq(2*M0*C*P/(4*PI*r)),"I = P/(4πr²)，r 要平方。"],[2*M0*C*I,"要開根號。"],[sq(2*M0*C*P/(PI*r*r)),"點光源向球面發散，面積 4πr²。"]]),
  w:[R`$I=\dfrac{P}{4\pi r^2}=${num(I)}\,\mathrm{W/m^2}$，$I=\dfrac{E_m^2}{2\mu_0c}$（講義例 16、17）。`,R`$E_m=\sqrt{2\mu_0cI}=${num(Em)}\,\mathrm{V/m}$${a?R`，$B_m=\dfrac{E_m}{c}=${num(v)}\,\mathrm T$`:""}。`]}}},
{id:"c21_las", card:"c21c3", name:"雷射光束的功率與強度", ans:p=>p.E*p.E/(2*M0*C)*PI*(p.d/2*1e-3)**2, gen:(k,pick)=>{
 const d=pick([0.5,1,2,3,4]),E=pick([0.1,0.2,0.5,0.7,1,2])*1e6,I=E*E/(2*M0*C),P=I*PI*(d/2*1e-3)**2;
 return{p:{d,E},q:R`一道雷射光束的直徑為 $${d}\,\mathrm{mm}$，電場振幅為 $${num(E)}\,\mathrm{V/m}$。光束的功率是多少？`,
  o:O(UW,P,[[E*E/(M0*C)*PI*(d/2*1e-3)**2,"平均強度 I = E_m²/(2μ₀c)，有 ½。"],[I*PI*(d*1e-3)**2,"面積用半徑 d/2。"],[I*4*PI*(d/2*1e-3)**2,"光束截面是圓 πr²，不是球面。"],[E/(2*M0*C)*PI*(d/2*1e-3)**2,"強度和 E_m² 成正比。"]]),
  w:[R`$I=\dfrac{E_m^2}{2\mu_0c}=${num(I)}\,\mathrm{W/m^2}$（講義例 18）。`,R`$P=I\cdot\pi r^2=${num(I)}\cdot\pi(${num(d/2*1e-3)})^2=${num(P)}\,\mathrm W$。`]}}},
{id:"c21_prad", card:"c21c4", name:"輻射壓與輻射力", ans:p=>(p.rf?2:1)*p.I*p.A/C, gen:(k,pick)=>{
 const I=pick([500,1000,1365,1400,2000]),A=pick([1,10,50,100,160,1000]),rf=pick([0,1]),F=(rf?2:1)*I*A/C;
 return{p:{I,A,rf},q:R`強度 $${I}\,\mathrm{W/m^2}$ 的光垂直照射在面積 $${A}\,\mathrm{m^2}$ 的${rf?"完全反射":"完全吸收"}表面上。光對表面的作用力是多少？`,
  o:O(UN,F,rf?[[I*A/C,"完全反射時動量變化加倍，p_r = 2I/c。"],[2*I*A/C/C,"p_r = 2I/c，只除一次 c。"],[2*I*A*C,"p_r = 2I/c，是除以 c。"],[4*I*A/C,"反射只是吸收的 2 倍。"]]:[[2*I*A/C,"完全吸收是 I/c；2I/c 是反射。"],[I*A/C/C,"p_r = I/c，只除一次 c。"],[I*A*C,"p_r = I/c，是除以 c。"],[I*A/(2*C),"完全吸收是 I/c，沒有 ½。"]]),
  w:[R`輻射壓 $p_r=\dfrac{I}{c}$（吸收）或 $\dfrac{2I}{c}$（反射）；$F=p_rA$（講義例 21）。`,R`$F=\dfrac{${rf?2:1}\cdot${I}\cdot${A}}{3\times10^8}=${num(F)}\,\mathrm N$。`]}}},
{id:"c21_ratio", card:"c21c4", name:"太陽輻射力與重力的比值", ans:p=>{const r=p.r*1e-6,m=p.rho*1000*4/3*PI*r**3,S=1365,d=1.5e11;return S*PI*r*r/C/(6.67e-11*2e30*m/(d*d));}, gen:(k,pick)=>{
 const rho=pick([1,2,3,5,8]),r0=pick([0.1,0.5,1,2,10,100,1000,2000]),r=r0*1e-6,m=rho*1000*4/3*PI*r**3,d=1.5e11,Fr=1365*PI*r*r/C,Fg=6.67e-11*2e30*m/(d*d),x=Fr/Fg;
 return{p:{rho,r:r0},q:R`地球附近的太陽光強度為 $1365\,\mathrm{W/m^2}$，地日距離 $1.5\times10^{11}\,\mathrm m$，太陽質量 $2\times10^{30}\,\mathrm{kg}$。一顆密度 $${rho}\,\mathrm{g/cm^3}$、半徑 $${r0}\,\mu\mathrm m$ 的球形塵粒完全吸收陽光，它受到的輻射力與太陽重力的比值是多少？（$G=6.67\times10^{-11}$）`,
  o:O(UX,x,[[2*x,"完全吸收是 I/c，反射才是 2I/c。"],[x/4,"受光面積是截面 πr²，不是表面積 4πr²。"],[x*1000,"密度要換成 kg/m³（1 g/cm³ = 1000 kg/m³）。"],[x/1000,"密度 g/cm³ → kg/m³ 是乘 1000，不是除。"],[x*4/3,"體積是 (4/3)πr³。"]]),
  w:[R`$F_{rad}=\dfrac{I}{c}\pi r^2=${num(Fr)}\,\mathrm N$；$m=\rho\cdot\tfrac43\pi r^3$，$F_g=\dfrac{GMm}{d^2}=${num(Fg)}\,\mathrm N$（講義例 20）。`,R`比值 $=${num(x)}$；$\propto\dfrac1{\rho r}$，越小的塵粒越容易被推走。`]}}},
{id:"c21_pol", card:"c21c5", name:"偏振片的透射強度", ans:p=>{let I=0.5;for(let i=1;i<p.t.length;i++)I*=Math.cos(D2R(p.t[i]-p.t[i-1]))**2;return I*p.I;}, gen:(k,pick)=>{
 const n=pick([2,3,3]),I0=pick([8,16,32,100,200]);let t;
 do{t=[0];for(let i=1;i<n;i++)t.push(t[i-1]+pick([15,30,45,60]));}while(t[n-1]>=90&&n===2&&false||t[n-1]>90);
 let I=0.5;for(let i=1;i<n;i++)I*=Math.cos(D2R(t[i]-t[i-1]))**2;const v=I*I0;
 const desc=t.slice(1).map((x,i)=>`第 ${i+2} 片的偏振軸與第 1 片夾 $${x}{}^\\circ$`).join("，");
 let Jn=1;for(let i=1;i<n;i++)Jn*=Math.cos(D2R(t[i]-t[i-1]))**2;
 return{p:{t,I:I0},q:R`強度 $${I0}\,\mathrm{W/m^2}$ 的非偏振光依序通過 $${n}$ 片偏振片，${desc}。最後透射的強度是多少？`,
  o:O(UI,v,[[Jn*I0,"非偏振光通過第一片後強度先減半。"],[t[n-1]===90?NaN:0.5*I0*Math.cos(D2R(t[n-1]))**2,"每一片都要用和前一片的夾角連乘，不能只看第一片和最後一片。"],[0.5*I0*t.slice(1).reduce((s,x,i)=>s*Math.cos(D2R(x-t[i])),1),"馬呂斯定律是 cos²θ（強度），不是 cos θ。"],[0.5*I0,"後面每一片還要乘 cos²θ。"],[0.25*I0*Jn,"只有第一片（非偏振光）才減半。"]]),
  w:[R`非偏振光通過第一片：$\tfrac12I_0$；之後每片乘 $\cos^2(\text{與前一片夾角})$（講義例 22）。`,R`$I=${I0}\cdot\tfrac12${t.slice(1).map((x,i)=>R`\cos^2${x-t[i]}{}^\circ`).join("")}=${num(v)}\,\mathrm{W/m^2}$。`]}}},
{id:"c21_pw", card:"c21c3", name:"載流導線表面的坡印廷向量", ans:p=>p.i*p.i*p.R/(2*PI*p.a*1e-3*p.L), gen:(k,pick)=>{
 const i=pick([1,2,5,10,20]),R0=pick([0.1,0.5,1,2,5]),a=pick([0.5,1,2]),L=pick([1,2,5,10]),S=i*i*R0/(2*PI*a*1e-3*L);
 return{p:{i,R:R0,a,L},q:R`一條長 $${L}\,\mathrm m$、半徑 $${a}\,\mathrm{mm}$、電阻 $${R0}\,\Omega$ 的導線通有 $${i}\,\mathrm A$ 的穩定電流。導線表面坡印廷向量的大小是多少？`,
  o:O(UI,S,[[i*R0/(2*PI*a*1e-3*L),"功率是 i²R。"],[i*i*R0/(PI*(a*1e-3)**2*L),"能量從側面流入，面積是側面積 2πaL。"],[i*i*R0/(2*PI*a*L),"半徑要換成 m。"],[i*i*R0/(4*PI*a*1e-3*L),"側面積是 2πaL。"]]),
  w:[R`$E=\dfrac{iR}{L}$、$B=\dfrac{\mu_0i}{2\pi a}$，$S=\dfrac{EB}{\mu_0}=\dfrac{i^2R}{2\pi aL}$，方向指向導線內部（講義例 15）。`,R`$S=${num(S)}\,\mathrm{W/m^2}$；乘上側面積就是焦耳熱 $i^2R$。`]}}},
{id:"c21_cur", card:"c21c6", name:"居禮定律：磁化量隨溫度與外場變化", ans:p=>p.M*(p.B2/p.B1)*(p.T1/p.T2), gen:(k,pick)=>{
 let T1,T2,B1,B2;do{T1=pick([100,200,300,400]);T2=pick([50,100,150,300,600]);B1=pick([0.5,1,2]);B2=pick([0.5,1,2,3]);}while(T1===T2&&B1===B2);
 const M=pick([2,4,6,8,10]),x=M*(B2/B1)*(T1/T2);
 return{p:{M,T1,T2,B1,B2},q:R`一順磁樣品在 $${T1}\,\mathrm K$、外加磁場 $${B1}\,\mathrm T$ 時磁化量為 $${M}\,\mathrm{A/m}$。若改在 $${T2}\,\mathrm K$、外加磁場 $${B2}\,\mathrm T$（均遠離飽和），磁化量是多少？`,
  o:O(U(R`\mathrm{A/m}`),x,[[M*(B2/B1)*(T2/T1),"居禮定律 M = C B₀/T，溫度越高磁化越小。"],[M*(B1/B2)*(T1/T2),"M 和外加磁場成正比。"],[M*(T1/T2),"外加磁場改變也會影響 M。"],[M*(B2/B1)*(T1/T2)**2,"M ∝ 1/T，不是 1/T²。"],[M*(B2/B1),"溫度改變也會影響 M。"]]),
  w:[R`居禮定律 $M=C\dfrac{B_0}{T}$（$B_0/T$ 不太大時成立）。`,R`$M_2=${M}\cdot\dfrac{${B2}}{${B1}}\cdot\dfrac{${T1}}{${T2}}=${num(x)}\,\mathrm{A/m}$。`]}}},
{id:"c21_k_max", card:"c21c1", name:"觀念：馬克士威方程式與電磁波", ans:()=>"a", gen:(k,pick)=>{
 const T=["∮B·dA = 0 表示自然界沒有磁單極","變化的電場會產生磁場","電磁波的電場、磁場和傳播方向互相垂直","電磁波的傳播方向與 E × B 同向","電磁波在真空中的速率 c = 1/√(μ₀ε₀)，和頻率無關","紫外線的波長比紅外線短","充電中電容器板間的位移電流等於導線上的電流"];
 const F=[["電磁波的電場與磁場相位差 90°","E 和 B 同相，同時達到最大。"],["∇·B = a（a 為非零常數）的磁場可以存在","∇·B 必須為 0，否則代表有磁單極。"],["位移電流是電荷穿過電容器板間的流動","板間沒有電荷流動，位移電流來自變化的電場。"],["電磁波需要介質才能傳播","電磁波可以在真空中傳播。"],["頻率越高的電磁波在真空中跑得越快","真空中所有電磁波的速率都是 c。"],["X 射線的波長比可見光長","X 射線波長比可見光短得多。"],["電磁波中電場的能量密度大於磁場的能量密度","u_E = u_B，各佔一半。"]];
 const a=pick(T),ds=three(pick,F);
 return{p:{},q:"下列關於馬克士威方程式與電磁波的敘述何者正確？",o:[[a,"a"],...ds.map((x,i)=>[x[0],"bcd"[i],x[1]])],w:[R`$\oint\vec B\cdot d\vec A=0$；$\oint\vec B\cdot d\vec s=\mu_0i+\mu_0\varepsilon_0\dfrac{d\Phi_E}{dt}$（講義例 5、6）。`,R`$E=cB$、同相、$\vec S\parallel\vec E\times\vec B$；$u_E=u_B$。`]}}},
{id:"c21_k_mag", card:"c21c6", name:"觀念：物質的磁性", ans:()=>"a", gen:(k,pick)=>{
 const T=["銅、銀、金、鉍是反磁性物質","鋁、鉑是順磁性物質","鐵、鈷、鎳在居禮溫度以上會變成順磁性","順磁物質的磁化率 χ > 0","反磁物質放在外加磁場中，內部磁場比外加磁場略小","硬磁材料的矯頑力大，適合做永久磁鐵","把磁鐵加熱或用力敲打，會使磁性減弱"];
 const F=[["銅是順磁性物質","銅是反磁性物質（k_m < 1）。"],["溫度越高，順磁物質越容易被磁化","居禮定律 M = C B₀/T，溫度越高越難磁化。"],["反磁物質的磁化率 χ > 0","反磁物質 χ < 0。"],["把一根磁鐵折成兩半，會得到單獨的 N 極和 S 極","斷開後每一段都各有 N、S 極。"],["軟磁材料的矯頑力大，適合做永久磁鐵","硬磁材料矯頑力大才適合做永久磁鐵。"],["電子的自旋磁矩與自旋角動量方向相同","電子帶負電，μ_s = −(e/m)S，方向相反。"],["鐵在任何溫度下都是鐵磁性","超過居禮溫度（1043 K）鐵變成順磁性。"]];
 const a=pick(T),ds=three(pick,F);
 return{p:{},q:"下列關於物質磁性的敘述何者正確？",o:[[a,"a"],...ds.map((x,i)=>[x[0],"bcd"[i],x[1]])],w:[R`順磁 $\chi>0$、反磁 $\chi<0$、鐵磁 $k_m\gg1$；居禮定律 $M=CB_0/T$。`,R`加熱、敲打會打亂磁區而消磁；磁鐵斷開仍各有兩極（講義例 23）。`]}}},
]});
})();
