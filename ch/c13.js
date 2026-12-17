/* Ch13 熱力學第一定律（講義 p.397–419）。R = 8.314 J/mol·K、k = 1.38e-23 J/K、N_A = 6.02e23、1 atm = 1.013e5 Pa */
(() => { const { R, num, add } = BANK;
const RG = 8.314, KB = 1.38e-23, NA = 6.02e23, ATM = 1.013e5;
const O = (D, v, c) => { const o = [[D(v), v]]; for (const [x, w] of c) { if (o.length === 4) break; if (isFinite(x) && o.every(([, y]) => Math.abs(x - y) > 0.06 * Math.max(Math.abs(x), Math.abs(y)))) o.push([D(x), x, w]); } return o; };
const U = u => x => "$" + num(x) + (u ? "\\," + u : "") + "$";
const UJ = U(R`\mathrm J`), UK = U(R`\mathrm K`);
/* [名稱, 分子量 g/mol, 自由度, 類型] */
const GAS = [["氦氣", 4, 3, "單原子"], ["氖氣", 20, 3, "單原子"], ["氬氣", 40, 3, "單原子"], ["氫氣", 2, 5, "雙原子"], ["氮氣", 28, 5, "雙原子"], ["氧氣", 32, 5, "雙原子"]];
const GT = { 3: R`$C_V=\tfrac32R$、$\gamma=\tfrac53$`, 5: R`$C_V=\tfrac52R$、$\gamma=\tfrac75$` };
const F = (a, b) => b === 1 ? `${a}` : `\\tfrac{${a}}{${b}}`;
add({ id: "c13", sub: "th", name: "Ch13 熱力學第一定律", when: "熱力學", learned: true,
cards: [
  ["c13c1", "理想氣體方程式", R`pV=nRT=NkT`, [R`$R=8.314\,\mathrm{J/mol\cdot K}=0.082\,\mathrm{atm\cdot L/mol\cdot K}$；$k=R/N_A=1.38\times10^{-23}\,\mathrm{J/K}$。`, R`$T$ 一定用 K；$1\,\mathrm{atm}=1.013\times10^5\,\mathrm{Pa}$、$1\,\mathrm L=10^{-3}\,\mathrm{m^3}$。`, R`0℃、1 atm 時 1 mol 佔 22.4 L（講義例 1）。`]],
  ["c13c2", "氣體動力論", R`\bar K=\tfrac32kT,\qquad v_{rms}=\sqrt{\dfrac{3RT}{M}}`, [R`$v_{mp}=\sqrt{\tfrac{2RT}{M}}<v_{av}=\sqrt{\tfrac{8RT}{\pi M}}<v_{rms}=\sqrt{\tfrac{3RT}{M}}$。`, R`$M$ 是莫耳質量，要用 kg/mol（氧氣 $0.032$）。`, R`同溫度下各種氣體分子的平均平移動能都一樣，輕的跑得快（講義例 2、3）。`, R`平均自由徑 $\lambda=\dfrac{1}{\sqrt2\pi d^2(N/V)}=\dfrac{kT}{\sqrt2\pi d^2p}$（講義例 6）。`]],
  ["c13c3", "能量均分與內能", R`U=\dfrac f2nRT`, [R`每個自由度平均 $\tfrac12kT$：單原子 $f=3$、雙原子 $f=5$、多原子 $f=6$。`, R`平移動能永遠是 $\tfrac32nRT$，和氣體種類無關；內能才看自由度（講義例 4、5）。`, "理想氣體內能只和溫度有關，是狀態函數。"]],
  ["c13c4", "功與熱力學第一定律", R`\Delta U=Q-W,\qquad W=\int p\,dV`, [R`$Q>0$ 吸熱；$W>0$ 氣體對外作功（膨脹）。`, "Q 和 W 和路徑有關，ΔU 只看頭尾狀態（講義例 8）。", R`循環：$\Delta U=0$，淨功 = 圍起來的面積，順時針為正。`]],
  ["c13c5", "莫耳熱容", R`C_V=\dfrac f2R,\qquad C_p=C_V+R,\qquad \gamma=\dfrac{C_p}{C_V}`, [R`單原子 $\gamma=\tfrac53$、雙原子 $\tfrac75$、多原子 $\tfrac43$。`, R`等容：$Q=nC_V\Delta T$；等壓：$Q=nC_p\Delta T$，多出來的 $nR\Delta T$ 拿去對外作功（講義例 12）。`]],
  ["c13c6", "四種過程", R`\text{等溫 }W=nRT\ln\dfrac{V_2}{V_1},\quad \text{絕熱 }pV^\gamma=\text{常數}`, [R`等溫：$\Delta U=0$、$Q=W$。等壓：$W=p\Delta V=nR\Delta T$。等容：$W=0$、$Q=\Delta U$。`, R`絕熱：$Q=0$，$TV^{\gamma-1}$ 不變，$W=\dfrac{p_1V_1-p_2V_2}{\gamma-1}$；壓縮會升溫（講義例 14、15）。`, "同樣膨脹到 2 倍體積：等壓作功 > 等溫 > 絕熱。"]],
],
templates: [
{id:"c13_n", card:"c13c1", name:"理想氣體的分子數", ans:p=>p.p*ATM*p.V*1e-3/(KB*(p.t+273)), gen:(k,pick)=>{
 const p=pick([0.5,1,1,2,3,5]),V=pick([1,2,5,10,20,22.4,50,100]),t=pick([0,17,27,37,77,100,127,227]),T=t+273,v=p*ATM*V*1e-3/(KB*T),D=U("");
 return{p:{p,V,t},q:R`$${V}\,\mathrm L$ 的容器裝著 $${p}\,\mathrm{atm}$、$${t}\,{}^\circ\mathrm C$ 的理想氣體，裡面大約有多少個分子？`,
  o:O(D,v,[[t?p*ATM*V*1e-3/(KB*t):NaN,"溫度要換成 K。"],[v/NA,"算到的是莫耳數；分子數要再乘 $N_A$。"],[v*1000,"體積 L 沒有換成 m³。"],[v/ATM,"壓力 atm 沒有換成 Pa。"]]),
  w:[R`$N=\dfrac{pV}{kT}$，$p=${p}\times1.013\times10^5\,\mathrm{Pa}$、$V=${V}\times10^{-3}\,\mathrm{m^3}$、$T=${T}\,\mathrm K$。`,R`$N=\dfrac{${num(p*ATM)}\times${num(V*1e-3)}}{1.38\times10^{-23}\times${T}}=${num(v)}$（講義例 1）。`]}}},
{id:"c13_vrms", card:"c13c2", name:"方均根、平均、最可能速率", ans:p=>Math.sqrt([3,2,8/Math.PI][p.ty]*RG*(p.t+273)/(p.M*1e-3)), gen:(k,pick)=>{
 const[n,M]=pick(GAS),t=pick([-73,0,27,77,127,227,327,527]),T=t+273,ty=k(0,2),FS=[3,2,8/Math.PI],v=Math.sqrt(FS[ty]*RG*T/(M*1e-3)),f=x=>Math.sqrt(x*RG*T/(M*1e-3)),NM=["方均根速率 $v_{rms}$","最可能速率 $v_{mp}$","平均速率 $v_{av}$"],FT=["3RT","2RT","8RT"],UV=U(R`\mathrm{m/s}`);
 const wr=["$v_{rms}$ 用 $3RT/M$。","$v_{mp}$ 用 $2RT/M$。","$v_{av}$ 用 $8RT/\\pi M$。"];
 return{p:{M,t,ty},q:R`$${t}\,{}^\circ\mathrm C$ 的${n}（$M=${M}\,\mathrm{g/mol}$），分子的${NM[ty]}是多少？`,
  o:O(UV,v,[...[0,1,2].filter(i=>i!==ty).map(i=>[f(FS[i]),`公式記混了：這是${NM[i]}；題目問的${NM[ty]}，${wr[ty]}`]),[v/Math.sqrt(1000),"莫耳質量要用 kg/mol，不是 g/mol。"],[t>0?Math.sqrt(FS[ty]*RG*t/(M*1e-3)):NaN,"溫度要用 K。"],[f(1),"根號裡少了係數。"]]),
  w:[R`${NM[ty]} $=\sqrt{\dfrac{${FT[ty]}}{${ty===2?"\\pi ":""}M}}$，$M=${num(M*1e-3)}\,\mathrm{kg/mol}$、$T=${T}\,\mathrm K$。`,R`代入得 $${num(v)}\,\mathrm{m/s}$（講義例 2）。三者大小：$v_{rms}>v_{av}>v_{mp}$。`]}}},
{id:"c13_vratio", card:"c13c2", name:"兩種氣體的速率比", ans:p=>Math.sqrt(p.a*p.MB/p.MA), gen:(k,pick)=>{
 const i=k(0,5);let j=k(0,5);if(j===i)j=(i+2)%6;const[nA,MA]=GAS[i],[nB,MB]=GAS[j],a=pick([1,2,3,4,5,8]),v=Math.sqrt(a*MB/MA),D=U("");
 return{p:{a,MA,MB},q:R`${nA}（$M=${MA}$）的溫度是 ${a===1?"$T$":`$${a}T$`}，${nB}（$M=${MB}$）的溫度是 $T$（都用 K）。${nA}分子的方均根速率是${nB}的幾倍？`,
  o:O(D,v,[[1/v,"比例倒過來了：越重跑越慢。"],[a*MB/MA,"忘了開根號。"],[Math.sqrt(MB/MA),"忘了溫度不同。"],[Math.sqrt(a*MA/MB),"分子量放反了：$v\\propto1/\\sqrt M$。"],[a*Math.sqrt(MB/MA),"溫度也要開根號。"]]),
  w:[R`$v_{rms}=\sqrt{3RT/M}\propto\sqrt{T/M}$。`,R`$\dfrac{v_A}{v_B}=\sqrt{\dfrac{${a}T}{${MA}}\cdot\dfrac{${MB}}{T}}=\sqrt{${num(a*MB/MA)}}=${num(v)}$（講義例 3）。`]}}},
{id:"c13_KE", card:"c13c3", name:"平移動能與內能", ans:p=>(p.ty?p.f/2:1.5)*p.n*RG*(p.t+273), gen:(k,pick)=>{
 const[gn,,f,tp]=pick(GAS),n=pick([0.5,1,2,3,4]),t=pick([0,27,77,100,127,227]),T=t+273,ty=k(0,1),v=(ty?f/2:1.5)*n*RG*T;
 const c=ty?[[(f===5?1.5:2.5)*n*RG*T,f===5?"雙原子分子除了 3 個平移，還有 2 個轉動自由度。":"單原子分子只有 3 個平移自由度，沒有轉動。"],[f*n*RG*T,"每個自由度是 $\\tfrac12kT$，忘了乘 ½。"],[t?(f/2)*n*RG*t:NaN,"溫度要用 K。"],[(f/2)*RG*T,"忘了乘莫耳數。"],[(f/2)*n*KB*T,"$k$ 是一個分子用的；n 莫耳要用 R。"]]
  :[[f===5?2.5*n*RG*T:3*n*RG*T,f===5?"平移動能只有 3 個自由度；轉動的不算平移。":"$\\tfrac32$ 不用再乘 2。"],[0.5*n*RG*T,"只算了一個方向；平移有 x、y、z 三個方向。"],[t?1.5*n*RG*t:NaN,"溫度要用 K。"],[1.5*RG*T,"忘了乘莫耳數。"],[1.5*n*KB*T,"$k$ 是一個分子用的；n 莫耳要用 R。"]];
 return{p:{n,t,f,ty},q:R`$${n}\,\mathrm{mol}$ 的${gn}（${tp}理想氣體）在 $${t}\,{}^\circ\mathrm C$，${ty?"它的內能是多少？":"所有分子的平移動能總和是多少？"}`,
  o:O(UJ,v,c),
  w:[ty?R`${tp}分子 $f=${f}$，$U=\dfrac{${f}}{2}nRT$。`:R`平移有 3 個自由度，不論氣體種類：$K=\tfrac32nRT$。`,R`$=${ty?F(f,2):"\\tfrac32"}\times${n}\times8.314\times${T}=${num(v)}\,\mathrm J$（講義例 5）。`]}}},
{id:"c13_heat", card:"c13c5", name:"等容、等壓加熱所需的熱", ans:p=>p.n*(p.f/2+(p.P?1:0))*RG*p.dT, gen:(k,pick)=>{
 const[gn,,f,tp]=pick(GAS),n=pick([0.5,2,3,4,5]),dT=pick([10,20,25,40,50,80,100]),P=k(0,1),v=n*(f/2+(P?1:0))*RG*dT,f2=f===5?3:5;
 return{p:{n,f,dT,P},q:R`$${n}\,\mathrm{mol}$ 的${gn}（${tp}）在${P?"定壓":"定容"}下升溫 $${dT}\,{}^\circ\mathrm C$，需要吸收多少熱？`,
  o:O(UJ,v,[[n*(f/2+(P?0:1))*RG*dT,P?"定壓要用 $C_p=C_V+R$；氣體膨脹還要對外作功。":"定容不作功，用 $C_V$ 就好，不用加 R。"],[n*(f2/2+(P?1:0))*RG*dT,`自由度用錯了：${tp}分子 $f=${f}$。`],[(f/2+(P?1:0))*RG*dT,"忘了乘莫耳數。"],[n*RG*dT,"只算了 $nR\\Delta T$；那是定壓膨脹作的功。"]]),
  w:[R`${tp}：${GT[f]}${P?R`，$C_p=${F(f+2,2)}R$`:""}。`,R`$Q=n${P?"C_p":"C_V"}\Delta T=${n}\times${F(f+(P?2:0),2)}\times8.314\times${dT}=${num(v)}\,\mathrm J$（講義例 12）。`]}}},
{id:"c13_iso", card:"c13c6", name:"等溫過程的功與熱", ans:p=>p.n*RG*p.T*Math.log(p.r), gen:(k,pick)=>{
 const n=pick([0.5,1,2,3]),T=pick([273,300,350,400,500]),r=pick([1.5,2,3,4,5]),V1=pick([2,4,5,10,20]),cmp=k(0,1),v=n*RG*T*Math.log(r);
 const q=cmp?R`$${n}\,\mathrm{mol}$ 理想氣體在 $${T}\,\mathrm K$ 下，從 $${num(V1*r)}\,\mathrm L$ 等溫、緩慢壓縮到 $${V1}\,\mathrm L$。外界對氣體作了多少功？`
  :R`$${n}\,\mathrm{mol}$ 理想氣體在 $${T}\,\mathrm K$ 下，從 $${V1}\,\mathrm L$ 等溫、緩慢膨脹到 $${num(V1*r)}\,\mathrm L$。氣體吸收了多少熱？`;
 return{p:{n,T,r,cmp},q,o:O(UJ,v,[[0,cmp?"等溫壓縮時體積變小，外界一定要作功；是 ΔU = 0，不是 W = 0。":"等溫不代表不吸熱；ΔU = 0，所以 Q = W。"],[n*RG*T*(r-1),"壓力會一直變，不能用 $p_1\\Delta V$；要積分得到 ln。"],[n*RG*T*Math.log10(r),"要用自然對數 ln，不是 log。"],[n*RG*T*r,"忘了取對數。"],[1.5*n*RG*T*Math.log(r),"等溫功不用乘 $\\tfrac32$。"]]),
  w:[R`等溫：$W=nRT\ln\dfrac{V_2}{V_1}$，$\Delta U=0$，所以 $Q=W$。`,R`$|W|=${n}\times8.314\times${T}\times\ln${r}=${num(v)}\,\mathrm J$（講義例 14、16）。`]}}},
{id:"c13_isobaric", card:"c13c6", name:"等壓過程的 W、ΔU、Q", ans:p=>{const W=p.n*RG*p.dT,dU=p.f/2*W;return[W,dU,W+dU][p.ask];}, gen:(k,pick)=>{
 const[gn,,f,tp]=pick(GAS),n=pick([0.5,1,2,3,4]),t1=pick([0,27,77,127]),dT=pick([20,50,100,150,200,300]),ask=k(0,2),W=n*RG*dT,dU=f/2*W,Q=W+dU,v=[W,dU,Q][ask],nm=["氣體對外作的功 $W$","內能變化 $\\Delta U$","吸收的熱 $Q$"],f2=f===5?3:5;
 const why=["$W$ 用 $p\\Delta V=nR\\Delta T$。","$\\Delta U$ 用 $nC_V\\Delta T$。","$Q$ 用 $nC_p\\Delta T=\\Delta U+W$。"],all=[W,dU,Q];
 return{p:{n,f,dT,ask},q:R`$${n}\,\mathrm{mol}$ 的${gn}（${tp}）在定壓下從 $${t1}\,{}^\circ\mathrm C$ 加熱到 $${t1+dT}\,{}^\circ\mathrm C$，${nm[ask]}是多少？`,
  o:O(UJ,v,[...[0,1,2].filter(i=>i!==ask).map(i=>[all[i],`算成了${nm[i]}；${why[ask]}`]),[ask?(ask===1?f2/2*W:(f2/2+1)*W):NaN,`自由度用錯了：${tp} $f=${f}$。`],[ask===0?n*RG*(t1+dT+273):NaN,"代了末溫；要用溫度的變化量。"],[v/n,"忘了乘莫耳數。"]]),
  w:[R`$W=p\Delta V=nR\Delta T=${num(W)}\,\mathrm J$；$\Delta U=nC_V\Delta T=${F(f,2)}nR\Delta T=${num(dU)}\,\mathrm J$。`,R`$Q=\Delta U+W=${num(Q)}\,\mathrm J$（講義例 14）。`]}}},
{id:"c13_adia", card:"c13c6", name:"絕熱壓縮後的溫度與壓力", ans:p=>{const g=(p.f+2)/p.f;return p.ty?p.p1*p.r**g:p.T1*p.r**(g-1);}, gen:(k,pick)=>{
 const[gn,,f,tp]=pick(GAS),g=(f+2)/f,g2=f===3?7/5:5/3,r=pick([2,3,4,5,8,10]),ty=k(0,1),T1=pick([250,273,280,300,320]),p1=pick([1,1.5,2]);
 if(ty){const v=p1*r**g,UA=U(R`\mathrm{atm}`);return{p:{f,r,p1,ty},q:R`$${p1}\,\mathrm{atm}$ 的${gn}（${tp}）被絕熱、緩慢壓縮到原來體積的 $\tfrac1{${r}}$，壓力變成多少？`,
  o:O(UA,v,[[p1*r,"用了等溫的 $pV$ 不變；絕熱是 $pV^\\gamma$ 不變。"],[p1*r**(g-1),"指數用了 γ−1，那是 $TV^{\\gamma-1}$ 的式子。"],[p1*r**g2,`γ 用錯了：${tp}的 $\\gamma=${F(f+2,f)}$。`],[p1*r**(1/g),"指數倒過來了。"]]),
  w:[R`${tp}：$\gamma=${F(f+2,f)}$。絕熱 $p_1V_1^\gamma=p_2V_2^\gamma$。`,R`$p_2=${p1}\times${r}^{${F(f+2,f)}}=${num(v)}\,\mathrm{atm}$。`]};}
 const v=T1*r**(g-1);return{p:{f,r,T1,ty},q:R`$${T1}\,\mathrm K$ 的${gn}（${tp}）被絕熱、緩慢壓縮到原來體積的 $\tfrac1{${r}}$，溫度變成多少？`,
  o:O(UK,v,[[T1,"絕熱壓縮外界對氣體作功、Q = 0，內能增加，溫度一定上升。"],[T1*r**g,"指數用了 γ，那是 $pV^\\gamma$；溫度是 $TV^{\\gamma-1}$ 不變。"],[T1*r**(g2-1),`γ 用錯了：${tp}的 $\\gamma=${F(f+2,f)}$。`],[T1*r,"以為 T 和體積成反比；絕熱時壓力也會變。"]]),
  w:[R`${tp}：$\gamma=${F(f+2,f)}$，絕熱 $TV^{\gamma-1}=$ 常數。`,R`$T_2=${T1}\times${r}^{${F(2,f)}}=${num(v)}\,\mathrm K$（講義例 15）。`]};}},
{id:"c13_path", card:"c13c4", name:"第一定律：不同路徑的熱量", ans:p=>{const dU=p.Q1-p.W1;return p.ty?-dU-p.Wr:dU+p.W2;}, gen:(k,pick)=>{
 const Q1=k(6,30)*10,W1=k(2,20)*10,W2=k(1,15)*10,Wr=k(2,20)*10,ty=k(0,1),dU=Q1-W1;
 const q0=R`氣體沿路徑 $acb$ 由狀態 $a$ 到 $b$，吸熱 $${Q1}\,\mathrm J$、對外作功 $${W1}\,\mathrm J$。`;
 if(ty){const v=-dU-Wr;return{p:{Q1,W1,Wr,ty},q:q0+R`再沿曲線由 $b$ 回到 $a$，外界對氣體作功 $${Wr}\,\mathrm J$。這段氣體的 $Q$ 是多少？（吸熱為正）`,
  o:O(UJ,v,[[-dU+Wr,"外界對氣體作功，W 是負的。"],[dU+Wr,"回到 a 時內能變化是 $-\\Delta U_{ab}$，正負號要反過來。"],[-dU,"忘了這段還有作功。"],[-Q1,"熱量和路徑有關，不能直接把去程的 Q 反號。"],[dU-Wr,"內能變化的正負號弄反了。"]]),
  w:[R`$\Delta U_{ab}=Q-W=${Q1}-${W1}=${dU}\,\mathrm J$；回程 $\Delta U_{ba}=${-dU}\,\mathrm J$。`,R`回程 $W=-${Wr}\,\mathrm J$，$Q=\Delta U+W=${-dU}+(-${Wr})=${v}\,\mathrm J$（講義例 8）。`]};}
 const v=dU+W2;return{p:{Q1,W1,W2,ty},q:q0+R`若改走路徑 $adb$，氣體對外作功 $${W2}\,\mathrm J$，吸收多少熱？`,
  o:O(UJ,v,[[Q1,"熱量和路徑有關；不同的是 Q 和 W，相同的是 ΔU。"],[dU,"算到的是內能變化。"],[dU-W2,"第一定律是 $Q=\\Delta U+W$，作功要加上去。"],[Q1-W2,"要先求 ΔU 再加上這條路徑的功。"],[W2-dU,"正負號弄反了。"]]),
  w:[R`ΔU 只看頭尾：$\Delta U=Q-W=${Q1}-${W1}=${dU}\,\mathrm J$。`,R`走 $adb$：$Q=\Delta U+W=${dU}+${W2}=${v}\,\mathrm J$（講義例 8）。`]};}},
{id:"c13_mfp", card:"c13c2", name:"平均自由徑", ans:p=>KB*p.T/(Math.SQRT2*Math.PI*(p.d*1e-9)**2*p.p*ATM)*1e9, gen:(k,pick)=>{
 const d=pick([0.2,0.25,0.3,0.35,0.4]),T=pick([200,273,300,350,400,500]),p=pick([0.5,1,2,0.1]),v=KB*T/(Math.SQRT2*Math.PI*(d*1e-9)**2*p*ATM)*1e9,UN=U(R`\mathrm{nm}`);
 return{p:{d,T,p},q:R`氣體分子直徑 $${d}\,\mathrm{nm}$，溫度 $${T}\,\mathrm K$、壓力 $${p}\,\mathrm{atm}$，平均自由徑大約是多少？`,
  o:O(UN,v,[[v*Math.SQRT2,"忘了 $\\sqrt2$（其他分子也在動）。"],[v/4,"把直徑當成半徑代；碰撞截面是 $\\pi d^2$，d 是直徑。"],[v*4,"截面用了 $\\pi(d/2)^2$；兩個分子中心距離 d 就會碰撞，要用 $\\pi d^2$。"],[v*ATM,"壓力 atm 沒有換成 Pa。"],[v*Math.PI,"少了 π。"]]),
  w:[R`$\lambda=\dfrac{kT}{\sqrt2\pi d^2p}=\dfrac{1.38\times10^{-23}\times${T}}{\sqrt2\pi(${d}\times10^{-9})^2\times${num(p*ATM)}}$。`,R`$\lambda=${num(v)}\,\mathrm{nm}$，大約是分子直徑的幾百倍（講義例 6）。`]}}},
{id:"c13_k_vrms", card:"c13c2", name:"觀念：溫度、分子量與速率、動能", ans:p=>p.ty<2?(p.ty?p.a/p.b:Math.sqrt(p.a/p.b)):(p.ty===2?Math.sqrt(p.m):1), gen:(k,pick)=>{
 const ty=k(0,3),X=(x,txt,w)=>{const o=[R`變成 $${txt}$ 倍`,x];if(w)o.push(w);return o;};
 if(ty<2){const[a,b]=pick([[4,1],[9,1],[16,1],[1,4],[9,4],[1,9]]),s=Math.sqrt(a/b),S=F(Math.sqrt(a),Math.sqrt(b)),T=F(a,b),T2=F(a*a,b*b);
  const o=ty?[X(a/b,T),X(s,S,"平均動能和 T 成正比，不用開根號。"),X(1,"1","平均動能 $\\tfrac32kT$ 只看溫度，溫度變了就會變。"),X(a*a/(b*b),T2,"動能和 T 成正比，不是 T²。")]
   :[X(s,S),X(a/b,T,"速率和 $\\sqrt T$ 成正比，忘了開根號。"),X(b/a,F(b,a),"溫度升高分子跑得更快，不是更慢。"),X(1,"1","以為速率只和氣體種類有關。")];
  return{p:{a,b,ty},q:R`某理想氣體的絕對溫度變成原來的 $${T}$ 倍，分子的${ty?"平均平移動能":"方均根速率"}變成原來的幾倍？`,o,w:[ty?R`$\bar K=\tfrac32kT\propto T$，倍數 $${T}$。`:R`$v_{rms}=\sqrt{3RT/M}\propto\sqrt T$，倍數 $\sqrt{${T}}=${S}$。`]};}
 const[[n1,m1],[n2,m2]]=pick([[["氫氣",2],["氧氣",32]],[["氦氣",4],["氧氣",32]],[["氫氣",2],["氦氣",4]],[["氦氣",4],["氖氣",20]],[["氫氣",2],["氬氣",40]],[["氦氣",4],["氬氣",40]]]),m=m2/m1,sm=Math.sqrt(m),SM=Number.isInteger(sm)?`${sm}`:`\\sqrt{${m}}`;
 const o=ty===2?[X(sm,SM),X(m,`${m}`,"速率和 $1/\\sqrt M$ 成正比，忘了開根號。"),X(1/sm,Number.isInteger(sm)?F(1,sm):`\\tfrac{1}{\\sqrt{${m}}}`,"弄反了：分子越輕跑越快。"),X(1,"1","同溫度下是平均動能相同，不是速率相同。")]
  :[X(1,"1"),X(m,`${m}`,"同溫度下平均平移動能都是 $\\tfrac32kT$，和質量無關。"),X(1/m,F(1,m),"同溫度下平均平移動能都是 $\\tfrac32kT$，和質量無關。"),X(sm,SM,"速率不同，但 $\\tfrac12mv^2$ 算出來一樣。")];
 return{p:{m,ty},q:R`同溫度下的${n1}（$M=${m1}$）和${n2}（$M=${m2}$），${n1}分子的${ty===2?"方均根速率":"平均平移動能"}是${n2}的幾倍？`,o:o.map(x=>(x[0]=x[0].replace("變成 ","是 "),x)),
  w:[ty===2?R`$v_{rms}\propto\dfrac1{\sqrt M}$：$\sqrt{${m2}/${m1}}=${SM}$（講義例 3）。`:R`$\bar K=\tfrac32kT$ 只和溫度有關，所以相同（講義例 7）。`]};}},
{id:"c13_k_sign", card:"c13c4", name:"觀念：各種過程 Q、W、ΔU 的正負", ans:p=>p.s, gen:(k,pick)=>{
 const P=[["等溫膨脹","+","+","0"],["等溫壓縮","-","-","0"],["等壓膨脹","+","+","+"],["等壓壓縮","-","-","-"],["等容加熱","+","0","+"],["等容降溫","-","0","-"],["絕熱膨脹","0","+","-"],["絕熱壓縮","0","-","+"]],[pn,q,w,u]=pick(P),gn=pick(["氦氣","氮氣","空氣","氬氣"]);
 const S={"+":">0","-":"<0","0":"=0"},T=(a,b,c)=>R`$Q${S[a]}$，$W${S[b]}$，$\Delta U${S[c]}$`,key=(a,b,c)=>a+b+c,s=key(q,w,u);
 const why={Q:"Q 看吸熱或放熱：等溫膨脹要吸熱才能維持溫度，絕熱 Q = 0。",W:"W 看體積：膨脹 W > 0、壓縮 W < 0、體積不變 W = 0。",U:"理想氣體 ΔU 只看溫度：升溫 > 0、降溫 < 0、等溫 = 0。"},alt={"+":["0","-"],"-":["0","+"],"0":["+","-"]};
 const cand=[];alt[w].forEach(x=>cand.push([q,x,u,why.W]));alt[u].forEach(x=>cand.push([q,w,x,why.U]));alt[q].forEach(x=>cand.push([x,w,u,why.Q]));
 const seen=new Set([s]),o=[[T(q,w,u),s]];for(const c of cand){const kk=key(c[0],c[1],c[2]);if(o.length<4&&!seen.has(kk)){seen.add(kk);o.push([T(c[0],c[1],c[2]),kk,c[3]]);}}
 return{p:{s},q:`${gn}（理想氣體）經歷「${pn}」，下列何者正確？（Q 吸熱為正，W 氣體對外作功為正）`,o,
  w:[`${pn}：體積${w==="+"?"變大，W > 0":w==="-"?"變小，W < 0":"不變，W = 0"}；溫度${u==="+"?"上升，ΔU > 0":u==="-"?"下降，ΔU < 0":"不變，ΔU = 0"}。`,R`由 $Q=\Delta U+W$ 得 $Q${S[q]}$。`]}}},
{id:"c13_k_most", card:"c13c6", name:"觀念：哪個過程作功最多", ans:p=>p.cmp===p.most?"絕熱":"等壓", gen:(k,pick)=>{
 const cmp=k(0,1),most=k(0,1),n=pick([2,3,4]),gn=pick(["氦氣","氮氣","氧氣","氬氣"]),a=cmp===most?"絕熱":"等壓";
 const q=cmp?`同樣的${gn}從同一狀態出發，分別用等壓、等溫、絕熱三種方式，緩慢壓縮到原來體積的 $\\tfrac1{${n}}$。外界需要作的功哪一種${most?"最多":"最少"}？`:`同樣的${gn}從同一狀態出發，分別用等壓、等溫、絕熱三種方式，緩慢膨脹到原來體積的 $${n}$ 倍。氣體對外作的功哪一種${most?"最多":"最少"}？`;
 const ex=cmp?"壓縮時：絕熱曲線最陡，壓力升得最快，面積最大；等壓壓力不變，面積最小。":"膨脹時：等壓壓力不變，面積最大；絕熱曲線最陡，壓力降得最快，面積最小。";
 const o=[[a,a],...["等壓","等溫","絕熱"].filter(x=>x!==a).map(x=>[x,x,x==="等溫"?"等溫曲線介於等壓（水平線）和絕熱（最陡）之間，功也介於兩者之間。":`弄反了。${ex}`]),["三種一樣多","同","功是 p–V 圖曲線下的面積，和路徑有關。"]];
 return{p:{cmp,most},q,o,w:["功 = p–V 圖曲線下的面積；絕熱曲線比等溫曲線陡（$pV^\\gamma$，γ > 1）。",ex+"（Ch14 講義例 7）"]}}},
]});
})();
