/* 仿歷屆觀念題（Ch4–Ch14）：原本只有計算題的常考觀念，各補一個觀念題型 */
(() => { const { R } = BANK, { C5, X } = BANK.PQ;
const Q = (ch, list) => X(ch, list.map(([pt, card, name, sc]) => ({ id: "q" + ch.slice(1) + "_" + pt, card, pt, name: "觀念：" + name, kind: "con", gen: C5(sc) })));

Q("c4", [
["k1d","c4c1","位移、速度、加速度的關係",[
 ["A particle moves along the x axis. Which statement is correct?","If its velocity is zero at some instant, its acceleration need not be zero.",[["If its velocity is zero, its acceleration must be zero.","例如鉛直上拋到最高點：v = 0，a = −g。"],["If its acceleration is negative, it must be slowing down.","a 和 v 同號時是加速，兩者都負時速率變大。"],["Its average speed always equals the magnitude of its average velocity.","來回運動時路徑長大於位移大小。"],["If its speed is constant, its velocity must be constant.","方向改變時速度也改變。"]],["v = 0 只代表瞬間靜止，加速度看的是速度的變化率。"]],
 [R`The graph of $x(t)$ for a particle is a parabola opening upward. Which describes its motion?`,"constant positive acceleration",[["constant velocity","x–t 為直線才是等速。"],["constant negative acceleration","開口向上 ⇒ x'' > 0。"],["increasing acceleration","拋物線的二階導數是常數。"],["zero acceleration at the vertex only","整條拋物線的二階導數都相同。"]],[R`$x=at^2/2+\dots$，$\ddot x$ 為正的常數。`]],
 [R`The area under a $v$–$t$ graph between $t_1$ and $t_2$ gives`,"the displacement during that interval",[["the acceleration","加速度是 v–t 的斜率。"],["the distance traveled, always","v 變號時面積相減，是位移；路程要取絕對值。"],["the average velocity","還要除以時間。"],["the change in acceleration","面積是 ∫v dt。"]],[R`$\Delta x=\int v\,dt$；v 為負的部分面積算負。`]]]],
["circ","c4c4","圓周運動的加速度",[
 ["A car moves around a circular track while its speed increases. Its acceleration points","inside the circle, ahead of the radial direction",[["exactly toward the center","只有等速率時才指向圓心。"],["along the velocity","還有向心分量。"],["outward from the center","向心加速度指向圓心。"],["opposite to the velocity","速率增加，切向分量和 v 同向。"]],["加速度 = 向心（指向圓心）＋切向（與 v 同向），合成指向圓內、偏向前方。"]],
 ["An object moves in a circle at constant speed. Which quantity is constant?","its speed",[["its velocity","方向一直改變。"],["its acceleration","大小固定，方向一直改變。"],["its momentum","動量是向量。"],["the net force on it","方向一直改變。"]],["等速率圓周運動只有「大小」不變，向量都在轉。"]],
 [R`Particles A and B move in circles at constant speed. A has twice the speed and twice the radius of B. The ratio $a_A/a_B$ of their centripetal accelerations is`,"2",[["1","a = v²/r：4/2。"],["4","半徑也變 2 倍。"],["1/2","v 是平方。"],["8","a = v²/r。"]],[R`$a=v^2/r$：$\dfrac{(2v)^2/(2r)}{v^2/r}=2$。`]]]],
["vcirc","c4c4","鉛直圓周運動",[
 ["A ball on a string moves in a vertical circle. Where is the string tension greatest?","at the bottom",[["at the top","最高點重力幫忙提供向心力，張力最小。"],["at the side, level with the center","最低點速度最大且張力要抵消重力。"],["it is the same everywhere","速率和重力分量都在變。"],["it depends only on the mass","和速率、位置都有關。"]],[R`最低點 $T-mg=mv^2/r$，速度最大且重力反向，張力最大。`]],
 [R`A roller-coaster car just barely stays on the track at the top of a vertical loop of radius $r$. Its speed at the top is`,R`$\sqrt{gr}$`,[[R`$0$`,"速度為零會掉下來，需要向心力。"],[R`$\sqrt{2gr}$`,"臨界條件是只有重力提供向心力：mg = mv²/r。"],[R`$\sqrt{5gr}$`,"這是最低點所需的速率。"],[R`$gr$`,"要開根號。"]],[R`最高點 $N=0$：$mg=mv^2/r\Rightarrow v=\sqrt{gr}$。`]],
 ["A pilot flies a vertical loop at constant speed. At the bottom of the loop, the pilot feels","heavier than normal",[["lighter than normal","最低點座椅要多推一份向心力。"],["weightless","失重發生在最高點、速度剛好時。"],["exactly the normal weight","需要額外的向心力。"],["heavier only if the speed increases","等速也一樣。"]],[R`$N=mg+mv^2/r>mg$。`]]]],
["curve","c4c5","水平彎道與轉盤",[
 ["A car rounds an unbanked curve at constant speed. The force that provides the centripetal acceleration is","static friction from the road",[["kinetic friction","輪胎沒有打滑，是靜摩擦。"],["the normal force","正向力在鉛直方向。"],["gravity","重力在鉛直方向。"],["a centrifugal force","那是轉動座標的假想力。"]],["平面彎道上只有靜摩擦力在水平方向。"]],
 ["A coin sits on a turntable rotating at constant angular speed. If the coin is moved farther from the axis, the static friction needed to keep it in place","increases",[["decreases","f = mω²r，r 越大越大。"],["stays the same","f ∝ r。"],["becomes zero","仍需向心力。"],["changes direction to tangential","等角速時摩擦力指向圓心。"]],[R`$f=m\omega^2r$。`]],
 ["The maximum safe speed on an unbanked curve of radius r does NOT depend on","the mass of the car",[["the coefficient of static friction","v = √(μ_s g r)。"],["the radius of the curve","v = √(μ_s g r)。"],["the gravitational acceleration","v = √(μ_s g r)。"],["the road surface","表面決定 μ_s。"]],[R`$\mu_smg=mv^2/r\Rightarrow v=\sqrt{\mu_sgr}$，質量消去。`]]]],
["fric","c4c3","摩擦力",[
 ["A box rests on a rough floor. You push horizontally with a small force but the box does not move. The friction force is","equal in magnitude to your push",[["equal to μ_s N","那是最大靜摩擦力。"],["equal to μ_k N","箱子沒動，不是動摩擦。"],["zero","有推力就有靜摩擦力抵消它。"],["greater than your push","箱子靜止，合力為零。"]],["靜摩擦力的大小剛好抵消外力，最大值才是 μ_s N。"]],
 ["Once a heavy crate starts sliding, it is easier to keep it moving than to start it because","the coefficient of kinetic friction is usually smaller than that of static friction",[["the normal force decreases when it moves","正向力不變。"],["friction disappears when it moves","動摩擦力仍存在。"],["inertia helps only when moving","慣性和摩擦係數無關。"],["the mass decreases","質量不變。"]],[R`一般 $\mu_k<\mu_s$。`]],
 ["A block is pressed against a vertical wall by a horizontal force F and does not slide. If F is doubled, the friction force on the block","stays the same",[["doubles","靜摩擦力只需抵消重力。"],["halves","靜摩擦力只需抵消重力。"],["becomes μ_s F","那是最大值。"],["becomes zero","重力還在。"]],["靜止 ⇒ f = mg，只有最大靜摩擦力 μ_s F 變大。"]]]],
["blocks","c4c3","連接物體與內力",[
 [R`Blocks $m_1$ and $m_2$ on a frictionless table are pushed together by a horizontal force $F$ applied to $m_1$. The contact force between them is`,R`$\dfrac{m_2}{m_1+m_2}F$`,[[R`$F$`,"接觸力只需推動 m₂。"],[R`$\dfrac{m_1}{m_1+m_2}F$`,"接觸力讓 m₂ 加速，比例看 m₂。"],[R`$0$`,"m₂ 也在加速。"],[R`$\dfrac{F}{2}$`,"質量不一定相同。"]],[R`$a=\dfrac{F}{m_1+m_2}$，接觸力 $=m_2a$。`]],
 ["Three blocks connected by strings are pulled across a frictionless surface by a force on the front block. Which string has the greatest tension?","the string nearest the applied force",[["the string at the back","後面那條只需拉最後一塊。"],["all strings have equal tension","每條拉動的質量不同。"],["it depends on the order of the masses only","最前面那條要拉後面全部。"],["none; the strings are slack","整體在加速。"]],["某條繩的張力 = 它後面所有質量 × a，越前面越大。"]],
 ["An Atwood machine has masses m and 2m over a massless frictionless pulley. The tension in the string is","between mg and 2mg",[["mg","m 在加速向上，T > mg。"],["2mg","2m 在加速向下，T < 2mg。"],["3mg","T = 4mg/3。"],["zero","繩子拉著兩邊。"]],[R`$a=g/3$，$T=m(g+a)=\tfrac43mg$。`]]]],
["incline","c4c3","斜面",[
 ["A block slides down a frictionless incline. Its acceleration","does not depend on its mass",[["is g","a = g sinθ。"],["increases with mass","質量消去。"],["is zero if it starts from rest","重力分量仍在。"],["is perpendicular to the incline","沿斜面向下。"]],[R`$a=g\sin\theta$。`]],
 ["A block rests on an incline without sliding. As the angle of the incline is slowly increased (still no sliding), the normal force","decreases and the static friction increases",[["increases and the friction decreases","N = mg cosθ 變小。"],["both increase","N = mg cosθ 變小。"],["both decrease","f = mg sinθ 變大。"],["stays the same","N 和 f 都隨角度改變。"]],[R`$N=mg\cos\theta$，$f=mg\sin\theta$。`]],
 [R`A block slides down an incline at constant velocity. The coefficient of kinetic friction is`,R`$\tan\theta$`,[[R`$\sin\theta$`,"mg sinθ = μ mg cosθ。"],[R`$\cos\theta$`,"μ = tanθ。"],[R`$1$`,"要看角度。"],[R`$\cot\theta$`,"倒過來了。"]],[R`等速 ⇒ $mg\sin\theta=\mu_kmg\cos\theta$。`]]]],
["elev","c4c3","電梯中的視重",[
 ["A person stands on a scale in an elevator moving downward and slowing down. The scale reads","more than the person's weight",[["less than the person's weight","向下減速 ⇒ 加速度向上。"],["exactly the weight","有加速度。"],["zero","不是自由落體。"],["less, because the motion is downward","看加速度方向，不是速度方向。"]],[R`加速度向上：$N=m(g+a)>mg$。`]],
 ["If the elevator cable breaks and the elevator falls freely, the scale reads","zero",[["the person's weight","自由落體時 N = 0。"],["twice the weight","a = g 向下。"],["half the weight","N = m(g − g) = 0。"],["a negative value","秤只能推。"]],["一起自由落體，人和秤之間沒有作用力。"]],
 ["In which case does the scale read less than the person's weight?","moving upward while slowing down",[["moving upward while speeding up","加速度向上，讀數較大。"],["moving downward while slowing down","加速度向上，讀數較大。"],["moving at constant speed","a = 0，讀數等於體重。"],["at rest","a = 0。"]],["向上減速 ⇒ 加速度向下 ⇒ N < mg。"]]]],
["proj","c4c2","拋體運動",[
 ["A projectile is launched at an angle above the horizontal (no air resistance). At the highest point,","the velocity is horizontal and the acceleration is g downward",[["the velocity and acceleration are both zero","水平速度不變，a = g。"],["the acceleration is zero","重力一直在。"],["the velocity is zero","還有水平分量。"],["the acceleration is horizontal","a 一直鉛直向下。"]],["最高點只有鉛直速度為零。"]],
 ["Two projectiles are launched with the same speed at 30° and 60°. Which statement is correct?","They have the same range.",[["The 30° one stays in the air longer.","60° 的鉛直分量大，飛得久。"],["The 60° one has the larger range.","互餘角的射程相同。"],["They reach the same maximum height.","60° 的最大高度較高。"],["They land with different speeds.","同高度落地，速率相同。"]],[R`$R=\dfrac{v^2\sin2\theta}{g}$，$\sin60^\circ=\sin120^\circ$。`]],
 ["A ball is dropped and another is thrown horizontally from the same height at the same time. Which lands first?","they land at the same time",[["the dropped ball","鉛直運動相同。"],["the thrown ball","水平速度不影響鉛直落下。"],["it depends on the throwing speed","鉛直方向都從 0 開始。"],["it depends on the masses","與質量無關。"]],["水平、鉛直運動互相獨立。"]]]],
["vec","c4c1","向量",[
 [R`For two nonzero vectors, $|\vec A\times\vec B|=\vec A\cdot\vec B$. The angle between them is`,R`$45^\circ$`,[[R`$90^\circ$`,"那時內積為 0。"],[R`$0^\circ$`,"那時外積為 0。"],[R`$60^\circ$`,"sinθ = cosθ。"],[R`$30^\circ$`,"sinθ = cosθ。"]],[R`$AB\sin\theta=AB\cos\theta\Rightarrow\theta=45^\circ$。`]],
 [R`The magnitude of $\vec A+\vec B$ equals the magnitude of $\vec A-\vec B$. Then`,R`$\vec A$ is perpendicular to $\vec B$`,[[R`$\vec A$ is parallel to $\vec B$`,"平行時兩者不同。"],[R`$\vec A=\vec B$`,"那時差為零。"],[R`$|\vec A|=|\vec B|$`,"平方展開後是 A·B = 0。"],[R`$\vec B=0$ only`,"垂直的非零向量也可以。"]],[R`$|A+B|^2-|A-B|^2=4\vec A\cdot\vec B=0$。`]],
 [R`Which quantity is a scalar?`,"work",[["torque","力矩是向量。"],["momentum","動量是向量。"],["angular velocity","角速度是向量。"],["acceleration","加速度是向量。"]],[R`$W=\vec F\cdot\vec d$ 是純量。`]]]],
["river","c4c6","相對速度",[
 ["A boat wants to cross a river in the shortest possible time. It should point","straight across, perpendicular to the current",[["upstream at an angle so it lands directly across","那是最短路徑，不是最短時間。"],["downstream","過河速度分量變小。"],["along the current","根本不過河。"],["it does not matter","垂直分量決定時間。"]],["渡河時間 = 河寬 ÷ 垂直河岸的速度分量，船頭垂直時最大。"]],
 ["Rain falls vertically. To a person running forward, the rain appears to","come from in front, slanted toward the person",[["fall vertically","相對速度要減掉人的速度。"],["come from behind","相對速度有向後的分量。"],["fall more slowly","鉛直分量不變。"],["move horizontally","鉛直分量仍在。"]],[R`$\vec v_{rain,person}=\vec v_{rain}-\vec v_{person}$，多了向後的分量。`]],
 ["Two cars move toward each other on a straight road at 60 km/h and 40 km/h. The speed of one relative to the other is","100 km/h",[["20 km/h","相向而行要相加。"],["50 km/h","不是平均。"],["60 km/h","要看相對運動。"],["72 km/h","低速時直接相加。"]],["相向而行：60 + 40 = 100 km/h。"]]]]
]);

Q("c5", [
["ux","c5c4","位能與力",[
 [R`A particle moves in one dimension with potential energy $U(x)$. At a point where $dU/dx=0$ and $d^2U/dx^2>0$, the particle is`,"in stable equilibrium",[["in unstable equilibrium","U 有極小值才穩定。"],["in neutral equilibrium","二階導數不為零。"],["accelerating","F = −dU/dx = 0。"],["at a turning point necessarily","轉折點看的是 E = U。"]],[R`$F=-dU/dx=0$，且 $U$ 為極小 ⇒ 穩定平衡。`]],
 [R`For a particle with total mechanical energy $E$ moving in $U(x)$, the turning points are where`,R`$U(x)=E$`,[[R`$U(x)=0$`,"轉折點是動能為零。"],[R`$dU/dx=0$`,"那是平衡點。"],[R`$U(x)$ is maximum`,"不一定。"],[R`$E=0$`,"E 是常數。"]],[R`$K=E-U=0$。`]],
 [R`The force is related to the potential energy by`,R`$F=-dU/dx$`,[[R`$F=dU/dx$`,"力指向位能減少的方向。"],[R`$F=-U/x$`,"要微分。"],[R`$F=\int U\,dx$`,"是微分不是積分。"],[R`$F=-d^2U/dx^2$`,"那和穩定性有關。"]],["保守力指向位能下降最快的方向。"]]]],
["varF","c5c1","變力作功",[
 ["The work done by a variable force F(x) from x₁ to x₂ equals","the area under the F–x graph between x₁ and x₂",[["the slope of the F–x graph","功是面積。"],["F(x₂) times x₂","力在變化。"],["the area under the x–t graph","要看 F–x 圖。"],["the change in potential energy, always","只有保守力才有位能。"]],[R`$W=\int_{x_1}^{x_2}F\,dx$。`]],
 ["A spring is stretched from 0 to x, then from x to 2x. Compared with the first stretch, the work for the second stretch is","three times as large",[["the same","W ∝ x²：4 − 1 = 3。"],["twice as large","W ∝ x²。"],["four times as large","那是 0 到 2x 的總功。"],["half as large","後半段力較大。"]],[R`$\tfrac12k(2x)^2-\tfrac12kx^2=3\cdot\tfrac12kx^2$。`]],
 ["A constant force acts on an object moving in a circle at constant speed. Which is correct about the work done by the net force over one revolution?","it is zero",[["it is positive","動能不變。"],["it is negative","動能不變。"],["it equals the centripetal force times the circumference","向心力垂直於位移。"],["it cannot be determined","功能定理：ΔK = 0。"]],["動能不變 ⇒ 淨功為零。"]]]],
["spring","c5c3","彈簧能量",[
 ["A block on a frictionless surface compresses a spring and is momentarily at rest. At that instant,","the spring potential energy is maximum",[["the net force on the block is zero","彈簧力最大。"],["the acceleration is zero","彈力最大，加速度最大。"],["the kinetic energy is maximum","靜止，動能為零。"],["the spring force is zero","壓縮量最大，力最大。"]],["最大壓縮時動能全部轉成彈力位能。"]],
 ["Two springs A and B are stretched by the same force; A has twice the spring constant of B. The ratio of stored energies U_A/U_B is","1/2",[["2","U = F²/(2k)。"],["1","伸長量不同。"],["4","U ∝ 1/k。"],["1/4","U = F²/(2k)。"]],[R`$x=F/k$，$U=\dfrac{F^2}{2k}$。`]],
 ["A block is dropped onto a vertical spring. The block's speed is maximum when","the spring force equals the block's weight",[["the block first touches the spring","之後仍在加速。"],["the spring is fully compressed","那時速度為零。"],["the spring is compressed halfway to maximum","要看力平衡。"],["the spring force is zero","接觸後彈力不為零。"]],["合力為零時加速度為零，速度最大。"]]]]
]);

Q("c6", [
["inel","c6c3","完全非彈性碰撞",[
 ["In a perfectly inelastic collision between two objects (no external forces),","momentum is conserved but kinetic energy is not",[["kinetic energy is conserved but momentum is not","外力為零，動量守恆。"],["both are conserved","那是彈性碰撞。"],["neither is conserved","動量守恆。"],["the objects separate with equal speeds","它們黏在一起。"]],["黏在一起，動能損失最多，但動量守恆。"]],
 ["A moving cart collides with an identical cart at rest and they stick together. The fraction of the initial kinetic energy that is lost is","1/2",[["1/4","末速 v/2，末動能是 1/2。"],["0","黏在一起有損失。"],["3/4","兩台都在動。"],["1","動量守恆，仍有動能。"]],[R`$K_f=\tfrac12(2m)(v/2)^2=\tfrac12K_i$。`]],
 ["Which collision loses the most kinetic energy, for the same initial conditions?","one in which the objects stick together",[["an elastic collision","彈性碰撞不損失動能。"],["one in which they bounce apart","彈開時損失較少。"],["all lose the same","黏在一起損失最多。"],["one in which they exchange velocities","那是等質量彈性碰撞。"]],["在動量守恆的限制下，黏在一起時動能最小。"]]]],
["ballistic","c6c3","衝擊擺",[
 ["In a ballistic pendulum, a bullet embeds in a hanging block, which then swings up. Which is conserved during the collision?","the linear momentum of bullet + block",[["the kinetic energy of bullet + block","子彈嵌入是非彈性碰撞。"],["the mechanical energy","碰撞時有損失。"],["the bullet's momentum alone","要算整個系統。"],["nothing","碰撞瞬間外力的衝量可忽略。"]],["碰撞時用動量守恆，之後擺盪時用力學能守恆。"]],
 ["During the swing after the bullet is embedded,","mechanical energy is conserved",[["momentum is conserved","繩子和重力有外力。"],["kinetic energy is conserved","動能轉成位能。"],["nothing is conserved","只有保守力作功。"],["the tension does work","張力垂直於速度。"]],["擺盪時張力不作功，重力是保守力。"]],
 ["If the bullet passed through the block instead of embedding, the block would swing","less high, for the same bullet speed",[["higher","子彈帶走部分動量。"],["to the same height","傳給木塊的動量較少。"],["not at all","仍有動量傳遞。"],["it depends only on the block mass","要看動量傳遞。"]],["穿透時子彈保留了部分動量，木塊得到的較少。"]]]],
["explode","c6c4","爆炸與分裂",[
 ["An object at rest explodes into two pieces of unequal mass. Which is correct?","the lighter piece has the greater kinetic energy",[["the heavier piece has the greater speed","p 相同，質量大速度小。"],["both pieces have the same kinetic energy","K = p²/(2m)。"],["the total momentum after is nonzero","原本靜止，總動量為零。"],["kinetic energy is conserved","爆炸時動能增加。"]],[R`動量大小相同，$K=p^2/2m$，質量小的動能大。`]],
 ["A projectile explodes at the top of its trajectory. The center of mass of the fragments","continues along the original parabola",[["falls straight down","質心水平速度不變。"],["stops","重力是唯一外力。"],["moves upward","爆炸是內力。"],["moves in a straight line","重力仍作用。"]],["內力不改變質心運動。"]],
 ["A gun recoils when fired. Compared with the bullet, the gun has","the same momentum magnitude but much less kinetic energy",[["the same kinetic energy","K = p²/(2m)，槍質量大。"],["greater momentum","動量大小相同。"],["the same speed","質量不同。"],["zero momentum","後座力就是動量。"]],["動量守恆：大小相同、方向相反。"]]]],
["cmstay","c6c4","質心不動",[
 ["A person walks from one end of a boat to the other on frictionless water. The center of mass of the person–boat system","stays at rest",[["moves with the person","沒有水平外力。"],["moves opposite to the person","船動、人動，質心不動。"],["moves at half the person's speed","沒有外力。"],["oscillates","沒有外力。"]],["無外力，質心原本靜止就一直靜止。"]],
 ["A person stands at one end of a raft on frictionless water and walks to the other end. Compared with the person, the raft moves","in the opposite direction, a shorter distance if it is heavier",[["in the same direction","質心不動。"],["the same distance","距離和質量成反比。"],["not at all","質心不動，船要動。"],["a longer distance if it is heavier","重的移動少。"]],[R`$m\Delta x_p+M\Delta x_b=0$。`]],
 ["Two skaters at rest push off each other on frictionless ice. Afterward, their center of mass","remains where it was",[["moves toward the heavier skater","質心不動。"],["moves toward the lighter skater","質心不動。"],["moves with the faster skater","內力不改變質心。"],["cannot be found","可以求。"]],["推開是內力。"]]]],
["varm","c6c5","變質量系統",[
 ["Sand falls vertically onto a conveyor belt moving at constant speed. To keep the belt's speed constant, a horizontal force is needed because","the sand must be given horizontal momentum",[["friction from the sand slows the belt","根本原因是砂要得到動量。"],["the sand's weight pushes the belt back","重力是鉛直的。"],["no force is needed","砂的水平動量在增加。"],["the belt's mass decreases","質量在增加。"]],[R`$F=v\dfrac{dm}{dt}$。`]],
 ["A rocket in empty space ejects gas backward. Its acceleration increases over time mainly because","its mass decreases while the thrust stays about the same",[["the exhaust speed increases","排氣速度大致固定。"],["gravity decreases","太空中無重力。"],["air resistance decreases","太空沒有空氣。"],["the thrust increases","推力 = u dm/dt 大致固定。"]],["a = 推力 / m，m 越來越小。"]],
 [R`The final speed of a rocket starting from rest in free space depends on`,R`the exhaust speed and the ratio $M_i/M_f$`,[[R`the burn time only`,"Δv = u ln(M_i/M_f)。"],[R`the thrust only`,"與時間長短無關。"],[R`the initial mass only`,"要看質量比。"],[R`gravity`,"太空中忽略。"]],[R`$\Delta v=u\ln\dfrac{M_i}{M_f}$。`]]]]
]);

Q("c7", [
["roll","c7c5","滾動",[
 ["A wheel rolls without slipping on level ground. The point in contact with the ground","is momentarily at rest",[["moves at the speed of the center","接觸點相對地面瞬時靜止。"],["moves at twice the speed of the center","那是最高點。"],["moves backward","純滾動時接觸點不滑動。"],["has zero acceleration","接觸點有向心加速度。"]],[R`接觸點速度 $v_{cm}-\omega R=0$。`]],
 ["A solid sphere rolls without slipping on a level floor. The fraction of its kinetic energy that is rotational is","2/7",[["1/2","I = (2/5)MR²。"],["2/5","要除以總動能。"],["1/3","那是圓環以外的情形計算錯。"],["5/7","那是平移部分。"]],[R`$K_r/K=\dfrac{\frac25}{1+\frac25}=\dfrac27$。`]],
 ["A ball rolls without slipping down an incline. The friction force on it","does no work",[["does negative work and dissipates energy","接觸點沒有相對滑動。"],["is kinetic friction","沒有滑動是靜摩擦。"],["points down the incline","讓球轉動加快，指向上坡。"],["is zero","需要靜摩擦力產生力矩。"]],["純滾動的靜摩擦力作用點速度為零，不作功。"]]]],
["race","c7c5","滾動比賽",[
 ["A solid sphere, a solid cylinder, and a thin hoop roll without slipping down the same incline from rest. Rank their arrival times, fastest first.","sphere, cylinder, hoop",[["hoop, cylinder, sphere","I/MR² 越小越快。"],["all the same","轉動慣量分配不同。"],["cylinder, sphere, hoop","實心球 2/5 < 圓柱 1/2。"],["sphere, hoop, cylinder","圓環 I/MR² = 1 最慢。"]],[R`$a=\dfrac{g\sin\theta}{1+I/MR^2}$。`]],
 ["Two solid cylinders of different masses and radii roll from rest down the same incline. Which reaches the bottom first?","they arrive together",[["the more massive one","a 與質量無關。"],["the larger one","a 與半徑無關。"],["the smaller one","a 只和 I/MR² 有關。"],["the lighter one","a 與質量無關。"]],[R`$I/MR^2=\tfrac12$ 都一樣。`]],
 ["A block slides without friction and a ball rolls without slipping down identical inclines from rest. At the bottom,","the block is faster",[["the ball is faster","球的部分能量用在轉動。"],["they have the same speed","球有轉動動能。"],["the ball has more kinetic energy","兩者總動能相同（質量相同時）。"],["the block has less kinetic energy","總動能相同。"]],["球的位能分給平移和轉動，平移速度較小。"]]]],
["pulley","c7c4","有質量的滑輪",[
 ["In an Atwood machine with a massive pulley (string does not slip), the tensions on the two sides are","different",[["equal","滑輪有轉動慣量，需要淨力矩。"],["both zero","繩子拉著重物。"],["equal to the weights","重物在加速。"],["equal only if the masses are equal","質量相同就不加速，此時才相等。"]],[R`$(T_1-T_2)R=I\alpha$。`]],
 ["Making the pulley more massive (same radius, same hanging masses) makes the acceleration","smaller",[["larger","轉動慣量越大越難轉。"],["unchanged","I 出現在分母。"],["zero","仍會加速。"],["equal to g","不可能。"]],[R`$a=\dfrac{(m_1-m_2)g}{m_1+m_2+I/R^2}$。`]],
 ["A block hangs from a string wrapped around a pulley that can rotate. The block's acceleration is","less than g",[["equal to g","繩子張力向上。"],["greater than g","不可能。"],["zero","會轉。"],["independent of the pulley","受滑輪慣量影響。"]],["張力向上，a < g。"]]]],
["yoyo","c7c5","溜溜球",[
 ["A yo-yo falls while its string unwinds from a fixed point. Its acceleration","is less than g and does not depend on its mass",[["equals g","繩子張力向上。"],["is greater than g","不可能。"],["depends on its mass","質量消去，只看 I/(mr²)。"],["is zero","重力大於張力。"]],[R`$a=\dfrac{g}{1+I/mr^2}$。`]],
 ["For a yo-yo unwinding as it falls, the tension in the string is","less than the yo-yo's weight",[["equal to the weight","它在加速向下。"],["greater than the weight","加速度向下。"],["zero","需要張力產生力矩。"],["twice the weight","加速度向下。"]],["T = m(g − a) < mg。"]],
 ["A spool sits on a table; its string is pulled horizontally from the bottom of the inner axle. The spool rolls without slipping","toward the pull",[["away from the pull","對接觸點取力矩，往拉的方向滾。"],["it spins in place","有淨力。"],["it does not move","有淨外力。"],["it depends only on the mass","看力矩方向。"]],["以接觸點為軸，拉力的力矩讓線軸往拉的方向滾。"]]]],
["angmom","c7c6","角動量守恆",[
 ["A spinning skater pulls in her arms. Which is correct?","her angular speed increases and her rotational kinetic energy increases",[["her angular momentum increases","沒有外力矩，L 守恆。"],["her rotational kinetic energy stays the same","K = L²/(2I)，I 變小 K 變大。"],["her angular speed decreases","I 變小，ω 變大。"],["her moment of inertia increases","手收回 I 變小。"]],["L 守恆；K = L²/(2I) 增加，能量來自手臂作功。"]],
 ["A child jumps onto the edge of a rotating merry-go-round (radially). The angular speed of the merry-go-round","decreases",[["increases","I 變大。"],["stays the same","I 改變。"],["becomes zero","L 守恆。"],["doubles","I 變大。"]],["角動量守恆，I 變大 ⇒ ω 變小。"]],
 ["Angular momentum of a system is conserved when","the net external torque is zero",[["the net external force is zero","要看力矩。"],["kinetic energy is conserved","不必。"],["the system is not rotating","不必。"],["friction is absent","內部摩擦不影響。"]],[R`$d\vec L/dt=\vec\tau_{ext}$。`]]]],
["static","c7c7","靜力平衡",[
 ["The conditions for static equilibrium of a rigid body are","zero net force and zero net torque about any point",[["zero net force only","還要零淨力矩。"],["zero net torque only","還要零淨力。"],["zero velocity only","靜止還要不轉。"],["zero net torque about the center of mass only","合力為零時任一點都可。"]],[R`$\sum\vec F=0$，$\sum\vec\tau=0$。`]],
 ["A uniform beam is supported at its two ends and a person stands closer to the left support. Which support pushes up harder?","the left support",[["the right support","離人近的支點分擔較多。"],["both equally","人不在中央。"],["neither; the beam is weightless","梁有重量。"],["it depends on the beam's length only","看位置比例。"]],["對右端取力矩：左支點力臂相同，承擔較多。"]],
 ["A ladder leans against a frictionless wall on a rough floor. The friction force from the floor","points toward the wall",[["points away from the wall","牆推梯子向外，地板摩擦力指向牆。"],["is zero","需要平衡牆的正向力。"],["is vertical","摩擦力是水平的。"],["equals the weight of the ladder","等於牆的正向力。"]],["水平方向：f = N_wall，指向牆。"]]]],
["gyro","c7c6","陀螺儀進動",[
 [R`A gyroscope precesses about a vertical axis. If its spin angular speed is doubled, the precession angular speed`,"halves",[["doubles","Ω = τ/L。"],["stays the same","L 變大。"],["quadruples","Ω ∝ 1/L。"],["becomes zero","重力力矩仍在。"]],[R`$\Omega=\dfrac{Mgr}{I\omega}$。`]],
 ["The direction of the change of angular momentum of a precessing gyroscope is","the direction of the torque",[["the direction of the spin","dL/dt = τ。"],["vertically downward","沿力矩方向（水平）。"],["opposite to the torque","dL/dt = τ。"],["along the angular momentum","垂直於 L。"]],[R`$d\vec L=\vec\tau\,dt$。`]],
 ["A spinning top does not fall over immediately because","gravity's torque changes the direction of its angular momentum rather than tipping it",[["gravity does not act on it","重力仍在。"],["its angular momentum is zero","正在自轉。"],["friction holds it up","不是摩擦力。"],["its center of mass is below the pivot","質心在支點上方。"]],["力矩垂直於 L，使 L 水平轉動（進動）。"]]]],
["torque","c7c3","力矩",[
 ["A force is applied to a door. The torque about the hinges is greatest when the force is","perpendicular to the door at the edge far from the hinges",[["parallel to the door","平行時力矩為零。"],["applied at the hinges","力臂為零。"],["perpendicular to the door at the middle","力臂較短。"],["directed toward the hinges","力矩為零。"]],[R`$\tau=rF\sin\theta$。`]],
 ["The net torque on a rigid body is zero. Which must be true?","its angular acceleration is zero",[["its angular velocity is zero","可能在等角速轉。"],["it is not moving","可能在平移。"],["the net force is zero","不一定。"],["it has no angular momentum","可能在轉。"]],[R`$\tau=I\alpha$。`]],
 ["Which unit is correct for torque?",R`$\mathrm{N\cdot m}$`,[[R`$\mathrm{N/m}$`,"那是彈性常數。"],[R`$\mathrm{kg\cdot m/s}$`,"那是動量。"],[R`$\mathrm{kg\cdot m^2/s}$`,"那是角動量。"],[R`$\mathrm{N\cdot s}$`,"那是衝量。"]],["力矩 = 力 × 力臂。"]]]]
]);

Q("c8", [
["pend","c8c3","單擺",[
 ["The period of a simple pendulum (small amplitude) depends on","its length and g",[["its mass","T = 2π√(L/g)，與質量無關。"],["its amplitude","小角度時與振幅無關。"],["its mass and length","與質量無關。"],["only its length","也與 g 有關。"]],[R`$T=2\pi\sqrt{L/g}$。`]],
 ["A pendulum clock runs slow. To correct it you should","shorten the pendulum",[["lengthen the pendulum","擺長越長週期越長，更慢。"],["add mass to the bob","與質量無關。"],["increase the amplitude","大振幅週期反而略長。"],["remove mass from the bob","與質量無關。"]],["走得慢 ⇒ 週期太長 ⇒ 縮短擺長。"]],
 ["At the lowest point of a pendulum's swing,","the speed is maximum and the tension is greater than mg",[["the speed is zero","最低點速度最大。"],["the tension equals mg","需要向心力。"],["the acceleration is zero","有向心加速度。"],["the restoring force is maximum","回復力在最低點為零。"]],[R`$T=mg+mv^2/L$。`]]]],
["phys","c8c3","物理擺",[
 ["A uniform rod swings as a physical pendulum about one end. Compared with a simple pendulum of the same length, its period is","shorter",[["longer","等效長度是 2L/3。"],["the same","質量分布不同。"],["infinite","會擺動。"],["twice as long","等效長度較短。"]],[R`$T=2\pi\sqrt{2L/3g}$。`]],
 ["For a physical pendulum, the period depends on","its moment of inertia about the pivot and the distance from the pivot to the center of mass",[["only its mass","T = 2π√(I/mgd)。"],["only its length","還要看 I 和 d。"],["the amplitude only","小角度時無關。"],["nothing but g","要看形狀。"]],[R`$T=2\pi\sqrt{\dfrac{I}{mgd}}$。`]],
 ["If the pivot of a physical pendulum is moved to its center of mass, it","will not oscillate",[["oscillates faster","d = 0，沒有回復力矩。"],["oscillates slower","沒有回復力矩。"],["oscillates with the same period","沒有回復力矩。"],["becomes a simple pendulum","不會擺動。"]],["d = 0 時重力不產生力矩。"]]]],
["springs","c8c2","彈簧振盪",[
 ["The period of a mass–spring oscillator depends on","the mass and the spring constant",[["the amplitude","與振幅無關。"],["g","水平或鉛直都一樣。"],["only the mass","還有 k。"],["the length of the spring only","看 k。"]],[R`$T=2\pi\sqrt{m/k}$。`]],
 ["A spring is cut in half. The spring constant of each half is","twice the original",[["half the original","短彈簧比較硬。"],["the same","長度變了。"],["four times","k ∝ 1/L。"],["one quarter","k ∝ 1/L。"]],["k ∝ 1/長度。"]],
 ["The same mass oscillates on a vertical spring and on the same spring horizontally. Compared with the horizontal case, the vertical period is","the same",[["longer","重力只改變平衡位置。"],["shorter","週期只看 m 和 k。"],["zero","會振盪。"],["depends on g","與 g 無關。"]],["重力只移動平衡點。"]]]],
["float","c8c1","浮體與液柱振盪",[
 ["A floating block is pushed down slightly and released. The restoring force is provided by","the extra buoyant force",[["the block's weight","重量不變。"],["surface tension","主要是浮力。"],["air pressure","不是。"],["friction","不是。"]],["多浸入的體積產生額外浮力。"]],
 ["Liquid in a U-tube is displaced and oscillates. If the total length of the liquid column is increased, the period","increases",[["decreases","T = 2π√(L/2g)。"],["stays the same","與 L 有關。"],["becomes zero","不會。"],["depends on the liquid density","密度消去。"]],[R`$T=2\pi\sqrt{L/2g}$。`]],
 ["The period of vertical oscillation of a floating block of uniform cross-section depends on","the depth to which it is submerged",[["the density of the liquid alone","T = 2π√(d/g)。"],["its total height","看浸入深度。"],["its mass only","看浸入深度。"],["nothing; it is constant","與深度有關。"]],[R`$T=2\pi\sqrt{d/g}$，$d$ 為浸入深度。`]]]]
]);

Q("c9", [
["escape","c9c3","脫離速率",[
 ["The escape speed from a planet's surface does NOT depend on","the mass of the escaping object",[["the planet's mass","v = √(2GM/R)。"],["the planet's radius","v = √(2GM/R)。"],["G","v = √(2GM/R)。"],["the planet's density","密度和半徑決定 M。"]],[R`$v_e=\sqrt{2GM/R}$。`]],
 ["The escape speed from a circular orbit compared with the orbital speed there is","√2 times as large",[["2 times as large","v_e = √2 v。"],["the same","需要更多能量。"],["half","更大。"],["4 times as large","√2。"]],[R`$v_e=\sqrt{2GM/r}=\sqrt2v$。`]],
 ["An object launched at exactly the escape speed (ignoring air) has total mechanical energy","zero",[["positive","剛好為零。"],["negative","負的就跑不掉。"],["equal to its kinetic energy","還有位能。"],["equal to −GMm/R","那是位能。"]],["E = 0 剛好能到無窮遠。"]]]],
["orbit","c9c4","圓軌道衛星",[
 ["For a satellite in a circular orbit, which is correct?","its kinetic energy is half the magnitude of its potential energy",[["its total energy is positive","束縛軌道 E < 0。"],["a higher orbit has a higher speed","r 越大 v 越小。"],["its speed depends on its mass","與質量無關。"],["its kinetic energy equals its potential energy","K = −U/2。"]],[R`$K=\dfrac{GMm}{2r}$，$U=-\dfrac{GMm}{r}$。`]],
 ["A satellite moves to a higher circular orbit. Its","speed decreases and its total energy increases",[["speed increases","v = √(GM/r)。"],["total energy decreases","E = −GMm/(2r) 變大。"],["period decreases","T² ∝ r³。"],["kinetic energy increases","K 變小。"]],["高軌道：慢、週期長、總能量高。"]],
 ["A geosynchronous satellite has an orbital period of","24 hours",[["12 hours","與地球自轉同步。"],["1 hour","太快。"],["one month","那是月球。"],["one year","那是地球公轉。"]],["和地球自轉週期相同。"]]]]
]);

Q("c10", [
["bern","c10c3","伯努利原理",[
 ["Water flows through a horizontal pipe that narrows. In the narrow section,","the speed is higher and the pressure is lower",[["the speed and pressure are both higher","流速快的地方壓力小。"],["the speed is lower","連續方程：A 小 v 大。"],["the pressure is higher","伯努利：v 大 P 小。"],["the flow rate is higher","流量處處相同。"]],["Av = 常數；P + ½ρv² = 常數。"]],
 ["Bernoulli's equation is a statement of","conservation of energy for a fluid",[["conservation of mass","那是連續方程。"],["conservation of momentum","不是。"],["Pascal's principle","那是壓力傳遞。"],["Archimedes' principle","那是浮力。"]],["單位體積的能量守恆。"]],
 ["The continuity equation for an incompressible fluid states that","the volume flow rate is the same everywhere along a pipe",[["the pressure is the same everywhere","壓力會變。"],["the speed is the same everywhere","截面變了速度就變。"],["the mass of fluid increases downstream","質量守恆。"],["the fluid speeds up in wider sections","寬處較慢。"]],[R`$A_1v_1=A_2v_2$。`]]]],
["buoy","c10c2","浮力",[
 ["The buoyant force on a fully submerged object depends on","the volume of the object and the density of the fluid",[["the density of the object","浮力看排開的流體。"],["the depth","完全浸沒時與深度無關。"],["the weight of the object","不一定。"],["the shape of the container","無關。"]],[R`$F_B=\rho_fVg$。`]],
 ["An ice cube floats in a glass of water. When it melts, the water level","stays the same",[["rises","冰排開的水剛好等於它融化後的體積。"],["falls","不會。"],["rises then falls","不會。"],["depends on the temperature","水位不變。"]],["浮體排開的水重 = 冰重 = 融化後水重。"]],
 ["A boat carrying a stone floats in a pool. The stone is thrown into the pool and sinks. The water level","falls",[["rises","在船上時排開的水較多。"],["stays the same","石頭沉底時只排開自身體積。"],["first rises then stays","會下降。"],["depends on the boat's shape","一定下降。"]],["船上：排開 m/ρ_水；沉底：排開 m/ρ_石，較少。"]]]]
]);

Q("c11", [
["stand","c11c6","駐波",[
 ["In a standing wave on a string, the distance between adjacent nodes is","half a wavelength",[["one wavelength","相鄰節點相距 λ/2。"],["a quarter wavelength","那是節點到腹點。"],["two wavelengths","λ/2。"],["it depends on the amplitude","與振幅無關。"]],["相鄰節點 λ/2。"]],
 ["A pipe open at one end and closed at the other can produce","only odd harmonics",[["only even harmonics","閉口端必須是節點。"],["all harmonics","一端閉口只有奇次諧音。"],["no standing waves","可以。"],["only the fundamental","還有 3f₁、5f₁…。"]],[R`$f_n=nv/4L$，$n$ 為奇數。`]],
 ["The tension in a guitar string is increased. The fundamental frequency","increases",[["decreases","v = √(T/μ)。"],["stays the same","波速變了。"],["becomes zero","不會。"],["depends on the amplitude","與振幅無關。"]],[R`$f_1=\dfrac{1}{2L}\sqrt{T/\mu}$。`]]]],
["doppler","c11c4","都卜勒效應",[
 ["A sound source moves toward a stationary listener. Compared with the source at rest, the listener hears","a higher frequency, and the wavelength in air is shorter",[["a higher frequency, same wavelength","聲源移動時波長被壓縮。"],["a lower frequency","靠近時頻率變高。"],["the same frequency","有相對運動。"],["a higher frequency because the sound speed increases","聲速不變。"]],["聲源移動：前方波長變短。"]],
 ["A listener moves toward a stationary source. The wavelength of the sound in air","is unchanged, but the frequency heard is higher",[["becomes shorter","觀察者移動不改變空氣中的波長。"],["becomes longer","不變。"],["is unchanged and so is the frequency","頻率變高。"],["becomes zero","不變。"]],["觀察者移動：相對波速改變，波長不變。"]],
 ["The Doppler effect for sound depends on","the velocities of the source and listener relative to the air",[["only the relative velocity between source and listener","聲音要相對介質。"],["the amplitude of the sound","與振幅無關。"],["the loudness of the source","無關。"],["only the source's frequency","還要看速度。"]],["聲音的都卜勒效應不對稱。"]]]]
]);

Q("c12", [
["equip","c13c3","能量均分",[
 ["At room temperature, the internal energy of an ideal diatomic gas per molecule is","(5/2)kT",[["(3/2)kT","那是單原子。"],["(7/2)kT","室溫下振動未激發。"],["kT","5 個自由度。"],["3kT","那是固體。"]],["3 平移 + 2 轉動 = 5 個自由度。"]],
 ["Equal numbers of moles of helium and nitrogen are at the same temperature. Which is correct?","their average translational kinetic energies per molecule are equal",[["helium has more internal energy","氮多了轉動自由度。"],["their rms speeds are equal","質量不同。"],["nitrogen molecules move faster","氮較重，較慢。"],["their internal energies are equal","自由度不同。"]],["平均平移動能 = 3kT/2，只和溫度有關。"]],
 ["The molar heat capacity at constant volume of a monatomic ideal gas is","(3/2)R",[["(5/2)R","那是雙原子。"],["R","3/2 R。"],["3R","那是固體。"],["(7/2)R","那是雙原子的 C_P。"]],[R`$C_V=\tfrac32R$。`]]]],
["vrms","c13c2","方均根速率",[
 ["If the absolute temperature of an ideal gas is quadrupled, the rms speed of its molecules","doubles",[["quadruples","v ∝ √T。"],["stays the same","與 T 有關。"],["halves","變大。"],["increases 16 times","√4 = 2。"]],[R`$v_{rms}=\sqrt{3RT/M}$。`]],
 ["For a gas, rank v_rms, v_avg, and v_most probable from greatest to least.","v_rms > v_avg > v_p",[["v_p > v_avg > v_rms","√3 > √(8/π) > √2。"],["v_avg > v_rms > v_p","√3 最大。"],["all are equal","分布不對稱。"],["v_rms > v_p > v_avg","√(8/π) ≈ 1.60 > √2。"]],[R`$\sqrt3:\sqrt{8/\pi}:\sqrt2$。`]],
 ["At the same temperature, which gas has the highest rms speed?","hydrogen",[["oxygen","質量越小越快。"],["nitrogen","質量越小越快。"],["carbon dioxide","最重。"],["all equal","質量不同。"]],["v ∝ 1/√M。"]]]],
["heat","c12c2","比熱與潛熱",[
 ["While ice melts at 0°C,","heat is absorbed but the temperature stays constant",[["the temperature rises","相變時溫度不變。"],["no heat is absorbed","需要熔化熱。"],["the internal energy stays the same","吸熱，內能增加。"],["heat is released","熔化吸熱。"]],["吸收的熱用來改變分子排列。"]],
 ["Equal masses of water and iron absorb the same heat. Which has the larger temperature rise?","iron",[["water","水的比熱較大。"],["equal","比熱不同。"],["depends on initial temperature","ΔT = Q/(mc)。"],["neither changes","會升溫。"]],["ΔT = Q/(mc)，鐵的 c 較小。"]],
 ["Steam at 100°C causes worse burns than water at 100°C mainly because","steam releases latent heat when it condenses",[["steam is hotter","同為 100°C。"],["steam has a higher specific heat","主要是凝結熱。"],["water conducts heat poorly","主要是潛熱。"],["steam moves faster","不是主因。"]],["凝結放出大量汽化熱。"]]]],
["cond","c12c3","熱傳導",[
 ["The rate of heat conduction through a slab is","proportional to its area and temperature difference, inversely proportional to its thickness",[["proportional to its thickness","越厚越慢。"],["independent of the material","看 k。"],["proportional to the square of the temperature difference","與 ΔT 成正比。"],["independent of the area","與 A 成正比。"]],[R`$H=kA\dfrac{\Delta T}{L}$。`]],
 ["Two slabs of different materials are placed in series between two reservoirs. In the steady state,","the heat current through each slab is the same",[["the temperature drop across each slab is the same","熱阻不同，溫降不同。"],["the slab with larger k has the larger temperature drop","k 大溫降小。"],["no heat flows","有溫差就有熱流。"],["the heat current is larger in the better conductor","串聯熱流相同。"]],["串聯：熱流相同，溫降與熱阻成正比。"]],
 ["Metal feels colder than wood at the same room temperature because","metal conducts heat away from your hand faster",[["metal is colder","溫度相同。"],["wood has a lower specific heat","主要是導熱係數。"],["metal radiates more heat","主要是傳導。"],["wood is a better conductor","木頭是熱的不良導體。"]],["感覺取決於熱流速率。"]]]]
]);

Q("c13", [
["proc","c13c6","四種過程",[
 ["For an ideal gas in an isothermal process,","ΔU = 0, so the heat absorbed equals the work done by the gas",[["Q = 0","那是絕熱。"],["W = 0","那是定容。"],["the pressure is constant","那是定壓。"],["the temperature changes","等溫。"]],["理想氣體 U 只和 T 有關。"]],
 ["An ideal gas expands from the same initial state to the same final volume, once isothermally and once adiabatically. Which is correct?","the gas does more work in the isothermal expansion",[["the gas does more work in the adiabatic expansion","絕熱曲線較陡，面積較小。"],["the final pressure is the same","絕熱的末壓較低。"],["the final temperature is the same","絕熱降溫。"],["no work is done in either","都有膨脹功。"]],["等溫曲線在絕熱曲線上方，面積較大。"]],
 ["In which process is the work done by an ideal gas zero?","isochoric",[["isobaric","W = PΔV ≠ 0。"],["isothermal","有體積變化。"],["adiabatic","有體積變化。"],["free expansion is the only one","定容也是零。"]],["體積不變，W = 0。"]]]],
["cycle","c13c4","循環過程",[
 ["For an ideal gas taken through a complete cycle,","ΔU = 0 and the net heat absorbed equals the net work done",[["the net work is always zero","包圍面積才是淨功。"],["the net heat is zero","Q = W。"],["ΔU is positive","回到原狀態。"],["the temperature never changes","中途會變。"]],["循環：ΔU = 0，Q_net = W_net。"]],
 ["On a p–V diagram, a clockwise cycle means the gas","does positive net work on its surroundings",[["has work done on it","逆時針才是。"],["does zero net work","面積不為零。"],["loses internal energy","ΔU = 0。"],["absorbs no heat","Q = W > 0。"]],["順時針：熱機。"]],
 ["The net work done in a cycle is represented on a p–V diagram by","the area enclosed by the cycle",[["the area under the upper curve","要減掉下方曲線下的面積。"],["the slope of the curves","功是面積。"],["the highest pressure times the largest volume","不是。"],["zero always","不是。"]],["W = ∮p dV。"]]]],
]);

Q("c14", [
["carnot","c14c3","卡諾機",[
 ["The efficiency of a Carnot engine can be increased by","lowering the temperature of the cold reservoir",[["raising the temperature of the cold reservoir","e = 1 − T_C/T_H。"],["using a different working substance","與工作物質無關。"],["running it faster","卡諾機是可逆的理想機。"],["lowering the hot reservoir temperature","效率降低。"]],[R`$e=1-T_C/T_H$。`]],
 ["Which statement about the Carnot cycle is correct?","it consists of two isothermal and two adiabatic processes",[["it consists of two isobaric and two isochoric processes","那是矩形循環。"],["its efficiency depends on the working substance","只看溫度。"],["its efficiency can reach 100%","需要 T_C = 0。"],["it is irreversible","是可逆循環。"]],["兩等溫 + 兩絕熱。"]],
 ["The coefficient of performance of a Carnot refrigerator increases when","the two reservoir temperatures are closer together",[["the temperature difference is larger","K = T_C/(T_H − T_C)。"],["the hot reservoir is hotter","溫差變大。"],["the working substance changes","無關。"],["it is never larger than 1","可以大於 1。"]],[R`$K=\dfrac{T_C}{T_H-T_C}$。`]]]],
["engine","c14c1","熱機效率",[
 ["A heat engine absorbs Q_H, does work W, and discards Q_C per cycle. Its efficiency is","W/Q_H",[["W/Q_C","分母是吸收的熱。"],["Q_C/Q_H","那是 1 − e。"],["Q_H/W","倒過來了。"],["(Q_H + Q_C)/W","不是。"]],["e = W/Q_H = 1 − Q_C/Q_H。"]],
 ["Why can no heat engine have 100% efficiency?","the second law requires some heat to be discarded to a cold reservoir",[["the first law forbids it","第一定律允許 W = Q_H。"],["friction can never be removed","即使無摩擦也不行。"],["engines are always too slow","與速度無關。"],["heat always flows from cold to hot","剛好相反。"]],["凱文—普朗克敘述。"]],
 ["Two engines operate between the same reservoirs: one reversible and one irreversible. Which is correct?","the reversible engine has the higher efficiency",[["the irreversible engine has the higher efficiency","卡諾定理。"],["they have equal efficiency","不可逆的較低。"],["the irreversible engine can exceed the Carnot efficiency","不可能。"],["efficiency depends only on speed","看可逆性。"]],["卡諾定理。"]]]],
["entropy","c14c4","熵",[
 ["The entropy of an isolated system","never decreases",[["always stays the same","不可逆時增加。"],["always decreases","不可能。"],["can decrease if it is cooled","孤立系統不能被冷卻。"],["is always zero","不是。"]],["熵增原理。"]],
 ["In a reversible adiabatic process, the entropy of the system","stays constant",[["increases","可逆 + Q = 0 ⇒ ΔS = 0。"],["decreases","ΔS = 0。"],["becomes zero","不變。"],["doubles","不變。"]],["dS = dQ_rev/T = 0。"]],
 ["Entropy is a state function. This means","the entropy change depends only on the initial and final states",[["entropy is always conserved","不可逆時增加。"],["entropy change depends on the path","與路徑無關。"],["entropy is zero at room temperature","不是。"],["it can only be computed for reversible processes","可以用可逆路徑代算。"]],["可用任意可逆路徑計算。"]]]],
["micro","c14c6","微觀狀態與熵",[
 ["Boltzmann's entropy formula is",R`$S=k_B\ln W$`,[[R`$S=k_BW$`,"要取對數。"],[R`$S=W/k_B$`,"不是。"],[R`$S=k_B\log_{10}W$`,"是自然對數。"],[R`$S=k_BTW$`,"沒有 T。"]],["W 是微觀狀態數。"]],
 ["Four coins are tossed. Which macrostate has the most microstates?","two heads and two tails",[["four heads","只有 1 種。"],["three heads and one tail","4 種。"],["one head and three tails","4 種。"],["all macrostates are equally likely","2H2T 有 6 種。"]],[R`$\binom42=6$ 最多。`]],
 ["When the number of microstates of a system doubles, its entropy","increases by k_B ln 2",[["doubles","S ∝ ln W。"],["increases by 2k_B","ΔS = k ln 2。"],["halves","增加。"],["stays the same","增加。"]],[R`$\Delta S=k_B\ln2$。`]]]]
]);
})();
