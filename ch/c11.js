/* Ch11 波動（講義 p.336–371）。空氣中聲速預設 340 m/s，g = 9.8 m/s² */
(() => { const { R, num, add } = BANK;
/* 選項：正解 + 依序挑和已選選項差 6% 以上的陷阱，湊滿 4 個 */
const O = (D, v, c, t = 0.06) => { const o = [[D(v), v]]; for (const [x, w] of c) { if (o.length === 4) break; if (isFinite(x) && o.every(([, y]) => Math.abs(x - y) > t * Math.max(Math.abs(x), Math.abs(y)))) o.push([D(x), x, w]); } return o; };
const U = u => x => "$" + num(x) + (u ? "\\," + u : "") + "$";
const three = (pick, F) => { const ds = []; while (ds.length < 3) { const x = pick(F); if (!ds.includes(x)) ds.push(x); } return ds; };
const PI = Math.PI, sq = Math.sqrt, G = 9.8, lg = Math.log10, VS = 340, D2R = x => x * PI / 180;
const UV = U(R`\mathrm{m/s}`), UM = U(R`\mathrm m`), UC = U(R`\mathrm{cm}`), UCS = U(R`\mathrm{cm/s}`), UCS2 = U(R`\mathrm{cm/s^2}`), UHZ = U(R`\mathrm{Hz}`), UKHZ = U(R`\mathrm{kHz}`), US = U(R`\mathrm s`), UMU = U(R`\mathrm{kg/m}`), UDB = U(R`\mathrm{dB}`), UX = U(R`\text{倍}`);
add({ id: "c11", sub: "wo", name: "Ch11 波動", when: "波動光學", learned: true,
cards: [
  ["c11c1", "行進波的描述", R`y=y_m\sin(kx-\omega t+\phi),\quad v=\dfrac{\omega}{k}=f\lambda`, [R`$k=\dfrac{2\pi}{\lambda}$、$\omega=\dfrac{2\pi}{T}=2\pi f$；$kx-\omega t$ 往 $+x$ 走，$kx+\omega t$ 往 $-x$ 走。`, R`只要寫成 $f(x\mp vt)$ 就是行進波；$\sin[(kx)^2+(\omega t)^2]$ 不是（講義例 3）。`, R`質點速度 $\dfrac{\partial y}{\partial t}$，最大值 $\omega y_m$；最大加速度 $\omega^2y_m$（講義例 1）。`, R`波動方程式 $\dfrac{\partial^2y}{\partial t^2}=v^2\dfrac{\partial^2y}{\partial x^2}$。`]],
  ["c11c2", "弦波的波速、功率與反射", R`v=\sqrt{\dfrac F\mu},\qquad P_{av}=\tfrac12\mu v\,\omega^2y_m^2=\tfrac12\sqrt{F\mu}\,\omega^2y_m^2`, [R`由波動方程式比對係數可得 $\mu=\dfrac{Fk^2}{\omega^2}$（講義例 4）。`, R`垂掛的繩子：距下端 $x$ 處 $v=\sqrt{gx}$，脈波由下到上 $t=2\sqrt{\dfrac Lg}$（講義例 5）。`, R`固定端反射反相、自由端同相；輕繩→重繩反射波反相，重繩→輕繩同相；透射波永遠同相、頻率不變（講義例 8）。`, R`功率 $\propto y_m^2\,\omega^2\sqrt{F\mu}$：振幅加倍功率 4 倍（講義例 8）。`]],
  ["c11c3", "聲波與聲音強度", R`v=\sqrt{\dfrac B\rho}=\sqrt{\dfrac{\gamma RT}{M}},\qquad \beta=10\log\dfrac{I}{I_0}`, [R`空氣中 $v\approx331+0.6t$（$t$ 用 °C，講義例 10）。$I_0=10^{-12}\,\mathrm{W/m^2}$。`, R`點聲源 $I=\dfrac{P}{4\pi r^2}$；$\beta_2-\beta_1=20\log\dfrac{r_1}{r_2}$（講義例 13）。`, R`$N$ 個相同聲源：強度 $N$ 倍，位準加 $10\log N$（兩個 +3 dB，講義例 12）。`, R`壓力振幅 $\Delta p_m=\rho\omega vS_m$，壓力和位移相差 $\pi/2$。`]],
  ["c11c4", "都卜勒效應", R`f'=\dfrac{v\pm v_o}{v\mp v_s}\,f`, [R`分子是觀察者：朝聲源動取 $+$；分母是聲源：朝觀察者動取 $-$。靠近就變高。`, R`回聲：牆先當觀察者、再當聲源；蝙蝠 $f''=\dfrac{v+u}{v-u}f$（講義例 16）。`, R`有風時把 $v$ 換成 $v\pm v_{\text{風}}$（順著聲音傳播方向取 $+$，講義例 17）。`, R`兩救護車一靜一遠離：拍頻 $f-\dfrac{v}{v+v_s}f$（講義例 21）；聲源朝牆跑時，後方聽到的拍頻 = 反射波頻率 − 直接波頻率（講義例 22）。`]],
  ["c11c5", "波的干涉與拍", R`y=2y_m\cos\tfrac{\phi}{2}\,\sin\!\left(kx-\omega t+\tfrac{\phi}{2}\right),\qquad f_b=|f_1-f_2|`, [R`$\phi=2n\pi$ 建設性；$\phi=(2n+1)\pi$ 破壞性。`, R`振幅不同用相量：$A=\sqrt{A_1^2+A_2^2+2A_1A_2\cos\phi}$（講義例 18）。`, R`拍：聽到的頻率是平均 $\dfrac{f_1+f_2}{2}$，強弱變化的頻率是 $|f_1-f_2|$。`]],
  ["c11c6", "駐波：弦與空氣柱", R`\text{弦、開管 } L=n\dfrac{\lambda}{2};\quad \text{閉管 } L=(2n-1)\dfrac{\lambda}{4}`, [R`駐波 $y=2y_m\sin kx\cos\omega t$；相鄰節點相距 $\dfrac{\lambda}{2}$（講義例 23）。`, R`弦：$f_n=\dfrac{n}{2L}\sqrt{\dfrac F\mu}$；共振波長只和 $L$ 有關，換粗細只改頻率（講義例 24、25）。`, R`開管 $f_n=\dfrac{nv}{2L}$；閉管只有奇數諧音 $f=\dfrac{(2n-1)v}{4L}$（講義例 27）。`, R`音叉 + 水位：共振管長 $\dfrac{(2n-1)v}{4f}$，相鄰兩次相差 $\dfrac{\lambda}{2}$（講義例 26）。`]],
],
templates: [
{id:"c11_wave", card:"c11c1", name:"由波函數求波速、波長或頻率", ans:p=>[p.w/p.k,2*PI/p.k,p.w/(2*PI)][p.a], gen:(k,pick)=>{
 const kk=pick([0.5,1.5,2,2.5,3,4,5,6,8]),w=pick([2,3,4,5,6,8,10,12,15,20,30,50,100]),A=pick([1,2,3,5,0.5]),a=pick([0,1,2]);
 const nm=["波速","波長","頻率"][a],v=[w/kk,2*PI/kk,w/(2*PI)][a],D=[UV,UM,UHZ][a];
 const c=[[[kk/w,"v = ω/k，比例倒過來了。"],[w*kk,"v = ω/k，是除不是乘。"],[w/(2*PI*kk),"ω/k 已經是波速，不用再除 2π。"],[2*PI*w/kk,"ω/k 已經是波速，不用再乘 2π。"]],
  [[1/kk,"k = 2π/λ，不是 1/λ。"],[2*PI*kk,"λ = 2π/k，比例倒過來了。"],[PI/kk,"λ = 2π/k，不是 π/k。"],[w/kk,"那是波速 ω/k。"]],
  [[w,"ω 是角頻率，f = ω/2π。"],[2*PI/w,"那是週期 T = 2π/ω。"],[w/PI,"f = ω/(2π)，少了 2。"],[w/kk,"那是波速 ω/k。"]]][a];
 return{p:{k:kk,w,a},q:R`一弦波為 $y=${A}\sin(${kk}x-${w}t)$（$y$ 以 cm、$x$ 以 m、$t$ 以 s 計）。此波的${nm}是多少？`,
  o:O(D,v,c),w:[R`對照 $y=y_m\sin(kx-\omega t)$：$k=${kk}\,\mathrm{rad/m}$、$\omega=${w}\,\mathrm{rad/s}$。`,[R`$v=\dfrac{\omega}{k}=${num(v)}\,\mathrm{m/s}$（往 $+x$ 方向）。`,R`$\lambda=\dfrac{2\pi}{k}=${num(v)}\,\mathrm m$。`,R`$f=\dfrac{\omega}{2\pi}=${num(v)}\,\mathrm{Hz}$。`][a]]}}},
{id:"c11_umax", card:"c11c1", name:"弦上質點的最大速率與加速度", ans:p=>p.a?p.w*p.w*p.A:p.w*p.A, gen:(k,pick)=>{
 const A=pick([0.5,1,2,3,4,5]),kk=pick([0.5,1,2,3,4]),w=pick([2,3,4,5,6,8,10,20]),a=pick([0,1]),v=a?w*w*A:w*A;
 const c=a?[[w*A,"ωy_m 是最大速率；加速度要再乘 ω。"],[w*A*A,"a_max = ω²y_m，是 ω 平方，不是 y_m 平方。"],[(w/kk)**2*A,"要用角頻率 ω，不是波速。"],[w*w*A/2,"a_max = ω²y_m，沒有 ½。"]]
  :[[w/kk,"ω/k 是波的傳播速度，不是質點的振動速度。"],[w*w*A,"那是最大加速度 ω²y_m。"],[A/w,"v_max = ωy_m，要乘 ω。"],[2*PI*w*A,"ω 已經是角頻率，不用再乘 2π。"]];
 return{p:{A,w,a},q:R`弦波 $y=${A}\sin(${kk===1?"":kk}x-${w}t)$（$x$、$y$ 以 cm，$t$ 以 s 計）。弦上質點的最大${a?"加速度":"振動速率"}是多少？`,
  o:O(a?UCS2:UCS,v,c),w:[R`$\dfrac{\partial y}{\partial t}=-${num(w*A)}\cos(${kk===1?"":kk}x-${w}t)$，${a?R`$\dfrac{\partial^2y}{\partial t^2}=-${num(w*w*A)}\sin(\cdots)$`:"最大值 ωy_m"}（講義例 1）。`,R`${a?"最大加速度 ":"最大速率 "}$${a?R`\omega^2y_m`:R`\omega y_m`}=${num(v)}\,${a?R`\mathrm{cm/s^2}`:R`\mathrm{cm/s}`}$；和波速 $\omega/k$ 無關。`]}}},
{id:"c11_str", card:"c11c2", name:"弦上的波速", ans:p=>sq(p.F/(p.m/1000/p.L)), gen:(k,pick)=>{
 const m=pick([2,5,10,20,50,80]),L=pick([0.5,1,2,4,5]),F=pick([10,20,50,80,100,200,500]),mu=m/1000/L,v=sq(F/mu);
 return{p:{m,L,F},q:R`一條長 $${L}\,\mathrm m$、質量 $${m}\,\mathrm g$ 的繩子，拉緊的張力為 $${F}\,\mathrm N$。繩上橫波的波速是多少？`,
  o:O(UV,v,[[sq(F*L/m),"質量要換成 kg。"],[F/mu,"v = √(F/μ)，要開根號。"],[sq(F/(m/1000)),"μ 是線密度：質量除以長度。"],[sq(F*mu),"v = √(F/μ)，μ 在分母。"]]),
  w:[R`$\mu=\dfrac{${m}\times10^{-3}}{${L}}=${num(mu)}\,\mathrm{kg/m}$。`,R`$v=\sqrt{\dfrac F\mu}=\sqrt{\dfrac{${F}}{${num(mu)}}}=${num(v)}\,\mathrm{m/s}$。`]}}},
{id:"c11_mu", card:"c11c2", name:"由波函數與張力求線密度", ans:p=>p.F*p.k*p.k/(p.w*p.w), gen:(k,pick)=>{
 const kk=pick([0.1,0.2,0.5,1,2]),w=pick([5,10,20,40,50,100]),F=pick([2,5,10,20,50]),A=pick([0.01,0.02,0.05]),mu=F*kk*kk/(w*w);
 return{p:{k:kk,w,F},q:R`一繩上的波 $y=${A}\sin(${kk}x-${w}t+\tfrac{\pi}{2})$（SI 制），繩的張力為 $${F}\,\mathrm N$。繩的線密度是多少？`,
  o:O(UMU,mu,[[F*kk/w,"v = ω/k，代入 μ = F/v² 時要平方。"],[F*w*w/(kk*kk),"v = ω/k，μ = F k²/ω²，比例倒過來了。"],[F/(w/kk),"μ = F/v²，不是 F/v。"],[sq(F)*kk/w,"v = √(F/μ) ⇒ μ = F/v²，F 不用開根號。"]]),
  w:[R`波速 $v=\dfrac{\omega}{k}=\dfrac{${w}}{${kk}}=${num(w/kk)}\,\mathrm{m/s}$（講義例 4）。`,R`$\mu=\dfrac{F}{v^2}=\dfrac{Fk^2}{\omega^2}=${num(mu)}\,\mathrm{kg/m}$。`]}}},
{id:"c11_rope", card:"c11c2", name:"垂掛繩子上的脈波", ans:p=>p.a?sq(G*p.x):2*sq(p.L/G), gen:(k,pick)=>{
 const L=pick([1,2,2.5,3,4,5,8,10]),a=pick([0,1]),x=pick([0.25,0.5,0.75])*L,t=2*sq(L/G),v=sq(G*x);
 return{p:{L,a,x},q:a?R`長 $${L}\,\mathrm m$ 的均勻繩子上端固定、自然下垂。距下端 $${x}\,\mathrm m$ 處的橫波波速是多少？`:R`長 $${L}\,\mathrm m$ 的均勻繩子上端固定、自然下垂。在下端產生的脈波傳到上端需要多少時間？`,
  o:a?O(UV,v,[[sq(G*L),"張力只要撐住下方那段 x 的重量，不是整條繩。"],[sq(G*(L-x)),"x 是從下端量起，下方繩長是 x。"],[G*x,"v = √(F/μ) = √(gx)，要開根號。"],[sq(2*G*x),"那是自由落下 x 的速率；波速是 √(gx)。"]])
   :O(US,t,[[sq(L/G),"v = √(gx) 不是常數，要積分 dx/√(gx)，得到 2√(L/g)。"],[sq(2*L/G),"那是繩子自由落下 L 的時間。"],[2*PI*sq(L/G),"這不是單擺問題。"],[L/sq(G*L),"不能用頂端的波速算整段，波越往上越快。"]]),
  w:a?[R`距下端 $x$ 處的張力撐住下方繩重：$F=\mu gx$（講義例 5）。`,R`$v=\sqrt{\dfrac F\mu}=\sqrt{gx}=${num(v)}\,\mathrm{m/s}$。`]
   :[R`$v=\sqrt{gx}=\dfrac{dx}{dt}$，$t=\displaystyle\int_0^L\dfrac{dx}{\sqrt{gx}}=2\sqrt{\dfrac Lg}$（講義例 5）。`,R`$t=2\sqrt{\dfrac{${L}}{9.8}}=${num(t)}\,\mathrm s$。`]}}},
{id:"c11_pow", card:"c11c2", name:"弦波功率隨振幅、張力、線密度的變化", ans:p=>p.a*p.a*sq(p.b*p.c)*p.d*p.d, gen:(k,pick)=>{
 let a,b,c,d;do{a=pick([1,1,2,3,0.5]);b=pick([1,1,2,4,0.5]);c=pick([1,1,2,4,0.5]);d=pick([1,1,2,0.5]);}while([a,b,c,d].filter(x=>x!==1).length<2);
 const r=a*a*sq(b*c)*d*d,ch=[];if(a!==1)ch.push(`振幅變為原來的 $${a}$ 倍`);if(b!==1)ch.push(`張力變為 $${b}$ 倍`);if(c!==1)ch.push(`線密度變為 $${c}$ 倍`);if(d!==1)ch.push(`頻率變為 $${d}$ 倍`);
 return{p:{a,b,c,d},q:`弦上的正弦波，若${ch.join("、")}，其餘不變，傳遞的平均功率變為原來的幾倍？`,
  o:O(UX,r,[[a*sq(b*c)*d*d,"功率和振幅的平方成正比。"],[a*a*b*c*d*d,"P = ½√(Fμ)ω²y_m²，F 和 μ 是開根號。"],[a*a*sq(b/c)*d*d,"μv = μ√(F/μ) = √(Fμ)，μ 在根號的分子。"],[a*a*sq(b*c)*d,"功率和頻率（ω）的平方成正比。"],[a*a*sq(c/b)*d*d,"√(Fμ)：張力也在分子。"],[a*a*d*d,"張力、線密度也會影響功率：P ∝ √(Fμ)。"]]),
  w:[R`$P_{av}=\tfrac12\mu v\omega^2y_m^2=\tfrac12\sqrt{F\mu}\,\omega^2y_m^2$（講義例 8）。`,R`倍數 $=${a}^2\cdot\sqrt{${b}\cdot${c}}\cdot${d}^2=${num(r)}$。`]}}},
{id:"c11_db", card:"c11c3", name:"點聲源的聲音強度位準", ans:p=>10*lg(p.P/(4*PI*p.r*p.r)/1e-12), gen:(k,pick)=>{
 const P=pick([0.01,0.05,0.1,0.5,1,2,5,10,50]),r=pick([1,2,5,10,20,50,100]),I=P/(4*PI*r*r),b=10*lg(I/1e-12);
 return{p:{P,r},q:R`一個點聲源向四面八方均勻發出 $${P}\,\mathrm W$ 的聲功率。距離 $${r}\,\mathrm m$ 處的聲音強度位準約多少？（$I_0=10^{-12}\,\mathrm{W/m^2}$）`,
  o:O(UDB,b,[[10*lg(P/(2*PI*r*r)/1e-12),"向四面八方傳播，面積是整個球面 4πr²。"],[20*lg(I/1e-12),"強度位準是 10 log(I/I₀)；20 log 是用在振幅或距離比。"],[10*lg(P/(4*PI*r)/1e-12),"面積是 4πr²，r 要平方。"],[lg(I/1e-12),"單位是 dB（分貝），要乘 10。"]]),
  w:[R`$I=\dfrac{P}{4\pi r^2}=\dfrac{${P}}{4\pi\cdot${r}^2}=${num(I)}\,\mathrm{W/m^2}$。`,R`$\beta=10\log\dfrac{I}{I_0}=${num(b)}\,\mathrm{dB}$。`]}}},
{id:"c11_db2", card:"c11c3", name:"改變距離與聲源數目的分貝變化", ans:p=>p.b+10*lg(p.N)+20*lg(p.r1/p.r2), gen:(k,pick)=>{
 let N,r1,r2;do{N=pick([1,2,4,10]);r1=pick([1,2,5,10]);r2=pick([1,2,4,5,10,20]);}while(N===1&&r1===r2||N===1&&false);
 const b=pick([50,60,70,80,90]),x=b+10*lg(N)+20*lg(r1/r2);
 return{p:{b,N,r1,r2},q:R`一個喇叭在距離 $${r1}\,\mathrm m$ 處的聲音強度位準是 $${b}\,\mathrm{dB}$。若改成 $${N}$ 個相同的喇叭（不同調、強度相加），在距離 $${r2}\,\mathrm m$ 處聽，強度位準約多少？`,
  o:O(UDB,x,[[b+20*lg(N)+20*lg(r1/r2),"N 個聲源強度變 N 倍，位準加 10 log N。"],[b+10*lg(N)+10*lg(r1/r2),"強度和距離平方成反比，位準差是 20 log(r₁/r₂)。"],[b+10*lg(N)-20*lg(r1/r2),"距離變遠位準變小，符號弄反了。"],[b*N*(r1/r2)**2,"分貝是對數，不能直接乘倍數。"],[b+10*N*0+3*N+20*lg(r1/r2),"每加一個相同聲源不是固定加 3 dB，是加 10 log N。"]]),
  w:[R`強度 $\propto\dfrac{N}{r^2}$，所以 $\Delta\beta=10\log N+20\log\dfrac{r_1}{r_2}$（講義例 12、13）。`,R`$\beta=${b}+10\log ${N}+20\log\dfrac{${r1}}{${r2}}=${num(x)}\,\mathrm{dB}$。`]}}},
{id:"c11_dop", card:"c11c4", name:"都卜勒效應：聽到的頻率", ans:p=>p.f*(VS+p.so*p.vo)/(VS-p.ss*p.vs), gen:(k,pick)=>{
 let vs,vo;do{vs=pick([0,20,34,40,50,68,85]);vo=pick([0,10,17,20,30,34]);}while(vs+vo===0);
 const ss=pick([1,-1]),so=pick([1,-1]),f=pick([400,500,600,680,800,1000]),x=f*(VS+so*vo)/(VS-ss*vs);
 const S=vs?`火車以 $${vs}\\,\\mathrm{m/s}$ ${ss>0?"朝向":"遠離"}觀察者行駛`:"火車停在站內",Ob=vo?`觀察者以 $${vo}\\,\\mathrm{m/s}$ ${so>0?"朝向":"遠離"}火車移動`:"觀察者站著不動";
 return{p:{f,vs,vo,ss,so},q:`火車汽笛的頻率是 $${f}\\,\\mathrm{Hz}$，${S}，${Ob}。聲速 $340\\,\\mathrm{m/s}$，觀察者聽到的頻率是多少？`,
  o:O(UHZ,x,[[f*(VS+ss*vs)/(VS-so*vo),"分子放觀察者、分母放聲源，兩者弄反了。"],[f*(VS-so*vo)/(VS+ss*vs),"靠近頻率變高、遠離變低，正負號用反了。"],[f*(VS+so*vo+ss*vs)/VS,"聲源的速度要放在分母。"],[f*VS/(VS-ss*vs-so*vo),"觀察者的速度要放在分子。"],[vo?f*VS/(VS-ss*vs):NaN,"觀察者自己也在動，分子要用 v ± v_o。"],[vs?f*(VS+so*vo)/VS:NaN,"聲源也在動，分母要用 v ∓ v_s。"],[f,"有相對運動，頻率會改變。"]],0.02),
  w:[R`$f'=\dfrac{v\pm v_o}{v\mp v_s}f$：觀察者朝聲源取分子 $+$；聲源朝觀察者取分母 $-$。`,R`$f'=\dfrac{340${so*vo>=0?"+":"-"}${vo}}{340${ss*vs>0?"-":"+"}${vs}}\cdot${f}=${num(x)}\,\mathrm{Hz}$。`]}}},
{id:"c11_echo", card:"c11c4", name:"朝牆移動的聲源：回聲與拍頻", ans:p=>p.a?p.f*VS/(VS-p.u)-p.f*VS/(VS+p.u):p.f*(VS+p.u)/(VS-p.u), gen:(k,pick)=>{
 const u=pick([5,8,10,15,20,25,30]),f=pick([20,30,39,40,50]),a=pick([0,1]),fw=f*VS/(VS-u),fd=f*VS/(VS+u),x=a?fw-fd:f*(VS+u)/(VS-u);
 return{p:{u,f,a},q:a?R`一個聲源以 $${u}\,\mathrm{m/s}$ 朝一面牆移動，發出 $${f}\,\mathrm{kHz}$ 的聲波。站在聲源後方（同一直線上）的靜止觀察者，同時聽到直接傳來的聲音與牆的反射聲，拍頻是多少？（聲速 $340\,\mathrm{m/s}$）`
   :R`蝙蝠以 $${u}\,\mathrm{m/s}$ 朝一面牆飛去，發出 $${f}\,\mathrm{kHz}$ 的超音波。蝙蝠聽到牆反射回來的頻率是多少？（聲速 $340\,\mathrm{m/s}$）`,
  o:a?O(UKHZ,x,[[fw-f,"直接傳來的聲音是聲源遠離觀察者，頻率也變了，不是原頻率。"],[f-fd,"反射波的頻率也變了，不是原頻率。"],[fw,"那是反射波的頻率；拍頻要再減去直接波的頻率。"],[fw+fd,"拍頻是兩頻率的差，不是和。"]])
   :O(UKHZ,x,[[fw,"牆收到 f v/(v − u) 後再反射，蝙蝠朝反射波飛去，分子還要乘 (v + u)。"],[f*(VS+u)/VS,"蝙蝠發聲時是運動的聲源，分母要 (v − u)。"],[f*(VS-u)/(VS+u),"互相靠近頻率變高，比例倒過來了。"],[f*(VS/(VS-u))**2,"回程蝙蝠是觀察者（分子 v + u），不是聲源。"]],0.02),
  w:a?[R`牆收到並反射：$f_w=\dfrac{v}{v-u}f=${num(fw)}\,\mathrm{kHz}$；直接波（聲源遠離觀察者）$f_d=\dfrac{v}{v+u}f=${num(fd)}\,\mathrm{kHz}$（講義例 22）。`,R`拍頻 $f_b=f_w-f_d=${num(x)}\,\mathrm{kHz}$。`]
   :[R`牆收到：$f_w=\dfrac{v}{v-u}f$；牆當靜止聲源，蝙蝠當朝它前進的觀察者：$f''=\dfrac{v+u}{v}f_w=\dfrac{v+u}{v-u}f$（講義例 16）。`,R`$f''=\dfrac{340+${u}}{340-${u}}\cdot${f}=${num(x)}\,\mathrm{kHz}$。`]}}},
{id:"c11_amb", card:"c11c4", name:"由拍頻求救護車的速率", ans:p=>p.fb*VS/(p.f-p.fb), gen:(k,pick)=>{
 const f=pick([500,600,700,800,1000]),fb=pick([5,10,15,20,25,30,40]),v=fb*VS/(f-fb);
 return{p:{f,fb},q:R`兩輛救護車的警笛頻率都是 $${f}\,\mathrm{Hz}$。觀察者站在兩車之間，一輛停著，另一輛遠離觀察者行駛，觀察者聽到 $${fb}\,\mathrm{Hz}$ 的拍頻。遠離的救護車速率是多少？（聲速 $340\,\mathrm{m/s}$，無風）`,
  o:O(UV,v,[[2*fb*VS/f,"這不是回聲問題，只有一次都卜勒效應。"],[fb*VS/(2*f),"f_b = f − f v/(v + v_s)，沒有 ½。"],[VS*(f-fb)/fb,"比例倒過來了，速率不會超過聲速。"],[fb*VS/(f+fb),"遠離的頻率是 f − f_b，不是 f + f_b。"],[fb*VS/f,"要用遠離後聽到的頻率 f − f_b 來算。"]]),
  w:[R`遠離的車：$f'=\dfrac{v}{v+v_s}f$；拍頻 $f_b=f-f'$，所以 $f'=${f}-${fb}=${f-fb}\,\mathrm{Hz}$（講義例 21）。`,R`$v_s=\dfrac{f_bv}{f-f_b}=\dfrac{${fb}\cdot340}{${f-fb}}=${num(v)}\,\mathrm{m/s}$。`]}}},
{id:"c11_ph", card:"c11c5", name:"兩波疊加的合成振幅", ans:p=>sq(p.A*p.A+p.B*p.B+2*p.A*p.B*Math.cos(D2R(p.f))), gen:(k,pick)=>{
 let A,B;do{A=pick([1,2,3,4,5,6]);B=pick([1,2,3,4,5,6,8]);}while(A===B);
 const f=pick([30,45,60,90,120,135,150]),c=Math.cos(D2R(f)),x=sq(A*A+B*B+2*A*B*c);
 return{p:{A,B,f},q:R`兩個同頻率、同方向的波，振幅分別為 $${A}\,\mathrm{cm}$ 與 $${B}\,\mathrm{cm}$，相位差 $${f}{}^\circ$。合成波的振幅是多少？`,
  o:O(UC,x,[[A+B,"只有同相（相位差 0）時振幅才直接相加。"],[sq(A*A+B*B),"只有相位差 90° 才是畢氏定理，要加 2A₁A₂cos φ。"],[sq(A*A+B*B-2*A*B*c),"相量相加用 +2A₁A₂cos φ；減號是兩相量的差。"],[(A+B)*Math.cos(D2R(f/2)),"2y_m cos(φ/2) 只適用於兩波振幅相同。"],[Math.abs(A-B),"只有反相（相位差 180°）時才是相減。"],[A+B*c,"要用相量（餘弦定理）求合成振幅。"]]),
  w:[R`相量相加（餘弦定理）：$A=\sqrt{A_1^2+A_2^2+2A_1A_2\cos\phi}$（講義例 18）。`,R`$A=\sqrt{${A}^2+${B}^2+2\cdot${A}\cdot${B}\cos${f}{}^\circ}=${num(x)}\,\mathrm{cm}$。`]}}},
{id:"c11_snd", card:"c11c3", name:"氣體中的聲速", ans:p=>sq(p.g*8.314*(p.t+273)/(p.M/1000)), gen:(k,pick)=>{
 const [nm,g,M]=pick([["空氣",1.4,29],["氦氣",1.67,4],["氫氣",1.4,2],["氮氣",1.4,28],["氬氣",1.67,40],["氧氣",1.4,32]]),t=pick([0,20,27,37,100,127]),T=t+273,v=sq(g*8.314*T/(M/1000));
 return{p:{g,M,t},q:R`${nm}的 $\gamma=${g}$、莫耳質量 $${M}\,\mathrm{g/mol}$。溫度 $${t}{}^\circ\mathrm C$ 時，其中的聲速約多少？（$R=8.314\,\mathrm{J/(mol\cdot K)}$）`,
  o:O(UV,v,[[t?sq(g*8.314*t/(M/1000)):NaN,"溫度要用絕對溫度 K。"],[sq(g*8.314*T/M),"莫耳質量要換成 kg/mol。"],[sq(8.314*T/(M/1000)),"聲波是絕熱過程，要乘 γ。"],[331+0.6*t,"331 + 0.6t 只適用於空氣。"],[g*sq(8.314*T/(M/1000)),"γ 也在根號裡。"]]),
  w:[R`$v=\sqrt{\dfrac B\rho}$，絕熱時 $B=\gamma p$，所以 $v=\sqrt{\dfrac{\gamma RT}{M}}$（講義例 10）。`,R`$v=\sqrt{\dfrac{${g}\cdot8.314\cdot${T}}{${M}\times10^{-3}}}=${num(v)}\,\mathrm{m/s}$。`]}}},
{id:"c11_strf", card:"c11c6", name:"弦的共振頻率", ans:p=>p.n/(2*p.L/100)*sq(p.F/(p.mu/1000)), gen:(k,pick)=>{
 const L=pick([50,60,65,80,89.4,100]),mu=pick([1,2,5,7.16,10]),F=pick([50,80,100,152,200]),n=pick([1,2,3,4]),v=sq(F/(mu/1000)),f=n*v/(2*L/100);
 return{p:{L,mu,F,n},q:R`兩端固定的弦長 $${L}\,\mathrm{cm}$、線密度 $${mu}\,\mathrm{g/m}$、張力 $${F}\,\mathrm N$。弦上出現 $${n}$ 個波腹的駐波時，振動頻率是多少？`,
  o:O(UHZ,f,[[n*v/(4*L/100),"兩端固定 L = nλ/2，λ = 2L/n，不是 4L/n。"],[n*v/(L/100),"L = nλ/2，λ = 2L/n，頻率是 nv/(2L)。"],[v/(2*L/100)*(n+1),"n 個波腹就是第 n 諧音。"],[n*sq(F/mu)/(2*L/100),"線密度要換成 kg/m。"],[n*v/(2*L),"長度要換成 m。"]]),
  w:[R`$v=\sqrt{\dfrac F\mu}=\sqrt{\dfrac{${F}}{${mu}\times10^{-3}}}=${num(v)}\,\mathrm{m/s}$；$\lambda=\dfrac{2L}{n}=${num(2*L/n)}\,\mathrm{cm}$（講義例 24）。`,R`$f=\dfrac{v}{\lambda}=\dfrac{n}{2L}\sqrt{\dfrac F\mu}=${num(f)}\,\mathrm{Hz}$。`]}}},
{id:"c11_pipe", card:"c11c6", name:"開管與閉管的共振頻率", ans:p=>p.c?(2*p.j-1)*VS/(4*p.L):p.j*VS/(2*p.L), gen:(k,pick)=>{
 const L=pick([0.25,0.34,0.5,0.68,0.85,1,1.7]),c=pick([0,1]),j=pick([1,2,3]),f=c?(2*j-1)*VS/(4*L):j*VS/(2*L);
 const nth=["第一","第二","第三"][j-1];
 return{p:{L,c,j},q:R`長 $${L}\,\mathrm m$ 的${c?"一端封閉、一端開口":"兩端開口"}空氣柱，由低到高${nth}個共振頻率是多少？（聲速 $340\,\mathrm{m/s}$）`,
  o:O(UHZ,f,c?[[j*VS/(4*L),"閉管只有奇數倍：第 n 個是 (2n − 1)v/(4L)。"],[(2*j-1)*VS/(2*L),"閉管 L = (2n − 1)λ/4，分母是 4L。"],[j*VS/(2*L),"那是開管的公式。"],[(2*j+1)*VS/(4*L),"第一個共振是 n = 1 → v/(4L)。"]]
   :[[j*VS/(4*L),"開管 L = nλ/2，分母是 2L。"],[(2*j-1)*VS/(4*L),"那是閉管的公式；開管有所有整數倍。"],[(j+1)*VS/(2*L),"第一個共振是基音 v/(2L)。"],[j*VS/L,"開管 λ = 2L/n，f = nv/(2L)。"]]),
  w:[c?R`閉管：$L=(2n-1)\dfrac{\lambda}{4}$，$f=\dfrac{(2n-1)v}{4L}$，只有奇數諧音（講義例 27）。`:R`開管：$L=n\dfrac{\lambda}{2}$，$f=\dfrac{nv}{2L}$。`,R`${nth}個：$f=${num(f)}\,\mathrm{Hz}$。`]}}},
{id:"c11_tube", card:"c11c6", name:"音叉與水位：共振管長", ans:p=>p.a?VS/(2*p.f)*100:(2*p.j-1)*VS/(4*p.f)*100, gen:(k,pick)=>{
 const f=pick([340,400,425,500,512,600,680,850]),j=pick([1,2,3]),a=pick([0,1,0]),L=(2*j-1)*VS/(4*f)*100,dL=VS/(2*f)*100,nth=["第一","第二","第三"][j-1];
 return{p:{f,j,a},q:a?R`頻率 $${f}\,\mathrm{Hz}$ 的音叉放在注水玻璃管口，水位慢慢下降，相鄰兩次共振時的空氣柱長度相差多少？（聲速 $340\,\mathrm{m/s}$）`:R`頻率 $${f}\,\mathrm{Hz}$ 的音叉放在注水玻璃管口，水位由管口慢慢下降。${nth}次共振時，空氣柱長度是多少？（聲速 $340\,\mathrm{m/s}$）`,
  o:a?O(UC,dL,[[VS/(4*f)*100,"相鄰兩次共振相差半個波長，不是 λ/4。"],[VS/f*100,"相鄰兩次共振相差 λ/2，不是 λ。"],[3*VS/(4*f)*100,"那是第二次共振的長度 3λ/4。"]])
   :O(UC,L,[[j*VS/(4*f)*100,"水面是封閉端：L = (2n − 1)λ/4，只有奇數倍。"],[j*VS/(2*f)*100,"那是開管的條件 nλ/2。"],[(2*j+1)*VS/(4*f)*100,"第一次共振是 λ/4。"],[(2*j-1)*VS/(2*f)*100,"閉管是 λ/4 的奇數倍。"]]),
  w:[R`水面是封閉端：$L=(2n-1)\dfrac{\lambda}{4}$，$\lambda=\dfrac{v}{f}=${num(VS/f*100)}\,\mathrm{cm}$（講義例 26）。`,a?R`相鄰兩次相差 $\dfrac{\lambda}{2}=${num(dL)}\,\mathrm{cm}$。`:R`${nth}次：$L=${num(L)}\,\mathrm{cm}$。`]}}},
{id:"c11_sw", card:"c11c6", name:"駐波方程式：節點間距與分量波", ans:p=>[PI/p.k,p.A/2,p.w/p.k][p.a], gen:(k,pick)=>{
 const kk=pick([0.5,1,1.5,2,2.5,4]),w=pick([10,20,40,50,100]),A=pick([0.5,1,2,3,4]),a=pick([0,1,2]);
 const nm=["相鄰兩節點的距離","組成它的兩個行進波的振幅","組成它的兩個行進波的波速"][a],v=[PI/kk,A/2,w/kk][a],D=[UC,UC,UCS][a];
 const c=[[[2*PI/kk,"2π/k 是波長；相鄰節點相距半個波長。"],[PI/(2*kk),"相鄰節點相距 λ/2 = π/k。"],[1/kk,"節點在 kx = nπ，間距 π/k。"]],
  [[A,"駐波振幅 2y_m 是兩個行進波振幅的 2 倍。"],[2*A,"駐波振幅已經是 2y_m，分量要除以 2。"],[A/4,"駐波振幅 = 2y_m，分量是一半。"]],
  [[kk/w,"v = ω/k，比例倒過來了。"],[2*w/kk,"駐波的兩個分量波速都是 ω/k。"],[w*kk,"v = ω/k。"]]][a];
 return{p:{k:kk,w,A,a},q:R`弦上的駐波 $y=${A}\sin(${kk===1?"":kk}x)\cos(${w}t)$（$x$、$y$ 以 cm，$t$ 以 s 計）。${nm}是多少？`,
  o:O(D,v,c),w:[R`$y_1+y_2=y_m\sin(kx-\omega t)+y_m\sin(kx+\omega t)=2y_m\sin kx\cos\omega t$（講義例 23）。`,[R`節點：$kx=n\pi$，間距 $\dfrac{\pi}{k}=${num(v)}\,\mathrm{cm}$。`,R`$2y_m=${A}$，$y_m=${num(v)}\,\mathrm{cm}$。`,R`$v=\dfrac{\omega}{k}=${num(v)}\,\mathrm{cm/s}$。`][a]]}}},
{id:"c11_k_refl", card:"c11c2", name:"觀念：波的反射與透射", ans:()=>"a", gen:(k,pick)=>{
 const T=["繩子固定端反射的脈波會上下顛倒","自由端反射的脈波不會顛倒","由輕繩傳入重繩時，反射波會顛倒","由重繩傳入輕繩時，透射波的波速變快、波長變長","波由一條繩傳入另一條繩時頻率不變","反射波和透射波的振幅都比入射波小","繩上波速只由張力和線密度決定"];
 const F=[["自由端反射的脈波會上下顛倒","自由端反射同相；固定端才顛倒。"],["由輕繩傳入重繩時，反射波不會顛倒","進入較重（波速較慢）的繩，反射波反相。"],["由重繩傳入輕繩時，透射波的波長變短","進入輕繩波速變快，頻率不變，波長變長。"],["波進入另一條繩後頻率會改變","頻率由波源決定，跨過界面不變。"],["由輕繩傳入重繩時，透射波會顛倒","透射波永遠和入射波同相。"],["繩上波速和波源的頻率成正比","v = √(F/μ)，由張力和線密度決定；頻率改變的是波長。"],["振幅加倍時，弦波的功率也加倍","功率和振幅平方成正比，變 4 倍。"]];
 const a=pick(T),ds=three(pick,F);
 return{p:{},q:"下列關於弦波的敘述何者正確？",o:[[a,"a"],...ds.map((x,i)=>[x[0],"bcd"[i],x[1]])],w:[R`固定端、輕→重：反射波反相；自由端、重→輕：反射波同相；透射波永遠同相（講義例 8）。`,R`$v=\sqrt{F/\mu}$，頻率不變，$\lambda=v/f$ 跟著波速變。`]}}},
{id:"c11_k_snd", card:"c11c3", name:"觀念：聲波、都卜勒、拍與駐波", ans:()=>"a", gen:(k,pick)=>{
 const T=["聲源靜止、觀察者朝聲源運動時，聽到的頻率變高","聲波的壓力變化和位移變化相差 π/2","兩個相同的聲源一起發聲，強度位準約增加 3 dB","拍頻等於兩個頻率的差","兩端固定的弦，共振波長 λ = 2L/n 和弦的粗細無關","一端封閉的空氣柱只有奇數倍的諧音","點聲源的距離加倍，強度位準約減少 6 dB"];
 const F=[["兩個相同聲源一起發聲，強度位準加倍","強度加倍，位準只加 10 log 2 ≈ 3 dB。"],["拍頻等於兩頻率的平均","平均值是聽到的音調；拍頻是 |f₁ − f₂|。"],["一端封閉的空氣柱有所有整數倍的諧音","閉管 L = (2n − 1)λ/4，只有奇數倍。"],["換一條較粗的弦，共振波長會改變","共振波長 λ = 2L/n 只和長度有關，改變的是頻率。"],["聲源與觀察者以相同速度同向運動（無風），聽到的頻率變高","兩者沒有相對運動，(v + u)/(v + u) = 1，頻率不變。"],["點聲源的距離加倍，強度位準減半","強度變 1/4，位準減少 20 log 2 ≈ 6 dB。"],["聲波在空氣中是橫波","聲波在空氣中是縱波。"]];
 const a=pick(T),ds=three(pick,F);
 return{p:{},q:"下列關於聲波的敘述何者正確？",o:[[a,"a"],...ds.map((x,i)=>[x[0],"bcd"[i],x[1]])],w:[R`$\beta=10\log\dfrac{I}{I_0}$；都卜勒 $f'=\dfrac{v\pm v_o}{v\mp v_s}f$；拍頻 $|f_1-f_2|$。`,R`弦、開管 $L=n\lambda/2$；閉管 $L=(2n-1)\lambda/4$（講義例 25、27）。`]}}},
]});
})();
