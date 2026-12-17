/* Ch24 近代物理簡介（學生手寫筆記 24 頁）。h=6.63e-34、hc=1240 eV·nm、e=1.6e-19、me=9.11e-31 */
(() => { const { R, num, add } = BANK;
const H = 6.63e-34, E = 1.6e-19, ME = 9.11e-31, HB = H / (2 * Math.PI);
const BETA = [0.28, 0.5, 0.6, 0.8, 0.9, 0.96, 0.99], gam = b => 1 / Math.sqrt(1 - b * b);
add({ id: "c24", sub: "mp", name: "Ch24 近代物理簡介", when: "近代物理", learned: true,
cards: [
  ["c24c1", "狹義相對論：時間與長度", R`\gamma=\dfrac1{\sqrt{1-v^2/c^2}},\quad \Delta t=\gamma\Delta t_0,\quad L=\dfrac{L_0}{\gamma}`, [R`$\Delta t_0$、$L_0$ 是在「和物體一起動」的參考系量到的（固有時間、固有長度）；別人量到時間變長、長度變短。`, "長度收縮只發生在運動方向上。", R`速度相加：$u=\dfrac{u'+v}{1+u'v/c^2}$，結果不會超過 $c$。`]],
  ["c24c2", "相對論能量與動量", R`p=\gamma mv,\quad E=\gamma mc^2,\quad K=(\gamma-1)mc^2,\quad E^2=(mc^2)^2+(pc)^2`, [R`靜能 $E_0=mc^2$：電子 $0.511\,\mathrm{MeV}$、質子 $938\,\mathrm{MeV}$。`, R`動能是 $E-mc^2$，不是 $\tfrac12mv^2$（只在 $v\ll c$ 時近似）。`, R`光子 $m=0$：$E=pc$。`]],
  ["c24c3", "光子與光電效應", R`E=hf=\dfrac{hc}{\lambda}=\dfrac{1240\ \mathrm{eV\cdot nm}}{\lambda},\qquad K_{max}=eV_0=hf-\Phi`, [R`$h=6.63\times10^{-34}\,\mathrm{J\cdot s}=4.14\times10^{-15}\,\mathrm{eV\cdot s}$。`, R`頻率低於 $f_0=\Phi/h$ 時，光再強也打不出電子；光強度只影響電子數目，不影響最大動能。`, R`康普頓散射：散射後光子波長變長 $\lambda'>\lambda$。`]],
  ["c24c4", "物質波與測不準", R`\lambda=\dfrac hp=\dfrac{h}{\sqrt{2mK}},\qquad \Delta x\,\Delta p\ge\dfrac{\hbar}{2}`, [R`電子經電壓 $V$ 加速：$\lambda\approx\dfrac{1.23}{\sqrt V}\,\mathrm{nm}$。`, R`$|\psi|^2$ 是找到粒子的機率密度。`, R`$\hbar=h/2\pi$；測不準的右邊是 $\hbar/2$，不是 $h$。`]],
  ["c24c5", "盒中粒子", R`E_n=\dfrac{n^2h^2}{8mL^2},\quad n=1,2,3,\ldots,\qquad \psi_n=\sqrt{\tfrac2L}\sin\dfrac{n\pi x}{L}`, [R`能量和 $n^2$ 成正比、和 $L^2$ 成反比；$n$ 從 1 開始，最低能量不是 0。`, R`躍遷放出的光子能量 $=(n_2^2-n_1^2)E_1$。`]],
  ["c24c6", "波耳氫原子", R`r_n=0.053\,\dfrac{n^2}{Z}\ \mathrm{nm},\qquad E_n=-\dfrac{13.6Z^2}{n^2}\ \mathrm{eV}`, [R`$E_2=-3.4\,\mathrm{eV}$、$E_3=-1.51\,\mathrm{eV}$；光子能量 $|\Delta E|=hc/\lambda$。`, "來曼系（到 n=1）紫外光；巴耳末系（到 n=2）可見光；帕申系（到 n=3）紅外光。", R`角動量 $L=mvr=n\hbar$。`]],
  ["c24c7", "量子數與包立原理", R`L=\sqrt{l(l+1)}\,\hbar,\quad L_z=m_l\hbar,\quad S=\tfrac{\sqrt3}{2}\hbar,\ m_s=\pm\tfrac12`, [R`$l=0,1,\ldots,n-1$（s, p, d, f）；$m_l=0,\pm1,\ldots,\pm l$，共 $2l+1$ 個方向。`, R`包立不相容：每個副殼層最多 $2(2l+1)$ 個電子，第 $n$ 殼層最多 $2n^2$ 個。`]],
],
templates: [
{id:"c24_td", card:"c24c1", name:"時間膨脹", ans:p=>p.ty?p.b*3e8*gam(p.b)*p.t*1e-6:gam(p.b)*p.t, gen:(k,pick)=>{const b=pick(BETA),t=pick([1,2,2.2,2.6,3,5,8,10]),g=gam(b),ty=k(0,1);
 const q0=R`某不穩定粒子靜止時的平均壽命是 $${t}\,\mu\mathrm s$。它以 $${b}c$ 的速率飛過實驗室，`;
 if(ty){const d=b*3e8*g*t*1e-6,U=R`\,\mathrm m`,D=x=>R`$${num(x)}${U}$`;return{p:{b,t,ty},q:q0+"實驗室觀察者看它平均能飛多遠？",
  o:[[D(d),d],[D(b*3e8*t*1e-6),b*3e8*t*1e-6,"用了固有壽命；實驗室看到的壽命要乘 γ。"],[D(b*3e8*t*1e-6/g),b*3e8*t*1e-6/g,"時間膨脹用反了，除以 γ。"],[D(3e8*g*t*1e-6),3e8*g*t*1e-6,"速度用了 c，題目是以 βc 飛行。"]],
  w:[R`$\gamma=\dfrac1{\sqrt{1-${b}^2}}=${num(g)}$。`,R`實驗室看到的壽命 $\Delta t=\gamma\Delta t_0=${num(g*t)}\,\mu\mathrm s$。`,R`距離 $=v\Delta t=${b}\times3\times10^8\times${num(g*t)}\times10^{-6}=${num(d)}\,\mathrm m$。`]};}
 const U=R`\,\mu\mathrm s`,D=x=>R`$${num(x)}${U}$`;return{p:{b,t,ty},q:q0+"實驗室量到的平均壽命是多少？",
  o:[[D(g*t),g*t],[D(t/g),t/g,"時間膨脹用反了；運動中的時鐘看起來變慢，壽命變長。"],[D(t),t,"以為時間是絕對的。"],[D(g*g*t),g*g*t,"γ 忘了開根號，用了 1/(1−β²)。"]],
  w:[R`粒子自己量到的是固有時間 $\Delta t_0=${t}\,\mu\mathrm s$。`,R`$\gamma=\dfrac1{\sqrt{1-${b}^2}}=${num(g)}$，$\Delta t=\gamma\Delta t_0=${num(g*t)}\,\mu\mathrm s$。`]};}},
{id:"c24_lc", card:"c24c1", name:"長度收縮", ans:p=>p.ty?p.L*gam(p.b):p.L/gam(p.b), gen:(k,pick)=>{const b=pick(BETA),L=pick([10,20,30,40,50,60,80,100,120,200]),g=gam(b),ty=k(0,1),U=R`\,\mathrm m`,D=x=>R`$${num(x)}${U}$`;
 if(ty)return{p:{b,L,ty},q:R`太空船以 $${b}c$ 飛過地球，地面上量得船身長 $${L}\,\mathrm m$。太空船上的人量自己的船身有多長？`,
  o:[[D(L*g),L*g],[D(L/g),L/g,"方向弄反了；船上量到的是固有長度，最長。"],[D(L),L,"以為長度不會隨參考系改變。"],[D(L*g*g),L*g*g,"γ 忘了開根號。"]],
  w:["和船一起動的人量到的是固有長度 $L_0$；地面看到的是收縮後的 $L=L_0/\\gamma$。",R`$\gamma=${num(g)}$，$L_0=\gamma L=${num(g)}\times${L}=${num(L*g)}\,\mathrm m$。`]};
 return{p:{b,L,ty},q:R`太空船在船上量得長 $${L}\,\mathrm m$，以 $${b}c$ 飛過地球。地面上的人量到船身多長？`,
  o:[[D(L/g),L/g],[D(L*g),L*g,"長度收縮用反了，乘以 γ。"],[D(L),L,"以為長度不會隨參考系改變。"],[D(L/g/g),L/g/g,"γ 忘了開根號，乘了 (1−β²)。"]],
  w:[R`船上量到的是固有長度 $L_0=${L}\,\mathrm m$。`,R`$\gamma=\dfrac1{\sqrt{1-${b}^2}}=${num(g)}$，$L=\dfrac{L_0}{\gamma}=${num(L/g)}\,\mathrm m$。`]};}},
{id:"c24_vadd", card:"c24c1", name:"相對論速度相加", ans:p=>(p.u+p.v)/(1+p.u*p.v), gen:(k,pick)=>{const S=[0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9],v=pick(S);let u=pick(S);if(u===v||Math.abs(u+v-1)<1e-9)u=u===0.9?0.2:+(u+0.1).toFixed(1);if(u===v)u=+(u+0.1).toFixed(1);const w=(u+v)/(1+u*v),C=x=>R`$${num(x)}c$`;return{p:{u,v},
 q:R`太空船以 $${v}c$ 相對地球飛行，從船頭向前發射一枚探測器，船上量得探測器的速度是 $${u}c$。地球上量到探測器的速度是多少？`,
 o:[[C(w),w],[C(u+v),u+v,"用了古典速度相加，結果甚至可能超過光速。"],[C(Math.abs(u-v)/(1-u*v)),Math.abs(u-v)/(1-u*v),"用了反方向（相減）的式子；兩者同方向。"],["$c$",1,"以為接近光速的東西相加就是光速；只有光本身才是 c。"]],
 w:[R`$u=\dfrac{u'+v}{1+u'v/c^2}$。`,R`$u=\dfrac{${u}+${v}}{1+${u}\times${v}}c=\dfrac{${num(u+v)}}{${num(1+u*v)}}c=${num(w)}c$，小於 $c$。`]}}},
{id:"c24_K", card:"c24c2", name:"相對論動能", ans:p=>(gam(p.b)-1)*p.m, gen:(k,pick)=>{const[n,m]=pick([["電子",0.511],["質子",938]]),b=pick(BETA),g=gam(b),K=(g-1)*m,U=R`\,\mathrm{MeV}`,D=x=>R`$${num(x)}${U}$`;return{p:{b,m},
 q:R`${n}（靜能 $${m}\,\mathrm{MeV}$）以 $${b}c$ 運動，動能是多少？`,
 o:[[D(K),K],[D(0.5*b*b*m),0.5*b*b*m,"用了古典的 ½mv²；接近光速時要用 (γ−1)mc²。"],[D(g*m),g*m,"算到的是總能量 γmc²，還要減掉靜能。"],[D(0.5*g*b*b*m),0.5*g*b*b*m,"把古典動能直接乘上 γ；相對論動能不是這樣算。"]],
 w:[R`$\gamma=\dfrac1{\sqrt{1-${b}^2}}=${num(g)}$。`,R`$K=E-mc^2=(\gamma-1)mc^2=${num(g-1)}\times${m}=${num(K)}\,\mathrm{MeV}$。`]}}},
{id:"c24_Epc", card:"c24c2", name:"能量與動量的關係", ans:p=>p.ty?(p.c-p.a)*p.s:p.c*p.s, gen:(k,pick)=>{const[a,b,c]=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]]),s=pick([1,2,3,5,10,20,50,100]),ty=k(0,1),U=R`\,\mathrm{MeV}`,D=x=>R`$${num(x)}${U}$`;
 const q0=R`某粒子的靜能 $mc^2=${a*s}\,\mathrm{MeV}$，動量 $pc=${b*s}\,\mathrm{MeV}$。`,w=[R`$E^2=(mc^2)^2+(pc)^2=${a*s}^2+${b*s}^2$，$E=${c*s}\,\mathrm{MeV}$。`];
 if(ty)return{p:{a,c,s,ty},q:q0+"它的動能是多少？",o:[[D((c-a)*s),(c-a)*s],[D(c*s),c*s,"算到的是總能量，還要減掉靜能。"],[D(b*s),b*s,"以為動能就是 pc；那只對光子（m = 0）成立。"],[D(b*b*s/(2*a)),b*b*s/(2*a),"用了古典的 p²/2m。"]],w:[...w,R`$K=E-mc^2=${c*s}-${a*s}=${(c-a)*s}\,\mathrm{MeV}$。`]};
 return{p:{a,c,s,ty},q:q0+"它的總能量是多少？",o:[[D(c*s),c*s],[D((a+b)*s),(a+b)*s,"把靜能和 pc 直接相加；要平方相加再開根號。"],[D((c-a)*s),(c-a)*s,"算到的是動能。"],[D(b*s),b*s,"以為總能量就是 pc；那只對光子成立。"]],w};}},
{id:"c24_photon", card:"c24c3", name:"光子能量", ans:p=>1240/p.l, gen:k=>{const l=k(15,90)*10,E=1240/l,J=H*3e8/(l*1e-9),U=R`\,\mathrm{eV}`;return{p:{l},
 q:R`波長 $${l}\,\mathrm{nm}$ 的光子，能量是多少電子伏特？`,
 o:[[R`$${num(E)}${U}$`,E],[R`$${num(J)}${U}$`,J,"算出來的是焦耳，沒有除以 1.6×10⁻¹⁹ 換成 eV。"],[R`$${num(l/1240)}${U}$`,l/1240,"式子倒過來了；波長愈長，光子能量愈小。"],[R`$${num(4.14e-15*3e8/l)}${U}$`,4.14e-15*3e8/l,"波長沒有把 nm 換成 m。"]],
 w:[R`$E=\dfrac{hc}{\lambda}$，$hc=1240\,\mathrm{eV\cdot nm}$。`,R`$E=\dfrac{1240}{${l}}=${num(E)}\,\mathrm{eV}$。`]}}},
{id:"c24_pe", card:"c24c3", name:"光電效應：截止電壓與底限波長", ans:p=>p.ty?1240/p.f:1240/p.l-p.f, gen:(k,pick)=>{const f=pick([2.1,2.3,2.5,2.8,3.2,4.1,4.3,4.7]),ty=k(0,1),l=Math.round(1240/(f+k(3,30)/10)),E=1240/l;
 const q0=R`功函數 $${f}\,\mathrm{eV}$ 的金屬，以波長 $${l}\,\mathrm{nm}$ 的光照射。`;
 if(ty){const U=R`\,\mathrm{nm}`,D=x=>R`$${num(x)}${U}$`;return{p:{f,l,ty},q:q0+"這個金屬的底限（截止）波長是多少？",
  o:[[D(1240/f),1240/f],[D(l),l,"以為就是入射光的波長；底限波長只和功函數有關。"],[D(1240/(E-f)),1240/(E-f),"代了光電子的最大動能；底限是 hf₀ = Φ。"],[D(H*3e8/f*1e9),H*3e8/f*1e9,"hc 用了 J·m，Φ 卻用 eV 代入，單位沒有統一。"]],
  w:[R`剛好打出電子：$hf_0=\Phi$，$\lambda_0=\dfrac{hc}{\Phi}$。`,R`$\lambda_0=\dfrac{1240}{${f}}=${num(1240/f)}\,\mathrm{nm}$；波長比它長的光打不出電子。`]};}
 const V=E-f,U=R`\,\mathrm{V}`,D=x=>R`$${num(x)}${U}$`;return{p:{f,l,ty},q:q0+"截止電壓是多少？",
  o:[[D(V),V],[D(E),E,"忘了減掉功函數。"],[D(E+f),E+f,"功函數用加的；電子要花 Φ 才能離開金屬。"],[D(f),f,"以為截止電壓等於功函數。"]],
  w:[R`光子能量 $hf=\dfrac{1240}{${l}}=${num(E)}\,\mathrm{eV}$。`,R`$eV_0=K_{max}=hf-\Phi=${num(E)}-${f}=${num(V)}\,\mathrm{eV}$，$V_0=${num(V)}\,\mathrm V$。`]};}},
{id:"c24_pe2", card:"c24c3", name:"光電效應：改頻率還是改強度", ans:p=>p.ty?p.K:p.n*(p.K+p.f)-p.f, gen:(k,pick)=>{const K=k(3,30)/10,f=pick([2.1,2.3,2.5,2.8,3.2,4.1,4.3,4.7]),n=pick([2,3]),ty=k(0,1),U=R`\,\mathrm{eV}`,D=x=>R`$${num(x)}${U}$`,Kf=n*(K+f)-f;
 const q0=R`某金屬功函數 $${f}\,\mathrm{eV}$，用某單色光照射時，光電子最大動能 $${K}\,\mathrm{eV}$。`;
 if(ty)return{p:{K,f,n,ty},q:q0+R`若頻率不變、光的強度變成 $${n}$ 倍，最大動能變成多少？`,
  o:[[D(K),K],[D(n*K),n*K,"以為光愈強電子動能愈大；強度只增加光子數目。"],[D(Kf),Kf,"把強度當成頻率；每個光子的能量沒有變。"],[D(K/n),K/n,"以為光子多了，每個電子分到的能量變少。"]],
  w:["每個電子只吸收一個光子；光子能量 hf 只和頻率有關。",R`頻率不變，$K_{max}=hf-\Phi$ 不變，仍是 $${K}\,\mathrm{eV}$；強度變大只讓光電流變大。`]};
 return{p:{K,f,n,ty},q:q0+R`若光的頻率變成 $${n}$ 倍，最大動能變成多少？`,
  o:[[D(Kf),Kf],[D(n*K),n*K,"以為最大動能和頻率成正比；要先扣掉功函數。"],[D(K),K,"以為最大動能不變；頻率變了，光子能量就變了。"],[D(n*n*K),n*n*K,"以為和頻率平方成正比。"]],
  w:[R`原本光子能量 $hf=K+\Phi=${num(K+f)}\,\mathrm{eV}$。`,R`頻率 $${n}$ 倍：$hf'=${num(n*(K+f))}\,\mathrm{eV}$，$K'=${num(n*(K+f))}-${f}=${num(Kf)}\,\mathrm{eV}$。`]};}},
{id:"c24_db", card:"c24c4", name:"電子的德布羅意波長", ans:p=>H/Math.sqrt(2*ME*E*p.V)*1e9, gen:(k,pick)=>{const V=pick([10,20,25,50,54,80,100,150,200,300,500,1000,2000,5000]),l=H/Math.sqrt(2*ME*E*V)*1e9,U=R`\,\mathrm{nm}`,D=x=>R`$${num(x)}${U}$`;return{p:{V},
 q:R`電子從靜止經 $${V}\,\mathrm V$ 的電壓加速，它的德布羅意波長是多少？（$h=6.63\times10^{-34}$、$m_e=9.11\times10^{-31}\,\mathrm{kg}$）`,
 o:[[D(l),l],[D(1240/V),1240/V,"用了光子的 E = hc/λ；電子有質量，要用 λ = h/p。"],[D(l*Math.SQRT2),l*Math.SQRT2,"動量算成 √(mK)，少了 2：p = √(2mK)。"],[D(l/Math.sqrt(V)),l/Math.sqrt(V),"動能沒有開根號；λ 和 1/√V 成正比。"]],
 w:[R`$K=eV=${V}\,\mathrm{eV}=${num(E*V)}\,\mathrm J$。`,R`$p=\sqrt{2mK}=${num(Math.sqrt(2*ME*E*V))}\,\mathrm{kg\cdot m/s}$。`,R`$\lambda=\dfrac hp=${num(l)}\,\mathrm{nm}$（約 $\dfrac{1.23}{\sqrt V}\,\mathrm{nm}$）。`]}}},
{id:"c24_unc", card:"c24c4", name:"測不準原理估速度", ans:p=>HB/(2*p.m*p.x*1e-9), gen:(k,pick)=>{const[pn,m,ms]=pick([["電子",ME,"9.11\\times10^{-31}"],["電子",ME,"9.11\\times10^{-31}"],["質子",1.67e-27,"1.67\\times10^{-27}"]]),x=pick([0.01,0.05,0.1,0.2,0.3,0.5,1,2,5,10]),v=HB/(2*m*x*1e-9),U=R`\,\mathrm{m/s}`,D=y=>R`$${num(y)}${U}$`;return{p:{x,m},
 q:R`${pn}（$m=${ms}\,\mathrm{kg}$）被限制在寬 $${x}\,\mathrm{nm}$ 的範圍內，用 $\Delta x\Delta p\ge\hbar/2$ 估計它速度的最小不確定量。`,
 o:[[D(v),v],[D(v*4*Math.PI),v*4*Math.PI,"用了 h，沒有除以 4π（ħ/2 = h/4π）。"],[D(v*2),v*2,"用了 ħ，忘了右邊是 ħ/2。"],[D(v*2*Math.PI),v*2*Math.PI,"用了 h/2，忘了 ħ = h/2π。"]],
 w:[R`$\Delta p\ge\dfrac{\hbar}{2\Delta x}=\dfrac{6.63\times10^{-34}}{4\pi\times${x}\times10^{-9}}=${num(HB/(2*x*1e-9))}\,\mathrm{kg\cdot m/s}$。`,R`$\Delta v=\dfrac{\Delta p}{m}=${num(v)}\,\mathrm{m/s}$。`]}}},
{id:"c24_box", card:"c24c5", name:"盒中粒子的躍遷能量", ans:p=>(p.b*p.b-p.a*p.a)*H*H/(8*ME*(p.L*1e-9)**2)/E, gen:(k,pick)=>{const L=pick([0.1,0.2,0.3,0.5,1,2]),a=k(1,3),b=a+k(2,3),E1=H*H/(8*ME*(L*1e-9)**2)/E,U=R`\,\mathrm{eV}`,D=x=>R`$${num(x)}${U}$`;return{p:{L,a,b},
 q:R`電子在寬 $${L}\,\mathrm{nm}$ 的一維無限位能井中，從 $n=${b}$ 躍遷到 $n=${a}$。放出的光子能量是多少？（基態 $E_1=\dfrac{h^2}{8mL^2}$）`,
 o:[[D((b*b-a*a)*E1),(b*b-a*a)*E1],[D((b-a)*E1),(b-a)*E1,"以為能階等間隔；能量和 n² 成正比。"],[D(b*b*E1),b*b*E1,"算到的是上能階的能量，忘了減下能階。"],[D((b-a)**2*E1),(b-a)**2*E1,"先相減再平方；要先各自平方再相減。"]],
 w:[R`$E_1=\dfrac{(6.63\times10^{-34})^2}{8\times9.11\times10^{-31}\times(${L}\times10^{-9})^2}=${num(E1)}\,\mathrm{eV}$。`,R`$\Delta E=(${b}^2-${a}^2)E_1=${b*b-a*a}\times${num(E1)}=${num((b*b-a*a)*E1)}\,\mathrm{eV}$。`]}}},
{id:"c24_bohr", card:"c24c6", name:"氫原子躍遷的波長", ans:p=>1240/(13.6*p.Z**2*(1/p.a**2-1/p.b**2)), gen:(k,pick)=>{const Z=pick([1,1,1,2,3]),a=k(1,3),b=a+k(1,3),nm=["","氫原子","氦離子 He⁺","鋰離子 Li²⁺"][Z],dE=13.6*Z*Z*(1/a**2-1/b**2),U=R`\,\mathrm{nm}`,D=x=>R`$${num(x)}${U}$`,ser=["來曼系（紫外）","巴耳末系","帕申系（紅外）"][a-1];return{p:{Z,a,b},
 q:R`${nm}的電子從 $n=${b}$ 躍遷到 $n=${a}$，放出的光波長是多少？（$E_n=-\dfrac{13.6Z^2}{n^2}\,\mathrm{eV}$，$hc=1240\,\mathrm{eV\cdot nm}$）`,
 o:[[D(1240/dE),1240/dE],[D(1240/(13.6*Z*Z*(1/a-1/b))),1240/(13.6*Z*Z*(1/a-1/b)),"n 忘了平方。"],[D(1240/(13.6*Z*Z/b**2)),1240/(13.6*Z*Z/b**2),"只用了上能階的能量；光子能量是兩能階的差。"],Z>1?[D(1240/(13.6*(1/a**2-1/b**2))),1240/(13.6*(1/a**2-1/b**2)),"忘了乘 Z²；類氫離子的能階是氫的 Z² 倍。"]:[D(1240/(13.6/a**2)),1240/(13.6/a**2),"只用了下能階的能量；光子能量是兩能階的差。"]],
 w:[R`$\Delta E=13.6\times${Z*Z}\left(\dfrac1{${a}^2}-\dfrac1{${b}^2}\right)=${num(dE)}\,\mathrm{eV}$。`,R`$\lambda=\dfrac{1240}{${num(dE)}}=${num(1240/dE)}\,\mathrm{nm}$${Z===1?`，屬於${ser}`:""}。`]}}},
{id:"c24_rn", card:"c24c6", name:"類氫離子的軌道半徑與能量", ans:p=>p.ty?-13.6*p.Z**2/p.n**2:0.053*p.n**2/p.Z, gen:(k,pick)=>{const Z=k(2,3),n=k(2,6),ty=k(0,1),nm=Z===2?"氦離子 He⁺":"鋰離子 Li²⁺";
 if(ty){const U=R`\,\mathrm{eV}`,D=x=>R`$${num(x)}${U}$`;return{p:{Z,n,ty},q:R`${nm}（$Z=${Z}$）的電子在 $n=${n}$ 能階，能量是多少？`,
  o:[[D(-13.6*Z*Z/n/n),-13.6*Z*Z/n/n],[D(-13.6*Z/n/n),-13.6*Z/n/n,"Z 忘了平方；能量和 Z² 成正比。"],[D(-13.6*Z*Z/n),-13.6*Z*Z/n,"n 忘了平方。"],[D(-13.6/n/n),-13.6/n/n,"用了氫原子的能階，忘了乘 Z²。"]],
  w:[R`$E_n=-\dfrac{13.6Z^2}{n^2}=-\dfrac{13.6\times${Z*Z}}{${n*n}}=${num(-13.6*Z*Z/n/n)}\,\mathrm{eV}$。`]};}
 const U=R`\,\mathrm{nm}`,D=x=>R`$${num(x)}${U}$`;return{p:{Z,n,ty},q:R`${nm}（$Z=${Z}$）的電子在 $n=${n}$ 軌道，依波耳模型半徑是多少？`,
  o:[[D(0.053*n*n/Z),0.053*n*n/Z],[D(0.053*n*n*Z),0.053*n*n*Z,"Z 應該在分母；核電荷愈大，電子被拉得愈近。"],[D(0.053*n/Z),0.053*n/Z,"n 忘了平方。"],[D(0.053*n*n),0.053*n*n,"用了氫原子的半徑，忘了除以 Z。"]],
  w:[R`$r_n=0.053\dfrac{n^2}{Z}\,\mathrm{nm}=0.053\times\dfrac{${n*n}}{${Z}}=${num(0.053*n*n/Z)}\,\mathrm{nm}$。`]};}},
{id:"c24_qn", card:"c24c7", name:"量子數與電子數目", ans:p=>[Math.sqrt(p.x*(p.x+1)),2*p.x+1,2*p.x*p.x,2*(2*p.x+1)][p.ty], gen:k=>{const ty=k(0,3),L="spdfg";
 if(ty===0){const l=k(2,4);return{p:{ty,x:l},q:R`電子在 $l=${l}$（${L[l]} 軌域）的狀態，軌道角動量的大小是多少？`,
  o:[[R`$\sqrt{${l*(l+1)}}\,\hbar$`,Math.sqrt(l*(l+1))],[R`$${l}\hbar$`,l,"用了波耳模型的 L = nħ 想法；量子力學是 √(l(l+1)) ħ。"],[R`$${l+1}\hbar$`,l+1,"以為是 (l+1)ħ。"],[R`$${l*(l+1)}\hbar$`,l*(l+1),"忘了開根號。"]],w:[R`$L=\sqrt{l(l+1)}\,\hbar=\sqrt{${l}\times${l+1}}\,\hbar=\sqrt{${l*(l+1)}}\,\hbar$。`,R`$L_z=m_l\hbar$ 最大只有 $${l}\hbar$，永遠小於 $L$，所以角動量不會完全指向 z 軸。`]};}
 if(ty===1){const l=k(2,4);return{p:{ty,x:l},q:R`$l=${l}$ 的軌道角動量，在 z 方向有幾種可能的取向（$m_l$ 的個數）？`,
  o:[[`$${2*l+1}$ 種`,2*l+1],[`$${l+1}$ 種`,l+1,"只算了 0 和正的 m_l；負的也要算。"],[`$${2*l}$ 種`,2*l,"忘了 m_l = 0。"],[`$${l}$ 種`,l,"以為 m_l = 1 到 l。"]],w:[R`$m_l=0,\pm1,\ldots,\pm${l}$，共 $2l+1=${2*l+1}$ 個。`]};}
 if(ty===2){const n=k(3,5);return{p:{ty,x:n},q:R`主量子數 $n=${n}$ 的殼層最多能放幾個電子？`,
  o:[[`$${2*n*n}$ 個`,2*n*n],[`$${n*n}$ 個`,n*n,"忘了每個軌域可以放自旋相反的 2 個電子。"],[`$${2*n}$ 個`,2*n,"用了 2n，不是 2n²。"],["$8$ 個","以為每一層都放 8 個（那只是 n = 2）。"]].map(x=>x.length===2&&x[0]==="$8$ 個"?[x[0],8,x[1]]:x),w:[R`$l=0\sim${n-1}$，每個 $l$ 有 $2l+1$ 個 $m_l$，共 $n^2=${n*n}$ 個軌域。`,R`每個軌域放 $m_s=\pm\tfrac12$ 兩個電子：$2n^2=${2*n*n}$（包立不相容）。`]};}
 const l=k(1,3);return{p:{ty,x:l},q:R`${L[l]} 副殼層（$l=${l}$）最多能放幾個電子？`,
  o:[[`$${2*(2*l+1)}$ 個`,2*(2*l+1)],[`$${2*l+1}$ 個`,2*l+1,"忘了自旋，每個軌域可以放 2 個電子。"],[`$${4*l}$ 個`,4*l,"忘了 m_l = 0 的軌域。"],[`$${2*(l+1)**2}$ 個`,2*(l+1)**2,"和主殼層的 2n² 搞混。"]],w:[R`$m_l$ 有 $2l+1=${2*l+1}$ 個，每個放 2 個電子：$2(2l+1)=${2*(2*l+1)}$。`]};}},
]});
})();
