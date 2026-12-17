/* Ch19 電磁感應（講義 19-1、19-2，p639–673）。μ₀=4π×10⁻⁷ */
(() => { const { R, num, mul, add } = BANK;
const MU = 4 * Math.PI * 1e-7, PI = Math.PI;
add({ id: "c19", sub: "em", name: "Ch19 電磁感應", when: "電磁學", learned: true,
cards: [
  ["c19c1", "法拉第定律與冷次定律", R`\varepsilon=-N\dfrac{d\Phi_B}{dt},\qquad \Phi_B=\int\vec B\cdot d\vec A`, ["感應電流產生的磁場，抵抗的是磁通量的「變化」，不一定和原磁場反向。", "磁鐵靠近線圈會被排斥、遠離會被吸引（台聯大）。", "只看相對運動：磁鐵動或線圈動，結果一樣。"]],
  ["c19c2", "動生電動勢", R`\varepsilon=\int(\vec v\times\vec B)\cdot d\vec\ell,\quad \varepsilon=BLv,\quad \varepsilon_{\text{轉}}=\tfrac12B\ell^2\omega`, [R`軌道上的棒：$i=\dfrac{BLv}{R}$，等速需要外力 $F=\dfrac{B^2L^2v}{R}$，$P_F=P_R$（台大）。`, R`轉動棒各點速度不同，平均速度是 $\omega\ell/2$（成功）。`]],
  ["c19c3", "感生電場", R`\oint\vec E\cdot d\vec\ell=-\int\dfrac{\partial\vec B}{\partial t}\cdot d\vec A`, [R`圓形磁場區（半徑 $R$）內：$E=\dfrac r2\left|\dfrac{dB}{dt}\right|$；外：$E=\dfrac{R^2}{2r}\left|\dfrac{dB}{dt}\right|$。`, "感應電場是非保守場，電力線封閉，不能定義電位（逢甲）。"]],
  ["c19c4", "自感與互感", R`\varepsilon_L=-L\dfrac{dI}{dt},\quad L=\dfrac{N\Phi_B}{I},\quad L_{\text{螺線管}}=\dfrac{\mu_0N^2A}{\ell}`, [R`$N\Phi_B$ 是磁通鏈數；每一匝的磁通量要再除以 $N$（台聯大）。`, R`互感 $\varepsilon_2=-M\dfrac{di_1}{dt}$，$M_{12}=M_{21}$；單位 $\mathrm{H=V\cdot s/A}$。`, "電感只和幾何形狀、匝數、磁介質有關。"]],
  ["c19c5", "RL 電路", R`I=\dfrac{\varepsilon}{R}\left(1-e^{-t/\tau_L}\right),\qquad \tau_L=\dfrac LR`, [R`接通瞬間電感像斷路（$I=0$、$V_L=\varepsilon$）；很久以後像短路（$V_L=0$）。和電容正好相反。`, "R 大，最後電流小；L 大，變化慢（台大）。"]],
  ["c19c6", "磁能與磁能密度", R`U_B=\tfrac12LI^2,\qquad u_B=\dfrac{B^2}{2\mu_0}`, [R`螺線管：$u_B=\tfrac12\mu_0n^2i^2$（中山）。`, R`總能量 = 能量密度 × 體積，$\mu_0=4\pi\times10^{-7}$。`]],
  ["c19c7", "LC 振盪", R`\omega_0=\dfrac1{\sqrt{LC}},\quad f=\dfrac1{2\pi\sqrt{LC}},\quad \dfrac{q^2}{2C}+\dfrac12Li^2=\dfrac{q_{max}^2}{2C}=\dfrac12LI_{max}^2`, [R`類比：$x\leftrightarrow Q$、$v\leftrightarrow I$、$m\leftrightarrow L$、$k\leftrightarrow 1/C$、$F\leftrightarrow V$、阻尼 $b\leftrightarrow R$（台聯大）。`, R`RLC：$q=q_{max}e^{-Rt/2L}\cos(\omega't+\phi)$，$\omega'=\sqrt{\omega_0^2-(R/2L)^2}$。`]],
],
templates: [
{id:"c19_far", card:"c19c1", name:"磁場變化產生的電動勢", ans:p=>p.N*(p.s/100)**2*Math.abs(p.b1-p.b2)/10/(p.dt/1000), sane:p=>p.b1!==p.b2, gen:(k,pick)=>{const s=k(2,6)*5,N=pick([1,5,10,20,50,100]),b1=k(1,20);let b2=k(0,20);if(b2===b1)b2=(b1+7)%21;const dt=pick([10,20,25,40,50,63,80,100,200]),dB=Math.abs(b1-b2)/10,A=(s/100)**2,eps=N*A*dB/(dt/1000);return{p:{s,N,b1,b2,dt},
 q:R`邊長 $${s}\,\mathrm{cm}$ 的正方形線圈共 $${N}$ 匝，垂直穿過線圈的均勻磁場在 $${dt}\,\mathrm{ms}$ 內從 $${b1/10}\,\mathrm T$ 均勻變成 $${b2/10}\,\mathrm T$。平均感應電動勢多大？`,
 o:[[R`$${num(eps)}\,\mathrm V$`,eps],[R`$${num(N*A*(b2/10)/(dt/1000))}\,\mathrm V$`,N*A*(b2/10)/(dt/1000),"用了最後的磁場，而不是磁場的變化量。"],[R`$${num(eps/1000)}\,\mathrm V$`,eps/1000,"ms 沒有換成 s。"],[R`$${num(eps*1e4)}\,\mathrm V$`,eps*1e4,"cm² 沒有換成 m²。"]],
 w:[R`$A=(${s}\times10^{-2})^2=${num(A)}\,\mathrm{m^2}$，$|\Delta B|=${num(dB)}\,\mathrm T$。`,R`$|\varepsilon|=N\dfrac{A|\Delta B|}{\Delta t}=${N}\times\dfrac{${num(A)}\times${num(dB)}}{${dt}\times10^{-3}}$。`,R`$|\varepsilon|=${num(eps)}\,\mathrm V$（中興後醫例 3）。`]}}},
{id:"c19_Bt", card:"c19c1", name:"B 隨時間變化：先微分", ans:p=>p.N*Math.PI*p.r**2*(p.a/10+2*p.b/100*p.t), gen:(k,pick)=>{const N=pick([1,10,20,30,50]),r=pick([0.1,0.2,0.5,1]),a=k(1,9),b=k(1,9),t=k(1,10),A=PI*r*r,ra=a/10,rb=b/100,eps=N*A*(ra+2*rb*t);return{p:{N,r,a,b,t},
 q:R`半徑 $${r}\,\mathrm m$ 的圓形線圈 $${N}$ 匝，垂直的磁場 $B=${ra}t+${rb}t^2\,(\mathrm T)$。$t=${t}\,\mathrm s$ 時感應電動勢多大？`,
 o:[[R`$${num(eps)}\,\mathrm V$`,eps],[R`$${num(N*A*(ra+rb*t))}\,\mathrm V$`,N*A*(ra+rb*t),"t² 微分時忘了乘 2。"],[R`$${num(N*A*(ra*t+rb*t*t))}\,\mathrm V$`,N*A*(ra*t+rb*t*t),"沒有微分，算到的是磁通量，不是電動勢。"],[R`$${num(A*(ra+2*rb*t))}\,\mathrm V$`,A*(ra+2*rb*t),"忘了乘匝數 N。"]],
 w:[R`$\dfrac{dB}{dt}=${ra}+2\times${rb}t$，$t=${t}$ 時 $=${num(ra+2*rb*t)}\,\mathrm{T/s}$。`,R`$|\varepsilon|=N\pi r^2\dfrac{dB}{dt}=${N}\times\pi\times${r}^2\times${num(ra+2*rb*t)}$。`,R`$|\varepsilon|=${num(eps)}\,\mathrm V$（高醫例 2）。`]}}},
{id:"c19_rod", card:"c19c2", name:"軌道上等速移動的棒需要的外力", ans:p=>(p.B*p.L)**2*p.v/p.R, gen:(k,pick)=>{const B=pick([0.2,0.3,0.4,0.5,0.6,0.8,1.2,1.5,2]),L=pick([0.2,0.3,0.4,0.5,0.6,0.8]),v=k(2,10),Rr=k(1,20),i=B*L*v/Rr,F=i*L*B;return{p:{B,L,v,R:Rr},
 q:R`$B=${B}\,\mathrm T$ 的均勻磁場垂直於導軌平面，長 $${L}\,\mathrm m$ 的金屬棒以 $${v}\,\mathrm{m/s}$ 在導軌上等速滑動，迴路電阻 $${Rr}\,\Omega$。維持等速需要多大的外力？`,
 o:[[R`$${num(F)}\,\mathrm N$`,F],[R`$${num(i)}\,\mathrm N$`,i,"算到電流就停了，還要乘 LB 才是磁力。"],[R`$${num(F*v)}\,\mathrm N$`,F*v,"算到的是功率 B²L²v²/R，不是力。"],[R`$${num(F/B)}\,\mathrm N$`,F/B,"磁力 F = iLB 少乘了一次 B。"]],
 w:[R`$\varepsilon=BLv=${B}\times${L}\times${v}=${num(B*L*v)}\,\mathrm V$，$i=\dfrac{\varepsilon}{R}=${num(i)}\,\mathrm A$。`,R`磁力 $F_B=iLB=\dfrac{B^2L^2v}{R}$，方向和運動相反（冷次）。`,R`等速：$F=F_B=${num(F)}\,\mathrm N$（台大例 7）。`]}}},
{id:"c19_rot", card:"c19c2", name:"轉動金屬棒的電動勢", ans:p=>0.5*p.B*p.L**2*2*Math.PI*p.f, gen:(k,pick)=>{const B=pick([0.1,0.2,0.3,0.4,0.5,0.6,0.8]),L=pick([0.2,0.3,0.4,0.5,0.8,1.2,1.5]),f=k(2,10),w=2*PI*f,e=0.5*B*L*L*w;return{p:{B,L,f},
 q:R`長 $${L}\,\mathrm m$ 的金屬棒在 $${B}\,\mathrm T$ 的均勻磁場中，以一端為軸、在垂直磁場的平面上每秒轉 $${f}$ 圈。棒兩端的電動勢多大？`,
 o:[[R`$${num(e)}\,\mathrm V$`,e],[R`$${num(2*e)}\,\mathrm V$`,2*e,"把端點速度 ωℓ 當成整根棒的速度；各點速度不同，平均是 ωℓ/2。"],[R`$${num(e/w*f)}\,\mathrm V$`,e/w*f,"每秒轉數沒有換成角速度 ω = 2πf。"],[R`$${num(B*L*w)}\,\mathrm V$`,B*L*w,"把角速度 ω 直接當成速度 v 代入 BLv。"]],
 w:[R`$\omega=2\pi f=2\pi\times${f}=${num(w)}\,\mathrm{rad/s}$。`,R`距軸 $r$ 的一小段：$d\varepsilon=B(\omega r)dr$，積分得 $\varepsilon=\tfrac12B\omega\ell^2$。`,R`$\varepsilon=\tfrac12\times${B}\times${num(w)}\times${L}^2=${num(e)}\,\mathrm V$（成功例 5）。`]}}},
{id:"c19_lenz", card:"c19c1", name:"冷次定律：力和電流方向", ans:p=>(p.near?"rep":"att")+"|"+((p.near===(p.pole==="N"))===(p.side===0)?"ccw":"cw"), gen:k=>{const pole=k(0,1)?"N":"S",near=k(0,1),side=k(0,1),who=k(0,1);
 const F=near?"rep":"att",ccw=(near===(pole==="N"))===(side===0),D=ccw?"ccw":"cw",FD={rep:"互相排斥",att:"互相吸引"},DD={ccw:"逆時針",cw:"順時針"},flip={rep:"att",att:"rep",ccw:"cw",cw:"ccw"};
 const mv=who?(near?"線圈向磁鐵移動靠近":"線圈向遠離磁鐵的方向移動"):(near?"磁鐵向線圈靠近":"磁鐵離開線圈"),sd=side?"另一側（背對磁鐵）":"磁鐵這一側";
 const opt=(f,d)=>[`${FD[f]}；${DD[d]}`,f+"|"+d];return{p:{pole,near,side,who},
 q:R`條形磁鐵的 ${pole} 極對準一個圓形線圈，${mv}。磁鐵和線圈之間的力是什麼？從${sd}看，線圈的感應電流是什麼方向？`,
 o:[opt(F,D),[...opt(flip[F],flip[D]),"把「反抗變化」想成「順著變化」，力和電流方向都反了。"],[...opt(F,flip[D]),`力對了，但電流方向反了：${side?"從背面看，方向要和從磁鐵這側看的相反。":"線圈靠近磁鐵那面的磁極要和右手定則對起來。"}`],[...opt(flip[F],D),"電流方向對了，但線圈近端的磁極和磁鐵的關係弄反了，力的方向跟著錯。"]],
 w:[near?"距離變近，穿過線圈的磁通量增加；感應電流要阻止它增加。":"距離變遠，穿過線圈的磁通量減少；感應電流要阻止它減少。",R`所以線圈靠近磁鐵那一面是 ${near?pole:(pole==="N"?"S":"N")} 極，和磁鐵${near?"同名相斥":"異名相吸"}。`,R`右手定則：從磁鐵這側看，近端是 N 極時電流逆時針，S 極時順時針。從另一側看方向相反，所以答案是${DD[D]}。`,"只和相對運動有關，磁鐵動或線圈動結果一樣。"]}}},
{id:"c19_Lsol", card:"c19c4", name:"螺線管的自感怎麼變", ans:p=>p.a**2/p.b*p.c, gen:k=>{const a=k(2,4),b=k(1,3);let c=k(1,3);if(b===1&&c===1)c=2;const T=(x,s)=>x===1?`${s}不變`:`${s}變成 ${x} 倍`;
 const cand=[["$"+mul(a*c,b,"L")+"$",a*c/b,"匝數只算了一次方。N 匝都會產生磁場，又有 N 匝在感受磁通，所以是 N²。"]];
 if(b!==1)cand.push(["$"+mul(a*a*c*b,1,"L")+"$",a*a*c*b,"把長度放到分子。固定匝數時拉長，單位長度匝數 n 變小，L 變小。"],["$"+mul(a*a*c,1,"L")+"$",a*a*c,"忘了長度的影響。"]);
 if(c!==1)cand.push(["$"+mul(a*a,b,"L")+"$",a*a/b,"忘了截面積的影響。"]);
 if(cand.length<4)cand.push(["$"+mul(a*a*c,b*b,"L")+"$",a*a*c/b/b,"長度算成平方；B 已經除過一次 ℓ，Φ 只再乘 A，不再除 ℓ。"]);
 return{p:{a,b,c},
 q:R`長螺線管的自感是 $L$。若總匝數 N 變成 ${a} 倍、${T(b,"長度 ℓ ")}、${T(c,"截面積 A ")}，自感變成多少？`,
 o:[["$"+mul(a*a*c,b,"L")+"$",a*a*c/b],...cand.slice(0,3)],
 w:[R`$B=\mu_0\dfrac{N}{\ell}I$，$\Phi_B=BA$，$L=\dfrac{N\Phi_B}{I}=\dfrac{\mu_0N^2A}{\ell}$（中山例 13）。`,R`$L'=L\times\dfrac{${a}^2\times${c}}{${b}}=${mul(a*a*c,b,"L")}$。`]}}},
{id:"c19_flux", card:"c19c4", name:"由自感電動勢求每匝磁通量", ans:p=>p.e*1e-3/p.r*p.I/p.N, gen:(k,pick)=>{const e=pick([4,6,8,10,12,15,20,24,30]),r=pick([2,4,5,8,10,20]),N=pick([100,200,250,400,500,800,1000]),I=k(1,9),L=e*1e-3/r,phi=L*I/N;return{p:{e,r,N,I},
 q:R`$${N}$ 匝線圈的電流以 $${r}\,\mathrm{A/s}$ 變化時，自感電動勢為 $${e}\,\mathrm{mV}$。當電流為 $${I}\,\mathrm A$ 時，通過「每一匝」的磁通量是多少？`,
 o:[[R`$${num(phi)}\,\mathrm{T\cdot m^2}$`,phi],[R`$${num(L*I)}\,\mathrm{T\cdot m^2}$`,L*I,"LI 是全部 N 匝的磁通鏈數，每一匝還要除以 N。"],[R`$${num(L/N)}\,\mathrm{T\cdot m^2}$`,L/N,"忘了乘電流 I。"],[R`$${num(e*1e-3*I/N)}\,\mathrm{T\cdot m^2}$`,e*1e-3*I/N,"沒有先用 ε / (di/dt) 求出 L，直接拿 ε 代入。"]],
 w:[R`$|\varepsilon|=L\dfrac{di}{dt}\Rightarrow L=\dfrac{${e}\times10^{-3}}{${r}}=${num(L)}\,\mathrm H$。`,R`$L=\dfrac{N\Phi_B}{I}\Rightarrow\Phi_B=\dfrac{LI}{N}=\dfrac{${num(L)}\times${I}}{${N}}=${num(phi)}\,\mathrm{T\cdot m^2}$（台聯大例 16）。`]}}},
{id:"c19_RLL", card:"c19c5", name:"由 RL 充電時間求電感", ans:p=>p.R*1e3*p.t*1e-6/Math.log(p.d/(p.d-p.n)), gen:(k,pick)=>{const[n,d]=pick([[1,3],[1,4],[1,5],[2,3],[3,4],[4,5],[9,10],[2,5],[3,5]]),Rk=pick([0.5,1,2,5,10]),t=pick([10,20,30,50,100]),Rr=Rk*1e3,tt=t*1e-6,L=Rr*tt/Math.log(d/(d-n));return{p:{n,d,R:Rk,t},
 q:R`串聯 RL 電路，$R=${Rk}\,\mathrm{k\Omega}$。接通電源後 $${t}\,\mu\mathrm s$，電流達到最終值的 $${n}/${d}$。電感是多少？`,
 o:[[R`$${num(L*1e3)}\,\mathrm{mH}$`,L],[R`$${num(Rr*tt/Math.log(d/n)*1e3)}\,\mathrm{mH}$`,Rr*tt/Math.log(d/n),"用了放電（衰減）的式子 I = I₀e^(−t/τ)。"],[R`$${num(Rr*tt*1e3)}\,\mathrm{mH}$`,Rr*tt,"以為經過的時間就是一個時間常數 L/R。"],[R`$${num(tt/Rr/Math.log(d/(d-n))*1e3)}\,\mathrm{mH}$`,tt/Rr/Math.log(d/(d-n)),"把時間常數記成 RL；RL 電路是 τ = L/R。"]],
 w:[R`充電：$I=\dfrac{\varepsilon}{R}(1-e^{-Rt/L})$。`,R`令 $1-e^{-Rt/L}=${n}/${d}$：$\dfrac{Rt}{L}=\ln\dfrac{${d}}{${d-n}}$。`,R`$L=\dfrac{Rt}{\ln(${d}/${d-n})}=\dfrac{${num(Rr)}\times${t}\times10^{-6}}{${num(Math.log(d/(d-n)))}}=${num(L*1e3)}\,\mathrm{mH}$（台聯大例 21）。`]}}},
{id:"c19_RLsw", card:"c19c5", name:"RL 電路：剛接通與很久以後", ans:p=>`${+(p.E/(p.a+p.b)).toPrecision(6)}|${+(p.E/p.a).toPrecision(6)}`, gen:(k,pick)=>{const E=pick([6,9,12,18,24,30,36,100]),a=k(1,12),b=k(1,12),i0=+(E/(a+b)).toPrecision(6),i1=+(E/a).toPrecision(6),T=(x,y)=>R`$t=0$：$${num(x)}\,\mathrm A$；$t\to\infty$：$${num(y)}\,\mathrm A$`;return{p:{E,a,b},
 q:R`$${E}\,\mathrm V$ 電池串聯 $R_1=${a}\,\Omega$，再接到「$R_2=${b}\,\Omega$ 和理想電感 $L$ 的並聯組合」。開關接通瞬間和很久以後，通過 $R_1$ 的電流各是多少？`,
 o:[[T(i0,i1),`${i0}|${i1}`],[T(i1,i0),`${i1}|${i0}`,"把電感和電容的規則搞混：電感是一開始像斷路，很久以後像短路。"],[T(0,i1),`0|${i1}`,"以為一開始整個電路都沒電流；電感那一支沒電流，但電流可以走 R₂。"],[T(i0,i0),`${i0}|${i0}`,"以為電感一直像斷路；穩定後電流不變，電感兩端電壓是 0。"]],
 w:[R`$t=0$：電感阻止電流突變，那一支 $i=0$，像斷路。電流走 $R_1$、$R_2$：$\dfrac{${E}}{${a}+${b}}=${num(i0)}\,\mathrm A$。`,R`$t\to\infty$：$di/dt=0$，$V_L=0$，電感像短路，$R_2$ 被短路：$\dfrac{${E}}{${a}}=${num(i1)}\,\mathrm A$（清華例 18）。`]}}},
{id:"c19_UB", card:"c19c6", name:"由磁場求磁能", ans:p=>(p.B*1e-3)**2/(2*4*Math.PI*1e-7)*Math.PI*(p.r/100)**2*(p.l/100), gen:(k,pick)=>{const r=pick([0.2,0.5,1,1.5,2,3]),l=pick([3,5,10,15,20,30]),B=pick([2,5,8,10,20,50,100,200]),u=(B*1e-3)**2/(2*MU),V=PI*(r/100)**2*(l/100),U=u*V;return{p:{r,l,B},
 q:R`半徑 $${r}\,\mathrm{cm}$、長 $${l}\,\mathrm{cm}$ 的圓柱上繞線做成電感。某瞬間內部磁場是 $${B}\,\mathrm{mT}$，磁場中儲存的能量約是多少？（$\mu_0=4\pi\times10^{-7}$）`,
 o:[[R`$${num(U)}\,\mathrm J$`,U],[R`$${num(2*U)}\,\mathrm J$`,2*U,"磁能密度 B²/2μ₀ 忘了除以 2。"],[R`$${num(u)}\,\mathrm J$`,u,"只算了能量密度（J/m³），沒乘體積。"],[R`$${num(U/(B*1e-3))}\,\mathrm J$`,U/(B*1e-3),"B 忘了平方。"]],
 w:[R`$u_B=\dfrac{B^2}{2\mu_0}=\dfrac{(${B}\times10^{-3})^2}{2\times4\pi\times10^{-7}}=${num(u)}\,\mathrm{J/m^3}$。`,R`體積 $\pi r^2\ell=\pi(${r}\times10^{-2})^2(${l}\times10^{-2})=${num(V)}\,\mathrm{m^3}$。`,R`$U=u_B\times V=${num(U)}\,\mathrm J$（中山例 24）。`]}}},
{id:"c19_Eind", card:"c19c3", name:"變化磁場產生的感應電場", ans:p=>p.in?p.r/100/2*p.g/100:(p.R/100)**2/(2*p.r/100)*p.g/100, gen:(k,pick)=>{const Rc=pick([5,10,15,20]),inn=k(0,1),r=inn?k(1,Rc-1):Rc+k(1,20),g=pick([1,2,5,10,20,50]),dB=g/100,rm=r/100,Rm=Rc/100,E=inn?rm/2*dB:Rm*Rm/(2*rm)*dB;return{p:{R:Rc,r,g,in:inn},
 q:R`半徑 $${Rc}\,\mathrm{cm}$ 的圓形區域內有均勻磁場，以 $${dB}\,\mathrm{T/s}$ 的速率減少，區域外磁場為 0。距中心 $${r}\,\mathrm{cm}$ 處的感應電場多大？`,
 o:inn?[[R`$${num(E)}\,\mathrm{N/C}$`,E],[R`$${num(2*E)}\,\mathrm{N/C}$`,2*E,"忘了除以 2：面積 πr² 除以周長 2πr 是 r/2。"],[R`$${num(PI*rm*rm*dB)}\,\mathrm{N/C}$`,PI*rm*rm*dB,"算到的是這一圈的電動勢，還要除以周長才是電場。"],["$0$",0,"以為沒有電荷就沒有電場；變化的磁場本身就會產生電場。"]]
  :[[R`$${num(E)}\,\mathrm{N/C}$`,E],[R`$${num(rm/2*dB)}\,\mathrm{N/C}$`,rm/2*dB,"在區域外也用了內部的 r/2 公式；外面的磁通只算到半徑 R。"],[R`$${num(Rm/2*dB)}\,\mathrm{N/C}$`,Rm/2*dB,"用了邊界上的電場，沒有隨距離變小。"],["$0$",0,"以為磁場為 0 的地方沒有感應電場；包住的磁通在變，就有電場。"]],
 w:[R`取半徑 $r$ 的圓形路徑：$E\cdot2\pi r=\left|\dfrac{d\Phi_B}{dt}\right|$。`,inn?R`區域內，包住的面積是 $\pi r^2$：$E=\dfrac r2\left|\dfrac{dB}{dt}\right|$。`:R`區域外，磁通只有 $\pi R^2$ 那部分：$E=\dfrac{R^2}{2r}\left|\dfrac{dB}{dt}\right|$。`,inn?R`$E=\dfrac{${rm}}{2}\times${dB}=${num(E)}\,\mathrm{N/C}$（逢甲例 11）。`:R`$E=\dfrac{(${Rm})^2}{2\times${rm}}\times${dB}=${num(E)}\,\mathrm{N/C}$。`]}}},
{id:"c19_LCf", card:"c19c7", name:"LC 振盪頻率", ans:p=>1/(2*Math.PI*Math.sqrt(p.L*1e-3*p.C*1e-6)), gen:(k,pick)=>{const L=pick([1,2,4,5,10,15,20,50,100]),C=pick([0.1,0.5,1,2,5,10,20,30,50]),lc=L*1e-3*C*1e-6,f=1/(2*PI*Math.sqrt(lc));return{p:{L,C},
 q:R`$${L}\,\mathrm{mH}$ 的電感和 $${C}\,\mu\mathrm F$ 的電容組成 LC 電路，振盪頻率約是多少？`,
 o:[[R`$${num(f)}\,\mathrm{Hz}$`,f],[R`$${num(f*2*PI)}\,\mathrm{Hz}$`,f*2*PI,"算到的是角頻率 ω₀ = 1/√(LC)，還要除以 2π。"],[R`$${num(1/(2*PI*lc))}\,\mathrm{Hz}$`,1/(2*PI*lc),"LC 忘了開根號。"],[R`$${num(1/f)}\,\mathrm{Hz}$`,1/f,"算成週期 2π√(LC)，頻率要取倒數。"]],
 w:[R`$LC=${L}\times10^{-3}\times${C}\times10^{-6}=${num(lc)}\,\mathrm{s^2}$。`,R`$\omega_0=\dfrac1{\sqrt{LC}}=${num(2*PI*f)}\,\mathrm{rad/s}$。`,R`$f=\dfrac{\omega_0}{2\pi}=${num(f)}\,\mathrm{Hz}$（中山例 26）。`]}}},
{id:"c19_LCi", card:"c19c7", name:"LC 能量守恆求最大電流", ans:p=>Math.sqrt((p.i*1e-3)**2+(p.q*1e-6)**2/(p.L*1e-3*p.C*1e-6))*1e3, gen:(k,pick)=>{const C=pick([10,20,30,40,50]),L=pick([5,10,15,20,25]),q=pick([2,5,8,10,12,15,20]),i=pick([5,10,15,20,30,40]),Lm=L*1e-3,Cf=C*1e-6,qc=q*1e-6,ia=i*1e-3,im=Math.sqrt(ia*ia+qc*qc/(Lm*Cf))*1e3,iq=qc/Math.sqrt(Lm*Cf)*1e3;return{p:{C,L,q,i},
 q:R`LC 電路 $C=${C}\,\mu\mathrm F$、$L=${L}\,\mathrm{mH}$。某時刻電容的電荷是 $${q}\,\mu\mathrm C$、電流是 $${i}\,\mathrm{mA}$。電流的最大值是多少？`,
 o:[[R`$${num(im)}\,\mathrm{mA}$`,im],[R`$${num(iq)}\,\mathrm{mA}$`,iq,"只算了電容的電能，忘了當時電感裡已經有磁能。"],[R`$${num(iq+i)}\,\mathrm{mA}$`,iq+i,"把兩個電流直接相加；能量和電流平方成正比，不能這樣加。"],[R`$${i}\,\mathrm{mA}$`,i,"以為題目給的電流就是最大值。"]],
 w:[R`能量守恆：$\dfrac{q^2}{2C}+\dfrac12Li^2=\dfrac12LI_{max}^2$。`,R`$I_{max}=\sqrt{i^2+\dfrac{q^2}{LC}}=\sqrt{(${i}\times10^{-3})^2+\dfrac{(${q}\times10^{-6})^2}{${L}\times10^{-3}\times${C}\times10^{-6}}}$。`,R`$I_{max}=${num(im)}\,\mathrm{mA}$（台大例 27）。`]}}},
{id:"c19_ana", card:"c19c7", name:"力學振盪和 LC 振盪的對應", ans:p=>{const T=[["x","Q"],["v","I"],["m","L"],["k","1/C"],["F","V"],["b","R"]],r=T[p.j];return p.rev?r[0]:r[1];}, gen:k=>{
 const T=[["x","Q","位移"],["v","I","速度"],["m","L","質量，代表慣性"],["k","1/C","彈力常數"],["F","V","外力"],["b","R","阻尼係數"]];
 const j=k(0,5),rev=k(0,1),a=rev?1:0,b=1-a,ask=T[j][a],ans=T[j][b];
 /* 從其他五組挑三個錯的對應 */
 const pool=[0,1,2,3,4,5].filter(x=>x!==j),w=[];
 while(w.length<3){const x=pool[k(0,pool.length-1)];if(!w.includes(x))w.push(x);}
 return{p:{j,rev},
 q:R`把彈簧振盪和 LC 振盪類比，${rev?"電磁":"力學"}量 $${ask}$ 對應到${rev?"力學":"電磁"}的哪一個量？`,
 o:[[`$${ans}$`,ans],...w.map(x=>[`$${T[x][b]}$`,T[x][b],`$${T[x][b]}$ 扮演「${T[x][2]}」的角色，對應的是 $${T[x][a]}$。$${ask}$ 扮演的是「${T[j][2]}」。`])],
 w:[R`LC：$L\dfrac{d^2q}{dt^2}+R\dfrac{dq}{dt}+\dfrac{q}{C}=0$；彈簧：$m\dfrac{d^2x}{dt^2}+b\dfrac{dx}{dt}+kx=0$。`,R`逐項比對：$x\leftrightarrow Q$、$v\leftrightarrow I$、$m\leftrightarrow L$、$k\leftrightarrow1/C$、$F\leftrightarrow V$；有阻尼時 $b\leftrightarrow R$。`,R`所以 $${ask}\leftrightarrow ${ans}$（台聯大例 25）。`]}}},
]});
})();
