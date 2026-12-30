/* 仿歷屆觀念題（Ch15–Ch24）：原本只有計算題的常考觀念，各補一個觀念題型 */
(() => { const { R } = BANK, { C5, X } = BANK.PQ;
const Q = (ch, list) => X(ch, list.map(([pt, card, name, sc]) => ({ id: "q" + ch.slice(1) + "_" + pt, card, pt, name: "觀念：" + name, kind: "con", gen: C5(sc) })));

Q("c15", [
["cond2","c15c6","導體接觸與電荷分配",[
 ["Two conducting spheres of different radii are connected by a long thin wire. In equilibrium,","they are at the same potential, and the smaller sphere has the larger surface charge density",[["they carry equal charges","電位相同，電荷 ∝ 半徑。"],["the larger sphere has the larger surface charge density","σ ∝ 1/R。"],["the electric fields at their surfaces are equal","E ∝ σ，小球較大。"],["no charge flows between them","會流到電位相等。"]],[R`$kQ_1/R_1=kQ_2/R_2$，$\sigma\propto Q/R^2\propto1/R$。`]],
 ["A charged rod is brought near (but does not touch) a neutral metal sphere, which is then grounded briefly. After removing the ground and then the rod, the sphere is","charged opposite to the rod",[["neutral","接地時同號電荷流走。"],["charged like the rod","留下的是感應的異號電荷。"],["charged only on the side facing the rod","移走後均勻分布。"],["polarized but neutral","接地讓它帶電。"]],["感應起電：留下異號電荷。"]],
 ["Two identical metal spheres carry charges +3q and −q. They touch and are separated. Each now has","+q",[["+2q","總電荷 2q 平分。"],["+1.5q","3q − q = 2q。"],["0","總電荷不為零。"],["−q","不是。"]],["相同導體接觸後平分總電荷。"]]]],
["gauss","c15c2","高斯定律",[
 ["The net electric flux through a closed surface depends on","only the net charge enclosed",[["the charges outside the surface","外部電荷的通量淨和為零。"],["the shape of the surface","與形狀無關。"],["the size of the surface","與大小無關。"],["the field at every point being uniform","不必均勻。"]],[R`$\Phi=Q_{enc}/\varepsilon_0$。`]],
 ["A point charge sits at the center of a cube. If it is moved off center (still inside), the total flux through the cube","stays the same",[["increases","只看包圍的電荷。"],["decreases","不變。"],["becomes zero","仍被包住。"],["depends on which face is closer","總通量不變，各面分配改變。"]],["高斯定律。"]],
 ["Outside a uniformly charged infinite line, the field magnitude varies with distance r as","1/r",[["1/r²","那是點電荷。"],["constant","那是無限平面。"],["r","那是均勻帶電圓柱內部。"],["1/r³","那是偶極遠場。"]],[R`$E=\dfrac{\lambda}{2\pi\varepsilon_0r}$。`]],
 ["Inside a uniformly charged insulating sphere, the field at distance r from the center is","proportional to r",[["zero","那是導體球。"],["proportional to 1/r²","那是外部。"],["constant","∝ r。"],["proportional to r²","Q_enc ∝ r³，E ∝ r。"]],[R`$E=\dfrac{kQr}{R^3}$。`]]]],
["point","c15c1","點電荷的電場與庫侖力",[
 ["Two charges +q and −4q are fixed on a line. A point where the net field is zero lies","outside the pair, on the side of +q",[["between the charges","異號：之間的電場同向。"],["outside, on the side of −4q","靠近電荷量小的一側。"],["at the midpoint","兩電荷量不同。"],["nowhere","在 +q 外側有一點。"]],["異號電荷：零點在外側、靠近電量小者。"]],
 ["The electric field of a point charge at distance r is proportional to","1/r²",[["1/r","那是無限長線電荷。"],["r","不是。"],["1/r³","那是偶極遠場。"],["constant","不是。"]],[R`$E=kq/r^2$。`]],
 ["A small positive test charge is placed at the midpoint between two equal positive charges. It is","in equilibrium: stable along the line joining them but unstable perpendicular to it",[["in stable equilibrium in all directions","恩紹定理：靜電場中沒有全方向的穩定平衡。"],["unstable along the line but stable perpendicular to it","沿連線偏移時較近的電荷推得較大，會被推回。"],["not in equilibrium","兩力大小相等、方向相反。"],["pushed toward one of the charges","對稱，合力為零。"]],["沿連線偏移會被推回（穩定），垂直方向偏移會被推出去（不穩定）。"]]]],
["vfield","c15c5","電位與電場",[
 ["The electric field points in the direction in which","the electric potential decreases most rapidly",[["the potential increases most rapidly","E = −∇V。"],["the potential is constant","那是等位面方向。"],["the potential is zero","不是。"],["positive charges have higher potential energy","正電荷沿 E 位能減少。"]],[R`$\vec E=-\nabla V$。`]],
 ["In a region where the electric potential is constant, the electric field is","zero",[["constant and nonzero","E = −dV/dx = 0。"],["infinite","不是。"],["equal to V","不是。"],["perpendicular to every surface","E = 0。"]],["電位不變 ⇒ 梯度為零。"]],
 ["An electron is released from rest in an electric field. It moves toward","higher potential",[["lower potential","負電荷往高電位走。"],["zero potential","看電位高低。"],["the region of weakest field","看力的方向。"],["it does not move","受電力。"]],["負電荷受力方向與 E 相反。"]]]]
]);

Q("c16", [
["rcirc","c16c4","電路分析",[
 ["Identical bulbs: A is in series with the parallel pair B and C. If C burns out, then","A gets dimmer and B gets brighter",[["A gets brighter and B dimmer","總電阻變大，總電流變小。"],["both get brighter","A 變暗。"],["both get dimmer","B 分到的電壓變大。"],["nothing changes","電路改變。"]],["C 斷路：總電阻 2R > 1.5R，A 電流減少，B 的電壓由 V/3 升到 V/2。"]],
 ["Adding another resistor in parallel to an existing parallel combination","decreases the equivalent resistance",[["increases the equivalent resistance","多一條路徑。"],["leaves it unchanged","會變。"],["doubles it","變小。"],["makes it zero","不會。"]],["並聯越多總電阻越小。"]],
 ["The terminal voltage of a real battery is less than its emf when","current flows out of the battery",[["no current flows","那時等於 emf。"],["it is being charged","充電時大於 emf。"],["the external resistance is infinite","無電流。"],["it is always","沒電流時相等。"]],[R`$V=\varepsilon-Ir$。`]]]],
["rc","c17c6","RC 電路",[
 ["Immediately after a switch connects an uncharged capacitor in series with a resistor and a battery,","the capacitor acts like a short circuit",[["the capacitor acts like an open circuit","那是充飽以後。"],["the current is zero","剛開始電流最大。"],["the capacitor voltage equals the emf","電容一開始電壓為零。"],["the resistor voltage is zero","全部電壓在電阻。"]],["q = 0 ⇒ V_C = 0。"]],
 ["The time constant of an RC circuit is","RC, the time for the charge to reach about 63% of its final value",[["R/C","τ = RC。"],["the time to fully charge","理論上要無窮久。"],["RC, the time to reach half of its final value","那是 RC ln 2。"],["1/(RC)","單位不對。"]],[R`$1-e^{-1}\approx0.63$。`]],
 ["A long time after a switch is closed in a DC circuit with a capacitor,","no current flows through the capacitor branch",[["the capacitor current is maximum","充飽後沒有電流。"],["the capacitor voltage is zero","等於並聯部分的電壓。"],["the capacitor acts like a wire","像斷路。"],["the capacitor discharges","穩定。"]],["充飽後像斷路。"]]]]
]);

Q("c17", [
["cap","c17c2","電容串並聯",[
 ["Capacitors in series have","the same charge on each",[["the same voltage across each","那是並聯。"],["an equivalent capacitance larger than any of them","串聯變小。"],["charges proportional to their capacitances","電荷相同。"],["energies proportional to their capacitances","U = Q²/(2C)，與 C 成反比。"]],["串聯：電荷相同。"]],
 ["Two capacitors C and 2C are in parallel across a battery. Which stores more energy?","2C",[["C","並聯電壓相同，U = ½CV²。"],["equal","電容不同。"],["depends on the battery's internal resistance","不考慮。"],["neither stores energy","有電壓就儲能。"]],[R`$U=\tfrac12CV^2$。`]],
 ["Two capacitors C and 2C are in series across a battery. Which has the larger voltage?","C",[["2C","電荷相同，V = Q/C。"],["equal","電容不同。"],["neither","都有。"],["depends on order","與順序無關。"]],["串聯：小電容分到較大電壓。"]]]],
["cdiel","c17c5","介電質",[
 ["A dielectric is inserted into an isolated charged capacitor. Which is correct?","the voltage decreases and the stored energy decreases",[["the charge decreases","孤立時電荷不變。"],["the voltage increases","C 變大，V = Q/C 變小。"],["the stored energy increases","U = Q²/(2C) 變小。"],["the field between the plates increases","E 變小。"]],["孤立：Q 不變。"]],
 ["A dielectric is inserted into a capacitor connected to a battery. Then","the charge and stored energy increase",[["the voltage decreases","電池維持電壓。"],["the charge decreases","C 變大，Q = CV 變大。"],["the energy decreases","U = ½CV² 變大。"],["nothing changes","C 變了。"]],["接電池：V 不變。"]],
 ["A dielectric increases capacitance because","it is polarized and reduces the field for a given free charge",[["it adds free charge to the plates","不是。"],["it conducts electricity","介電質是絕緣體。"],["it increases the plate separation","不是。"],["it increases the plate area","不是。"]],["感應的束縛電荷削弱電場。"]]]],
["cshare","c17c3","電容互接",[
 ["A charged capacitor is connected to an identical uncharged capacitor. Compared with before, the total stored energy","is halved",[["is the same","有能量損失。"],["doubles","不會增加。"],["is a quarter","U = Q²/(2·2C)。"],["is zero","仍有電荷。"]],[R`$U'=\dfrac{Q^2}{2(2C)}=\tfrac12U$。`]],
 ["When two charged capacitors are connected, which quantity is always conserved?","total charge (with proper sign)",[["total energy stored","會損失。"],["each capacitor's voltage","會改變。"],["each capacitor's charge","會重新分配。"],["total capacitance times voltage squared","那是能量。"]],["電荷守恆。"]],
 ["After two charged capacitors are connected in parallel and equilibrium is reached,","they have the same voltage",[["they have the same charge","電荷 ∝ C。"],["their energies are equal","不一定。"],["the current keeps flowing","平衡後停止。"],["the larger one has the higher voltage","電壓相同。"]],["並聯：電壓相同。"]]]],
["cgeom","c17c1","電容的幾何",[
 ["The capacitance of a parallel-plate capacitor depends on","the plate area and separation",[["the charge on the plates","C 只看幾何與介質。"],["the voltage applied","C 與 V 無關。"],["the current","無關。"],["the stored energy","無關。"]],[R`$C=\varepsilon_0A/d$。`]],
 ["The plate separation of an isolated charged parallel-plate capacitor is doubled. The voltage","doubles",[["halves","C 減半，Q 不變。"],["stays the same","V = Q/C。"],["quadruples","C ∝ 1/d。"],["becomes zero","不會。"]],["Q 不變，V = Qd/(ε₀A)。"]],
 ["The capacitance of an isolated conducting sphere of radius R is","proportional to R",[["proportional to R²","C = 4πε₀R。"],["independent of R","與 R 有關。"],["proportional to 1/R","與 R 成正比。"],["zero","不是。"]],[R`$C=4\pi\varepsilon_0R$。`]]]]
]);

Q("c18", [
["bwire","c18c4","電流的磁場",[
 ["The magnetic field of a long straight current varies with distance r as","1/r",[["1/r²","那是電流元的必歐–沙伐定律。"],["r","那是導線內部。"],["constant","那是螺線管內。"],["1/r³","那是磁偶極遠場。"]],[R`$B=\dfrac{\mu_0I}{2\pi r}$。`]],
 ["The magnetic field lines around a long straight wire are","circles centered on the wire",[["straight lines parallel to the wire","磁力線環繞導線。"],["radial lines from the wire","那是線電荷的電場。"],["helices","不是。"],["absent","有磁場。"]],["右手定則。"]],
 ["At the center of a circular current loop, the field is","perpendicular to the plane of the loop",[["in the plane of the loop","垂直於線圈平面。"],["zero","不是。"],["tangent to the loop","不是。"],["radially outward","不是。"]],[R`$B=\dfrac{\mu_0I}{2R}$，沿軸向。`]]]],
["ampere","c18c5","安培定律",[
 ["The magnetic field inside a long ideal solenoid is","uniform and depends on the turns per unit length and the current",[["zero","內部均勻。"],["proportional to the radius","與半徑無關。"],["strongest near the walls","均勻。"],["proportional to 1/r","那是長直導線。"]],[R`$B=\mu_0nI$。`]],
 ["Inside a toroid, the magnetic field","varies as 1/r",[["is uniform","B = μ₀NI/(2πr)。"],["is zero","有磁場。"],["varies as r","1/r。"],["is the same as outside","外面為零。"]],["環形螺線管：∝ 1/r。"]],
 ["Ampère's law relates the line integral of B around a closed path to","the current passing through the surface bounded by the path",[["the charge enclosed","那是高斯定律。"],["the current outside the path","外部電流淨貢獻為零。"],["the magnetic flux","那是法拉第。"],["the electric field","那是位移電流項。"]],[R`$\oint\vec B\cdot d\vec s=\mu_0I_{enc}$。`]]]],
["wforce","c18c6","平行導線間的力",[
 ["Two parallel wires carry currents in the same direction. They","attract each other",[["repel each other","同向相吸。"],["exert no force","有磁力。"],["rotate","不會。"],["attract only if currents are equal","大小無關。"]],["同向電流相吸，反向相斥。"]],
 ["The force per length between two parallel wires is proportional to","the product of the currents divided by the separation",[["the sum of the currents","是乘積。"],["the product divided by the separation squared","∝ 1/d。"],["the separation","∝ 1/d。"],["only one of the currents","兩個都要。"]],[R`$F/L=\dfrac{\mu_0I_1I_2}{2\pi d}$。`]],
 ["The forces that two parallel current-carrying wires exert on each other","are equal and opposite even if the currents differ",[["are larger on the wire with less current","牛頓第三定律。"],["are larger on the wire with more current","大小相同。"],["are in the same direction","相反。"],["are zero if the currents differ","不為零。"]],["牛頓第三定律。"]]]]
]);

Q("c19", [
["rod","c19c2","動生電動勢",[
 ["A conducting rod slides on rails in a uniform magnetic field. If its speed doubles, the induced current","doubles",[["quadruples","I = BLv/R。"],["stays the same","與 v 成正比。"],["halves","變大。"],["becomes zero","不會。"]],[R`$\varepsilon=BLv$。`]],
 ["A rod pulled at constant speed on rails in a magnetic field requires a force because","the induced current in the field experiences a force opposing the motion",[["friction is always present","題目無摩擦也需要。"],["gravity acts on the rod","水平運動。"],["no force is needed","有磁阻力。"],["the field pushes the rod forward","冷次定律：阻止運動。"]],["冷次定律。"]],
 ["The mechanical power needed to pull the rod at constant speed equals","the electrical power dissipated in the resistor",[["zero","需要作功。"],["twice the dissipated power","能量守恆。"],["the kinetic energy of the rod","不變。"],["half the dissipated power","相等。"]],[R`$Fv=I^2R$。`]]]],
["faraday","c19c1","法拉第定律與冷次定律",[
 ["A bar magnet's north pole is pushed toward a coil. The induced current in the coil","creates a north pole facing the magnet",[["creates a south pole facing the magnet","冷次定律：阻止接近，要相斥。"],["is zero","磁通量在變。"],["flows only if the magnet stops","移動時才有。"],["depends on the magnet's mass","無關。"]],["阻止磁通量增加。"]],
 ["The induced emf in a loop is proportional to","the rate of change of magnetic flux through it",[["the magnetic flux","看變化率。"],["the magnetic field strength","看變化率。"],["the resistance of the loop","與電阻無關。"],["the current in the loop","emf 決定電流。"]],[R`$\varepsilon=-d\Phi_B/dt$。`]],
 ["A loop moves at constant velocity through a region of uniform magnetic field, staying entirely inside it. The induced emf is","zero",[["constant and nonzero","磁通量不變。"],["increasing","不變。"],["oscillating","不變。"],["maximum","零。"]],["磁通量不變 ⇒ emf = 0。"]]]],
["rl","c19c5","RL 電路",[
 ["Immediately after a switch connects an inductor in series with a resistor and a battery, the current is","zero",[["maximum","電感阻止電流突變。"],["ε/R","那是很久以後。"],["infinite","不是。"],["negative","不是。"]],["電感像斷路。"]],
 ["A long time after a switch is closed in a DC RL circuit, the inductor acts like","a wire (zero resistance)",[["an open circuit","那是剛接通。"],["a capacitor","不是。"],["a large resistor","電流穩定，無感應電動勢。"],["a battery","不是。"]],["di/dt = 0。"]],
 ["The time constant of an RL circuit is","L/R",[["RL","單位不對。"],["R/L","倒過來。"],["√(LC)","那是 LC。"],["1/(RL)","不是。"]],[R`$\tau=L/R$。`]]]]
]);

Q("c20", [
["rlc","c20c3","串聯 RLC 與共振",[
 ["At resonance in a series RLC circuit,","the impedance equals R and the current is maximum",[["the impedance is maximum","共振時阻抗最小。"],["the current is zero","最大。"],["the capacitor and inductor voltages are zero","兩者大小相等、相位相反。"],["the power factor is zero","cosφ = 1。"]],[R`$X_L=X_C$，$Z=R$。`]],
 ["At frequencies above resonance, a series RLC circuit is","inductive; the current lags the voltage",[["capacitive; current leads","高頻時 X_L > X_C。"],["purely resistive","只有共振時。"],["open circuit","不是。"],["inductive; the current leads","電感性時電流落後。"]],["X_L > X_C。"]],
 ["The average power delivered to a series RLC circuit is dissipated in","the resistor only",[["the inductor","理想電感平均功率為零。"],["the capacitor","理想電容平均功率為零。"],["all three equally","只有電阻。"],["the source","電源提供功率。"]],[R`$P=I_{rms}^2R$。`]]]]
]);

Q("c21", [
["rad","c21c4","輻射壓",[
 ["Light is completely reflected from a surface at normal incidence. Compared with complete absorption, the radiation pressure is","twice as large",[["the same","反射時動量改變兩倍。"],["half as large","變大。"],["zero","不是。"],["four times as large","兩倍。"]],["吸收 I/c，反射 2I/c。"]],
 ["The radiation pressure of light depends on","its intensity",[["its color only","看強度。"],["the mass of the surface","無關。"],["its polarization only","看強度。"],["nothing; light has no momentum","光有動量。"]],[R`$p=I/c$。`]],
 ["The intensity of light from a point source varies with distance r as","1/r²",[["1/r","球面面積 ∝ r²。"],["constant","會變。"],["r","不是。"],["1/r³","不是。"]],[R`$I=P/4\pi r^2$。`]]]],
["photon","c24c3","光子",[
 ["The energy of a photon is proportional to","its frequency",[["its wavelength","E = hc/λ，與 λ 成反比。"],["its amplitude","與振幅無關。"],["its intensity","強度看光子數。"],["its speed","光速固定。"]],["E = hf。"]],
 ["Increasing the intensity of monochromatic light (same frequency) increases","the number of photons per second",[["the energy of each photon","E = hf 不變。"],["the frequency","不變。"],["the wavelength","不變。"],["the photon speed","光速固定。"]],["強度 ∝ 光子數。"]],
 ["The momentum of a photon of wavelength λ is","h/λ",[["hλ","p = h/λ。"],["zero","光子有動量。"],["hc/λ","那是能量。"],["h/(λc)","不是。"]],[R`$p=E/c=h/\lambda$。`]]]]
]);

Q("c22", [
["tir","c22c2","全反射",[
 ["Total internal reflection can occur when light travels","from a higher-index medium to a lower-index medium",[["from a lower-index to a higher-index medium","折射角較小，不會全反射。"],["in either direction","只有大到小。"],["only in vacuum","需要界面。"],["only for red light","任何顏色。"]],["n₁ > n₂ 且入射角大於臨界角。"]],
 ["Optical fibers transmit light over long distances by","total internal reflection",[["refraction at the core surface","光被反射回核心。"],["diffraction","不是。"],["absorption and re-emission","不是。"],["interference","不是。"]],["核心折射率大於外層。"]],
 ["The critical angle for glass–water is ___ the critical angle for glass–air.","larger than",[["smaller than","n₂ 越大，sinθ_c 越大。"],["equal to","n₂ 不同。"],["zero compared with","不是。"],["impossible to compare with","兩者都存在，可以比較。"]],[R`$\sin\theta_c=n_2/n_1$。`]]]],
["mirror","c22c4","面鏡與透鏡成像",[
 ["A convex mirror always forms an image that is","virtual, upright, and smaller",[["real and inverted","凸面鏡只成虛像。"],["virtual, upright, and larger","那是凹面鏡物在焦點內。"],["real and upright","不可能。"],["the same size","較小。"]],["凸面鏡：正立縮小虛像。"]],
 ["An object is placed inside the focal length of a converging lens. The image is","virtual, upright, and enlarged",[["real, inverted, and enlarged","物在 f 到 2f 之間才是。"],["real, inverted, and smaller","物在 2f 外。"],["at infinity","物在焦點時。"],["virtual and smaller","放大。"]],["放大鏡原理。"]],
 ["An object is placed at the center of curvature of a concave mirror. The image is","real, inverted, and the same size",[["virtual and upright","物在曲率中心成實像。"],["at infinity","那是物在焦點。"],["real, inverted, and enlarged","同大小。"],["real and upright","倒立。"]],["p = 2f ⇒ i = 2f，m = −1。"]]]]
]);

Q("c23", [
["young","c23c1","雙狹縫干涉",[
 ["In Young's double-slit experiment, increasing the slit separation","decreases the fringe spacing",[["increases the fringe spacing","Δy = λL/d。"],["has no effect","d 在分母。"],["changes the color","不會。"],["removes the central maximum","不會。"]],[R`$\Delta y=\lambda L/d$。`]],
 ["The double-slit apparatus is immersed in water. The fringe spacing","decreases",[["increases","水中波長變短。"],["stays the same","λ 變為 λ/n。"],["becomes zero","不會。"],["becomes infinite","不會。"]],["λ_水 = λ/n。"]],
 ["The bright fringes in a double-slit pattern occur where the path difference is","an integer number of wavelengths",[["a half-integer number of wavelengths","那是暗紋。"],["zero only","還有 ±λ, ±2λ…。"],["a quarter wavelength","不是。"],["equal to the slit separation","不是。"]],[R`$d\sin\theta=m\lambda$。`]]]],
["film","c23c2","薄膜干涉",[
 ["A soap film in air looks black just before it breaks because","its thickness is much less than a wavelength and one reflection has a phase shift",[["it absorbs all light","不是吸收。"],["light no longer reflects","兩道反射光相消。"],["the light passes straight through only","主因是相消干涉。"],["the film becomes opaque","不是。"]],["上表面反射有半波損失，厚度趨近零時兩道光相消。"]],
 ["Light reflecting from a medium of higher refractive index undergoes a phase shift of","π (half a wavelength)",[["zero","由小折射率到大才有。"],["2π","π。"],["π/2","π。"],["it depends on the thickness","與厚度無關。"]],["半波損失。"]],
 ["An anti-reflection coating works by","destructive interference of light reflected from its two surfaces",[["absorbing reflected light","是干涉。"],["total internal reflection","不是。"],["diffraction","不是。"],["constructive interference of reflected light","要相消。"]],["厚度 λ/(4n)。"]]]],
["resol","c23c6","解析度",[
 ["To resolve two close stars better, a telescope should have","a larger aperture",[["a smaller aperture","θ = 1.22λ/D。"],["a longer wavelength filter","λ 大解析度差。"],["a lower magnification eyepiece only","繞射極限看 D。"],["a darker lens","無關。"]],[R`$\theta_R=1.22\lambda/D$。`]],
 ["Using blue light instead of red light in a microscope","improves the resolution",[["worsens the resolution","λ 小，θ_R 小。"],["has no effect","與 λ 有關。"],["makes images invisible","不會。"],["only changes the magnification","改變解析度。"]],["波長越短解析度越好。"]],
 ["The Rayleigh criterion says two point sources are just resolved when","the central maximum of one falls on the first minimum of the other",[["their central maxima coincide","那是不能分辨。"],["their first maxima coincide","不是。"],["their images do not overlap at all","太嚴格。"],["their brightnesses are equal","無關。"]],["瑞立準則。"]]]]
]);

Q("c24", [
["photo","c24c3","光電效應",[
 ["In the photoelectric effect, increasing the light intensity (same frequency above threshold) increases","the number of emitted electrons",[["the maximum kinetic energy of the electrons","K_max = hf − φ，與強度無關。"],["the stopping potential","與強度無關。"],["the threshold frequency","由金屬決定。"],["the work function","由金屬決定。"]],["強度 ↑ ⇒ 光子數 ↑ ⇒ 光電子數 ↑。"]],
 ["Light below the threshold frequency shines on a metal. Increasing its intensity","still emits no electrons",[["emits electrons after a delay","光子能量不足，等多久都沒有。"],["emits slow electrons","不會發射。"],["lowers the work function","不會。"],["emits electrons if bright enough","與強度無關。"]],["每個光子能量 hf < φ。"]],
 ["Which observation could NOT be explained by the classical wave theory of light?","the maximum kinetic energy of photoelectrons depends on frequency, not intensity",[["light shows interference","波動可解釋。"],["light diffracts around edges","波動可解釋。"],["light can be polarized","波動可解釋。"],["light refracts at an interface","波動可解釋。"]],["光電效應支持光子說。"]],
 ["A graph of stopping potential versus frequency for a metal is a straight line whose slope equals","h/e",[["the work function","那是截距相關。"],["h","要除以 e。"],["e/h","倒過來。"],["it depends on the metal","斜率與金屬無關。"]],[R`$eV_s=hf-\phi$。`]]]],
["well","c24c5","盒中粒子",[
 ["For a particle in a one-dimensional infinite well, the ground-state energy is","nonzero",[["zero","測不準原理：不能靜止。"],["negative","不是。"],["infinite","不是。"],["the same for any well width","∝ 1/L²。"]],[R`$E_1=\dfrac{h^2}{8mL^2}$。`]],
 ["If the width of an infinite well is doubled, the ground-state energy becomes","one quarter",[["half","E ∝ 1/L²。"],["double","變小。"],["four times","變小。"],["unchanged","與 L 有關。"]],[R`$E\propto1/L^2$。`]],
 ["The number of nodes (excluding the walls) of the n-th state in an infinite well is","n − 1",[["n","基態沒有內部節點。"],["n + 1","不是。"],["2n","不是。"],["0 always","不是。"]],["第 n 態有 n − 1 個內部節點。"]]]],
["bohr","c24c6","波耳模型",[
 ["In the Bohr model of hydrogen, the radius of the n-th orbit is proportional to","n²",[["n","r = n²a₀。"],["1/n²","那是能量。"],["1/n","不是。"],["n³","不是。"]],[R`$r_n=n^2a_0$。`]],
 ["In hydrogen, the energy difference between adjacent levels","decreases as n increases",[["increases as n increases","能階越高越密。"],["is constant","不是。"],["is zero","不是。"],["is the same as in a box","不同。"]],[R`$E_n=-13.6/n^2$。`]],
 ["The Balmer series of hydrogen consists of transitions ending at","n = 2",[["n = 1","那是來曼系。"],["n = 3","那是帕申系。"],["n = ∞","那是游離。"],["n = 4","那是布拉克系。"]],["巴耳末系：終態 n = 2（可見光）。"]]]],
["vadd","c24c1","相對論速度相加",[
 ["According to special relativity, the speed of light measured by an observer moving toward the source is","c",[["c + v","光速不變。"],["c − v","光速不變。"],["greater than c","光速不變。"],["depends on the source","光速不變。"]],["狹義相對論第二假設。"]],
 ["Two spaceships approach each other, each at 0.9c relative to Earth. Their relative speed is","less than c",[["1.8c","要用相對論速度相加。"],["exactly c","比 c 小。"],["0.9c","比 0.9c 大。"],["0","不是。"]],[R`$\dfrac{1.8}{1+0.81}c\approx0.994c$。`]],
 ["At speeds much less than c, the relativistic velocity addition formula reduces to","ordinary (Galilean) addition",[["zero","不是。"],["always c","不是。"],["multiplication of velocities","不是。"],["subtraction only","不是。"]],["uv/c² → 0。"]]]],
["tdil","c24c1","時間膨脹與長度收縮",[
 ["A clock moving relative to an observer is measured by that observer to","run slow",[["run fast","運動的時鐘變慢。"],["run at the same rate","有時間膨脹。"],["stop","不會。"],["run backward","不會。"]],[R`$\Delta t=\gamma\Delta t_0$。`]],
 ["Length contraction occurs","only along the direction of motion",[["in all directions","垂直方向不變。"],["only perpendicular to the motion","剛好相反。"],["only for accelerating objects","等速也有。"],["only for light","不是。"]],["只有運動方向收縮。"]],
 ["Muons created high in the atmosphere reach the ground because, in the Earth's frame,","their lifetime is dilated",[["they travel faster than light","不可能。"],["their lifetime is shortened","變長。"],["the atmosphere is contracted in the Earth frame","那是 μ 子座標系的說法。"],["they are created at ground level","不是。"]],["地面觀察：壽命變長；μ 子觀察：大氣變薄。"]]]],
["reldop","c24c1","相對論都卜勒",[
 ["Light from a galaxy moving away from us is observed with","a longer wavelength (redshift)",[["a shorter wavelength","遠離紅移。"],["the same wavelength","有都卜勒效應。"],["a higher frequency","頻率變低。"],["a higher speed","光速不變。"]],["遠離 ⇒ 紅移。"]],
 ["The relativistic Doppler shift for light depends on","only the relative velocity of source and observer",[["the velocity of each relative to a medium","光不需介質。"],["the intensity of the light","無關。"],["the medium's temperature","無關。"],["only the source velocity","看相對速度。"]],["光沒有介質，只看相對速度。"]],
 ["A source moves perpendicular to the line of sight. In relativity, the observed frequency","is lower than the emitted frequency",[["is unchanged","橫向都卜勒：時間膨脹。"],["is higher","變低。"],["is zero","不是。"],["is infinite","不是。"]],[R`$f=f_0/\gamma$。`]]]],
["relE","c24c2","相對論能量與動量",[
 ["The total energy of a particle of mass m moving at speed v is",R`$\gamma mc^2$`,[[R`$mc^2$`,"那是靜能。"],[R`$\tfrac12mv^2$`,"古典動能。"],[R`$(\gamma-1)mc^2$`,"那是動能。"],[R`$\gamma mv$`,"那是動量。"]],[R`$E=\gamma mc^2$。`]],
 ["Which relation holds for any particle?",R`$E^2=(pc)^2+(mc^2)^2$`,[[R`$E=pc$`,"只適用無質量粒子。"],[R`$E=mc^2$`,"只在靜止時。"],[R`$E=p^2/2m$`,"古典。"],[R`$E=pc+mc^2$`,"要平方相加。"]],["能量—動量關係。"]],
 ["As a particle's speed approaches c, its kinetic energy","increases without limit",[["approaches mc²","趨近無窮大。"],["approaches ½mc²","不是。"],["decreases","不是。"],["stays constant","不是。"]],["γ → ∞。"]]]],
["debroglie","c24c4","物質波",[
 ["An electron and a proton have the same speed. Which has the longer de Broglie wavelength?","the electron",[["the proton","λ = h/(mv)。"],["equal","質量不同。"],["neither has one","都有。"],["depends on charge","與電荷無關。"]],["質量小、動量小 ⇒ 波長長。"]],
 ["Electron diffraction experiments demonstrate that","particles have wave properties",[["light consists of photons","那是光電效應。"],["electrons have no mass","不是。"],["electrons travel faster than light","不是。"],["atoms are indivisible","不是。"]],["戴維森—革末實驗。"]],
 ["If the kinetic energy of a nonrelativistic electron is quadrupled, its de Broglie wavelength","halves",[["quadruples","λ ∝ 1/√K。"],["doubles","變小。"],["stays the same","會變。"],["becomes one quarter","√4 = 2。"]],[R`$\lambda=h/\sqrt{2mK}$。`]]]],
["uncert","c24c4","測不準原理",[
 ["The Heisenberg uncertainty principle states that","the position and momentum of a particle cannot both be known precisely at the same time",[["measurements are always inaccurate due to poor instruments","是本質限制。"],["energy is not conserved","不是。"],["particles cannot have momentum","可以。"],["position can never be measured","可以，但動量就不確定。"]],[R`$\Delta x\Delta p\ge\hbar/2$。`]],
 ["If the uncertainty in a particle's position is halved, the minimum uncertainty in its momentum","doubles",[["halves","兩者成反比。"],["stays the same","會變。"],["quadruples","反比。"],["becomes zero","不可能。"]],[R`$\Delta p\ge\hbar/(2\Delta x)$。`]],
 ["The energy–time uncertainty relation implies that a state with a short lifetime","has a large uncertainty in energy",[["has a precisely defined energy","壽命短能量不確定大。"],["cannot exist","可以存在。"],["has zero energy","不是。"],["has no spectral line","譜線較寬。"]],[R`$\Delta E\Delta t\gtrsim\hbar$。`]]]],
["bb","c24c3","黑體輻射",[
 ["As the temperature of a blackbody increases, the peak of its spectrum","shifts to shorter wavelengths",[["shifts to longer wavelengths","維恩定律：λ_max ∝ 1/T。"],["stays at the same wavelength","會移動。"],["disappears","不會。"],["moves to lower frequency","頻率變高。"]],[R`$\lambda_{max}T=$ 常數。`]],
 ["Planck explained blackbody radiation by assuming that","the energy of oscillators is quantized in units of hf",[["light travels faster in hot objects","不是。"],["energy is continuous","那導致紫外災變。"],["atoms are indivisible","不是。"],["electrons have spin","無關。"]],["能量量子化。"]],
 ["The classical Rayleigh–Jeans law fails because it predicts","infinite energy at short wavelengths",[["zero energy at all wavelengths","不是。"],["a peak at long wavelength","沒有峰值。"],["too little energy at short wavelengths","太多。"],["the correct spectrum","失敗。"]],["紫外災變。"]]]]
]);
})();
