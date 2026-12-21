/* Ch20 交流電路（講義 p.673–690） */
(() => { const { R, num, add } = BANK;
const O = (D, v, c, t = 0.06) => { const o = [[D(v), v]]; for (const [x, w] of c) { if (o.length === 4) break; if (isFinite(x) && o.every(([, y]) => Math.abs(x - y) > t * Math.max(Math.abs(x), Math.abs(y)))) o.push([D(x), x, w]); } return o; };
const U = u => x => "$" + num(x) + (u ? "\\," + u : "") + "$";
const three = (pick, F) => { const ds = []; while (ds.length < 3) { const x = pick(F); if (!ds.includes(x)) ds.push(x); } return ds; };
const PI = Math.PI, sq = Math.sqrt, R2D = x => x * 180 / PI, S2 = Math.SQRT2;
const UV = U(R`\mathrm V`), UA = U(R`\mathrm A`), UO = U(R`\Omega`), UW = U(R`\mathrm W`), UHZ = U(R`\mathrm{Hz}`), UD = U(R`{}^\circ`), UF = U(R`\mu\mathrm F`), UX = U("");
add({ id: "c20", sub: "em", name: "Ch20 交流電路", when: "電磁學", learned: true,
cards: [
  ["c20c1", "交流發電機", R`\varepsilon=NBA\omega\sin\omega t,\qquad \varepsilon_{max}=NBA\omega`, [R`線圈在磁場中以 $\omega$ 轉動：$\Phi_B=BA\cos\omega t$，由法拉第定律得正弦電動勢。`, R`$\omega=2\pi f$；轉速 rev/s 就是頻率 $f$（講義例 1、2）。`, R`半圓導線（半徑 $a$）轉動：$A=\tfrac12\pi a^2$，$\varepsilon_{max}=B\pi^2a^2f$（講義例 2）。`]],
  ["c20c2", "R、L、C 的交流特性", R`X_L=\omega L,\qquad X_C=\dfrac{1}{\omega C},\qquad V_m=i_mX`, [R`電阻：電流與電壓同相。`, R`電容：電流領先電壓 $90^\circ$；頻率越高 $X_C$ 越小（講義例 3）。`, R`電感：電流落後電壓 $90^\circ$；頻率越低 $X_L$ 越小、電流越大（講義例 4）。`, R`均方根值 $=\dfrac{\text{峰值}}{\sqrt2}$；題目說 rms 時峰值要乘 $\sqrt2$（講義例 5）。`]],
  ["c20c3", "RLC 串聯電路", R`Z=\sqrt{R^2+(X_L-X_C)^2},\qquad \tan\phi=\dfrac{X_L-X_C}{R}`, [R`$i=i_m\sin(\omega t-\phi)$；$X_L>X_C$：$\phi>0$ 電流落後（偏電感），$X_L<X_C$：電流領先（偏電容）。`, R`共振 $X_L=X_C$：$\omega_0=\dfrac1{\sqrt{LC}}$，$Z=R$ 最小、電流最大、$\phi=0$（講義例 6、7）。`, R`各元件電壓 $V_R=IR$、$V_L=IX_L$、$V_C=IX_C$，但不能直接相加（有相位差，講義例 8）。`]],
  ["c20c4", "RLC 並聯電路", R`i_m=\varepsilon_m\sqrt{\left(\dfrac1R\right)^2+\left(\omega C-\dfrac1{\omega L}\right)^2}`, [R`並聯時電壓相同，各支路電流相量相加：$I_R$ 同相、$I_C$ 領先 $90^\circ$、$I_L$ 落後 $90^\circ$（講義例 9）。`, R`$\tan\phi=R\left(\omega C-\dfrac1{\omega L}\right)$；導納 $Y=\dfrac{i_m}{\varepsilon_m}$。`]],
  ["c20c5", "交流電路的功率", R`P_{av}=I_{rms}^2R=\varepsilon_{rms}I_{rms}\cos\phi,\qquad \cos\phi=\dfrac RZ`, [R`只有電阻消耗能量；電容、電感平均功率為 0。`, R`$\cos\phi$ 稱為功率因子；共振時 $\cos\phi=1$，$P_{max}=\dfrac{\varepsilon_{rms}^2}{R}$（講義例 10）。`, R`電力網路偏電感性，常加電容提高功率因子。`]],
  ["c20c6", "變壓器", R`\dfrac{V_p}{V_s}=\dfrac{I_s}{I_p}=\dfrac{N_p}{N_s},\qquad \dfrac{Z_p}{Z_s}=\left(\dfrac{N_p}{N_s}\right)^2`, [R`理想變壓器：輸入功率 = 輸出功率，$I_pV_p=I_sV_s$。`, R`高壓輸電可降低電流，減少 $I^2R$ 的線路損失。`, R`500 匝 / 10 匝、120 V → 2.4 V；接 15 Ω → $I_s=0.16\,\mathrm A$、$I_p=3.2\,\mathrm{mA}$、等效 $R_p=37500\,\Omega$（講義例 11）。`, R`變壓器只能用在交流（需要變化的磁通量）。`]],
],
templates: [
{id:"c20_gen", card:"c20c1", name:"發電機的最大電動勢", ans:p=>p.N*p.B*p.A*1e-4*2*PI*p.f, gen:(k,pick)=>{
 const N=pick([1,10,50,100,200,500]),B=pick([0.05,0.1,0.2,0.5,1]),A=pick([2,10,20,50,100,400]),f=pick([10,20,50,60,100]),e=N*B*A*1e-4*2*PI*f;
 return{p:{N,B,A,f},q:R`${N===1?"一個":`$${N}$ 匝的`}線圈面積 $${A}\,\mathrm{cm^2}$，在 $${B}\,\mathrm T$ 的均勻磁場中以 $${f}\,\mathrm{Hz}$ 繞垂直磁場的軸轉動。感應電動勢的最大值是多少？`,
  o:O(UV,e,[[N*B*A*1e-4*f,"ω = 2πf，要乘 2π。"],[N*B*A*2*PI*f,"面積要換成 m²（1 cm² = 10⁻⁴ m²）。"],[e/S2,"那是均方根值，問的是最大值。"],[B*A*1e-4*2*PI*f,`有 ${N} 匝，要乘 N。`],[e/2,"ε_max = NBAω，沒有 ½。"]]),
  w:[R`$\Phi_B=BA\cos\omega t$，$\varepsilon=NBA\omega\sin\omega t$（講義例 1）。`,R`$\varepsilon_{max}=${N}\times${B}\times${num(A*1e-4)}\times2\pi\times${f}=${num(e)}\,\mathrm V$。`]}}},
{id:"c20_semi", card:"c20c1", name:"轉動半圓導線的電動勢", ans:p=>p.B*1e-3*PI*PI*(p.a/100)**2*p.f, gen:(k,pick)=>{
 const a=pick([2,3,3.5,5,8,10]),B=pick([10,20,28,50,100]),f=pick([10,20,40,50,60]),e=B*1e-3*PI*PI*(a/100)**2*f;
 return{p:{a,B,f},q:R`一根硬導線彎成半徑 $${a}\,\mathrm{cm}$ 的半圓，在 $${B}\,\mathrm{mT}$ 的均勻磁場中以 $${f}\,\mathrm{rev/s}$ 轉動（轉軸為直徑）。感應電動勢的振幅是多少？`,
  o:O(UV,e,[[2*e,"半圓面積是 ½πa²。"],[e/PI,"ω = 2πf，再乘面積的 π，共 π²。"],[e/(2*PI),"rev/s 就是 f，要乘 2π 換成 ω。"],[e*1e4,"半徑要換成 m。"],[e/S2,"那是均方根值。"]]),
  w:[R`$\varepsilon_{max}=BA\omega=B\cdot\tfrac12\pi a^2\cdot2\pi f=B\pi^2a^2f$（講義例 2）。`,R`$\varepsilon_{max}=${B}\times10^{-3}\times\pi^2\times(${a/100})^2\times${f}=${num(e)}\,\mathrm V$。`]}}},
{id:"c20_XC", card:"c20c2", name:"純電容電路：容抗與最大電流", ans:p=>p.a?p.E*2*PI*p.f*p.C*1e-6:1/(2*PI*p.f*p.C*1e-6), gen:(k,pick)=>{
 const C=pick([1,2,4.7,8,10,20,50]),f=pick([50,60,100,200,1000]),E=pick([10,50,100,150,220]),a=pick([0,1]),X=1/(2*PI*f*C*1e-6),v=a?E/X:X;
 return{p:{C,f,E,a},q:R`$${C}\,\mu\mathrm F$ 的電容接在最大電動勢 $${E}\,\mathrm V$、頻率 $${f}\,\mathrm{Hz}$ 的交流電源上。${a?"電路中的最大電流":"電容的容抗"}是多少？`,
  o:a?O(UA,v,[[E*f*C*1e-6,"X_C = 1/(ωC)，ω = 2πf。"],[E*X,"i_m = ε_m/X_C，是除。"],[E/X/S2,"題目給的是最大電動勢，算出的就是最大電流。"],[E*2*PI*f*C,"μF 要換成 10⁻⁶ F。"]])
   :O(UO,v,[[2*PI*f*C*1e-6,"X_C = 1/(ωC)，要取倒數。"],[1/(f*C*1e-6),"ω = 2πf。"],[1/(2*PI*f*C),"μF 要換成 10⁻⁶ F。"],[2*PI*f*C*1e-6*1e6,"X_C = 1/(ωC)。"]]),
  w:[R`$X_C=\dfrac1{\omega C}=\dfrac1{2\pi\times${f}\times${C}\times10^{-6}}=${num(X)}\,\Omega$（講義例 3）。`,a?R`$i_m=\dfrac{\varepsilon_m}{X_C}=${num(v)}\,\mathrm A$，電流領先電壓 $90^\circ$。`:R`頻率越高，容抗越小。`]}}},
{id:"c20_XL", card:"c20c2", name:"純電感電路：感抗與最大電流", ans:p=>p.a?p.E/(2*PI*p.f*p.L*1e-3):2*PI*p.f*p.L*1e-3, gen:(k,pick)=>{
 const L=pick([5,10,25,50,100,200,500]),f=pick([50,60,100,200,1000]),E=pick([10,50,100,150,220]),a=pick([0,1]),X=2*PI*f*L*1e-3,v=a?E/X:X;
 return{p:{L,f,E,a},q:R`$${L}\,\mathrm{mH}$ 的電感接在最大電動勢 $${E}\,\mathrm V$、頻率 $${f}\,\mathrm{Hz}$ 的交流電源上。${a?"電路中的最大電流":"電感的感抗"}是多少？`,
  o:a?O(UA,v,[[E/(f*L*1e-3),"ω = 2πf。"],[E*X,"i_m = ε_m/X_L，是除。"],[E/X/S2,"題目給的是最大電動勢，算出的就是最大電流。"],[E/(2*PI*f*L),"mH 要換成 10⁻³ H。"]])
   :O(UO,v,[[1/(2*PI*f*L*1e-3),"X_L = ωL，不用取倒數（那是電容）。"],[f*L*1e-3,"ω = 2πf。"],[2*PI*f*L,"mH 要換成 10⁻³ H。"],[2*PI*L*1e-3/f,"X_L = ωL，和頻率成正比。"]]),
  w:[R`$X_L=\omega L=2\pi\times${f}\times${L}\times10^{-3}=${num(X)}\,\Omega$（講義例 4）。`,a?R`$i_m=\dfrac{\varepsilon_m}{X_L}=${num(v)}\,\mathrm A$，電流落後電壓 $90^\circ$。`:R`頻率越低，感抗越小、電流越大。`]}}},
{id:"c20_Xf", card:"c20c2", name:"改變頻率後的電抗與峰值電流", ans:p=>{const X=p.c?p.X*p.f1/p.f2:p.X*p.f2/p.f1;return p.V*S2/X;}, gen:(k,pick)=>{
 let f1,f2;do{f1=pick([50,60,100,200]);f2=pick([50,60,100,120,200,400]);}while(f1===f2);
 const X=pick([20,30,54,60,100]),V=pick([50,100,110,120,220]),c=pick([0,1]),X2=c?X*f1/f2:X*f2/f1,i=V*S2/X2,el=c?"電容":"電感";
 return{p:{X,f1,f2,V,c},q:R`一個${el}在 $${f1}\,\mathrm{Hz}$ 時的電抗為 $${X}\,\Omega$。把它接到 $${f2}\,\mathrm{Hz}$、均方根電壓 $${V}\,\mathrm V$ 的電源上，電流的峰值是多少？`,
  o:O(UA,i,[[V/X2,"那是均方根電流；峰值要乘 √2。"],[V*S2/X,"頻率改變，電抗也跟著變。"],[V*S2/(c?X*f2/f1:X*f1/f2),c?"容抗 X_C = 1/(ωC) 和頻率成反比。":"感抗 X_L = ωL 和頻率成正比。"],[V/S2/X2,"rms 換峰值是乘 √2，不是除。"]]),
  w:[R`${c?R`$X_C\propto\dfrac1f$`:R`$X_L\propto f$`}：$X'=${X}\times${c?R`\dfrac{${f1}}{${f2}}`:R`\dfrac{${f2}}{${f1}}`}=${num(X2)}\,\Omega$（講義例 5）。`,R`$i_m=\dfrac{\sqrt2\,V_{rms}}{X'}=\dfrac{\sqrt2\times${V}}{${num(X2)}}=${num(i)}\,\mathrm A$。`]}}},
{id:"c20_Z", card:"c20c3", name:"RLC 串聯：阻抗、電流與元件電壓", ans:p=>{const w=2*PI*p.f,XL=w*p.L*1e-3,XC=1/(w*p.C*1e-6),Z=sq(p.R*p.R+(XL-XC)**2),I=p.V/Z;return [Z,I,I*[p.R,XL,XC][p.e]][p.a];}, gen:(k,pick)=>{
 const Rr=pick([10,15,20,50,100,150]),L=pick([10,25,50,100,200]),C=pick([5,10,20,30,50,100]),f=pick([50,60,100,200,500]),V=pick([50,100,120,220]),a=pick([0,1,2]),e=pick([0,1,2]);
 const w=2*PI*f,XL=w*L*1e-3,XC=1/(w*C*1e-6),Z=sq(Rr*Rr+(XL-XC)**2),I=V/Z,v=[Z,I,I*[Rr,XL,XC][e]][a];
 const nm=["電路的阻抗","均方根電流",`${["電阻","電感","電容"][e]}兩端的均方根電壓`][a],D=[UO,UA,UV][a];
 const c=[[[Rr+XL+XC,"電抗和電阻有相位差，要用 √(R² + (X_L − X_C)²)。"],[sq(Rr*Rr+(XL+XC)**2),"X_L 和 X_C 方向相反，要相減。"],[Rr+Math.abs(XL-XC),"要用畢氏定理，不能直接相加。"],[Math.abs(XL-XC),"還要加上電阻。"]],
  [[V/Rr,"那是共振時的電流；要除以阻抗 Z。"],[V/(Rr+XL+XC),"阻抗要用 √(R² + (X_L − X_C)²)。"],[V*S2/Z,"題目給的是 rms，電流也是 rms，不用乘 √2。"],[V/sq(Rr*Rr+(XL+XC)**2),"X_L 和 X_C 要相減。"]],
  [[V,"各元件電壓有相位差，不等於電源電壓。"],[V*[Rr,XL,XC][e]/(Rr+XL+XC),"不能用電阻分壓，要先求 I = V/Z。"],[I*[XL,XC,Rr][e],"用錯元件的電抗了。"],[V/Rr*[Rr,XL,XC][e],"電流要用 V/Z，不是 V/R。"]]][a];
 return{p:{R:Rr,L,C,f,V,a,e},q:R`$R=${Rr}\,\Omega$、$L=${L}\,\mathrm{mH}$、$C=${C}\,\mu\mathrm F$ 的串聯電路，接在 $${V}\,\mathrm V$（rms）、$${f}\,\mathrm{Hz}$ 的交流電源上。${nm}是多少？`,
  o:O(D,v,c),w:[R`$X_L=${num(XL)}\,\Omega$，$X_C=${num(XC)}\,\Omega$，$Z=\sqrt{R^2+(X_L-X_C)^2}=${num(Z)}\,\Omega$（講義例 8）。`,[R`阻抗 $Z=${num(Z)}\,\Omega$。`,R`$I_{rms}=\dfrac{V_{rms}}{Z}=${num(I)}\,\mathrm A$。`,R`$I_{rms}=${num(I)}\,\mathrm A$，$V=I_{rms}\times${num([Rr,XL,XC][e])}=${num(v)}\,\mathrm V$。`][a]]}}},
{id:"c20_phi", card:"c20c3", name:"RLC 串聯的相位角", ans:p=>R2D(Math.atan((p.XL-p.XC)/p.R)), gen:(k,pick)=>{
 let Rr,XL,XC;do{Rr=pick([10,20,30,40,50,100]);XL=pick([10,20,40,50,80,100,150]);XC=pick([10,20,30,60,90,120]);}while(Math.abs(XL-XC)<3||Math.abs(XL-XC)/Rr>6);
 const x=R2D(Math.atan((XL-XC)/Rr));
 return{p:{R:Rr,XL,XC},q:R`RLC 串聯電路中 $R=${Rr}\,\Omega$、$X_L=${XL}\,\Omega$、$X_C=${XC}\,\Omega$。電源電動勢 $\varepsilon=\varepsilon_m\sin\omega t$，電流 $i=i_m\sin(\omega t-\phi)$，$\phi$ 是多少？（正值代表電流落後）`,
  o:O(UD,x,[[-x,"φ = tan⁻¹[(X_L − X_C)/R]，X_L > X_C 時電流落後、φ > 0。"],[R2D(Math.atan(Rr/(XL-XC))),"tan φ = (X_L − X_C)/R，比例倒過來了。"],[R2D(Math.atan((XL+XC)/Rr)),"X_L 和 X_C 要相減。"],[R2D(Math.acos(Math.min(1,Rr/(XL-XC+Rr)))),"用 tan φ = (X_L − X_C)/R 最直接。"],[90-Math.abs(x),"φ 從電阻方向（電流）量起。"]],0.04),
  w:[R`$\tan\phi=\dfrac{X_L-X_C}{R}=\dfrac{${XL}-${XC}}{${Rr}}$，$\phi=${num(x)}{}^\circ$。`,x>0?R`$X_L>X_C$：偏電感性，電流落後電動勢。`:R`$X_L<X_C$：偏電容性，電流領先電動勢。`]}}},
{id:"c20_res", card:"c20c3", name:"共振頻率與共振所需電容", ans:p=>p.a?1/((p.w)**2*p.L*1e-3)*1e6:1/(2*PI*sq(p.L*1e-3*p.C*1e-6)), gen:(k,pick)=>{
 const a=pick([0,1]),L=pick([1,5,10,20,25,50,100]),C=pick([0.1,0.5,1,2,10,20]),w=pick([1000,2000,5000,10000]),v=a?1/(w*w*L*1e-3)*1e6:1/(2*PI*sq(L*1e-3*C*1e-6));
 return{p:{a,L,C,w},q:a?R`RLC 串聯電路中 $L=${L}\,\mathrm{mH}$，電源角頻率 $\omega=${w}\,\mathrm{rad/s}$。要使電流最大，電容應為多少？`:R`RLC 串聯電路中 $L=${L}\,\mathrm{mH}$、$C=${C}\,\mu\mathrm F$。電路的共振頻率是多少？`,
  o:a?O(UF,v,[[1/(w*L*1e-3)*1e6,"共振 ωL = 1/(ωC) ⇒ C = 1/(ω²L)，ω 要平方。"],[1/((2*PI*w)**2*L*1e-3)*1e6,"題目給的已經是角頻率 ω，不用再乘 2π。"],[w*w*L*1e-3*1e6,"C = 1/(ω²L)，要取倒數。"],[1/(w*w*L)*1e6,"mH 要換成 10⁻³ H。"]])
   :O(UHZ,v,[[1/sq(L*1e-3*C*1e-6),"那是角頻率 ω₀；f₀ = ω₀/(2π)。"],[1/(2*PI*L*1e-3*C*1e-6),"ω₀ = 1/√(LC)，要開根號。"],[2*PI/sq(L*1e-3*C*1e-6),"f₀ = 1/(2π√(LC))，2π 在分母。"],[sq(L*1e-3*C*1e-6)/(2*PI),"要取倒數。"]]),
  w:[R`共振：$X_L=X_C$，$\omega_0=\dfrac1{\sqrt{LC}}$，此時 $Z=R$ 最小、電流最大（講義例 7）。`,a?R`$C=\dfrac1{\omega^2L}=\dfrac1{${w}^2\times${L}\times10^{-3}}=${num(v)}\,\mu\mathrm F$。`:R`$f_0=\dfrac1{2\pi\sqrt{LC}}=${num(v)}\,\mathrm{Hz}$。`]}}},
{id:"c20_pow", card:"c20c5", name:"平均功率與功率因子", ans:p=>{const w=2*PI*p.f,XL=w*p.L,XC=1/(w*p.C*1e-6),Z=sq(p.R*p.R+(XL-XC)**2);return p.a?p.R/Z:p.V*p.V*p.R/(Z*Z);}, gen:(k,pick)=>{
 const Rr=pick([100,200,300,600,1000]),L=pick([0.1,0.2,0.5,0.8,1]),C=pick([1,2,5,10,20]),f=pick([50,60,100]),V=pick([100,110,120,220]),a=pick([0,1]);
 const w=2*PI*f,XL=w*L,XC=1/(w*C*1e-6),Z=sq(Rr*Rr+(XL-XC)**2),pf=Rr/Z,P=V*V*Rr/(Z*Z),v=a?pf:P;
 return{p:{R:Rr,L,C,f,V,a},q:R`$R=${Rr}\,\Omega$、$L=${L}\,\mathrm H$、$C=${C}\,\mu\mathrm F$ 的串聯電路接在 $${V}\,\mathrm V$（rms）、$${f}\,\mathrm{Hz}$ 的電源上。${a?"電路的功率因子 $\\cos\\phi$":"電阻消耗的平均功率"} 是多少？`,
  o:a?O(UX,v,[[Z/Rr>1?Rr/(Rr+XL+XC):NaN,"阻抗要用 √(R² + (X_L − X_C)²)。"],[Math.abs(XL-XC)/Z,"那是 sin φ；功率因子是 R/Z。"],[Rr/sq(Rr*Rr+(XL+XC)**2),"X_L 和 X_C 要相減。"],[1,"不在共振，功率因子小於 1。"]])
   :O(UW,v,[[V*V/Rr,"那是共振時的最大功率；一般要用 I_rms²R。"],[V*V/Z,"P = ε_rms I_rms cos φ，還要乘功率因子 R/Z。"],[V*V*Rr/(Z*Z)*2,"題目給的是 rms，不用乘 2。"],[V*V*Rr/(Z*Z)/2,"已經用 rms 值，不用再除 2。"]]),
  w:[R`$X_L=${num(XL)}\,\Omega$、$X_C=${num(XC)}\,\Omega$，$Z=${num(Z)}\,\Omega$，$\cos\phi=\dfrac RZ=${num(pf)}$（講義例 10）。`,R`$P_{av}=I_{rms}^2R=\left(\dfrac{${V}}{${num(Z)}}\right)^2\times${Rr}=${num(P)}\,\mathrm W$。`]}}},
{id:"c20_pmax", card:"c20c5", name:"調整電容使功率最大", ans:p=>p.a?p.V*p.V/p.R:1/((2*PI*p.f)**2*p.L)*1e6, gen:(k,pick)=>{
 const Rr=pick([50,100,300,600,1000]),L=pick([0.1,0.2,0.5,0.8,1]),f=pick([50,60,100]),V=pick([100,110,120,220]),a=pick([0,1]),w=2*PI*f,v=a?V*V/Rr:1/(w*w*L)*1e6;
 return{p:{R:Rr,L,f,V,a},q:R`$R=${Rr}\,\Omega$、$L=${L}\,\mathrm H$ 與一可變電容串聯，接在 $${V}\,\mathrm V$（rms）、$${f}\,\mathrm{Hz}$ 的電源上。調整電容使平均功率最大，${a?"此時的最大平均功率是多少":"電容應調為多少"}？`,
  o:a?O(UW,v,[[V*V/(2*Rr),"已經是 rms 值，不用再除 2。"],[2*V*V/Rr,"P_max = ε_rms²/R。"],[V*V/sq(Rr*Rr+(w*L)**2),"共振時 X_L = X_C，阻抗只剩 R。"],[V*V/(w*L),"電感不消耗功率；只有 R 消耗。"]])
   :O(UF,v,[[1/(w*L)*1e6,"ωL = 1/(ωC) ⇒ C = 1/(ω²L)。"],[1/(f*f*L)*1e6,"ω = 2πf。"],[1/(w*w*L*Rr)*1e6,"共振條件和 R 無關。"],[w*w*L,"C = 1/(ω²L)，要取倒數。"]]),
  w:[R`功率最大 ⇔ 共振 $X_C=X_L$，$C=\dfrac1{\omega^2L}$，此時 $Z=R$、$\cos\phi=1$（講義例 10）。`,a?R`$P_{max}=\dfrac{\varepsilon_{rms}^2}{R}=\dfrac{${V}^2}{${Rr}}=${num(v)}\,\mathrm W$。`:R`$C=\dfrac1{(2\pi\times${f})^2\times${L}}=${num(v)}\,\mu\mathrm F$。`]}}},
{id:"c20_par", card:"c20c4", name:"RLC 並聯的總電流", ans:p=>{const w=2*PI*p.f;return p.E*sq(1/(p.R*p.R)+(w*p.C*1e-6-1/(w*p.L*1e-3))**2);}, gen:(k,pick)=>{
 const Rr=pick([10,20,50,100]),L=pick([10,20,50,100]),C=pick([10,20,50,100]),f=pick([50,60,100,200]),E=pick([10,20,50,100]),w=2*PI*f;
 const IR=E/Rr,IL=E/(w*L*1e-3),IC=E*w*C*1e-6,I=sq(IR*IR+(IC-IL)**2);
 return{p:{R:Rr,L,C,f,E},q:R`$R=${Rr}\,\Omega$、$L=${L}\,\mathrm{mH}$、$C=${C}\,\mu\mathrm F$ 三者並聯，接在最大電動勢 $${E}\,\mathrm V$、頻率 $${f}\,\mathrm{Hz}$ 的電源上。電源輸出的最大電流是多少？`,
  o:O(UA,I,[[IR+IL+IC,"三支路電流有相位差，要用相量相加。"],[sq(IR*IR+(IC+IL)**2),"I_C 領先、I_L 落後，方向相反，要相減。"],[E/sq(Rr*Rr+(w*L*1e-3-1/(w*C*1e-6))**2),"那是串聯的算法；並聯要把各支路電流相量相加。"],[IR,"電感和電容支路也有電流。"],[sq(IR*IR+IL*IL+IC*IC),"I_L 和 I_C 方向相反，要先相減。"]]),
  w:[R`$I_R=\dfrac{\varepsilon_m}{R}=${num(IR)}$、$I_L=\dfrac{\varepsilon_m}{\omega L}=${num(IL)}$、$I_C=\varepsilon_m\omega C=${num(IC)}$（A）（講義例 9）。`,R`$i_m=\sqrt{I_R^2+(I_C-I_L)^2}=${num(I)}\,\mathrm A$。`]}}},
{id:"c20_tr", card:"c20c6", name:"理想變壓器的電壓與電流", ans:p=>{const Vs=p.V*p.Ns/p.Np;return [Vs,Vs/p.R,Vs/p.R*p.Ns/p.Np][p.a];}, gen:(k,pick)=>{
 let Np,Ns;do{Np=pick([100,200,500,1000,2000]);Ns=pick([10,50,100,400,1000,5000]);}while(Np===Ns);
 const V=pick([110,120,220,240]),Rr=pick([5,10,15,50,100]),a=pick([0,1,2]),Vs=V*Ns/Np,Is=Vs/Rr,Ip=Is*Ns/Np,v=[Vs,Is,Ip][a];
 const nm=["副線圈的電壓","副線圈的電流","主線圈的電流"][a],D=[UV,UA,UA][a];
 const c=[[[V*Np/Ns,"V_p/V_s = N_p/N_s，匝數比放反了。"],[V,"匝數不同，電壓會變。"],[V*(Ns/Np)**2,"電壓比是匝數比，不用平方。"]],
  [[V/Rr,"副線圈電壓是 V_s，不是 V_p。"],[V*Np/Ns/Rr,"匝數比放反了。"],[Ip,"那是主線圈的電流。"],[Vs/Rr*Np/Ns,"I_s = V_s/R。"]],
  [[Is,"那是副線圈的電流；I_p/I_s = N_s/N_p。"],[Is*Np/Ns,"電流比和匝數比相反：I_p = I_s N_s/N_p。"],[V/Rr,"主線圈不是直接接 R。"],[Is*(Np/Ns)**2,"電流比是匝數比，不用平方。"]]][a];
 return{p:{V,Np,Ns,R:Rr,a},q:R`理想變壓器主線圈 $${Np}$ 匝、副線圈 $${Ns}$ 匝，主線圈接 $${V}\,\mathrm V$（rms），副線圈接 $${Rr}\,\Omega$ 的電阻。${nm}（rms）是多少？`,
  o:O(D,v,c),w:[R`$\dfrac{V_p}{V_s}=\dfrac{N_p}{N_s}$ ⇒ $V_s=${num(Vs)}\,\mathrm V$；$I_s=\dfrac{V_s}{R}=${num(Is)}\,\mathrm A$（講義例 11）。`,R`功率守恆 $I_pV_p=I_sV_s$ ⇒ $I_p=I_s\dfrac{N_s}{N_p}=${num(Ip)}\,\mathrm A$。`]}}},
{id:"c20_trR", card:"c20c6", name:"變壓器的等效電阻", ans:p=>p.R*(p.Np/p.Ns)**2, gen:(k,pick)=>{
 let Np,Ns;do{Np=pick([50,100,200,500,1000]);Ns=pick([10,20,50,100,250]);}while(Np===Ns);
 const Rr=pick([4,8,10,15,50,100]),x=Rr*(Np/Ns)**2;
 return{p:{Np,Ns,R:Rr},q:R`理想變壓器主線圈 $${Np}$ 匝、副線圈 $${Ns}$ 匝，副線圈接 $${Rr}\,\Omega$ 的負載。從主線圈電路看進去，等效電阻是多少？`,
  o:O(UO,x,[[Rr*Np/Ns,"Z_p/Z_s = (N_p/N_s)²，要平方。"],[Rr*(Ns/Np)**2,"比例放反了。"],[Rr,"變壓器會改變等效電阻。"],[Rr*Ns/Np,"要用匝數比的平方。"]]),
  w:[R`$\dfrac{Z_p}{Z_s}=\dfrac{V_p/I_p}{V_s/I_s}=\left(\dfrac{N_p}{N_s}\right)^2$（講義例 11）。`,R`$R_p=${Rr}\times\left(\dfrac{${Np}}{${Ns}}\right)^2=${num(x)}\,\Omega$。`]}}},
{id:"c20_k_ph", card:"c20c2", name:"觀念：交流電路的相位", ans:()=>"a", gen:(k,pick)=>{
 const T=["純電容電路中，電流領先電壓 90°","純電感電路中，電流落後電壓 90°","純電阻電路中，電流與電壓同相","RLC 串聯電路中 X_L > X_C 時，電流落後電動勢","RLC 串聯電路中 X_L < X_C 時，電路偏電容性，電流領先","頻率越高，電容的容抗越小","頻率越低，電感的感抗越小"];
 const F=[["純電容電路中，電流落後電壓 90°","電容：電流領先電壓 90°。"],["純電感電路中，電流領先電壓 90°","電感：電流落後電壓 90°。"],["頻率越高，電容的容抗越大","X_C = 1/(ωC)，頻率越高越小。"],["頻率越高，電感的感抗越小","X_L = ωL，頻率越高越大。"],["RLC 串聯電路中 X_L > X_C 時，電流領先電動勢","偏電感性，電流落後。"],["純電阻電路中，電流領先電壓 90°","電阻上電流與電壓同相。"],["RLC 串聯電路中各元件的電壓峰值相加等於電源電壓峰值","各電壓有相位差，要用相量相加。"]];
 const a=pick(T),ds=three(pick,F);
 return{p:{},q:"下列關於交流電路相位的敘述何者正確？",o:[[a,"a"],...ds.map((x,i)=>[x[0],"bcd"[i],x[1]])],w:[R`R 同相；C：電流領先 $90^\circ$，$X_C=\dfrac1{\omega C}$；L：電流落後 $90^\circ$，$X_L=\omega L$。`,R`$\tan\phi=\dfrac{X_L-X_C}{R}$：$\phi>0$ 電流落後（講義例 6）。`]}}},
{id:"c20_k_ac", card:"c20c5", name:"觀念：共振、功率與變壓器", ans:()=>"a", gen:(k,pick)=>{
 const T=["RLC 串聯電路共振時，阻抗最小、電流最大","共振時功率因子 cos φ = 1","交流電路中只有電阻會消耗平均功率","理想變壓器輸入功率等於輸出功率","升壓變壓器的副線圈電流比主線圈小","高壓輸電可以減少線路上的熱損失","交流電的均方根值等於峰值除以 √2"];
 const F=[["RLC 串聯電路共振時，阻抗最大、電流最小","共振時 Z = R 最小、電流最大。"],["電容在交流電路中會持續消耗平均功率","電容、電感的平均功率為 0，只有 R 消耗。"],["升壓變壓器的副線圈電流比主線圈大","電壓升高，電流就變小（功率守恆）。"],["變壓器也可以改變直流電壓","變壓器需要變化的磁通量，只能用於交流。"],["交流電的均方根值等於峰值的一半","rms = 峰值/√2。"],["共振頻率 ω₀ = √(LC)","ω₀ = 1/√(LC)。"],["低壓輸電比高壓輸電的線路損失小","同功率下電壓低電流大，I²R 損失大。"]];
 const a=pick(T),ds=three(pick,F);
 return{p:{},q:"下列關於交流電路的敘述何者正確？",o:[[a,"a"],...ds.map((x,i)=>[x[0],"bcd"[i],x[1]])],w:[R`共振 $\omega_0=1/\sqrt{LC}$，$Z=R$；$P_{av}=\varepsilon_{rms}I_{rms}\cos\phi$（講義例 10）。`,R`變壓器 $\dfrac{V_p}{V_s}=\dfrac{I_s}{I_p}=\dfrac{N_p}{N_s}$，只能用於交流。`]}}},
]});
})();
