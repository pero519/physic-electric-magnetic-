/* Ch7 剛體動力學（大學物理學精要 p193–246）。g=9.8 */
(() => { const { R, num, add } = BANK;
const g = 9.8, PI = Math.PI, gcd = (a, b) => b ? gcd(b, a % b) : a;
/* 分數排版 fr(2,5) → \tfrac{2}{5} */
const fr = (n, d) => { const k = gcd(n, d); n /= k; d /= k; return d === 1 ? String(n) : `\\tfrac{${n}}{${d}}`; };
/* 會滾的形狀：名稱、I_CM/MR² = n/d、容易搞混的形狀 */
const SH = {
  ball: ["實心球", 2, 5, "shell"], disk: ["實心圓柱", 1, 2, "ring"],
  shell: ["薄球殼", 2, 3, "ball"], ring: ["薄圓環（薄圓筒）", 1, 1, "disk"],
};
const be = s => SH[s][1] / SH[s][2], bt = s => fr(SH[s][1], SH[s][2]);
const MS = [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12], RS = [0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2];
const ANG = [15, 20, 25, 30, 37, 53, 60], sin = d => Math.sin(d * PI / 180), cos = d => Math.cos(d * PI / 180), tan = d => Math.tan(d * PI / 180);
add({ id: "c7", sub: "rb", name: "Ch7 剛體動力學", when: "剛體動力學", learned: true,
cards: [
  ["c7c1", "質心", R`x_{CM}=\dfrac{\int x\,dm}{\int dm},\qquad \text{圓弧 }\dfrac{r\sin\alpha}{\alpha},\ \ \text{扇形 }\dfrac{2r\sin\alpha}{3\alpha}`, [R`$\alpha$ 是半個圓心角，一定要用弧度。半圓弧 $2r/\pi$、半圓面 $4r/3\pi$。`, R`均勻圓錐的質心距錐頂 $\tfrac34h$（距底面 $\tfrac14h$）；密度 $\rho\propto z$ 時距錐頂 $\tfrac45h$（台大）。`, R`疊磚：由上往下第 $N$ 塊最多伸出 $\dfrac{L}{2N}$；重力作用線落在底面之外就會傾倒。`]],
  ["c7c2", "轉動慣量與平行軸定理", R`I=\int\eta^2dm,\qquad I_A=I_{CM}+Mh^2`, [R`細桿（中點）$\tfrac1{12}ML^2$、端點 $\tfrac13ML^2$；圓環 $MR^2$；圓盤 $\tfrac12MR^2$；實心球 $\tfrac25MR^2$；球殼 $\tfrac23MR^2$。`, R`繞直徑：圓環 $\tfrac12MR^2$、圓盤 $\tfrac14MR^2$；矩形板 $\tfrac1{12}M(L^2+b^2)$。`, R`平行軸的 $h$ 是兩軸到「質心軸」的距離；$I_{CM}$ 是所有平行軸中最小的。`]],
  ["c7c3", "力矩與角加速度", R`\Sigma\vec F=m\vec a_{CM},\qquad \Sigma\tau_{CM}=I_{CM}\alpha\ \ (\text{或固定軸 }\Sigma\tau_O=I_O\alpha)`, ["Στ = Iα 只能對「固定轉軸」或「質心」寫。", R`有質量的滑輪兩邊張力不同：$(T-T')R=I\alpha$，繩不打滑 $a=R\alpha$（台大、台綜大）。`, R`繞線圓盤自由落下：$a=\tfrac23g$、$T=\tfrac13Mg$（中山）。`]],
  ["c7c4", "純滾動", R`v_{CM}=r\omega,\quad a_{CM}=r\alpha,\quad a=\dfrac{g\sin\theta}{1+I_{CM}/mR^2}`, ["純滾動時接觸點瞬間靜止，摩擦力是靜摩擦，不作功；頂點速度 2v。", R`$I_{CM}/mR^2$ 愈小愈快：實心球 → 實心圓柱 → 球殼 → 圓環；無摩擦滑下的木塊比它們都快（台大）。`, R`斜面上不打滑需要 $\mu_s\ge\dfrac{\beta}{1+\beta}\tan\theta$，$\beta=I_{CM}/mR^2$（台聯大）。`]],
  ["c7c5", "轉動的功與能", R`K=\tfrac12mv_{CM}^2+\tfrac12I_{CM}\omega^2,\quad W=\int\tau\,d\theta,\quad P=\tau\omega`, ["動能 = 質心平移動能 + 繞質心轉動動能。", R`轉速 rpm 要換成 $\omega=2\pi f/60$（rad/s）再代 $P=\tau\omega$。`, R`位能看質心高度：$U=mgy_{CM}$；直立細桿倒下，端點速度 $\sqrt{3gL}$（高醫）。`]],
  ["c7c6", "角動量守恆", R`\ell=I\omega,\qquad \Sigma\tau=\dfrac{d\ell}{dt},\qquad \Sigma\tau=0\Rightarrow I\omega=I'\omega'`, ["角動量守恆時動能不一定守恆：K = ℓ²/2I，I 變小動能變大（多的來自內力作功）。", R`人沿半徑方向跳上旋轉台：對軸的角動量是 0，只增加轉動慣量（中興後醫）。`, R`質點撞桿黏住：對轉軸角動量守恆，力學能不守恆（中山）。`]],
  ["c7c7", "陀螺進動", R`\Omega=\dfrac{d\phi}{dt}=\dfrac{mgr}{I\omega}`, ["重力力矩只改變角動量的方向，所以陀螺不會倒，而是繞鉛垂線進動。", R`自轉愈快（$I\omega$ 愈大），進動愈慢。支點向上的力 = 總重量（中興）。`]],
],
templates: [
{id:"c7_Itab", card:"c7c2", name:"常見形狀的轉動慣量", ans:p=>p.n/p.d*p.M*p.R**2, gen:(k,pick)=>{
 const T=[["細圓環","通過圓心、垂直環面的軸","R",1,1,[[1,2,"當成實心圓盤；圓環的質量全部在半徑 R 上。"],[2,3,"和薄球殼搞混。"],[2,1,"用了繞邊緣軸的 2MR²（多加了平行軸）。"]]],
  ["實心圓盤","通過圓心、垂直盤面的軸","R",1,2,[[1,1,"當成圓環；圓盤的質量分布在 0 到 R 之間，比較靠近軸。"],[2,5,"和實心球搞混。"],[1,4,"用了繞直徑的 ¼MR²。"]]],
  ["實心圓盤","沿著一條直徑的軸","R",1,4,[[1,2,"用了垂直盤面的軸；繞直徑時質量離軸比較近。"],[5,4,"多加了平行軸 MR²；這條軸已經通過質心。"],[1,1,"當成圓環繞中心軸。"]]],
  ["細圓環","沿著一條直徑的軸","R",1,2,[[1,1,"用了垂直環面的軸；繞直徑時只有兩端的質量離軸 R。"],[1,4,"用了圓盤繞直徑的 ¼MR²。"],[2,3,"和薄球殼搞混。"]]],
  ["實心球","通過球心的軸","R",2,5,[[2,3,"和薄球殼搞混；實心球有質量靠近球心，慣量比較小。"],[1,2,"和實心圓柱搞混。"],[7,5,"用了繞切線軸的 7/5（多加了平行軸）。"]]],
  ["薄球殼","通過球心的軸","R",2,3,[[2,5,"和實心球搞混；球殼的質量都在表面，慣量比較大。"],[1,1,"以為球殼質量都離軸 R；靠近兩極的質量其實離軸很近。"],[5,3,"多加了平行軸 MR²；這條軸已經通過質心。"]]],
  ["均勻細桿","通過中點、垂直桿的軸","L",1,12,[[1,3,"用了繞端點的 ⅓ML²。"],[1,4,"把質量全部集中在離軸 L/2 處。"],[1,2,"和圓盤的 ½MR² 搞混。"]]],
  ["均勻細桿","通過一端、垂直桿的軸","L",1,3,[[1,12,"用了繞中點的 1/12 ML²。"],[1,1,"把質量全部放在桿的另一端。"],[1,4,"只算了質心的 M(L/2)²，忘了加 I_CM = ML²/12。"]]]];
 const t=pick(T),M=pick(MS),r=pick(RS),I=x=>x[0]/x[1]*M*r*r,u=R`\,\mathrm{kg\cdot m^2}`,L=t[2]==="R"?"半徑":"長度";return{p:{n:t[3],d:t[4],M,R:r},
 q:R`質量 $${M}\,\mathrm{kg}$、${L} $${r}\,\mathrm m$ 的${t[0]}，對「${t[1]}」的轉動慣量是多少？`,
 o:[[R`$${num(I([t[3],t[4]]))}${u}$`,I([t[3],t[4]])],...t[5].map(x=>[R`$${num(I(x))}${u}$`,I(x),x[2]])],
 w:[R`${t[0]}對${t[1]}：$I=${fr(t[3],t[4])}M${t[2]}^2$。`,R`$I=${fr(t[3],t[4])}\times${M}\times${r}^2=${num(I([t[3],t[4]]))}${u}$。`]}}},
{id:"c7_par", card:"c7c2", name:"平行軸定理", ans:p=>p.c*p.M*p.R**2, gen:(k,pick)=>{const M=pick(MS),r=pick(RS),u=R`\,\mathrm{kg\cdot m^2}`,ty=k(0,3);let c,q,o,w;
 if(ty===0){const n=pick([3,5,6,8,10]),h=0.5-1/n;c=1/12+h*h;const A=R`$I_{CM}=\tfrac1{12}ML^2$，轉軸到質心的距離 $h=\tfrac L2-\tfrac L{${n}}=${fr(n-2,2*n)}L$。`;
  q=R`質量 $${M}\,\mathrm{kg}$、長 $${r}\,\mathrm m$ 的均勻細桿，繞「垂直桿、距一端 $L/${n}$」的軸轉動。轉動慣量是多少？`;
  o=[[c,""],[1/12,"忘了平行軸項，用了質心軸的 1/12 ML²。"],[1/12+1/n/n,"h 量錯：平行軸定理的 h 是到「質心」的距離，不是到端點。"],[1/3,"用了繞端點的 ⅓ML²。"]];
  w=[A,R`$I=\tfrac1{12}ML^2+M\left(${fr(n-2,2*n)}L\right)^2=${num(c)}ML^2$（例 6、例 13：$n=3$ 時是 $\tfrac19ML^2$）。`];}
 else{const S=[["實心圓盤","盤緣上一點、垂直盤面",1/2,"\\tfrac12","\\tfrac32",[[1/2,"忘了平行軸項 Mh²。"],[1/2+4,"h 用了直徑 2R；轉軸到圓心的距離是 R。"],[1,"只算了 MR²，忘了 I_CM。"]]],
  ["細圓環","環上一點、垂直環面",1,"","2",[[1,"忘了平行軸項 Mh²。"],[5,"h 用了直徑 2R；轉軸到圓心的距離是 R。"],[1.5,"I_CM 用了圓盤的 ½MR²。"]]],
  ["實心球","和球面相切",2/5,"\\tfrac25","\\tfrac75",[[2/5,"忘了平行軸項 Mh²。"],[2/5+4,"h 用了直徑 2R；轉軸到球心的距離是 R。"],[5/3,"I_CM 用了球殼的 ⅔MR²。"]]]][ty-1];
  c=S[2]+1;q=R`質量 $${M}\,\mathrm{kg}$、半徑 $${r}\,\mathrm m$ 的${S[0]}，繞「通過${S[1]}」的軸轉動。轉動慣量是多少？`;
  o=[[c,""],...S[5]];w=[R`$I_{CM}=${S[3]}MR^2$，轉軸到質心的距離 $h=R$。`,R`$I=I_{CM}+MR^2=${S[4]}MR^2$${ty===2?"（台綜大例 31）":""}。`];}
 const V=x=>x*M*r*r;w.push(R`代入：$I=${num(c)}\times${M}\times${r}^2=${num(V(c))}${u}$。`);
 return{p:{c,M,R:r},q,o:o.map((x,i)=>i?[R`$${num(V(x[0]))}${u}$`,V(x[0]),x[1]]:[R`$${num(V(x[0]))}${u}$`,V(x[0])]),w}}},
{id:"c7_atw", card:"c7c3", name:"有質量的滑輪", ans:p=>p.m*g/(p.m+p.M+p.P/2), gen:(k,pick)=>{const m=k(1,8),M=k(1,10),P=pick([1,2,3,4,5,6]),r=pick([0.05,0.08,0.1,0.12,0.15,0.2]),a=m*g/(m+M+P/2);return{p:{m,M,P},
 q:R`光滑桌面上的木塊 $M=${M}\,\mathrm{kg}$，用輕繩跨過桌邊的滑輪吊著 $m=${m}\,\mathrm{kg}$。滑輪是質量 $${P}\,\mathrm{kg}$、半徑 $${r}\,\mathrm m$ 的均勻圓盤，繩子不打滑。$m$ 的加速度是多少？（$g=9.8$）`,
 o:[[R`$${num(a)}\,\mathrm{m/s^2}$`,a],[R`$${num(m*g/(m+M))}\,\mathrm{m/s^2}$`,m*g/(m+M),"忽略了滑輪的轉動慣量；有質量的滑輪兩邊張力不同。"],[R`$${num(m*g/(m+M+P))}\,\mathrm{m/s^2}$`,m*g/(m+M+P),"把滑輪當成圓環 I = MR²；均勻圓盤是 ½MR²。"],[R`$${num(m*g/(m+P/2))}\,\mathrm{m/s^2}$`,m*g/(m+P/2),"忘了桌上的木塊也被繩子拉著一起加速。"]],
 w:[R`木塊：$T'=Ma$；吊著的：$mg-T=ma$。`,R`滑輪：$(T-T')R=I\alpha=\tfrac12M_pR^2\cdot\dfrac aR$，得 $T-T'=\tfrac12M_pa$（半徑會消掉）。`,R`相加：$mg=(m+M+\tfrac12M_p)a$，$a=\dfrac{${m}\times9.8}{${m}+${M}+${P/2}}=${num(a)}\,\mathrm{m/s^2}$（台綜大例 15）。`]}}},
{id:"c7_hang", card:"c7c3", name:"繞線圓盤落下", ans:p=>p.ty===0?p.M*g/3:p.ty===1?2*g/3:Math.sqrt(4*g*p.h/3), gen:(k,pick)=>{const M=pick(MS),h=pick([0.5,0.8,1,1.2,1.5,2,2.5,3]),ty=k(0,2);
 const base=R`均勻圓盤質量 $${M}\,\mathrm{kg}$，細繩繞在圓盤邊緣，繩的上端固定在天花板，圓盤從靜止釋放後一邊下落一邊轉。`,F=x=>R`$${num(x)}\,\mathrm{N}$`,A=x=>R`$${num(x)}\,\mathrm{m/s^2}$`,V=x=>R`$${num(x)}\,\mathrm{m/s}$`;
 const w=[R`平移：$Mg-T=Ma$；轉動：$TR=\tfrac12MR^2\cdot\dfrac aR\Rightarrow T=\tfrac12Ma$。`,R`聯立：$a=\tfrac23g$，$T=\tfrac13Mg$（中山例 24）。`];
 if(ty===0){const T=M*g/3;return{p:{M,ty},q:base+"繩子的張力是多少？（$g=9.8$）",o:[[F(T),T],[F(M*g),M*g,"當成靜止平衡；圓盤在加速下落，張力小於重量。"],[F(2*M*g/3),2*M*g/3,"把加速度的係數 ⅔ 當成張力的係數。"],[F(M*g/2),M*g/2,"把圓盤當成圓環（I = MR²）。"]],w:[...w,R`$T=\tfrac13\times${M}\times9.8=${num(T)}\,\mathrm N$。`]};}
 if(ty===1){const a=2*g/3;return{p:{M,ty},q:base+"圓盤質心的加速度是多少？（$g=9.8$）",o:[[A(a),a],[A(g),g,"當成自由落體；繩子張力會往上拉。"],[A(g/3),g/3,"把張力的係數 ⅓ 當成加速度的係數。"],[A(g/2),g/2,"把圓盤當成圓環（I = MR²）。"]],w:[...w,"加速度和質量無關。"]};}
 const v=Math.sqrt(4*g*h/3);return{p:{M,ty,h},q:base+R`下落 $${h}\,\mathrm m$ 時，質心的速率是多少？（$g=9.8$）`,o:[[V(v),v],[V(Math.sqrt(2*g*h)),Math.sqrt(2*g*h),"忘了轉動動能；位能有一部分變成轉動動能。"],[V(Math.sqrt(g*h)),Math.sqrt(g*h),"把圓盤當成圓環（I = MR²）。"],[V(Math.sqrt(2*g*h/3)),Math.sqrt(2*g*h/3),"v² = 2ah 少乘了 2。"]],w:[...w,R`$v^2=2ah=2\times\tfrac23g\times${h}$，$v=\sqrt{\tfrac43gh}=${num(v)}\,\mathrm{m/s}$。`]};}},
{id:"c7_roll", card:"c7c4", name:"滾下斜面的加速度", ans:p=>g*sin(p.th)/(1+be(p.s)), gen:(k,pick)=>{const s=pick(Object.keys(SH)),th=pick(ANG),w2=SH[s][3],a=g*sin(th)/(1+be(s)),M=pick(MS);return{p:{s,th},
 q:R`質量 $${M}\,\mathrm{kg}$ 的${SH[s][0]}從傾角 $${th}^\circ$ 的斜面純滾動（不打滑）下來。質心的加速度是多少？（$g=9.8$）`,
 o:[[R`$${num(a)}\,\mathrm{m/s^2}$`,a],[R`$${num(g*sin(th))}\,\mathrm{m/s^2}$`,g*sin(th),"當成無摩擦滑下；滾動時摩擦力往上，還要讓物體轉起來。"],[R`$${num(g*sin(th)/(1+be(w2)))}\,\mathrm{m/s^2}$`,g*sin(th)/(1+be(w2)),`轉動慣量記錯，用了${SH[w2][0]}的 ${SH[w2][1]}/${SH[w2][2]}。`],[R`$${num(g*cos(th)/(1+be(s)))}\,\mathrm{m/s^2}$`,g*cos(th)/(1+be(s)),"sin、cos 用反了；沿斜面的重力分量是 mg sinθ。"]],
 w:[R`轉動：$fR=I_{CM}\alpha=${bt(s)}mR^2\cdot\dfrac aR\Rightarrow f=${bt(s)}ma$。`,R`平移：$mg\sin\theta-f=ma$，得 $a=\dfrac{g\sin\theta}{1+${bt(s)}}$（例 19、20）。`,R`$a=\dfrac{9.8\times\sin${th}^\circ}{${num(1+be(s))}}=${num(a)}\,\mathrm{m/s^2}$，和質量、半徑無關。`]}}},
{id:"c7_fric", card:"c7c4", name:"不打滑需要的最小摩擦係數", ans:p=>be(p.s)/(1+be(p.s))*tan(p.th), gen:(k,pick)=>{const s=pick(["ball","disk","shell"]),th=pick(ANG),b=be(s),w2=SH[s][3],mu=b/(1+b)*tan(th);return{p:{s,th},
 q:R`${SH[s][0]}放在傾角 $${th}^\circ$ 的斜面上由靜止釋放。要讓它純滾動不打滑，靜摩擦係數至少要多少？`,
 o:[[R`$${num(mu)}$`,mu],[R`$${num(tan(th))}$`,tan(th),"用了「靜止不滑動」的條件 μ ≥ tanθ；滾動時需要的摩擦力比較小。"],[R`$${num(tan(th)/(1+b))}$`,tan(th)/(1+b),"f = βma 的 β 漏掉了，把 a 的係數當成摩擦力的係數。"],[R`$${num(be(w2)/(1+be(w2))*tan(th))}$`,be(w2)/(1+be(w2))*tan(th),`轉動慣量記錯，用了${SH[w2][0]}的 ${SH[w2][1]}/${SH[w2][2]}。`]],
 w:[R`$a=\dfrac{g\sin\theta}{1+\beta}$，$\beta=${bt(s)}$；摩擦力 $f=\beta ma=\dfrac{\beta}{1+\beta}mg\sin\theta$。`,R`$f\le\mu_sN=\mu_smg\cos\theta$，得 $\mu_s\ge\dfrac{\beta}{1+\beta}\tan\theta$（台聯大例 19）。`,R`$\mu_{min}=\dfrac{${num(b)}}{${num(1+b)}}\tan${th}^\circ=${num(mu)}$。`]}}},
{id:"c7_race", card:"c7c4", name:"誰先滾到斜面底部", ans:p=>{const v=p.set.map(x=>x==="box"?0:be(x));const t=p.first?Math.min(...v):Math.max(...v);return p.set[v.indexOf(t)];}, gen:(k,pick)=>{
 const all=["box","ball","disk","shell","ring"],drop=k(0,4),set=all.filter((_,i)=>i!==drop),first=k(0,1),B=x=>x==="box"?0:be(x),N=x=>x==="box"?"無摩擦滑下的木塊":SH[x][0];
 const v=set.map(B),ans=set[v.indexOf(first?Math.min(...v):Math.max(...v))];
 const ms=set.map(()=>pick([1,2,3,5,8,10])),rs=set.map(()=>pick([5,10,15,20,30]));
 const why=x=>first?(x==="box"?"":`${N(x)}的 I/mR² = ${SH[x][1]}/${SH[x][2]}，比${N(ans)}大，加速度比較小；和質量、半徑無關。`):(x==="box"?"木塊沒有轉動，位能全部變成平移動能，反而最快。":`${N(x)}的 I/mR² = ${SH[x][1]}/${SH[x][2]}，比${N(ans)}小，加速度比較大；和質量、半徑無關。`);
 return{p:{set,first},q:R`同一個斜面頂端同時由靜止釋放：${set.map((x,i)=>R`${N(x)}（$${ms[i]}\,\mathrm{kg}$${x==="box"?"":R`、半徑 $${rs[i]}\,\mathrm{cm}$`}）`).join("、")}。滾動的都不打滑。哪一個「${first?"最先":"最後"}」到達底部？`,
 o:[[N(ans),ans],...set.filter(x=>x!==ans).map(x=>[N(x),x,why(x)])],
 w:[R`$a=\dfrac{g\sin\theta}{1+I_{CM}/mR^2}$，$I_{CM}/mR^2$ 愈小愈快；木塊無摩擦滑下 $a=g\sin\theta$ 最快。`,R`實心球 $\tfrac25$ < 實心圓柱 $\tfrac12$ < 球殼 $\tfrac23$ < 圓環 $1$，和質量、半徑都無關（台大例 20）。`,`所以${first?"最先":"最後"}到的是${N(ans)}。`]}}},
{id:"c7_ke", card:"c7c5", name:"滾動物體的總動能", ans:p=>0.5*p.m*p.v**2*(1+be(p.s)), gen:(k,pick)=>{const s=pick(Object.keys(SH)),m=pick(MS),v=k(1,12),w2=SH[s][3],K=x=>0.5*m*v*v*(1+x);return{p:{s,m,v},
 q:R`質量 $${m}\,\mathrm{kg}$ 的${SH[s][0]}在地面上純滾動，質心速率 $${v}\,\mathrm{m/s}$。總動能是多少？`,
 o:[[R`$${num(K(be(s)))}\,\mathrm J$`,K(be(s))],[R`$${num(K(0))}\,\mathrm J$`,K(0),"只算了平移動能，忘了轉動動能 ½Iω²。"],[R`$${num(K(be(w2)))}\,\mathrm J$`,K(be(w2)),`轉動慣量記錯，用了${SH[w2][0]}的 ${SH[w2][1]}/${SH[w2][2]}。`],[R`$${num(2*K(be(s)))}\,\mathrm J$`,2*K(be(s)),"動能公式忘了乘 ½。"]],
 w:[R`$K=\tfrac12mv^2+\tfrac12I_{CM}\omega^2$，純滾動 $\omega=v/R$。`,R`$\tfrac12I_{CM}\omega^2=\tfrac12\cdot${bt(s)}mR^2\cdot\dfrac{v^2}{R^2}=${bt(s)}\cdot\tfrac12mv^2$。`,R`$K=(1+${bt(s)})\times\tfrac12\times${m}\times${v}^2=${num(K(be(s)))}\,\mathrm J$。`]}}},
{id:"c7_vbot", card:"c7c5", name:"滾到斜面底部的速率", ans:p=>Math.sqrt(2*g*p.h/(1+be(p.s))), gen:(k,pick)=>{const s=pick(Object.keys(SH)),h=pick([0.5,0.8,1,1.2,1.5,2,2.5,3,4,5]),m=pick(MS),w2=SH[s][3],V=b=>Math.sqrt(2*g*h/(1+b));return{p:{s,h},
 q:R`質量 $${m}\,\mathrm{kg}$ 的${SH[s][0]}從高 $${h}\,\mathrm m$ 的斜面頂端由靜止純滾動下來。到底部時質心速率是多少？（$g=9.8$）`,
 o:[[R`$${num(V(be(s)))}\,\mathrm{m/s}$`,V(be(s))],[R`$${num(V(0))}\,\mathrm{m/s}$`,V(0),"忘了轉動動能；位能有一部分變成轉動動能。"],[R`$${num(V(be(w2)))}\,\mathrm{m/s}$`,V(be(w2)),`轉動慣量記錯，用了${SH[w2][0]}的 ${SH[w2][1]}/${SH[w2][2]}。`],[R`$${num(Math.sqrt(g*h/(1+be(s))))}\,\mathrm{m/s}$`,Math.sqrt(g*h/(1+be(s))),"能量式移項時少了 2。"]],
 w:[R`力學能守恆（靜摩擦不作功）：$mgh=\tfrac12mv^2(1+${bt(s)})$。`,R`$v=\sqrt{\dfrac{2gh}{1+${bt(s)}}}=\sqrt{\dfrac{2\times9.8\times${h}}{${num(1+be(s))}}}=${num(V(be(s)))}\,\mathrm{m/s}$。`,"和質量、半徑、材料都無關（台聯大例 22）。"]}}},
{id:"c7_rod", card:"c7c5", name:"繞端點轉的細桿", ans:p=>p.ty?3*g/(2*p.L):Math.sqrt(3*g*p.L), gen:(k,pick)=>{const L=pick([0.4,0.5,0.6,0.8,1,1.2,1.5,2,2.5,3]),ty=k(0,1),M=pick(MS);
 if(ty){const a=3*g/(2*L),U=R`\,\mathrm{rad/s^2}`;return{p:{L,ty},q:R`質量 $${M}\,\mathrm{kg}$、長 $${L}\,\mathrm m$ 的均勻細桿，一端用光滑樞軸固定，從水平位置由靜止釋放。釋放瞬間的角加速度是多少？（$g=9.8$）`,
  o:[[R`$${num(a)}${U}$`,a],[R`$${num(g/L)}${U}$`,g/L,"以為桿端以 g 下落，α = g/L；桿是剛體，端點加速度是 3g/2。"],[R`$${num(3*g/L)}${U}$`,3*g/L,"重力的力臂用了 L；重力作用在質心，力臂是 L/2。"],[R`$${num(6*g/L)}${U}$`,6*g/L,"轉動慣量用了質心軸的 ML²/12；轉軸在端點要用 ML²/3。"]],
  w:[R`對樞軸：$\tau=Mg\cdot\dfrac L2$，$I=\tfrac13ML^2$。`,R`$\alpha=\dfrac{\tau}{I}=\dfrac{3g}{2L}=\dfrac{3\times9.8}{2\times${L}}=${num(a)}${U}$。`,R`端點切線加速度 $L\alpha=\tfrac32g$，比自由落體還大。`]};}
 const v=Math.sqrt(3*g*L),U=R`\,\mathrm{m/s}`;return{p:{L,ty},q:R`質量 $${M}\,\mathrm{kg}$、長 $${L}\,\mathrm m$ 的均勻細桿直立，下端是固定在地面的光滑樞軸，輕推後倒下。自由端撞到地面時的速率是多少？（$g=9.8$）`,
  o:[[R`$${num(v)}${U}$`,v],[R`$${num(Math.sqrt(2*g*L))}${U}$`,Math.sqrt(2*g*L),"當成端點自由落下 L；位能要看質心只下降 L/2，而且桿在轉動。"],[R`$${num(Math.sqrt(g*L))}${U}$`,Math.sqrt(g*L),"把整根桿當成質點，用質心下降 L/2 算平移速度。"],[R`$${num(v/2)}${U}$`,v/2,"算到的是質心速度 ωL/2，題目問的是端點。"]],
  w:[R`力學能守恆：$Mg\dfrac L2=\tfrac12\left(\tfrac13ML^2\right)\omega^2\Rightarrow\omega=\sqrt{\dfrac{3g}{L}}$。`,R`端點 $v=L\omega=\sqrt{3gL}=\sqrt{3\times9.8\times${L}}=${num(v)}${U}$（高醫例 30）。`]};}},
{id:"c7_work", card:"c7c5", name:"力矩作功讓飛輪轉起來", ans:p=>Math.sqrt(2*p.F*p.D/2*2*Math.PI*p.n/p.I), gen:(k,pick)=>{const F=pick([20,40,50,60,80,100,120,150,200]),I=pick([0.02,0.04,0.05,0.08,0.1,0.15,0.2]),D=pick([0.1,0.2,0.3,0.4]),n=pick([0.5,1,1.5,2,3]),W=F*D/2*2*PI*n,w=Math.sqrt(2*W/I),U=R`\,\mathrm{rad/s}`;return{p:{F,I,D,n},
 q:R`用 $${F}\,\mathrm N$ 的固定切線力拉繞在飛輪上的繩子。飛輪直徑 $${D}\,\mathrm m$、轉動慣量 $${I}\,\mathrm{kg\cdot m^2}$，從靜止轉了 $${n}$ 圈後角速度是多少？（不計摩擦）`,
 o:[[R`$${num(w)}${U}$`,w],[R`$${num(w*Math.SQRT2)}${U}$`,w*Math.SQRT2,"力臂用了直徑；力臂是半徑。"],[R`$${num(w/Math.sqrt(2*PI))}${U}$`,w/Math.sqrt(2*PI),"圈數沒有換成弧度（1 圈 = 2π rad）。"],[R`$${num(w/Math.SQRT2)}${U}$`,w/Math.SQRT2,"轉動動能忘了 ½：W = ½Iω²。"]],
 w:[R`$\tau=Fr=${F}\times${D/2}=${num(F*D/2)}\,\mathrm{N\cdot m}$，$\Delta\theta=2\pi\times${n}\,\mathrm{rad}$。`,R`$W=\tau\Delta\theta=${num(W)}\,\mathrm J=\tfrac12I\omega^2$。`,R`$\omega=\sqrt{\dfrac{2\times${num(W)}}{${I}}}=${num(w)}${U}$（中山例 27）。`]}}},
{id:"c7_P", card:"c7c5", name:"功率與力矩", ans:p=>p.P*1000/(2*Math.PI*p.f/60), gen:(k,pick)=>{const P=pick([5,10,20,30,50,74.6,100,150,200]),f=pick([600,900,1200,1500,1800,2400,3000,3600,6000]),w=2*PI*f/60,t=P*1000/w,U=R`\,\mathrm{N\cdot m}`;return{p:{P,f},
 q:R`引擎輸出功率 $${P}\,\mathrm{kW}$，曲軸轉速 $${f}\,\mathrm{rev/min}$。曲軸傳遞的力矩是多少？`,
 o:[[R`$${num(t)}${U}$`,t],[R`$${num(P*1000/f)}${U}$`,P*1000/f,"把 rpm 直接當成角速度；要換成 rad/s：ω = 2πf/60。"],[R`$${num(P*1000/(f/60))}${U}$`,P*1000/(f/60),"轉速換成每秒轉數後忘了乘 2π。"],[R`$${num(P*1000/(2*PI*f))}${U}$`,P*1000/(2*PI*f),"乘了 2π 但忘了除以 60（分鐘換成秒）。"]],
 w:[R`$\omega=\dfrac{2\pi\times${f}}{60}=${num(w)}\,\mathrm{rad/s}$。`,R`$P=\tau\omega\Rightarrow\tau=\dfrac{${P}\times10^3}{${num(w)}}=${num(t)}${U}$（例 25：100 hp、1800 rpm → 396 N·m）。`]}}},
{id:"c7_L", card:"c7c6", name:"旋轉台：角動量守恆", ans:p=>p.I*p.f/(p.I+p.m*p.R**2), gen:(k,pick)=>{const I=pick([100,150,200,250,300,400,500]),r=pick([1.5,2,2.5,3]),f=pick([6,8,10,12,15,20]),m=pick([20,25,30,35,40,50]),f2=I*f/(I+m*r*r),U=R`\,\mathrm{rpm}`;return{p:{I,R:r,f,m},
 q:R`半徑 $${r}\,\mathrm m$、轉動慣量 $${I}\,\mathrm{kg\cdot m^2}$ 的旋轉台以 $${f}\,\mathrm{rpm}$ 轉動。質量 $${m}\,\mathrm{kg}$ 的小孩沿半徑方向朝圓心跳上旋轉台邊緣。之後的轉速是多少？`,
 o:[[R`$${num(f2)}${U}$`,f2],[R`$${f}${U}$`,f,"以為角動量守恆，角速度就不變；轉動慣量變大了。"],[R`$${num(f*(I+m*r*r)/I)}${U}$`,f*(I+m*r*r)/I,"比例放反了；I 變大，ω 要變小。"],[R`$${num(I*f/(I+m*r))}${U}$`,I*f/(I+m*r),"小孩的轉動慣量 mR² 忘了平方。"]],
 w:["小孩沿半徑方向跳上，對轉軸的角動量是 0；對轉軸外力矩為 0，角動量守恆。",R`$I\omega=(I+mR^2)\omega'$，$I+mR^2=${I}+${m}\times${r}^2=${I+m*r*r}$。`,R`$\omega'=\dfrac{${I}}{${I+m*r*r}}\times${f}=${num(f2)}${U}$（中興後醫例 34）。`]}}},
{id:"c7_bug", card:"c7c6", name:"角動量守恆時動能怎麼變", ans:p=>(p.M/2+p.m)/(p.M/2+p.m/p.n**2), gen:(k,pick)=>{const M=pick([1,2,3,4,5,6,8,10]),m=pick([0.5,1,1.5,2,3,4]),n=pick([2,3,4]),I0=M/2+m,I1=M/2+m/n/n,r=I0/I1;return{p:{M,m,n},
 q:R`質量 $${M}\,\mathrm{kg}$ 的均勻圓盤可繞中心軸自由轉動，邊緣站著 $${m}\,\mathrm{kg}$ 的小蟲（當成質點），一起轉動。小蟲走到距中心 $R/${n}$ 處。系統的動能變成原來的幾倍？`,
 o:[[R`$${num(r)}$ 倍`,r],["$1$ 倍",1,"以為動能守恆；小蟲走動時內力會作功，守恆的是角動量。"],[R`$${num(1/r)}$ 倍`,1/r,"比例放反了；I 變小，ω 變大，動能 ℓ²/2I 變大。"],[R`$${num(r*r)}$ 倍`,r*r,"只算了 ω 變大的效果（ω² 變 (I₀/I)² 倍），忘了 I 也變小；K = ½Iω² 只變 I₀/I 倍。"]],
 w:[R`$I_0=\tfrac12MR^2+mR^2$，$I=\tfrac12MR^2+m\left(\tfrac R{${n}}\right)^2$。`,R`角動量守恆 $I_0\omega_0=I\omega$；$K=\dfrac{\ell^2}{2I}$，所以 $\dfrac{K}{K_0}=\dfrac{I_0}{I}$。`,R`$\dfrac{K}{K_0}=\dfrac{${M/2}+${m}}{${M/2}+${num(m/n/n)}}=${num(r)}$（台大例 36）。`]}}},
{id:"c7_prec", card:"c7c7", name:"陀螺的進動角速度", ans:p=>p.M*g*p.r/(p.I*2*Math.PI*p.f/60), gen:(k,pick)=>{const M=pick([0.5,1,1.5,2,2.5,3]),r=pick([0.1,0.2,0.3,0.4,0.5]),I=pick([0.2,0.5,0.8,1,1.1,1.5,2]),f=pick([300,400,500,600,800,1000,1200]),w=2*PI*f/60,O=M*g*r/(I*w),U=R`\,\mathrm{rad/s}`;return{p:{M,r,I,f},
 q:R`陀螺的轉輪質量 $${M}\,\mathrm{kg}$、轉動慣量 $${I}\,\mathrm{kg\cdot m^2}$，以 $${f}\,\mathrm{rev/min}$ 自轉；水平轉軸架在距轉輪 $${r}\,\mathrm m$ 的支點上。進動角速度是多少？（$g=9.8$）`,
 o:[[R`$${num(O)}${U}$`,O],[R`$${num(M*g*r/(I*f))}${U}$`,M*g*r/(I*f),"rpm 沒有換成 rad/s。"],[R`$${num(I*w/(M*g*r))}${U}$`,I*w/(M*g*r),"公式上下顛倒；自轉愈快，進動愈慢。"],[R`$${num(O/(2*PI))}${U}$`,O/(2*PI),"多除了 2π；那是進動頻率（Hz），不是角速度。"]],
 w:[R`$\omega=\dfrac{2\pi\times${f}}{60}=${num(w)}\,\mathrm{rad/s}$，自轉角動量 $L=I\omega$。`,R`重力力矩 $\tau=Mgr$ 使 $L$ 的方向轉動：$\Omega=\dfrac{Mgr}{I\omega}$。`,R`$\Omega=\dfrac{${M}\times9.8\times${r}}{${I}\times${num(w)}}=${num(O)}${U}$（台綜大例 41）。`]}}},
{id:"c7_cm", card:"c7c1", name:"圓弧、扇形、圓錐的質心", ans:p=>p.ty===2?0.75*p.r:p.ty===0?p.r*Math.sin(p.a)/p.a:2*p.r*Math.sin(p.a)/(3*p.a), gen:(k,pick)=>{const r=pick([6,9,10,12,15,20,24,30]),ty=k(0,2),U=R`\,\mathrm{cm}`,O=(x,y)=>[R`$${num(x)}${U}$`,x,y];
 if(ty===2)return{p:{r,ty},q:R`高 $${r}\,\mathrm{cm}$ 的均勻實心圓錐，質心距「錐頂」多遠？`,o:[O(0.75*r),O(r/2,"以為在高度的中點；圓錐靠底面的質量比較多。"),O(2*r/3,"和三角形的 2/3 搞混。"),O(r/4,"量錯端點：距錐頂 ¾h，距底面才是 ¼h。")].map((x,i)=>i?x:x.slice(0,2)),
  w:[R`取厚 $dz$ 的薄圓盤：半徑 $\tfrac Rhz$，$dm\propto z^2dz$。`,R`$z_{CM}=\dfrac{\int_0^h z^3dz}{\int_0^h z^2dz}=\tfrac34h=${num(0.75*r)}${U}$（台大例 3）。`]};
 const[a,an]=pick([[PI/2,"180^\\circ"],[PI/3,"120^\\circ"],[PI/4,"90^\\circ"],[PI/6,"60^\\circ"]]),arc=r*Math.sin(a)/a,sec=2*arc/3,deg=r*Math.sin(a)/(a*180/PI);
 if(ty===0)return{p:{r,ty,a},q:R`半徑 $${r}\,\mathrm{cm}$、圓心角 $${an}$ 的均勻細圓弧線，質心距圓心多遠？`,o:[[R`$${num(arc)}${U}$`,arc],O(sec,"用了扇形（面）的公式；細線的質量全部在半徑 r 上。"),O(r*Math.sin(a),"忘了除以 α。"),O(deg,"半角 α 用了度數；公式裡的 α 要用弧度。")],
  w:[R`半角 $\alpha=${num(a)}\,\mathrm{rad}$，$dm=\mu r\,d\theta$，$x=r\cos\theta$。`,R`$\overline{oc}=\dfrac{\int_{-\alpha}^{\alpha}r\cos\theta\,d\theta}{2\alpha}=\dfrac{r\sin\alpha}{\alpha}=${num(arc)}${U}$（例 1）。`]};
 return{p:{r,ty,a},q:R`半徑 $${r}\,\mathrm{cm}$、圓心角 $${an}$ 的均勻扇形薄板，質心距圓心多遠？`,o:[[R`$${num(sec)}${U}$`,sec],O(arc,"用了圓弧（線）的公式；扇形的質量有一部分靠近圓心。"),O(2*r/3,"和三角形的 2/3 搞混，忘了圓弧邊的修正。"),O(2*deg/3,"半角 α 用了度數；公式裡的 α 要用弧度。")],
  w:[R`把扇形切成半徑 $\eta$ 的細圓弧，每條的質心在 $\dfrac{\eta\sin\alpha}{\alpha}$，質量 $\propto\eta$。`,R`$\overline{oc}=\dfrac{2r\sin\alpha}{3\alpha}=${num(sec)}${U}$（例 2）。`]};}},
{id:"c7_brick", card:"c7c1", name:"疊磚最多伸出多遠", ans:p=>{let s=0;for(let i=1;i<=p.N;i++)s+=1/i;return p.L*s/2;}, gen:(k,pick)=>{const N=k(3,7),L=pick([12,18,20,24,30,36,40,48,60]),H=n=>{let s=0;for(let i=1;i<=n;i++)s+=1/i;return s;},h=L*H(N)/2,U=R`\,\mathrm{cm}`;return{p:{N,L},
 q:R`$${N}$ 塊相同的均勻磚塊，每塊長 $${L}\,\mathrm{cm}$，一塊疊一塊向外伸出桌邊。最上面那塊的外緣最多能伸出桌邊多遠而不倒？`,
 o:[[R`$${num(h)}${U}$`,h],[R`$${num(N*L/2)}${U}$`,N*L/2,"以為每塊都能伸出半塊；越下面的磚要撐的重量越多，伸出量越小。"],[R`$${num(L*(1-2**-N))}${U}$`,L*(1-2**-N),"以為每塊的伸出量依次減半；實際是 L/2、L/4、L/6…（L/2N）。"],[R`$${num(L*H(N-1)/2)}${U}$`,L*H(N-1)/2,"少算了最下面那塊伸出桌邊的部分。"]],
 w:[R`由上往下第 $n$ 塊：上面 $n-1$ 塊的總質心要落在它的邊緣，得伸出 $a_n=\dfrac{L}{2n}$。`,R`$h=\dfrac L2\left(1+\tfrac12+\cdots+\tfrac1{${N}}\right)=${num(h)}${U}$（例 4：4 塊時 $\tfrac{25}{24}L$）。`]}}},
]});
})();
