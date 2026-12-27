/* 仿歷屆題：幾何光學、物理光學、近代物理（Ch22–Ch24） */
(() => { const { R, num } = BANK, { O5, U, C5, X } = BANK.PQ;
const H = 6.63e-34, C = 3e8, QE = 1.6e-19, ME = 9.11e-31, HC = 1240;
const UNM = U(R`\mathrm{nm}`), UEV = U(R`\mathrm{eV}`), UM = U(R`\mathrm m`), UCM = U(R`\mathrm{cm}`), UMM = U(R`\mathrm{mm}`), U0 = U(""), UDEG = U(R`{}^\circ`);
const T = s => [s, s], OT = (a, ds) => [T(a), ...ds.map(([t, w]) => [t, t, w])];
const cf = s => x => R`$${num(x)}${s}$`, deg = x => x * 180 / Math.PI;

/* ===== Ch22 幾何光學 ===== */
X("c22", [
{id:"p22_tir", card:"c22c2", pt:"tir", name:"全反射：臨界角、光纖、水中光源", ans:p=>p.ty?Math.PI*(p.h*Math.tan(Math.asin(1/p.n)))**2:deg(Math.asin(p.n2/p.n1)), gen:(k,pick)=>{
 const ty=k(0,1);
 if(!ty){const [m1,n1]=pick([["glass",1.5],["diamond",2.42],["flint glass",1.66],["a fiber core",1.6]]),[m2,n2]=pick([["air",1],["water",1.33]]);if(n2>=n1)return{p:{},q:"",o:[]};const th=deg(Math.asin(n2/n1));
  return{p:{ty,n1,n2},q:R`Light travels in ${m1} ($n=${n1}$) toward its boundary with ${m2} ($n=${n2}$). What is the critical angle for total internal reflection?`,
  o:O5(UDEG,th,[[deg(Math.atan(n2/n1)),"這是布魯斯特角。"],[90-th,"臨界角是和法線的夾角。"],[deg(Math.asin(1/n1)),n2===1?"重新計算。":"外側介質不是空氣。"],[deg(Math.asin(n2/n1/2)),"sin θ_c = n₂/n₁。"],[deg(Math.acos(n2/n1)),"是 sin，不是 cos。"]]),w:[R`$n_1\sin\theta_c=n_2\sin90^\circ$。`,R`$\theta_c=\sin^{-1}\dfrac{${n2}}{${n1}}=${num(th)}^\circ$。`]};}
 const h=pick([0.5,1,2,3]),n=pick([1.33,1.5]),r=h*Math.tan(Math.asin(1/n)),A=Math.PI*r*r;
 return{p:{ty,h,n},q:R`A point light source is ${h} m below the surface of a large pool of liquid ($n=${n}$). Light can leave the surface only through a circle directly above the source. What is the area of this circle?`,
  o:O5(U(R`\mathrm{m^2}`),A,[[Math.PI*h*h,"半徑是 h tan θ_c，不是 h。"],[Math.PI*(h*Math.sin(Math.asin(1/n)))**2,"半徑是 h tan θ_c。"],[Math.PI*(h/Math.tan(Math.asin(1/n)))**2,"tan θ_c = r/h。"],[2*Math.PI*r,"這是周長。"],[Math.PI*r*r*n*n,"面積就是 πr²。"]]),w:[R`臨界角 $\sin\theta_c=1/${n}$，$\theta_c=${num(deg(Math.asin(1/n)))}^\circ$。`,R`$r=h\tan\theta_c=${num(r)}\,\mathrm m$，$A=\pi r^2=${num(A)}\,\mathrm{m^2}$。`]};}},
{id:"p22_mirror", card:"c22c4", pt:"mirror", name:"球面鏡與透鏡成像", ans:p=>1/(1/p.f-1/p.p), gen:(k,pick)=>{
 const ty=k(0,2),f0=pick([10,15,20,30]),f=ty===1?-f0:f0,pp=pick([5,12,25,40,60]);if(Math.abs(pp-f)<1)return{p:{},q:"",o:[]};const i=1/(1/f-1/pp),m=-i/pp;
 const kind=ty===0?`a concave mirror of focal length ${f0} cm`:ty===1?`a convex mirror of focal length ${f0} cm`:`a thin converging lens of focal length ${f0} cm`;
 return{p:{f,p:pp},q:R`An object is placed ${pp} cm in front of ${kind}. Using the convention that a real image has positive image distance, what is the image distance $i$? (The magnification is $m=-i/p$.)`,
  o:O5(UCM,i,[[1/(1/f+1/pp),"成像公式是 1/p + 1/i = 1/f。"],[-i,"注意正負號：實像為正。"],[f-pp,"要用 1/p + 1/i = 1/f。"],[pp*f/(pp+f),"成像公式是 1/i = 1/f − 1/p。"],[1/(1/(-f)-1/pp),ty===1?"凸面鏡焦距為負。":"這個焦距是正的。"]],0.03),
  w:[R`$\dfrac1p+\dfrac1i=\dfrac1f$，$f=${f}\,\mathrm{cm}$${ty===1?"（凸面鏡取負）":""}。`,R`$i=${num(i)}\,\mathrm{cm}$，${i>0?"實像":"虛像"}，$m=${num(m)}$（${m>0?"正立":"倒立"}）。`]};}}
]);

/* ===== Ch23 干涉與繞射 ===== */
X("c23", [
{id:"p23_young", card:"c23c1", pt:"young", name:"雙狹縫：亮紋間距、第 m 暗紋位置", ans:p=>p.ty?(p.m+0.5)*p.l*1e-9*p.L/(p.d*1e-3)*1e3:p.l*1e-9*p.L/(p.d*1e-3)*1e3, gen:(k,pick)=>{
 const l=pick([450,500,550,600,633]),d=pick([0.1,0.2,0.25,0.5]),L=pick([1,1.5,2,3]),ty=k(0,1),m=pick([1,2,3]),dy=l*1e-9*L/(d*1e-3)*1e3;
 if(!ty)return{p:{ty,l,d,L},q:R`Light of wavelength $${l}\,\mathrm{nm}$ illuminates two slits separated by $${d}\,\mathrm{mm}$. The screen is $${L}\,\mathrm m$ away. What is the separation between adjacent bright fringes near the center?`,
  o:O5(UMM,dy,[[dy/2,"這是亮紋到相鄰暗紋的距離。"],[dy*2,"Δy = λL/d。"],[l*1e-9*d*1e-3/L*1e3,"Δy = λL/d。"],[dy*1000,"單位換算：mm。"],[dy/(2*Math.PI),"不用除 2π。"]]),w:[R`$\Delta y=\dfrac{\lambda L}{d}=\dfrac{${l}\times10^{-9}\times${L}}{${d}\times10^{-3}}=${num(dy)}\,\mathrm{mm}$。`]};
 const y=(m+0.5)*dy;
 return{p:{ty,l,d,L,m},q:R`In a double-slit experiment with $\lambda=${l}\,\mathrm{nm}$, slit separation $${d}\,\mathrm{mm}$, and screen distance $${L}\,\mathrm m$, how far from the central maximum is the ${["","second","third","fourth"][m]} dark fringe? (The first dark fringe is the one closest to the center.)`,
  o:O5(UMM,y,[[m*dy,"暗紋在 (m + ½)λL/d。"],[(m+1)*dy,"第 n 個暗紋是 (n − ½)λL/d。"],[(m-0.5)*dy,"第 1 個暗紋是 ½ λL/d，往外數。"],[(m+1.5)*dy,"重算 (n − ½)。"],[y/2,"暗紋位置是 (n − ½)λL/d。"]]),w:[R`暗紋：$d\sin\theta=(m+\tfrac12)\lambda$，第 1 條暗紋 $m=0$。`,R`$y=(${m}+\tfrac12)\dfrac{\lambda L}{d}=${num(y)}\,\mathrm{mm}$。`]};}},
{id:"p23_film", card:"c23c2", pt:"film", name:"薄膜干涉：最小厚度", ans:p=>p.ty?p.l/(4*p.n):p.l/(2*p.n)*(p.ty2?1:0.5), gen:(k,pick)=>{
 const l=pick([480,500,550,600,640]),ty=k(0,1);
 if(ty){const n=pick([1.25,1.38,1.3]),t=l/(4*n);return{p:{ty,l,n},q:R`A glass lens ($n=1.5$) is coated with a thin film ($n=${n}$) to reduce reflection of light of wavelength $${l}\,\mathrm{nm}$ at normal incidence. What is the minimum film thickness?`,
  o:O5(UNM,t,[[l/(2*n),"兩個界面都有半波損失，要破壞性干涉要 2nt = λ/2。"],[l/4,"要用膜中的波長 λ/n。"],[l/(4*1.5),"用膜的折射率。"],[l/n,"2nt = λ/2。"],[3*l/(4*n),"這是第二小的厚度。"]]),w:["空氣→膜、膜→玻璃都由小折射率到大，兩次反射都有半波損失，互相抵消。",R`破壞性干涉：$2nt=\dfrac\lambda2\Rightarrow t=\dfrac{\lambda}{4n}=${num(t)}\,\mathrm{nm}$。`]};}
 const n=pick([1.33,1.4,1.5]),ty2=k(0,1),t=ty2?l/(2*n):l/(4*n);return{p:{ty,ty2,l,n},q:R`A thin soap film ($n=${n}$) in air is illuminated at normal incidence by light of wavelength $${l}\,\mathrm{nm}$. What is the minimum nonzero thickness for which the reflected light is ${ty2?"darkest (destructive)":"brightest (constructive)"}?`,
  o:O5(UNM,t,[[ty2?l/(4*n):l/(2*n),"肥皂膜上表面反射有半波損失、下表面沒有，條件要互換。"],[ty2?l/2:l/4,"要用膜中的波長 λ/n。"],[t*n*n,"膜中波長 λ/n。"],[ty2?l/n:3*l/(4*n),"這不是最小厚度。"],[t/2,"2nt 的 2 不要忘。"]]),w:["只有上表面反射有半波損失。",ty2?R`暗：$2nt=m\lambda$，最小非零 $t=\dfrac{\lambda}{2n}=${num(t)}\,\mathrm{nm}$。`:R`亮：$2nt=(m+\tfrac12)\lambda$，最小 $t=\dfrac{\lambda}{4n}=${num(t)}\,\mathrm{nm}$。`]};}},
{id:"p23_resol", card:"c23c6", pt:"resol", name:"圓孔解析度（瑞立準則）", ans:p=>p.ty?p.d*p.D*1e-3/(1.22*p.l*1e-9):1.22*p.l*1e-9/(p.D*1e-3)*p.L, gen:(k,pick)=>{
 const l=pick([500,550,600]),D=pick([2,4,5,8]),ty=k(0,1);
 if(!ty){const L=pick([100,1000,10000]),x=1.22*l*1e-9/(D*1e-3)*L;return{p:{ty,l,D,L},q:R`The pupil of an eye has diameter $${D}\,\mathrm{mm}$. Using $\lambda=${l}\,\mathrm{nm}$ and the Rayleigh criterion, what is the minimum separation of two point sources $${L}\,\mathrm m$ away that can just be resolved?`,
  o:O5(UM,x,[[l*1e-9/(D*1e-3)*L,"圓孔要乘 1.22。"],[1.22*l*1e-9/(D*1e-3),"還要乘距離。"],[1.22*l*1e-9*D*1e-3*L,"θ = 1.22λ/D。"],[x*1000,"單位換算。"],[2.44*l*1e-9/(D*1e-3)*L,"那是中央亮斑的直徑角。"]]),w:[R`$\theta_R=1.22\dfrac\lambda D=${num(1.22*l*1e-9/(D*1e-3))}\,\mathrm{rad}$。`,R`$\Delta x=L\theta_R=${num(x)}\,\mathrm m$。`]};}
 const d=pick([1,2,5]),Lm=d*D*1e-3/(1.22*l*1e-9);return{p:{ty,l,D,d},q:R`Two headlights are $${d}\,\mathrm m$ apart. A pupil of diameter $${D}\,\mathrm{mm}$ observes them with light of wavelength $${l}\,\mathrm{nm}$. Using the Rayleigh criterion, what is the maximum distance at which they can be resolved?`,
  o:O5(UM,Lm,[[Lm*1.22,"圓孔要乘 1.22（除在分母）。"],[d*D*1e-3/(1.22*l*1e-9)/1000,"單位換算。"],[d/(1.22*l*1e-9*D*1e-3),"θ = 1.22λ/D。"],[Lm/2,"θ = d/L。"],[Lm*2,"θ = d/L。"]]),w:[R`$\dfrac dL=1.22\dfrac\lambda D\Rightarrow L=\dfrac{dD}{1.22\lambda}=${num(Lm)}\,\mathrm m$。`]};}}
]);

/* ===== Ch24 近代物理 ===== */
X("c24", [
{id:"p24_photo", card:"c24c3", pt:"photo", name:"光電效應：截止電壓、功函數", ans:p=>p.ty?HC/p.l-p.V:HC/p.l-p.W, gen:(k,pick)=>{
 const ty=k(0,1),l=pick([200,250,300,350,400]);
 if(!ty){const W=pick([2.1,2.3,2.5,3.0,4.5]),V=HC/l-W;if(V<=0.2)return{p:{},q:"",o:[]};return{p:{ty,l,W},q:R`Light of wavelength $${l}\,\mathrm{nm}$ falls on a metal surface with work function $${W}\,\mathrm{eV}$. What is the stopping potential? ($hc=1240\,\mathrm{eV\cdot nm}$)`,
  o:O5(U(R`\mathrm V`),V,[[HC/l,"還要扣掉功函數。"],[HC/l+W,"功函數要減。"],[W,"截止電壓是最大動能 / e。"],[V/2,"K_max = eV_s。"],[l/HC-W,"E = hc/λ。"]]),w:[R`光子能量 $\dfrac{1240}{${l}}=${num(HC/l)}\,\mathrm{eV}$。`,R`$eV_s=K_{max}=hf-\phi=${num(V)}\,\mathrm{eV}$，$V_s=${num(V)}\,\mathrm V$。`]};}
 const W=pick([1.8,2.2,2.5,3.0]),V=+(HC/l-W).toFixed(2);if(V<=0.2)return{p:{},q:"",o:[]};return{p:{ty,l,V},q:R`When light of wavelength $${l}\,\mathrm{nm}$ shines on a metal, the stopping potential is $${num(V)}\,\mathrm V$. What is the work function of the metal? ($hc=1240\,\mathrm{eV\cdot nm}$)`,
  o:O5(UEV,HC/l-V,[[HC/l+V,"φ = hf − eV_s。"],[HC/l,"還要扣截止電壓。"],[V,"這是最大動能。"],[HC/l-2*V,"K_max = eV_s。"],[l/HC+V,"E = hc/λ。"]]),w:[R`$\phi=\dfrac{hc}\lambda-eV_s=${num(HC/l)}-${num(V)}=${num(HC/l-V)}\,\mathrm{eV}$。`]};}},
{id:"p24_well", card:"c24c5", pt:"well", name:"一維盒中粒子：能階與躍遷", ans:p=>p.ty?HC/((p.n2*p.n2-p.n1*p.n1)*p.E1):p.n*p.n*p.E1, gen:(k,pick)=>{
 const ty=k(0,1),E1=pick([0.5,1.5,2,3.8]);
 if(!ty){const n=pick([2,3,4]),E=n*n*E1;return{p:{ty,n,E1},q:R`An electron is trapped in a one-dimensional infinite potential well. Its ground-state energy is $${E1}\,\mathrm{eV}$. What is the energy of the ${["","","first excited","second excited","third excited"][n]} state?`,
  o:O5(UEV,E,[[n*E1,"E ∝ n²。"],[(n+1)**2*E1,"第 1 激發態是 n = 2。"],[(n-1)**2*E1,"基態是 n = 1。"],[E-E1,"這是躍遷能量。"],[E1/(n*n),"這是氫原子的能階形式。"]]),w:[R`$E_n=n^2E_1$，第 ${n-1} 激發態 $n=${n}$。`,R`$E_{${n}}=${n*n}\times${E1}=${num(E)}\,\mathrm{eV}$。`]};}
 const [n2,n1]=pick([[2,1],[3,1],[3,2],[4,2]]),dE=(n2*n2-n1*n1)*E1,l=HC/dE;return{p:{ty,n1,n2,E1},q:R`An electron in an infinite square well has ground-state energy $${E1}\,\mathrm{eV}$. What is the wavelength of the photon emitted when it jumps from $n=${n2}$ to $n=${n1}$? ($hc=1240\,\mathrm{eV\cdot nm}$)`,
  o:O5(UNM,l,[[HC/((n2-n1)*E1),"E ∝ n²。"],[HC/(n2*n2*E1),"要用能量差。"],[HC/((n2*n2+n1*n1)*E1),"能量差是相減。"],[HC/((n2-n1)**2*E1),"(n₂² − n₁²)，不是 (n₂ − n₁)²。"],[dE,"這是光子能量。"]]),w:[R`$\Delta E=(${n2*n2}-${n1*n1})E_1=${num(dE)}\,\mathrm{eV}$。`,R`$\lambda=\dfrac{1240}{${num(dE)}}=${num(l)}\,\mathrm{nm}$。`]};}},
{id:"p24_bohr", card:"c24c6", pt:"bohr", name:"波耳氫原子：躍遷波長、游離能", ans:p=>p.ty?13.6*p.Z*p.Z/(p.n*p.n):HC/(13.6*(1/(p.n1*p.n1)-1/(p.n2*p.n2))), gen:(k,pick)=>{
 const ty=k(0,1);
 if(!ty){const [n2,n1]=pick([[2,1],[3,2],[4,2],[3,1],[5,2]]),dE=13.6*(1/(n1*n1)-1/(n2*n2)),l=HC/dE;return{p:{ty,n1,n2},q:R`A hydrogen atom makes a transition from $n=${n2}$ to $n=${n1}$. What is the wavelength of the emitted photon? ($E_n=-13.6/n^2\,\mathrm{eV}$, $hc=1240\,\mathrm{eV\cdot nm}$)`,
  o:O5(UNM,l,[[HC/(13.6/(n1*n1)),"要用兩能階的差。"],[HC/(13.6*(1/n1-1/n2)),"E ∝ 1/n²。"],[HC/(13.6*(1/(n1*n1)+1/(n2*n2))),"能量差是相減。"],[dE,"這是光子能量。"],[HC/(13.6/(n2*n2)),"要用兩能階的差。"]]),w:[R`$\Delta E=13.6\left(\dfrac1{${n1*n1}}-\dfrac1{${n2*n2}}\right)=${num(dE)}\,\mathrm{eV}$。`,R`$\lambda=\dfrac{1240}{${num(dE)}}=${num(l)}\,\mathrm{nm}$。`]};}
 const [nm,Z]=pick([["a hydrogen atom",1],["a singly ionized helium ion (He⁺)",2],["a doubly ionized lithium ion (Li²⁺)",3]]),n=pick([1,2,3]),E=13.6*Z*Z/(n*n);return{p:{ty,Z,n},q:R`What is the energy needed to ionize ${nm} that is in the $n=${n}$ state? ($E_n=-13.6Z^2/n^2\,\mathrm{eV}$)`,
  o:O5(UEV,E,[[13.6*Z/(n*n),"類氫原子能量 ∝ Z²。"],[13.6/(n*n),"類氫原子能量 ∝ Z²。"],[13.6*Z*Z/n,"E ∝ 1/n²。"],[13.6*Z*Z,"這是基態的游離能。"],[13.6*Z*Z*(1-1/(n*n)),"游離是到 n = ∞，能量 0。"]].filter(x=>Math.abs(x[0]-E)>1e-9)),w:[R`游離能 $=0-E_n=\dfrac{13.6Z^2}{n^2}=\dfrac{13.6\times${Z*Z}}{${n*n}}=${num(E)}\,\mathrm{eV}$。`]};}},
{id:"p24_vadd", card:"c24c1", pt:"vadd", name:"相對論速度相加", ans:p=>(p.u+p.s*p.v)/(1+p.s*p.u*p.v), gen:(k,pick)=>{
 const u=pick([0.5,0.6,0.8,0.9]),v=pick([0.4,0.5,0.6,0.7]),s=pick([1,-1]),w=(u+s*v)/(1+s*u*v);
 return{p:{u,v,s},q:R`A spaceship moves at $${u}c$ relative to the Earth. It fires a probe ${s>0?"forward":"backward"} at $${v}c$ relative to the ship. What is the velocity of the probe relative to the Earth (forward positive)?`,
  o:O5(cf("c"),w,[[u+s*v,"要用相對論速度相加公式。"],[(u+s*v)/(1-s*u*v),"分母是 1 + uv/c²。"],[(u-s*v)/(1-s*u*v),s>0?"往前發射，速度相加。":"往後發射，速度相減。"],[Math.sqrt(u*u+v*v)*Math.sign(u+s*v),"不是向量和。"],[s>0?1:u-v*u,"重新代公式。"]],0.02),w:[R`$u'=\dfrac{u+v}{1+uv/c^2}$，$v=${s>0?"":"-"}${v}c$。`,R`$=\dfrac{${u}${s>0?"+":"-"}${v}}{1${s>0?"+":"-"}${num(u*v)}}c=${num(w)}c$。`]};}},
{id:"p24_tdil", card:"c24c1", pt:"tdil", name:"時間膨脹、長度收縮、μ 子壽命", ans:p=>p.ty===0?p.t/Math.sqrt(1-p.b*p.b):p.ty===1?p.L*Math.sqrt(1-p.b*p.b):p.b, gen:(k,pick)=>{
 const ty=k(0,2);
 if(ty===0){const b=pick([0.6,0.8,0.866,0.99,0.995]),t=pick([2.2,1,10,26]),T0=t/Math.sqrt(1-b*b);return{p:{ty,b,t},q:R`A particle has a proper (rest-frame) lifetime of $${t}\,\mu\mathrm s$. What is its lifetime measured in the laboratory when it moves at $${b}c$?`,
  o:O5(U(R`\mu\mathrm s`),T0,[[t*Math.sqrt(1-b*b),"運動的時鐘變慢，實驗室量到較長。"],[t/(1-b*b),"γ = 1/√(1 − β²)。"],[t*(1+b),"要用 γ。"],[t,"有時間膨脹。"],[t/Math.sqrt(1-b),"β 要平方。"]]),w:[R`$\gamma=\dfrac1{\sqrt{1-${b}^2}}=${num(1/Math.sqrt(1-b*b))}$。`,R`$\Delta t=\gamma\Delta t_0=${num(T0)}\,\mu\mathrm s$。`]};}
 if(ty===1){const b=pick([0.6,0.8,0.866,0.5]),L=pick([100,50,10,200]),Lm=L*Math.sqrt(1-b*b);return{p:{ty,b,L},q:R`A spaceship has proper length $${L}\,\mathrm m$. What is its length measured by an observer for whom it moves at $${b}c$ along its length?`,
  o:O5(UM,Lm,[[L/Math.sqrt(1-b*b),"運動方向上長度收縮，量到較短。"],[L*(1-b*b),"要開根號。"],[L*(1-b),"L = L₀√(1 − β²)。"],[L,"有長度收縮。"],[L*b,"L = L₀√(1 − β²)。"]]),w:[R`$L=L_0\sqrt{1-\beta^2}=${L}\sqrt{1-${b}^2}=${num(Lm)}\,\mathrm m$。`]};}
 const r=pick([2,3,5,10]),b=Math.sqrt(1-1/(r*r));return{p:{ty,b},q:R`A muon's lifetime measured in the laboratory is ${r===2?"twice":r===3?"3-fold":r+"-fold"} its proper lifetime. What is its speed?`,
  o:O5(cf("c"),b,[[1-1/r,"γ = 1/√(1 − β²)，β = √(1 − 1/γ²)。"],[Math.sqrt(1-1/r),"γ 要平方。"],[1/r,"β = √(1 − 1/γ²)。"],[1-1/(r*r),"要開根號。"],[Math.sqrt(1/r),"β = √(1 − 1/γ²)。"]],0.01),w:[R`$\gamma=${r}$，$\beta=\sqrt{1-1/\gamma^2}=${num(b)}$。`]};}},
{id:"p24_rdop", card:"c24c1", pt:"reldop", name:"相對論都卜勒（星系退行）", ans:p=>p.l*Math.sqrt((1+p.b)/(1-p.b)), gen:(k,pick)=>{
 const l=pick([434,486,500,656]),b=pick([0.1,0.2,0.3,0.5,0.6]),lo=l*Math.sqrt((1+b)/(1-b));
 return{p:{l,b},q:R`A galaxy recedes from the Earth at $${b}c$. A spectral line emitted at $${l}\,\mathrm{nm}$ in the galaxy's frame is observed on the Earth at what wavelength?`,
  o:O5(UNM,lo,[[l*Math.sqrt((1-b)/(1+b)),"遠離時紅移，波長變長。"],[l*(1+b),"這是古典近似。"],[l/Math.sqrt(1-b*b),"這只有時間膨脹（橫向都卜勒）。"],[l*(1+b)/(1-b),"要開根號。"],[l,"遠離有紅移。"]]),w:[R`遠離：$\lambda=\lambda_0\sqrt{\dfrac{1+\beta}{1-\beta}}=${l}\sqrt{\dfrac{${num(1+b)}}{${num(1-b)}}}=${num(lo)}\,\mathrm{nm}$。`]};}},
{id:"p24_relE", card:"c24c2", pt:"relE", name:"相對論能量：動能、動量、速度", ans:p=>p.ty?p.m*(1/Math.sqrt(1-p.b*p.b)-1):Math.sqrt(1-1/((1+p.K/p.m)**2)), gen:(k,pick)=>{
 const ty=k(0,1),[nm,m]=pick([["an electron (rest energy 0.511 MeV)",0.511],["a proton (rest energy 938 MeV)",938]]);
 if(ty){const b=pick([0.6,0.8,0.9,0.99]),K=m*(1/Math.sqrt(1-b*b)-1);return{p:{ty,m,b},q:R`What is the kinetic energy of ${nm} moving at $${b}c$?`,
  o:O5(U(R`\mathrm{MeV}`),K,[[0.5*m*b*b,"高速時不能用 ½mv²。"],[m/Math.sqrt(1-b*b),"這是總能量，要扣靜能。"],[m*(1/(1-b*b)-1),"γ 要開根號。"],[m*b/Math.sqrt(1-b*b),"這是 pc。"],[m*(1-Math.sqrt(1-b*b)),"K = (γ − 1)mc²。"]]),w:[R`$\gamma=${num(1/Math.sqrt(1-b*b))}$，$K=(\gamma-1)mc^2=${num(K)}\,\mathrm{MeV}$。`]};}
 const f=pick([1,2,3,0.5]),K=f*m,b=Math.sqrt(1-1/((1+f)**2));return{p:{ty,m,K},q:R`The kinetic energy of ${nm} equals ${f===1?"its rest energy":f===0.5?"half its rest energy":f+"-fold its rest energy"}. What is its speed?`,
  o:O5(cf("c"),b,[[Math.sqrt(2*f)>1?Math.sqrt(1-1/(f+2)):Math.sqrt(2*f),"不能用古典動能。"],[Math.sqrt(1-1/(f*f)),"γ = 1 + K/mc²。"],[1-1/(1+f),"β = √(1 − 1/γ²)。"],[Math.sqrt(1-1/(1+f)),"γ 要平方。"],[1/(1+f),"β = √(1 − 1/γ²)。"]].filter(x=>x[0]>0&&x[0]<1),0.01),w:[R`$\gamma=1+\dfrac{K}{mc^2}=${num(1+f)}$。`,R`$\beta=\sqrt{1-1/\gamma^2}=${num(b)}$。`]};}},
{id:"p24_dbg", card:"c24c4", pt:"debroglie", name:"德布羅依波長", ans:p=>p.ty?p.r:H/Math.sqrt(2*ME*p.V*QE)*1e9, gen:(k,pick)=>{
 const ty=k(0,1);
 if(!ty){const V=pick([50,100,150,500,1000]),l=H/Math.sqrt(2*ME*V*QE)*1e9;return{p:{ty,V},q:R`An electron is accelerated from rest through a potential difference of $${V}\,\mathrm V$. What is its de Broglie wavelength? ($h=6.63\times10^{-34}$, $m_e=9.11\times10^{-31}\,\mathrm{kg}$, $e=1.6\times10^{-19}\,\mathrm C$)`,
  o:O5(UNM,l,[[H/(ME*Math.sqrt(2*V*QE/ME))*1e9*Math.SQRT2,"p = √(2mK)。"],[H/(2*ME*V*QE)*1e9,"要開根號。"],[HC/V,"這是光子的 λ = hc/E。"],[l*Math.sqrt(1836),"這是質子。"],[H/Math.sqrt(ME*V*QE)*1e9,"p = √(2mK)。"]]),w:[R`$p=\sqrt{2meV}$，$\lambda=\dfrac hp=\dfrac{h}{\sqrt{2meV}}=${num(l)}\,\mathrm{nm}$。`]};}
 const [a,b,ma,mb]=pick([["a proton","an electron",1836,1],["an alpha particle","a proton",4,1],["a neutron","an electron",1839,1]]),same=k(0,1),r=same?Math.sqrt(mb/ma):1;
 return{p:{ty,r},q:R`${a[0].toUpperCase()+a.slice(1)} and ${b} have the same ${same?"kinetic energy":"momentum"} (nonrelativistic). What is the ratio of their de Broglie wavelengths $\lambda_1/\lambda_2$ (${a.split(" ").pop()} to ${b.split(" ").pop()})?`,
  o:O5(U0,r,same?[[mb/ma,"p = √(2mK)，要開根號。"],[Math.sqrt(ma/mb),"質量大的波長短。"],[1,"動能相同時動量不同。"],[ma/mb,"λ = h/√(2mK)。"]]:[[Math.sqrt(mb/ma),"動量相同，λ = h/p 相同。"],[mb/ma,"λ 只和 p 有關。"],[Math.sqrt(ma/mb),"λ 只和 p 有關。"],[ma/mb,"λ 只和 p 有關。"]],0.01),w:[same?R`$\lambda=\dfrac{h}{\sqrt{2mK}}\propto\dfrac1{\sqrt m}$，比值 $=\sqrt{m_2/m_1}=${num(r)}$。`:R`$\lambda=h/p$，動量相同，波長相同。`]};}},
{id:"p24_unc", card:"c24c4", pt:"uncert", name:"測不準原理：最小速度不確定量", ans:p=>H/(4*Math.PI*p.m*p.dx), gen:(k,pick)=>{
 const [nm,m]=pick([["an electron",ME],["a proton",1.67e-27]]),dx=pick([0.1,0.5,1,10])*1e-9,dv=H/(4*Math.PI*m*dx);
 return{p:{m,dx},q:R`The position of ${nm} is known to within $${num(dx*1e9)}\,\mathrm{nm}$. What is the minimum uncertainty in its speed? (Use $\Delta x\Delta p\ge\hbar/2$, $h=6.63\times10^{-34}$.)`,
  o:O5(U(R`\mathrm{m/s}`),dv,[[H/(m*dx),"ħ/2 = h/(4π)。"],[H/(2*Math.PI*m*dx),"最小值是 ħ/2。"],[H/(4*Math.PI*dx),"還要除以質量。"],[dv*1e9,"nm = 10⁻⁹ m。"],[H/(4*Math.PI*m*dx*dx),"Δp = mΔv。"]]),w:[R`$\Delta p\ge\dfrac{\hbar}{2\Delta x}=\dfrac{h}{4\pi\Delta x}$。`,R`$\Delta v=\dfrac{h}{4\pi m\Delta x}=${num(dv)}\,\mathrm{m/s}$。`]};}},
{id:"p24_wf", card:"c24c7", pt:"wfconc", name:"觀念：波函數與量子數", gen:C5([
 [R`For a particle in a 1-D infinite well of width $L$ in state $n=2$, the probability of finding it in the region $0<x<L/4$ is`,R`$1/4$`,[[R`$1/2$`,"0 到 L/2 才是 1/2。"],[R`$0$`,"只有在節點處機率密度為零。"],[R`$1/8$`,"積分 (2/L)sin²(2πx/L) 從 0 到 L/4 = 1/4。"],[R`$1$`,"粒子不只在這一區。"]],[R`$|\psi_2|^2=\dfrac2L\sin^2\dfrac{2\pi x}{L}$，在 $0$ 到 $L/4$ 是一個鼓包的一半，積分 $=\tfrac14$。`]],
 ["Which set of quantum numbers (n, l, m_l, m_s) is NOT allowed for an electron in an atom?","(2, 2, 1, +1/2)",[["(2, 1, −1, −1/2)","l < n，|m_l| ≤ l，這組可以。"],["(3, 2, 2, +1/2)","這組可以。"],["(1, 0, 0, −1/2)","這組可以。"],["(4, 3, −3, +1/2)","這組可以。"]],["規則：l = 0, 1, …, n − 1；所以 n = 2 時 l 不能是 2。"]],
 ["How many electron states (including spin) are there in the n = 3 shell?","18",[["9","還要乘自旋 2。"],["6","n = 3 有 l = 0, 1, 2。"],["32","這是 n = 4。"],["8","這是 n = 2。"]],[R`每殼層 $2n^2$ 個態：$2\times9=18$。`]],
 ["A wave function ψ must be normalized because","the total probability of finding the particle somewhere is 1",[["ψ must be real","ψ 可以是複數。"],["the energy must be positive","正規化和能量無關。"],["ψ must vanish everywhere","那就沒有粒子了。"],["it makes the particle localized at one point","正規化不會讓粒子定在一點。"]],[R`$\int|\psi|^2dx=1$。`]]])},
{id:"p24_bb", card:"c24c3", pt:"bb", name:"黑體輻射：維恩定律、史特凡定律", ans:p=>p.ty?p.r**4:2.898e-3/p.T*1e9, gen:(k,pick)=>{
 const ty=k(0,1);
 if(!ty){const T=pick([3000,5800,6000,10000,300]),l=2.898e-3/T*1e9;return{p:{ty,T},q:R`A blackbody has a temperature of $${T}\,\mathrm K$. At what wavelength is its spectral radiancy maximum? (Wien's constant $2.898\times10^{-3}\,\mathrm{m\cdot K}$)`,
  o:O5(UNM,l,[[l/2,"λ_max = b/T。"],[2.898e-3*T,"λ_max = b/T。"],[l*1000,"單位換算 m → nm。"],[HC/(8.617e-5*T),"這是 hc/kT，不是峰值。"],[l*2,"λ_max = b/T。"]]),w:[R`維恩位移定律：$\lambda_{max}T=2.898\times10^{-3}\,\mathrm{m\cdot K}$。`,R`$\lambda_{max}=${num(l)}\,\mathrm{nm}$。`]};}
 const r=pick([2,3,1.5,0.5]);return{p:{ty,r},q:R`The absolute temperature of a blackbody is changed by a factor of ${num(r)}. By what factor does the total power it radiates change?`,
  o:O5(U0,r**4,[[r,"P ∝ T⁴。"],[r*r,"P ∝ T⁴。"],[r**3,"P ∝ T⁴。"],[1/r,"那是峰值波長。"],[r**5,"P ∝ T⁴。"]],0.01),w:[R`史特凡—波茲曼：$P=\sigma AT^4$，變成 $${num(r)}^4=${num(r**4)}$ 倍。`]};}}
]);
})();
