/* Ch14 熵與熱力學第二定律（講義 p.423–466，分 14-1、14-2 兩份）。R = 8.314、k = 1.38e-23；水 c = 4186 J/kg·K；L_f = 333 J/g、L_v = 2256 J/g */
(() => { const { R, num, add } = BANK;
const RG = 8.314, KB = 1.38e-23, CW = 4186;
const O = (D, v, c) => { const o = [[D(v), v]]; for (const [x, w] of c) { if (o.length === 4) break; if (isFinite(x) && o.every(([, y]) => Math.abs(x - y) > 0.06 * Math.max(Math.abs(x), Math.abs(y)))) o.push([D(x), x, w]); } return o; };
const U = u => x => "$" + num(x) + (u ? "\\," + u : "") + "$";
const UJ = U(R`\mathrm J`), UK = U(R`\mathrm K`), US = U(R`\mathrm{J/K}`), UP = U(R`\%`);
const F = (a, b) => b === 1 ? `${a}` : `\\tfrac{${a}}{${b}}`;
const TH = [127, 227, 327, 427, 527, 727], TCL = [-23, 0, 7, 17, 27, 47, 77, 127];
add({ id: "c14", sub: "th", name: "Ch14 熵與熱力學第二定律", when: "熱力學", learned: true,
cards: [
  ["c14c1", "熱機與冷機", R`\eta=\dfrac{W}{|Q_H|}=1-\dfrac{|Q_C|}{|Q_H|},\qquad K=\dfrac{|Q_C|}{W}`, [R`熱機：從高溫吸 $Q_H$，作功 $W$，排 $Q_C$ 給低溫，$Q_H=W+Q_C$。`, R`冷機（冷氣、冰箱）的性能係數 $K=Q_C/W$；熱泵（暖氣）用 $Q_H/W$。`, R`循環一圈 $\Delta U=0$，所以 $W_{\text{淨}}=Q_{\text{淨}}$（講義例 1）。`]],
  ["c14c2", "熱力學第二定律", R`\eta<1,\qquad \Delta S_{\text{孤立}}\ge0`, [R`克耳文–普朗克：不可能從單一熱源吸熱全部變成功。克勞修斯：熱不會自己從低溫流到高溫。兩種說法等價。`, "兩條絕熱線不會相交；絕熱線比等溫線陡（講義例 7）。", "第一定律是能量守恆；第二定律管方向，兩者不等價（講義例 29）。"]],
  ["c14c3", "卡諾循環", R`\eta_C=1-\dfrac{T_C}{T_H},\qquad K_C=\dfrac{T_C}{T_H-T_C}`, [R`$T$ 一定用 K。兩溫度間所有熱機中，可逆（卡諾）熱機效率最高（講義例 10–12）。`, R`卡諾循環：$\dfrac{|Q_C|}{|Q_H|}=\dfrac{T_C}{T_H}$；在 T–S 圖上是長方形（講義例 21）。`, R`降低 $T_C$ 比升高 $T_H$ 同樣度數更能提高效率。`]],
  ["c14c4", "熵的計算", R`\Delta S=\int\dfrac{dQ_{rev}}{T}`, [R`理想氣體：$\Delta S=nC_V\ln\dfrac{T_f}{T_i}+nR\ln\dfrac{V_f}{V_i}$（講義例 13、14）。`, R`固體液體升溫：$\Delta S=mc\ln\dfrac{T_f}{T_i}$；相變：$\Delta S=\dfrac{mL}{T}$；熱庫：$\Delta S=\dfrac QT$。`, "熵是狀態函數：不可逆過程就找一條同樣頭尾的可逆路徑來算。"]],
  ["c14c5", "自由膨脹與熵增原理", R`\text{自由膨脹：}Q=W=\Delta U=0,\quad \Delta S=nR\ln\dfrac{V_f}{V_i}`, [R`自由膨脹 $Q=0$ 但不可逆，不能用 $Q/T$ 算熵；改用等溫可逆路徑（講義例 18、19）。`, "孤立系統的總熵只增不減；可逆過程宇宙總熵不變，不可逆過程增加（講義例 27、28）。", "熱由高溫傳到低溫：低溫物體增加的熵大於高溫物體減少的熵。"]],
  ["c14c6", "T–S 圖與波茲曼熵", R`S=k\ln W,\qquad Q=\int T\,dS`, [R`T–S 圖曲線下面積 = 吸收的熱；循環圍起來的面積 = 淨功（講義例 21–24）。`, R`$W$ 是微觀狀態數；$\Delta S=k\ln\dfrac{W_2}{W_1}$（講義例 26）。`, "4 個分子分在左右兩半：全在左邊的機率 1/16，2–2 平分的機率 6/16 最大。"]],
],
templates: [
{id:"c14_carnot", card:"c14c3", name:"卡諾熱機的效率與功", ans:p=>{const e=1-(p.tc+273)/(p.th+273);return p.ty?p.Q*e:100*e;}, gen:(k,pick)=>{
 const th=pick(TH),tc=pick(TCL.filter(x=>x<th-60)),ty=k(0,1),Th=th+273,Tc=tc+273,e=1-Tc/Th;
 const w0=R`$T_H=${Th}\,\mathrm K$、$T_C=${Tc}\,\mathrm K$，$\eta_C=1-\dfrac{${Tc}}{${Th}}=${num(e)}$。`;
 if(ty){const Q=pick([500,1000,2000,3000,5000]),v=Q*e;return{p:{th,tc,Q,ty},q:R`卡諾熱機在 $${th}\,{}^\circ\mathrm C$ 和 $${tc}\,{}^\circ\mathrm C$ 的熱庫之間運轉，每循環從高溫熱庫吸熱 $${Q}\,\mathrm J$，對外作功多少？`,
  o:O(UJ,v,[[Q*Tc/Th,"算到的是排給低溫熱庫的熱 $Q_C$。"],[Q*(1-tc/th),"溫度要換成 K。"],[Q*Tc/(Th-Tc),"用了冷機的性能係數。"],[Q,"熱不可能全部變成功（第二定律）。"]]),
  w:[w0,R`$W=\eta Q_H=${num(e)}\times${Q}=${num(v)}\,\mathrm J$（講義例 11）。`]};}
 const v=100*e;return{p:{th,tc,ty},q:R`在 $${th}\,{}^\circ\mathrm C$ 和 $${tc}\,{}^\circ\mathrm C$ 兩熱庫之間運轉的熱機，最大效率是多少？`,
  o:O(UP,v,[[100*(1-tc/th),"溫度要換成 K。"],[100*Tc/Th,"算成 $T_C/T_H$，忘了用 1 去減。"],[100*(Th-Tc)/Tc,"分母要用高溫 $T_H$。"],[100,"熱機效率不可能 100%（第二定律）。"]]),
  w:[w0,R`最大效率 $=${num(v)}\,\%$；實際熱機一定更低。`]};}},
{id:"c14_maxT", card:"c14c3", name:"由效率反推熱庫溫度", ans:p=>p.ty?p.T*p.Q/(p.Q-p.W):p.T*(1-p.W/p.Q), gen:(k,pick)=>{
 const[Q,W]=pick([[3,2],[3,1],[4,1],[5,2],[5,3],[10,3],[10,4],[8,3],[100,35]]),ty=k(0,1),e=W/Q;
 if(ty){const T=pick([200,250,273,300,320,350]),v=T/(1-e);return{p:{T,Q,W,ty},q:R`某熱機每循環吸熱 $${Q}\,\mathrm J$、作功 $${W}\,\mathrm J$，低溫熱庫是 $${T}\,\mathrm K$。高溫熱庫至少要幾 K？`,
  o:O(UK,v,[[T*(1-e),"算成低溫了；高溫要比低溫高。"],[T/e,"效率是 $1-T_C/T_H$，不是 $T_C/T_H$。"],[T*(1+e),"移項錯了：$T_H=\\dfrac{T_C}{1-\\eta}$。"],[v-273,"題目問 K，不用減 273。"]]),
  w:[R`效率 $\eta=\dfrac{${W}}{${Q}}=${num(e)}$，必須 $\le1-\dfrac{T_C}{T_H}$。`,R`$T_H\ge\dfrac{T_C}{1-\eta}=\dfrac{${T}}{${num(1-e)}}=${num(v)}\,\mathrm K$。`]};}
 const T=pick([400,500,600,800,900,1000]),v=T*(1-e);return{p:{T,Q,W,ty},q:R`某熱機在 $${T}\,\mathrm K$ 的熱庫吸熱 $${Q}\,\mathrm J$，作功 $${W}\,\mathrm J$。低溫熱庫最高可以是幾 K？`,
  o:O(UK,v,[[T*e,"$T_C/T_H=1-\\eta$，不是 $\\eta$。"],[T/(1-e),"移項錯了；低溫一定比高溫低。"],[v-273,"題目問 K，不用減 273。"],[T*(1-e)**2,"多乘了一次。"]]),
  w:[R`$\eta=\dfrac{${W}}{${Q}}=${num(e)}\le1-\dfrac{T_C}{${T}}$。`,R`$T_C\le${T}\times(1-${num(e)})=${num(v)}\,\mathrm K$（講義例 12）。`]};}},
{id:"c14_cop", card:"c14c3", name:"理想冷機與熱泵", ans:p=>{const Th=p.th+273,Tc=p.tc+273;return[Tc/(Th-Tc),p.Q*(Th-Tc)/Tc,Th/(Th-Tc)][p.ty];}, gen:(k,pick)=>{
 const ty=k(0,2),pr=ty===2?pick([[20,-10],[22,0],[25,5],[20,-5],[24,-15]]):pick([[30,-18],[35,4],[32,-20],[28,5],[35,-10],[40,0]]),[th,tc]=pr,Th=th+273,Tc=tc+273,D=U("");
 const w0=R`$T_H=${Th}\,\mathrm K$、$T_C=${Tc}\,\mathrm K$。`;
 if(ty===1){const Q=pick([100,200,500,1000,1500]),v=Q*(Th-Tc)/Tc,UKJ=U(R`\mathrm{kJ}`);return{p:{th,tc,Q,ty},q:R`理想（卡諾）冰箱的冷凍室 $${tc}\,{}^\circ\mathrm C$、室溫 $${th}\,{}^\circ\mathrm C$。要從冷凍室取出 $${Q}\,\mathrm{kJ}$ 的熱，至少要作多少功？`,
  o:O(UKJ,v,[[Q*Tc/(Th-Tc),"把性能係數乘上去了；$W=Q_C/K$。"],[Q*(Th-Tc)/Th,"分母要用 $T_C$：$K=T_C/(T_H-T_C)$。"],[Q,"冰箱不用一比一作功；性能係數可以大於 1。"],[tc?Q*(th-tc)/tc:NaN,"溫度要換成 K。"]]),
  w:[w0,R`$K=\dfrac{T_C}{T_H-T_C}=${num(Tc/(Th-Tc))}$，$W=\dfrac{Q_C}{K}=${Q}\times\dfrac{${Th-Tc}}{${Tc}}=${num(v)}\,\mathrm{kJ}$。`]};}
 const v=ty?Th/(Th-Tc):Tc/(Th-Tc);return{p:{th,tc,ty},q:ty?R`理想熱泵（暖氣）在戶外 $${tc}\,{}^\circ\mathrm C$ 時讓室內保持 $${th}\,{}^\circ\mathrm C$。它的性能係數 $Q_H/W$ 是多少？`:R`理想（卡諾）冰箱的冷凍室 $${tc}\,{}^\circ\mathrm C$、室溫 $${th}\,{}^\circ\mathrm C$。它的性能係數是多少？`,
  o:O(D,v,[[ty?Tc/(Th-Tc):Th/(Th-Tc),ty?"熱泵要的是送進室內的 $Q_H$，分子用 $T_H$。":"冰箱要的是從冷凍室取出的 $Q_C$，分子用 $T_C$。"],[(Th-Tc)/Th,"算成卡諾熱機的效率了。"],[ty?th/(th-tc):(tc?tc/(th-tc):NaN),"溫度要換成 K。"],[Tc/Th,"分母是兩溫度的差。"]]),
  w:[w0,ty?R`$K_{\text{熱泵}}=\dfrac{T_H}{T_H-T_C}=\dfrac{${Th}}{${Th-Tc}}=${num(v)}$。`:R`$K=\dfrac{T_C}{T_H-T_C}=\dfrac{${Tc}}{${Th-Tc}}=${num(v)}$。`]};}},
{id:"c14_frac", card:"c14c1", name:"實際熱機：卡諾效率的幾成", ans:p=>{const Th=p.th+273,Tc=p.tc+273,e=p.x*(1-Tc/Th),W=p.P*1e3*p.h*3600,QC=W/e-W;return p.ty?QC/Tc/1e3:QC/1e6;}, gen:(k,pick)=>{
 const th=pick([227,327,427,527]),tc=pick([27,77,127]),x=pick([0.4,0.5,0.6,0.7,0.8]),P=pick([50,100,200,500]),h=pick([1,2,5,10]),ty=k(0,1),Th=th+273,Tc=tc+273,ec=1-Tc/Th,e=x*ec,W=P*1e3*h*3600,QH=W/e,QC=QH-W,QCc=W/ec-W;
 const q0=R`某熱機在 $${th}\,{}^\circ\mathrm C$ 和 $${tc}\,{}^\circ\mathrm C$ 之間運轉，效率是卡諾效率的 $${x*100}\,\%$，輸出功率 $${P}\,\mathrm{kW}$。運轉 $${h}\,\mathrm h$，`;
 const w=[R`$\eta_C=1-\dfrac{${Tc}}{${Th}}=${num(ec)}$，$\eta=${x}\times${num(ec)}=${num(e)}$。`,R`$W=${P}\times10^3\times${h*3600}=${num(W)}\,\mathrm J$，$Q_H=W/\eta=${num(QH)}\,\mathrm J$，$Q_C=Q_H-W=${num(QC)}\,\mathrm J$。`];
 if(ty){const v=QC/Tc/1e3,UKS=U(R`\mathrm{kJ/K}`);return{p:{th,tc,x,P,h,ty},q:q0+"低溫熱庫的熵增加多少？",
  o:O(UKS,v,[[QCc/Tc/1e3,"直接用了卡諾效率；這台只有卡諾效率的一部分。"],[QH/Tc/1e3,"流進低溫熱庫的是 $Q_C$，不是 $Q_H$。"],[QC/tc/1e3,"溫度要換成 K。"],[QC/Th/1e3,"要除以低溫熱庫的溫度。"]]),
  w:[...w,R`$\Delta S_C=\dfrac{Q_C}{T_C}=\dfrac{${num(QC)}}{${Tc}}=${num(v)}\,\mathrm{kJ/K}$（講義例 17）。`]};}
 const v=QC/1e6,UM=U(R`\mathrm{MJ}`);return{p:{th,tc,x,P,h,ty},q:q0+"排給低溫熱庫多少熱？",
  o:O(UM,v,[[QCc/1e6,"直接用了卡諾效率；這台只有卡諾效率的一部分。"],[QH/1e6,"算到的是從高溫熱庫吸的 $Q_H$。"],[W/1e6,"算到的是輸出的功。"],[W*e/1e6,"$Q_H=W/\\eta$，不是 $W\\eta$。"]]),
  w:[...w,R`$Q_C=${num(v)}\,\mathrm{MJ}$（講義例 17）。`]};}},
{id:"c14_phase", card:"c14c4", name:"熔化或汽化的熵變", ans:p=>p.m*(p.b?2256/373:333/273), gen:(k,pick)=>{
 const m=pick([10,20,50,100,200,250,500,1000]),b=k(0,1),L=b?2256:333,T=b?373:273,v=m*L/T;
 return{p:{m,b},q:R`$${m}\,\mathrm g$ 的${b?"水在 $100\\,{}^\\circ\\mathrm C$ 全部汽化":"冰在 $0\\,{}^\\circ\\mathrm C$ 全部熔化"}，熵增加多少？（${b?"$L_v=2256\\,\\mathrm{J/g}$":"$L_f=333\\,\\mathrm{J/g}$"}）`,
  o:O(US,v,[[m*L,"忘了除以溫度。"],[m*(b?540:80)/T,"用了 cal/g，沒有換成 J。"],[b?m*L/100:m*L/373,b?"溫度要換成 K。":"冰熔化的溫度是 0℃ = 273 K。"],[b?m*L/273:m*L/(273*2),b?"水汽化的溫度是 100℃ = 373 K。":"多除了 2；相變時溫度不變，直接用 $Q/T$。"]]),
  w:[R`相變時溫度不變：$\Delta S=\dfrac{Q}{T}=\dfrac{mL}{T}$。`,R`$\Delta S=\dfrac{${m}\times${L}}{${T}}=${num(v)}\,\mathrm{J/K}$。`]}}},
{id:"c14_heatS", card:"c14c4", name:"水加熱的熵變", ans:p=>p.m*CW*Math.log((p.t2+273)/(p.t1+273)), gen:(k,pick)=>{
 const m=pick([0.2,0.5,1,2,5]),t1=pick([10,20,25,30]),t2=t1+pick([30,40,50,60,70]),T1=t1+273,T2=t2+273,v=m*CW*Math.log(T2/T1);
 return{p:{m,t1,t2},q:R`$${m}\,\mathrm{kg}$ 的水從 $${t1}\,{}^\circ\mathrm C$ 緩慢加熱到 $${t2}\,{}^\circ\mathrm C$，熵增加多少？（$c=4186\,\mathrm{J/kg\cdot K}$）`,
  o:O(US,v,[[m*CW*Math.log(t2/t1),"溫度要換成 K。"],[m*CW*(t2-t1),"忘了除以溫度；要積分 $\\int mc\\,dT/T$。"],[m*Math.log(T2/T1),"比熱要用 $4186\\,\\mathrm{J/kg\\cdot K}$。"],[m*CW*(t2-t1)/T1,"溫度一直在變，不能只除以初溫；要用 ln。"],[m*CW*(t2-t1)/T2,"溫度一直在變，不能只除以末溫；要用 ln。"]]),
  w:[R`$\Delta S=\int\dfrac{mc\,dT}{T}=mc\ln\dfrac{T_2}{T_1}$。`,R`$\Delta S=${m}\times4186\times\ln\dfrac{${T2}}{${T1}}=${num(v)}\,\mathrm{J/K}$（講義例 15）。`]}}},
{id:"c14_free", card:"c14c5", name:"自由膨脹的熵變", ans:p=>p.n*RG*Math.log(p.r), gen:(k,pick)=>{
 const n=pick([0.5,1,2,3,4]),r=pick([2,3,4,5,10]),gn=pick(["氦氣","氮氣","氬氣","氧氣"]),v=n*RG*Math.log(r);
 return{p:{n,r},q:R`$${n}\,\mathrm{mol}$ 的${gn}（理想氣體）裝在絕熱容器的一側，抽掉隔板後自由膨脹到原來體積的 $${r}$ 倍。熵變化多少？`,
  o:O(US,v,[[0,"自由膨脹 Q = 0，但它不可逆，不能直接用 Q/T；熵其實增加了。"],[n*RG*(r-1),"要用 $\\ln(V_f/V_i)$。"],[n*RG*Math.log10(r),"要用自然對數 ln。"],[1.5*n*RG*Math.log(r),"自由膨脹溫度不變，不用乘 $\\tfrac32$。"]]),
  w:[R`自由膨脹：$Q=W=\Delta U=0$，溫度不變。熵是狀態函數，改用等溫可逆路徑算。`,R`$\Delta S=nR\ln\dfrac{V_f}{V_i}=${n}\times8.314\times\ln${r}=${num(v)}\,\mathrm{J/K}$（講義例 19）。`]}}},
{id:"c14_gasS", card:"c14c4", name:"理想氣體狀態改變的熵變", ans:p=>p.n*(p.f/2)*RG*Math.log(p.a*p.b)+p.n*RG*Math.log(p.b), gen:(k,pick)=>{
 const[an,ad]=pick([[1,4],[1,2],[1,3],[2,1],[3,1],[1,1]]),[bn,bd]=pick([[2,1],[3,1],[4,1],[1,2],[1,3]]),a=an/ad,b=bn/bd,[gn,f,tp]=pick([["氦氣",3,"單原子"],["氬氣",3,"單原子"],["氮氣",5,"雙原子"],["氧氣",5,"雙原子"]]),n=pick([1,2,3]),v=n*(f/2)*RG*Math.log(a*b)+n*RG*Math.log(b);
 const tT=a*b===1?"不變":R`變成 $${F(an*bn,ad*bd)}$ 倍`;
 return{p:{n,f,a,b},q:R`$${n}\,\mathrm{mol}$ 的${gn}（${tp}）從 $(p_1,V_1)$ 變到 $\left(${an===ad?"":F(an,ad)}p_1,\ ${F(bn,bd)}V_1\right)$，熵變化多少？`,
  o:O(US,v,[[n*(f/2+1)*RG*Math.log(a*b)+n*RG*Math.log(b),"溫度項要用 $C_V$（體積項已經另外算了）。"],[n*RG*Math.log(b),"忘了溫度也改變了。"],[n*(f/2)*RG*Math.log(a*b),"忘了體積項 $nR\\ln(V_f/V_i)$。"],[n*((f===3?5:3)/2)*RG*Math.log(a*b)+n*RG*Math.log(b),`${tp}的 $C_V=${F(f,2)}R$。`],[n*(f/2)*RG*Math.log(a*b)+n*RG*Math.log(a),"體積項要代體積比，不是壓力比。"]]),
  w:[R`$T\propto pV$：溫度${tT}；體積變成 $${F(bn,bd)}$ 倍。`,R`$\Delta S=nC_V\ln\dfrac{T_f}{T_i}+nR\ln\dfrac{V_f}{V_i}=${n}\times${F(f,2)}R\ln${num(a*b)}+${n}R\ln${num(b)}=${num(v)}\,\mathrm{J/K}$（講義例 13）。`]}}},
{id:"c14_res", card:"c14c5", name:"熱庫間傳熱的總熵變", ans:p=>p.Q/(p.tc+273)-p.Q/(p.th+273), gen:(k,pick)=>{
 const th=pick([100,127,227,327,500]),tc=pick([0,20,27,47]),Q=pick([100,500,1000,2000,5000]),Th=th+273,Tc=tc+273,v=Q/Tc-Q/Th;
 return{p:{th,tc,Q},q:R`$${Q}\,\mathrm J$ 的熱經由一根金屬棒，從 $${th}\,{}^\circ\mathrm C$ 的熱庫傳到 $${tc}\,{}^\circ\mathrm C$ 的熱庫（棒的狀態不變），宇宙總熵變化多少？`,
  o:O(US,v,[[-v,"正負號反了：低溫熱庫增加的熵比高溫熱庫減少的多，總熵增加。"],[0,"熱量守恆不代表熵守恆；這是不可逆過程，總熵增加。"],[Q/(Th-Tc),"不能用溫差去除；要各熱庫自己算 Q/T 再相加。"],[tc?Q/tc-Q/th:NaN,"溫度要換成 K。"],[Q/Tc,"還要扣掉高溫熱庫減少的熵。"]]),
  w:[R`高溫熱庫 $\Delta S_H=-\dfrac{${Q}}{${Th}}$，低溫熱庫 $\Delta S_C=+\dfrac{${Q}}{${Tc}}$。`,R`總熵 $=${num(Q/Tc)}-${num(Q/Th)}=${num(v)}\,\mathrm{J/K}>0$。`]}}},
{id:"c14_boltz", card:"c14c6", name:"波茲曼熵：微觀狀態數", ans:p=>KB*Math.log(p.r), gen:(k,pick)=>{
 const m1=pick([1.2,2.5,3.8,4.5,6]),e1=k(15,20),r=pick([4,5,8,10,20,25,50,100]),W1=m1*10**e1,W2=W1*r,v=KB*Math.log(r);
 return{p:{r},q:R`某系統的微觀狀態數從 $${num(W1)}$ 增加到 $${num(W2)}$，熵增加多少？（$k=1.38\times10^{-23}\,\mathrm{J/K}$）`,
  o:O(US,v,[[KB*Math.log10(r),"要用自然對數 ln，不是 log。"],[KB*r,"$S=k\\ln W$，要取對數。"],[KB*Math.log(W2),"算到的是末狀態的熵；要求變化量 $k\\ln(W_2/W_1)$。"],[KB*(W2-W1),"$S=k\\ln W$，不是和 W 成正比。"]]),
  w:[R`$\Delta S=k\ln W_2-k\ln W_1=k\ln\dfrac{W_2}{W_1}=k\ln${r}$。`,R`$\Delta S=1.38\times10^{-23}\times${num(Math.log(r))}=${num(v)}\,\mathrm{J/K}$（講義例 26）。`]}}},
{id:"c14_mix", card:"c14c5", name:"冷熱水混合的總熵變", ans:p=>{const Tf=(p.m1*(p.t1+273)+p.m2*(p.t2+273))/(p.m1+p.m2);return p.m1*CW*Math.log(Tf/(p.t1+273))+p.m2*CW*Math.log(Tf/(p.t2+273));}, gen:(k,pick)=>{
 const m1=pick([0.5,1,2]),m2=pick([0.5,1,2,3]),t1=pick([80,90,100]),t2=pick([0,10,20]),T1=t1+273,T2=t2+273,Tf=(m1*T1+m2*T2)/(m1+m2),s1=m1*CW*Math.log(Tf/T1),s2=m2*CW*Math.log(Tf/T2),v=s1+s2;
 return{p:{m1,m2,t1,t2},q:R`把 $${m1}\,\mathrm{kg}$、$${t1}\,{}^\circ\mathrm C$ 的水和 $${m2}\,\mathrm{kg}$、$${t2}\,{}^\circ\mathrm C$ 的水在絕熱容器中混合，總熵變化多少？（$c=4186\,\mathrm{J/kg\cdot K}$）`,
  o:O(US,v,[[0,"熱量守恆不代表熵守恆；混合是不可逆過程，總熵增加。"],[s2,"只算了冷水增加的熵，熱水的熵減少也要算。"],[-v,"正負號反了：孤立系統的總熵只會增加。"],[s1,"只算了熱水的部分。"]]),
  w:[R`末溫 $T_f=\dfrac{${m1}\times${T1}+${m2}\times${T2}}{${num(m1+m2)}}=${num(Tf)}\,\mathrm K$。`,R`熱水 $\Delta S_1=mc\ln\dfrac{T_f}{${T1}}=${num(s1)}$；冷水 $\Delta S_2=mc\ln\dfrac{T_f}{${T2}}=${num(s2)}$。`,R`總和 $=${num(v)}\,\mathrm{J/K}>0$（講義例 27）。`]}}},
{id:"c14_k_possible", card:"c14c2", name:"觀念：這台熱機可能存在嗎", ans:p=>p.c, gen:(k,pick)=>{
 const Th=pick([400,500,600,800,1000]),Tc=pick([200,250,300]),ec=1-Tc/Th,Q=pick([100,200,500,1000]),c=pick(["可","剛","二","一"]);
 const W=c==="一"?Q*pick([1.1,1.2,1.5]):c==="剛"?Q*ec:c==="二"?Q*Math.min(0.95,ec+pick([0.05,0.1,0.15])):Q*ec*pick([0.5,0.6,0.7,0.8]);
 const L={可:"可能，是不可逆熱機",剛:"可能，而且是可逆（卡諾）熱機",二:"不可能，違反第二定律",一:"不可能，違反第一定律（能量守恆）"};
 const why={可:"效率低於卡諾效率的熱機是可能的（實際熱機都這樣）。",剛:"只有效率剛好等於卡諾效率的才是可逆熱機。",二:"效率超過卡諾效率才違反第二定律。",一:"輸出的功超過吸收的熱才違反能量守恆。"};
 return{p:{c},q:R`有人宣稱發明了一台熱機，在 $${Th}\,\mathrm K$ 和 $${Tc}\,\mathrm K$ 之間運轉，每循環吸熱 $${Q}\,\mathrm J$、作功 $${num(W)}\,\mathrm J$。這台熱機？`,
  o:[[L[c],c],...["可","剛","二","一"].filter(x=>x!==c).map(x=>[L[x],x,why[x]])],
  w:[R`卡諾效率 $\eta_C=1-\dfrac{${Tc}}{${Th}}=${num(ec)}$；宣稱效率 $\eta=\dfrac{${num(W)}}{${Q}}=${num(W/Q)}$。`,c==="一"?"功比吸收的熱還多，先違反第一定律。":c==="二"?"η > η_C，違反第二定律（講義例 12）。":c==="剛"?"η = η_C，只有可逆熱機做得到。":"η < η_C，可能存在，是不可逆熱機。"]}}},
{id:"c14_k_dS", card:"c14c5", name:"觀念：系統與宇宙的熵變正負", ans:p=>p.s, gen:(k,pick)=>{
 const gn=pick(["氦氣","氮氣","氬氣","空氣"]),P=[[`${gn}可逆等溫膨脹`,"氣體","+","0"],[`${gn}可逆等溫壓縮`,"氣體","-","0"],[`${gn}可逆絕熱膨脹`,"氣體","0","0"],[`${gn}在絕熱容器中自由膨脹`,"氣體","+","+"],[`${gn}可逆等容加熱`,"氣體","+","0"],["一塊冰放在室溫中慢慢融化","冰","+","+"],["一杯水放進 −10℃ 的冷凍庫結冰","水","-","+"],["熱湯在室溫中慢慢冷卻","湯","-","+"]],[pn,sy,a,b]=pick(P);
 const S={"+":">0","-":"<0","0":"=0"},T=(x,y)=>R`${sy} $\Delta S${S[x]}$，宇宙 $\Delta S${S[y]}$`,s=a+b;
 const wa="系統的熵看吸放熱：可逆吸熱增加、放熱減少、可逆絕熱不變；自由膨脹雖然 Q = 0，熵還是增加。",wb="宇宙總熵：可逆過程不變，不可逆過程（自由膨脹、有溫差的傳熱）一定增加，永遠不會減少。";
 const cand=[];["+","-","0"].filter(x=>x!==b).forEach(x=>cand.push([a,x,wb]));["+","-","0"].filter(x=>x!==a).forEach(x=>cand.push([x,b,wa]));
 const o=[[T(a,b),s]];for(const c of cand)if(o.length<4)o.push([T(c[0],c[1]),c[0]+c[1],c[2]]);
 return{p:{s},q:`${pn}。${sy}的熵和宇宙的總熵各怎麼變？`,o,
  w:[`${sy}：${a==="+"?"熵增加":a==="-"?"熵減少":"熵不變"}。`,`這個過程${b==="0"?"可逆，宇宙總熵不變":"不可逆，宇宙總熵增加"}（講義例 18、27、28）。`]}}},
{id:"c14_k_tc", card:"c14c3", name:"觀念：升高 T_H 或降低 T_C", ans:()=>"降", gen:(k,pick)=>{
 const Th=pick([400,500,600,800,1000]),Tc=pick([200,250,300,350]),d=pick([10,20,25,50]),e0=1-Tc/Th,e1=1-Tc/(Th+d),e2=1-(Tc-d)/Th;
 return{p:{Th,Tc,d},q:R`卡諾熱機在 $${Th}\,\mathrm K$ 和 $${Tc}\,\mathrm K$ 之間運轉。想提高效率，「把 $T_H$ 升高 $${d}\,\mathrm K$」和「把 $T_C$ 降低 $${d}\,\mathrm K$」哪一個比較有效？`,
  o:[["降低 $T_C$ 比較有效","降"],["升高 $T_H$ 比較有效","升","算算看：$\\eta=1-T_C/T_H$，改 $T_C$ 是直接改分子，效果比改分母大。"],["兩者一樣有效","同","溫度變化量相同，但 $T_C$ 在分子、$T_H$ 在分母，效果不同。"],["兩者都不會改變效率","不","卡諾效率只看兩熱庫溫度，改任何一個都會改變。"]],
  w:[R`原本 $\eta=1-\dfrac{${Tc}}{${Th}}=${num(e0)}$。`,R`升高 $T_H$：$1-\dfrac{${Tc}}{${Th+d}}=${num(e1)}$；降低 $T_C$：$1-\dfrac{${Tc-d}}{${Th}}=${num(e2)}$。`,"降低 $T_C$ 效率增加較多（$\\Delta\\eta=\\Delta T/T_H$，比升高 $T_H$ 的約 $T_C\\Delta T/T_H^2$ 大）。"]}}},
]});
})();
