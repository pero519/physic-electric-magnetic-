/* Ch18 磁場（大學物理學精要 p593–636）。μ0=4π×10⁻⁷、e=1.6e-19 */
(() => { const { R, num, add } = BANK;
const MU = 4 * Math.PI * 1e-7, PI = Math.PI, E = 1.6e-19, MP = 1.67e-27, ME = 9.11e-31;
const sin = d => Math.sin(d * PI / 180), cos = d => Math.cos(d * PI / 180);
const PART = [["質子", MP, "1.67\\times10^{-27}", 1], ["電子", ME, "9.11\\times10^{-31}", -1]];
add({ id: "c18", sub: "em", name: "Ch18 磁場", when: "電磁學", learned: true,
cards: [
  ["c18c1", "磁力與磁場", R`\vec F_B=q\vec v\times\vec B,\qquad F_B=qvB\sin\phi,\qquad 1\,\mathrm T=10^4\,\mathrm G`, ["磁力永遠和速度垂直，不作功：只改變方向，不改變速率。", R`$\phi$ 是 $\vec v$ 和 $\vec B$ 的夾角；平行時磁力為 0。負電荷的力方向相反。`, R`磁通量 $\Phi_B=\int\vec B\cdot d\vec A$（Wb）；磁力線封閉，$\oint\vec B\cdot d\vec A=0$。`]],
  ["c18c2", "帶電粒子的圓周與螺旋運動", R`r=\dfrac{mv_\perp}{qB},\qquad T=\dfrac{2\pi m}{qB},\qquad p=v_\parallel T`, ["週期、頻率和速率無關；速率變大只讓半徑變大。", R`質譜儀：$qV=\tfrac12mv^2$，打在 $L=2r$ 處，$m=\dfrac{qB^2L^2}{8V}$（台大）。`, R`迴旋加速器頻率 $f=\dfrac{qB}{2\pi m}$（中原）。`]],
  ["c18c3", "霍爾效應", R`v_d=\dfrac{V_H}{Bd},\qquad n=\dfrac{IB}{V_Hqt}`, ["載子受的磁力和電力平衡：qv_dB = qE。", "頂面是高電位還是低電位，可以判斷載子是正還是負（導體裡是電子）。"]],
  ["c18c4", "必歐-沙伐：導線與圓弧", R`B_{\text{直}}=\dfrac{\mu_0I}{2\pi r},\qquad B_{\text{弧}}=\dfrac{\mu_0I}{2R}\cdot\dfrac{\phi}{2\pi},\qquad B_{\text{軸}}=\dfrac{\mu_0IR^2}{2(R^2+z^2)^{3/2}}`, [R`有限長導線：$B=\dfrac{\mu_0I}{4\pi R}(\sin\phi_1+\sin\phi_2)$；在導線延長線上 $B=0$。`, R`整圈線圈圓心 $B=\dfrac{\mu_0I}{2R}$；遠處 $B\propto z^{-3}$。`, "方向用安培右手定則：拇指電流、四指磁場。"]],
  ["c18c5", "安培定律", R`\oint\vec B\cdot d\vec\ell=\mu_0 i_{nec},\quad B_{\text{螺線管}}=\mu_0nI,\quad B_{\text{環}}=\dfrac{\mu_0NI}{2\pi r}`, [R`$n$ 是「每公尺」的匝數；理想螺線管管外 $B=0$。`, R`實心均勻導線：內部 $B=\dfrac{\mu_0Ir}{2\pi R^2}$（隨 r 增加），外部 $\dfrac{\mu_0I}{2\pi r}$（台大）。`]],
  ["c18c6", "載流導線受力", R`\vec F=I\vec L\times\vec B,\qquad \dfrac FL=\dfrac{\mu_0i_1i_2}{2\pi d}`, ["平行導線：同向電流相吸，反向相斥。", "彎曲導線在均勻磁場中受的力，等於從起點到終點那條直線受的力；封閉線圈淨力為 0。"]],
  ["c18c7", "磁偶極與力矩", R`\vec\mu=NI\vec A,\qquad \tau=\mu B\sin\theta,\qquad U=-\vec\mu\cdot\vec B`, [R`$\theta$ 是線圈「法線」和 $\vec B$ 的夾角；題目給線圈平面的夾角時要用 $90^\circ$ 減掉。`, R`$\vec\mu$ 和 $\vec B$ 同向是穩定平衡（$U$ 最低）。`, R`帶電圓環轉動：$i=\dfrac{q\omega}{2\pi}$，$\mu=\tfrac12q\omega a^2$（清華）。`]],
],
templates: [
{id:"c18_F", card:"c18c1", name:"運動電荷受的磁力", ans:p=>E*p.v*1e5*p.B*1e-3*sin(p.a), gen:(k,pick)=>{const v=k(1,30),B=pick([10,20,50,80,100,200,300,500]),a=pick([20,30,37,45,53,60,90,120,150]),f=E*v*1e5*B*1e-3,F=f*sin(a),U=R`\,\mathrm N`,D=x=>R`$${num(x)}${U}$`,[pn]=pick(PART);return{p:{v,B,a},
 q:R`${pn}以 $${v}\times10^5\,\mathrm{m/s}$ 的速率射入 $B=${B}\,\mathrm{mT}$ 的均勻磁場，速度和磁場的夾角是 $${a}^\circ$。它受的磁力多大？（$e=1.6\times10^{-19}\,\mathrm C$）`,
 o:[[D(F),F],...(a===90?[[D(f*1e3),f*1e3,"mT 沒有換成 T。"],[D(0),0,"以為垂直時磁力為 0；平行時才是 0，垂直時最大。"],[D(f/2),f/2,"多乘了 ½。"]]:[[D(f),f,"忘了乘 sinφ；只有垂直於磁場的速度分量才受力。"],[D(f*Math.abs(cos(a))),f*Math.abs(cos(a)),"用了 cosφ；磁力是 qvB sinφ。"],[D(F*1e3),F*1e3,"mT 沒有換成 T。"]])],
 w:[R`$F=qvB\sin\phi=1.6\times10^{-19}\times${v}\times10^5\times${B}\times10^{-3}\times\sin${a}^\circ$。`,R`$F=${num(F)}\,\mathrm N$；方向和 $\vec v$、$\vec B$ 都垂直，所以不作功。`]}}},
{id:"c18_r", card:"c18c2", name:"圓周運動的半徑", ans:p=>p.m*p.v*1e5/(E*p.B*1e-3), gen:(k,pick)=>{const[pn,m,ms]=pick(PART),v=k(1,50),B=pick([1,2,5,10,20,50,100,200,500]),r=m*v*1e5/(E*B*1e-3),U=R`\,\mathrm m`,D=x=>R`$${num(x)}${U}$`;return{p:{m,v,B},
 q:R`${pn}（$m=${ms}\,\mathrm{kg}$）以 $${v}\times10^5\,\mathrm{m/s}$ 垂直射入 $${B}\,\mathrm{mT}$ 的均勻磁場。圓周運動的半徑是多少？`,
 o:[[D(r),r],[D(2*r),2*r,"算到的是直徑；mv/qB 已經是半徑。"],[D(r/1000),r/1000,"mT 沒有換成 T（要乘 10⁻³，B 變小、半徑變大）。"],[D(r*v*1e5),r*v*1e5,"由 qvB = mv²/r 解 r 時忘了約掉一個 v，寫成 mv²/qB。"]],
 w:[R`$qvB=\dfrac{mv^2}{r}\Rightarrow r=\dfrac{mv}{qB}$。`,R`$r=\dfrac{${ms}\times${v}\times10^5}{1.6\times10^{-19}\times${B}\times10^{-3}}=${num(r)}\,\mathrm m$。`]}}},
{id:"c18_T", card:"c18c2", name:"速率改變時半徑和週期怎麼變", ans:p=>p.ty?p.T:p.r*p.n, gen:(k,pick)=>{const n=pick([2,3,4]),ty=k(0,1),T=pick([0.2,0.5,1.2,2,3.6,6,10]),r=pick([2,3,5,8,10,12,20]);
 const q0=R`某帶電粒子在均勻磁場中做圓周運動，半徑 $${r}\,\mathrm{cm}$、週期 $${T}\,\mu\mathrm s$。若速率變成 $${n}$ 倍（磁場不變），`;
 if(ty){const U=R`\,\mu\mathrm s`,D=x=>R`$${num(x)}${U}$`;return{p:{n,ty,T},q:q0+"週期變成多少？",
  o:[[D(T),T],[D(T/n),T/n,"以為跑得快一圈就比較快；但半徑也同比例變大，週期 2πm/qB 和速率無關。"],[D(T*n),T*n,"以為半徑變大、一圈比較長，就要比較久。"],[D(T/n/n),T/n/n,"以為週期和 v² 成反比。"]],
  w:[R`$T=\dfrac{2\pi r}{v}=\dfrac{2\pi m}{qB}$，和速率無關。`,R`週期仍是 $${T}\,\mu\mathrm s$；迴旋加速器就是利用這一點（中原例 3）。`]};}
 const U=R`\,\mathrm{cm}`,D=x=>R`$${num(x)}${U}$`;return{p:{n,ty,r},q:q0+"半徑變成多少？",
  o:[[D(r*n),r*n],[D(r),r,"以為半徑只和磁場有關；r = mv/qB 和速率成正比。"],[D(r/n),r/n,"比例反了；速率愈大愈難轉彎，半徑愈大。"],[D(r*n*n),r*n*n,"以為半徑和 v² 成正比（那是動能）。"]],
  w:[R`$r=\dfrac{mv}{qB}\propto v$。`,R`速率 $${n}$ 倍，半徑 $${n}\times${r}=${r*n}\,\mathrm{cm}$。`]};}},
{id:"c18_helix", card:"c18c2", name:"螺旋運動的螺距", ans:p=>2*PI*ME*p.v*1e5*cos(p.a)/(E*p.B*1e-6), gen:(k,pick)=>{const v=k(2,20),a=pick([20,30,37,53,60,70]),B=pick([20,40,50,60,80,100,200]),T=2*PI*ME/(E*B*1e-6),vp=v*1e5*cos(a),vq=v*1e5*sin(a),p=vp*T,U=R`\,\mathrm m`,D=x=>R`$${num(x)}${U}$`;return{p:{v,a,B},
 q:R`電子以 $${v}\times10^5\,\mathrm{m/s}$ 射入 $${B}\,\mu\mathrm T$ 的均勻磁場，速度和磁場夾 $${a}^\circ$，做螺旋運動。螺距是多少？（$m_e=9.11\times10^{-31}\,\mathrm{kg}$）`,
 o:[[D(p),p],[D(vq*T),vq*T,"用了垂直分量 v sinθ；沿磁場前進的是平行分量 v cosθ。"],[D(v*1e5*T),v*1e5*T,"用了整個速率，沒有取平行分量。"],[D(p/(2*PI)),p/(2*PI),"週期忘了 2π：T = 2πm/qB。"]],
 w:[R`週期 $T=\dfrac{2\pi m}{eB}=${num(T)}\,\mathrm s$（和速率無關）。`,R`沿磁場的分量 $v_\parallel=v\cos${a}^\circ=${num(vp)}\,\mathrm{m/s}$。`,R`螺距 $p=v_\parallel T=${num(p)}\,\mathrm m$（台綜大例 1）。`]}}},
{id:"c18_mass", card:"c18c2", name:"質譜儀求質量", ans:p=>E*(p.B/10)**2*(p.L/100)**2/(8*p.V), gen:(k,pick)=>{const B=pick([2,3,4,5,6,8,10]),L=pick([5,8,10,12,15,20,25]),V=pick([200,500,800,1000,2000,5000]),m=E*(B/10)**2*(L/100)**2/(8*V),U=R`\,\mathrm{kg}`,D=x=>R`$${num(x)}${U}$`;return{p:{B,L,V},
 q:R`帶電 $+e$ 的離子由靜止經 $${V}\,\mathrm V$ 加速後垂直射入 $${B/10}\,\mathrm T$ 的均勻磁場，走半圈後打在距入口 $L=${L}\,\mathrm{cm}$ 處。離子的質量是多少？`,
 o:[[D(m),m],[D(4*m),4*m,"把 L 當成半徑；L 是直徑，r = L/2。"],[D(2*m),2*m,"動能式 qV = ½mv² 的 ½ 放錯邊。"],[D(m*1e4),m*1e4,"cm 沒有換成 m（L² 差了 10⁴）。"]],
 w:[R`$qV=\tfrac12mv^2$，$r=\dfrac{mv}{qB}=\dfrac L2$。`,R`消去 $v$：$m=\dfrac{qB^2L^2}{8V}$（台大例 2）。`,R`$m=\dfrac{1.6\times10^{-19}\times${B/10}^2\times${L/100}^2}{8\times${V}}=${num(m)}\,\mathrm{kg}$。`]}}},
{id:"c18_cyc", card:"c18c2", name:"迴旋加速器的頻率", ans:p=>p.q*E*p.B/(2*PI*p.m*MP), gen:(k,pick)=>{const[pn,mm,qq]=pick([["質子",1,1],["氘核",2,1],["α 粒子",4,2],["³He⁺ 離子",3,1]]),B=pick([0.5,0.8,1,1.2,1.5,2]),f=qq*E*B/(2*PI*mm*MP),U=R`\,\mathrm{Hz}`,D=x=>R`$${num(x)}${U}$`;
 const d3=qq>1?[D(f/qq),f/qq,"電荷只算了 e；α 粒子帶 2e。"]:mm>1?[D(f*mm),f*mm,"質量用了質子的；這個粒子的質量是質子的 "+mm+" 倍。"]:[D(f*2*PI*2*PI),f*4*PI*PI,"2π 放到分子了。"];return{p:{m:mm,q:qq,B},
 q:R`迴旋加速器的磁場 $${B}\,\mathrm T$，用來加速${pn}（質量約 $${mm===1?"":mm}m_p$、電荷 $${qq===1?"":qq}e$，$m_p=1.67\times10^{-27}\,\mathrm{kg}$）。交流電壓的頻率應該是多少？`,
 o:[[D(f),f],[D(f*2*PI),f*2*PI,"算到的是角頻率 qB/m，還要除以 2π。"],[D(f/2),f/2,"以為粒子每轉一圈只加速一次所以頻率減半；交流頻率就等於迴轉頻率。"],d3],
 w:[R`迴轉頻率 $f=\dfrac{1}{T}=\dfrac{qB}{2\pi m}$，和速率、半徑無關。`,R`$f=\dfrac{${qq}\times1.6\times10^{-19}\times${B}}{2\pi\times${mm}\times1.67\times10^{-27}}=${num(f)}\,\mathrm{Hz}$（中原例 3）。`]}}},
{id:"c18_hall", card:"c18c3", name:"霍爾效應", ans:p=>p.ty?p.I*p.B/(p.V*1e-6*E*p.t*1e-3):p.V*1e-3/(p.B*p.d*1e-2), gen:(k,pick)=>{const ty=k(0,1),B=pick([0.02,0.05,0.1,0.2,0.5,1,1.5]);
 if(ty){const I=pick([1,2,3,5,10]),V=pick([0.1,0.15,0.2,0.5,1,2]),t=pick([0.1,0.2,0.5,1,2]),n=I*B/(V*1e-6*E*t*1e-3),U=R`\,\mathrm{m^{-3}}`,D=x=>R`$${num(x)}${U}$`;return{p:{ty,I,B,V,t},
  q:R`厚 $${t}\,\mathrm{mm}$ 的金屬片通以 $${I}\,\mathrm A$ 電流，放在垂直的 $${B}\,\mathrm T$ 磁場中，量到霍爾電壓 $${V}\,\mu\mathrm V$。單位體積的自由電子數是多少？`,
  o:[[D(n),n],[D(1/n),1/n,"式子倒過來了：n = IB/(V_H e t)。"],[D(n*1e-3),n*1e-3,"厚度 mm 沒有換成 m。"],[D(n*1e-6),n*1e-6,"μV 沒有換成 V。"]],
  w:[R`$I=nAev_d=n(td)ev_d$，$V_H=v_dBd$。`,R`消去 $v_d$、$d$：$n=\dfrac{IB}{V_Het}=${num(n)}\,\mathrm{m^{-3}}$（台聯大例 8）。`]};}
 const V=pick([1,2,5,8,10,20]),d=pick([0.5,1,2,3,5]),vd=V*1e-3/(B*d*1e-2),U=R`\,\mathrm{m/s}`,D=x=>R`$${num(x)}${U}$`;return{p:{ty,V,B,d},
  q:R`寬 $${d}\,\mathrm{cm}$ 的導體片放在 $${B}\,\mathrm T$ 的磁場中，兩側量到霍爾電壓 $${V}\,\mathrm{mV}$。載子的漂移速率是多少？`,
  o:[[D(vd),vd],[D(V*1e-3*B/(d*1e-2)),V*1e-3*B/(d*1e-2),"B 放錯位置；qE = qv_dB，v_d = E/B。"],[D(vd/100),vd/100,"寬度 cm 沒有換成 m。"],[D(V*1e-3/B),V*1e-3/B,"忘了 E = V_H/d，直接用電壓除以 B。"]],
  w:[R`平衡時 $qv_dB=qE$，$E=\dfrac{V_H}{d}$。`,R`$v_d=\dfrac{V_H}{Bd}=\dfrac{${V}\times10^{-3}}{${B}\times${d}\times10^{-2}}=${num(vd)}\,\mathrm{m/s}$（台聯大例 7）。`]};}},
{id:"c18_wire", card:"c18c4", name:"長直導線的磁場", ans:p=>MU*p.I/(2*PI*p.r/100), gen:(k,pick)=>{const I=pick([1,2,5,8,10,15,20,30,50]),r=pick([1,2,4,5,10,20,25,50]),B=MU*I/(2*PI*r/100),U=R`\,\mathrm T`,D=x=>R`$${num(x)}${U}$`;return{p:{I,r},
 q:R`無限長直導線通以 $${I}\,\mathrm A$ 電流，距導線 $${r}\,\mathrm{cm}$ 處的磁場多大？`,
 o:[[D(B),B],[D(B*PI),B*PI,"用了圓形線圈圓心的 μ₀I/2R。"],[D(B/2),B/2,"用了半無限長導線（只有一半）的公式。"],[D(B/100),B/100,"cm 沒有換成 m。"]],
 w:[R`安培定律：$B\cdot2\pi r=\mu_0I$，$B=\dfrac{\mu_0I}{2\pi r}$。`,R`$B=\dfrac{4\pi\times10^{-7}\times${I}}{2\pi\times${r/100}}=${num(B)}\,\mathrm T$，方向用右手定則。`]}}},
{id:"c18_arc", card:"c18c4", name:"圓弧導線在圓心的磁場", ans:p=>MU*p.I/(2*p.R/100)*p.f/360, gen:(k,pick)=>{const I=pick([2,4,5,10,12,20]),r=pick([2,4,5,8,10,20]),f=pick([60,90,120,180,270]),B0=MU*I/(2*r/100),B=B0*f/360,U=R`\,\mathrm T`,D=x=>R`$${num(x)}${U}$`;return{p:{I,R:r,f},
 q:R`導線彎成半徑 $${r}\,\mathrm{cm}$、圓心角 $${f}^\circ$ 的圓弧，兩端接沿半徑方向的直導線，通以 $${I}\,\mathrm A$。圓心處的磁場多大？`,
 o:[[D(B),B],[D(B0),B0,"用了整圈線圈的 μ₀I/2R；只有一段圓弧要乘 φ/2π。"],[D(B0/PI*f/360),B0/PI*f/360,"把圓弧當成長直導線，用了 μ₀I/2πR。"],[D(B0*f/360*2*PI),B0*f/360*2*PI,"φ 用了弧度卻又多乘 2π；比例是 φ/360°。"]],
 w:["沿半徑方向的直導線：電流元和位置向量平行，對圓心的磁場是 0。",R`圓弧：$B=\dfrac{\mu_0I}{2R}\cdot\dfrac{\phi}{2\pi}=\dfrac{\mu_0I}{2R}\times\dfrac{${f}}{360}$（例 10）。`,R`$B=${num(B)}\,\mathrm T$。`]}}},
{id:"c18_axis", card:"c18c4", name:"圓形線圈軸上的磁場", ans:p=>MU*p.I/(2*p.R/100)/(1+p.z*p.z)**1.5, gen:(k,pick)=>{const z=pick([1,1.5,2,3,4]),I=pick([1,2,5,10,20]),r=pick([2,5,10,20]),B0=MU*I/(2*r/100),c=1/(1+z*z)**1.5,B=B0*c,U=R`\,\mathrm T`,D=x=>R`$${num(x)}${U}$`;return{p:{z,I,R:r},
 q:R`半徑 $${r}\,\mathrm{cm}$ 的圓形線圈通以 $${I}\,\mathrm A$。在中心軸上、距圓心 $${num(z*r)}\,\mathrm{cm}$ 處的磁場多大？`,
 o:[[D(B),B],[D(B0),B0,"用了圓心的磁場 μ₀I/2R；離開圓心磁場會變小。"],[D(B0/(z*z*z)),B0/(z*z*z),"直接用遠處近似 μ₀IR²/2z³；z 不夠遠時 R² 不能省略。"],[D(B0/(1+z*z)),B0/(1+z*z),"分母的 3/2 次方寫成 1 次方。"]],
 w:[R`$B=\dfrac{\mu_0IR^2}{2(R^2+z^2)^{3/2}}=\dfrac{\mu_0I}{2R}\cdot\dfrac{1}{(1+z^2/R^2)^{3/2}}$（中原例 14）。`,R`$z/R=${z}$：$B=${num(B0)}\times\dfrac{1}{(1+${z*z})^{3/2}}=${num(B)}\,\mathrm T$。`]}}},
{id:"c18_sol", card:"c18c5", name:"螺線管與螺線環", ans:p=>p.ty?MU*p.N*p.I/(2*PI*p.r/100):MU*p.N/(p.L/100)*p.I, gen:(k,pick)=>{const ty=k(0,1),N=pick([100,200,300,500,800,1000,2000]),I=pick([0.5,1,2,3,5,10]),U=R`\,\mathrm T`,D=x=>R`$${num(x)}${U}$`;
 if(ty){const r=pick([5,8,10,15,20]),B=MU*N*I/(2*PI*r/100);return{p:{ty,N,I,r},q:R`$${N}$ 匝的螺線環通以 $${I}\,\mathrm A$，環內距中心 $${r}\,\mathrm{cm}$ 處的磁場多大？`,
  o:[[D(B),B],[D(MU*N*I),MU*N*I,"用了螺線管的 μ₀nI，卻把總匝數 N 當成每公尺匝數。"],[D(B/N),B/N,"忘了乘匝數 N；安培迴路圍住 N 條電流。"],[D(B/100),B/100,"cm 沒有換成 m。"]],
  w:[R`取半徑 $r$ 的圓形安培迴路：$B\cdot2\pi r=\mu_0NI$。`,R`$B=\dfrac{\mu_0NI}{2\pi r}=${num(B)}\,\mathrm T$；不在環內的地方 $B=0$。`]};}
 const L=pick([10,20,25,50,100,200]),B=MU*N/(L/100)*I;return{p:{ty,N,I,L},q:R`長 $${L}\,\mathrm{cm}$、共 $${N}$ 匝的細長螺線管通以 $${I}\,\mathrm A$，管內中央的磁場多大？`,
  o:[[D(B),B],[D(MU*N*I),MU*N*I,"忘了除以長度；n 是每公尺的匝數。"],[D(B*100),B*100,"長度 cm 沒有換成 m（n 差了 100 倍）。"],[D(B/2),B/2,"用了管口的磁場（中央的一半）。"]],
  w:[R`$n=\dfrac{N}{L}=\dfrac{${N}}{${L/100}}=${num(N/(L/100))}\,\mathrm{匝/m}$。`,R`$B=\mu_0nI=4\pi\times10^{-7}\times${num(N/(L/100))}\times${I}=${num(B)}\,\mathrm T$（台聯大例 24）。`]};}},
{id:"c18_inside", card:"c18c5", name:"實心導線內外的磁場", ans:p=>p.r<p.R?MU*p.I*p.r/(2*PI*(p.R/1000)**2)/1000:MU*p.I/(2*PI*p.r/1000), gen:(k,pick)=>{const Rr=pick([2,4,5,8,10]),I=pick([2,5,10,20,50]),inn=k(0,1),r=inn?pick([1,2,3,4,5,6,8].filter(x=>x<Rr)):Rr+pick([1,2,5,10]),U=R`\,\mathrm T`,D=x=>R`$${num(x)}${U}$`;
 const Bin=MU*I*r/(2*PI*(Rr/1000)**2)/1000,Bout=MU*I/(2*PI*r/1000);return{p:{R:Rr,I,r},
 q:R`半徑 $${Rr}\,\mathrm{mm}$ 的長直實心導線，電流 $${I}\,\mathrm A$ 均勻分布在截面上。距中心軸 $${r}\,\mathrm{mm}$ 處的磁場多大？`,
 o:inn?[[D(Bin),Bin],[D(Bout),Bout,"用了導線外的公式；在導線內，安培迴路只圍住一部分電流。"],[D(0),0,"以為導體內部沒有磁場（那是靜電場的性質）。"],[D(Bin*r/Rr),Bin*r/Rr,"圍住的電流比例用了 (r/R)³；面積比是 (r/R)²。"]]
  :[[D(Bout),Bout],[D(MU*I*r/(2*PI*(Rr/1000)**2)/1000),MU*I*r/(2*PI*(Rr/1000)**2)/1000,"用了導線內的公式；在外面，安培迴路圍住全部電流。"],[D(MU*I/(2*PI*Rr/1000)),MU*I/(2*PI*Rr/1000),"代了導線的半徑 R；要代到中心軸的距離 r。"],[D(Bout/1000),Bout/1000,"mm 沒有換成 m。"]],
 w:inn?[R`$r<R$：安培迴路圍住 $I\dfrac{r^2}{R^2}$。`,R`$B\cdot2\pi r=\mu_0I\dfrac{r^2}{R^2}\Rightarrow B=\dfrac{\mu_0Ir}{2\pi R^2}=${num(Bin)}\,\mathrm T$（台大例 16）。`]:[R`$r>R$：安培迴路圍住全部電流 $I$。`,R`$B=\dfrac{\mu_0I}{2\pi r}=${num(Bout)}\,\mathrm T$（台大例 16）。`]}}},
{id:"c18_par", card:"c18c6", name:"兩平行導線間的力", ans:p=>`${+(MU*p.a*p.b/(2*PI*p.d/100)).toPrecision(6)}|${p.same?"att":"rep"}`, gen:(k,pick)=>{const a=pick([1,2,3,5,8,10,20]),b=pick([1,2,4,5,8,10,15]),d=pick([1,2,3,5,10,20]),same=k(0,1),f=+(MU*a*b/(2*PI*d/100)).toPrecision(6),A=same?"att":"rep",X=A==="att"?"rep":"att",T={att:"互相吸引",rep:"互相排斥"},O=(x,s)=>[R`$${num(x)}\,\mathrm{N/m}$，${T[s]}`,`${+x.toPrecision(6)}|${s}`];return{p:{a,b,d,same},
 q:R`兩條無限長平行導線相距 $${d}\,\mathrm{cm}$，分別通以 $${a}\,\mathrm A$ 和 $${b}\,\mathrm A$ 的${same?"同向":"反向"}電流。每公尺導線受的力多大？方向如何？`,
 o:[O(f,A),[...O(f,X),"方向記反了：同向電流相吸、反向相斥（和電荷「同性相斥」相反）。"],[...O(f/100,A),"距離 cm 沒有換成 m。"],[...O(f*PI,A),"用了 μ₀i₁i₂/2d，少了分母的 π。"]],
 w:[R`導線 1 在導線 2 處的磁場 $B_1=\dfrac{\mu_0i_1}{2\pi d}$，每公尺受力 $f=i_2B_1=\dfrac{\mu_0i_1i_2}{2\pi d}$。`,R`$f=\dfrac{4\pi\times10^{-7}\times${a}\times${b}}{2\pi\times${d/100}}=${num(f)}\,\mathrm{N/m}$，${same?"同向相吸":"反向相斥"}（台聯大例 25）。`]}}},
{id:"c18_FIL", card:"c18c6", name:"載流導線受的磁力", ans:p=>p.ty?p.I*p.a*p.B*1e-3:p.I*p.L/100*p.B*1e-3*sin(p.t), gen:(k,pick)=>{const ty=k(0,1),I=pick([2,5,10,20,25,30]),B=pick([20,40,50,80,100,200]),U=R`\,\mathrm N`,D=x=>R`$${num(x)}${U}$`;
 if(ty){const a=pick([1,2,3,4]),b=pick([1,2,3,5]),F=I*a*B*1e-3;return{p:{ty,I,a,B},q:R`一段導線通以 $${I}\,\mathrm A$，先沿 $x$ 軸走 $${a}\,\mathrm m$，再沿 $z$ 軸走 $${b}\,\mathrm m$。磁場是沿 $+z$ 方向的均勻 $${B}\,\mathrm{mT}$。整段導線受的磁力多大？`,
  o:[[D(F),F],[D(I*(a+b)*B*1e-3),I*(a+b)*B*1e-3,"把整段長度都算進去；沿 z 軸那段和磁場平行，不受力。"],[D(I*Math.hypot(a,b)*B*1e-3),I*Math.hypot(a,b)*B*1e-3,"用了起點到終點的直線長度，但沒有取和 B 垂直的分量。"],[D(I*b*B*1e-3),I*b*B*1e-3,"算錯了段：和 B 平行的那段才不受力。"]],
  w:["沿 z 軸那段和磁場平行：$I\\vec L\\times\\vec B=0$。",R`沿 x 軸那段：$F=ILB=${I}\times${a}\times${B}\times10^{-3}=${num(F)}\,\mathrm N$（台綜大例 29）。`]};}
 const L=pick([10,20,30,50,80]),t=pick([30,37,45,53,60]),F=I*L/100*B*1e-3*sin(t);return{p:{ty,I,L,B,t},q:R`長 $${L}\,\mathrm{cm}$ 的直導線通以 $${I}\,\mathrm A$，放在 $${B}\,\mathrm{mT}$ 的均勻磁場中，導線和磁場夾 $${t}^\circ$。導線受的磁力多大？`,
  o:[[D(F),F],[D(I*L/100*B*1e-3),I*L/100*B*1e-3,"忘了乘 sinθ。"],[D(I*L/100*B*1e-3*cos(t)),I*L/100*B*1e-3*cos(t),"用了 cosθ；F = ILB sinθ。"],[D(F*100),F*100,"長度 cm 沒有換成 m。"]],
  w:[R`$F=ILB\sin\theta=${I}\times${L/100}\times${B}\times10^{-3}\times\sin${t}^\circ=${num(F)}\,\mathrm N$。`]};}},
{id:"c18_torque", card:"c18c7", name:"線圈在磁場中的力矩", ans:p=>p.N*p.I*p.a*p.b*p.B*cos(p.al), gen:(k,pick)=>{const N=pick([10,20,50,100]),I=pick([0.5,1,2,3]),a=pick([0.1,0.2,0.3,0.5]),b=pick([0.1,0.2,0.3,0.4]),B=pick([0.2,0.5,0.8,1.2]),al=pick([20,30,37,53,60,70]),m=N*I*a*b*B,t=m*cos(al),U=R`\,\mathrm{N\cdot m}`,D=x=>R`$${num(x)}${U}$`;return{p:{N,I,a,b,B,al},
 q:R`$${N}$ 匝、$${a}\,\mathrm m\times${b}\,\mathrm m$ 的矩形線圈通以 $${I}\,\mathrm A$，放在 $${B}\,\mathrm T$ 的均勻磁場中，「線圈平面」和磁場夾 $${al}^\circ$。線圈受的力矩多大？`,
 o:[[D(t),t],[D(m*sin(al)),m*sin(al),"把線圈平面的夾角當成 θ；公式的 θ 是「法線」和 B 的夾角 = 90° − 平面夾角。"],[D(m),m,"用了最大力矩，沒有乘角度的因子。"],[D(t/N),t/N,"忘了乘匝數 N。"]],
 w:[R`$\mu=NIA=${N}\times${I}\times${num(a*b)}=${num(N*I*a*b)}\,\mathrm{A\cdot m^2}$。`,R`法線和磁場的夾角 $\theta=90^\circ-${al}^\circ=${90-al}^\circ$。`,R`$\tau=\mu B\sin\theta=${num(N*I*a*b)}\times${B}\times\sin${90-al}^\circ=${num(t)}\,\mathrm{N\cdot m}$（高雄例 33）。`]}}},
]});
})();
