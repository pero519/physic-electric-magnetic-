/* 筆記本（科目）清單。新增章節時：章節檔寫 sub:"科目id"，並確認章節 id 在 plan 裡。 */
BANK.subject({ id: "em", name: "電磁學", c: "#ffd21f", cd: "#3a3208", cover: String.raw`\oint\vec E\cdot d\vec A=\dfrac{Q_{nec}}{\varepsilon_0}`,
  plan: [["c15", "Ch15 電場與電位"], ["c16", "Ch16 直流電路"], ["c17", "Ch17 電容與介電質"], ["c18", "Ch18 磁場"], ["c19", "Ch19 電磁感應"], ["c20", "Ch20 交流電路"]] });
BANK.subject({ id: "mp", name: "近代物理", c: "#5fd3c4", cd: "#0d3a35", cover: String.raw`E=hf=\dfrac{hc}{\lambda}`,
  plan: [["c24", "Ch24 近代物理簡介"]] });
BANK.subject({ id: "rb", name: "剛體動力學", c: "#ff8a65", cd: "#4a1f12", cover: String.raw`\Sigma\tau=I\alpha`,
  plan: [["c7", "Ch7 剛體動力學"]] });
BANK.subject({ id: "th", name: "熱力學", c: "#ff7a7a", cd: "#4a1616", cover: String.raw`\Delta U=Q-W`,
  plan: [["c12", "Ch12 溫度與熱量"], ["c13", "Ch13 熱力學第一定律"], ["c14", "Ch14 熵與熱力學第二定律"]] });
BANK.subject({ id: "me", name: "力學", c: "#8fd14f", cd: "#1f3a0c", cover: String.raw`\Sigma\vec F=m\vec a`,
  plan: [["c4", "Ch4 牛頓運動定律"], ["c5", "Ch5 功與能"], ["c6", "Ch6 衝量與動量"]] });
BANK.subject({ id: "og", name: "振盪、重力學、流體力學", c: "#6fa8ff", cd: "#13284a", cover: String.raw`\omega=\sqrt{\dfrac km}`,
  plan: [["c8", "Ch8 振盪"], ["c9", "Ch9 重力"], ["c10", "Ch10 流體力學"]] });
BANK.subject({ id: "wo", name: "波動光學", c: "#c58cff", cd: "#2e1a4a", cover: String.raw`d\sin\theta=m\lambda`,
  plan: [["c11", "Ch11 波動"], ["c21", "Ch21 電磁波與物質之磁性"], ["c22", "Ch22 幾何光學"], ["c23", "Ch23 波動光學"]] });
