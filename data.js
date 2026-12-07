/* ==========================================================================
   AeroNav Study System — Course Data (AV 7001 / Beihang-ENAC)
   Trilingual Lexicon, 10 Master Formulas (LaTeX), 12 Exam Traps & Quiz
   ========================================================================== */

window.AERONAV_DATA = {
  tenFormulas: [
    {
      id: 1,
      lec: 'S2',
      expr: '1\\,\\text{NM} \\approx 1\'\\text{ lat.}',
      fr: "1 minute d'arc de latitude sur un méridien = \\(1\\,852\\text{ m}\\) (sur parallèle : \\(\\times \\cos\\varphi\\))",
      zh: "子午线上 \\(1'\\) 纬度弧长 = 1 海里 = \\(1.852\\text{ km}\\)（纬线上须乘 \\(\\cos\\varphi\\)）"
    },
    {
      id: 2,
      lec: 'S2–S4',
      expr: 'R_m = R_v - D_m \\quad|\\quad C_m = R_m - X \\quad|\\quad C_c = C_m - d',
      fr: "Chaîne Carte \\(\\rightarrow\\) Cockpit (\\(D_m\\) Est \\(+\\), Ouest \\(-\\) ; \\(X\\) droite \\(+\\), gauche \\(-\\))",
      zh: "航图到驾驶舱换算链（东正西负；右偏正、左偏负；西偏/左偏注意负负得正）"
    },
    {
      id: 3,
      lec: 'S3',
      expr: '\\text{Relèvement} = \\text{Cap} + \\text{Gisement} \\pmod{360^\\circ}',
      fr: "Changement de repère body frame \\(\\rightarrow\\) NED ; \\(\\text{Radiale} = \\text{Relèvement} \\pm 180^\\circ\\)",
      zh: "方位 = 航向 + 相对方位（模 \\(360^\\circ\\)）；VOR 径向线 = 方位 \\(\\pm 180^\\circ\\)"
    },
    {
      id: 4,
      lec: 'S4',
      expr: 'F_b = \\frac{60}{V_p}',
      fr: "Facteur de base sans vent (en \\(\\text{min/NM}\\)) ; \\(T_{sv} = F_b \\times D\\)",
      zh: "无风基础系数（分钟/海里）；无风飞行时间 \\(T_{sv} = F_b \\times D\\)"
    },
    {
      id: 5,
      lec: 'S4',
      expr: 'X_m = F_b \\times V_w',
      fr: "Dérive maximale (en degrés) pour un vent traversier à \\(90^\\circ\\)",
      zh: "最大偏流角（度），对应 \\(90^\\circ\\) 正侧风时的偏流"
    },
    {
      id: 6,
      lec: 'S4',
      expr: 'X = X_m \\sin\\alpha = V_t \\times F_b',
      fr: "Angle de dérive ; formule exacte : \\(\\sin(\\text{WCA}) = V_t / V_p\\)",
      zh: "偏流角估算式（精确式为 \\(\\sin(\\text{WCA}) = V_t / V_p\\)）"
    },
    {
      id: 7,
      lec: 'S4',
      expr: 'V_s = V_p \\pm V_{\\text{eff}}',
      fr: "Vitesse sol : \\(+\\) vent arrière (accélère), \\(-\\) vent de face (freine) ; \\(V_{\\text{eff}} = V_w\\cos\\alpha\\)",
      zh: "地速 = 真空速 \\(\\pm\\) 有效风（顺风加、顶风减）"
    },
    {
      id: 8,
      lec: 'S5',
      expr: 'T_{av} = F_{bav} \\times D',
      fr: "Temps de vol avec vent (Tech. 1 : \\(F_{bav} = 60/V_s\\) ; Tech. 2 : \\(T_{sv} \\pm T_{sv} \\cdot t_c\\))",
      zh: "含风飞行时间（技术 1 严谨；技术 2 查 \\(t_c\\) 修正表交叉验证）"
    },
    {
      id: 9,
      lec: 'S6',
      expr: '1\\,\\text{hPa} \\approx 28\\,\\text{ft (près du sol)}',
      fr: "ISA : \\(15^\\circ\\text{C}\\), \\(1013.25\\,\\text{hPa}\\), \\(-2^\\circ\\text{C}/1\\,000\\,\\text{ft}\\) ; erreur froid \\(\\approx 4\\,\\text{ft}/^\\circ\\text{C}/1\\,000\\,\\text{ft}\\)",
      zh: "近地面气压梯度（高空不可直接套）；冷天误差约 \\(4\\,\\text{ft}/^\\circ\\text{C}/1\\,000\\,\\text{ft}\\)"
    },
    {
      id: 10,
      lec: 'S6',
      expr: 't = \\frac{\\Delta h}{V_z} \\quad|\\quad 3^\\circ \\approx 300\\,\\text{ft/NM}',
      fr: "Règle des \\(3^\\circ\\) : \\(\\text{TOD (NM)} = \\Delta h / 300\\) ; \\(V_z\\text{ (ft/min)} \\approx 5 \\times GS\\text{ (kt)}\\)",
      zh: "升降时间与 \\(3^\\circ\\) 下降规则（一式两用：定下降顶点 TOD、定下降率 \\(V_z\\)）"
    }
  ],

  airspaceClasses: {
    A: {
      name: "Classe A",
      color: "#C81E4B",
      limits: "FL 180 et au-dessus (haute altitude / longue distance)",
      limitsZh: "FL 180 及以上（高空远程巡航空域）",
      rules: "Opérations IFR uniquement. Clairance ATC et communication radio bidirectionnelle requises.",
      rulesZh: "仅允许 IFR 仪表飞行；必须获得 ATC 放行许可并保持双向无线电通信。"
    },
    B: {
      name: "Classe B",
      color: "#1F5FA8",
      limits: "De la surface à 10 000 ft MSL (grands aéroports, forme « gâteau de mariage inversé »)",
      limitsZh: "地面至 10 000 ft MSL（最繁忙的大型枢纽机场周围，倒置婚礼蛋糕结构）",
      rules: "Clairance ATC, radio bidirectionnelle et transpondeur Mode C requis (IFR et VFR séparés).",
      rulesZh: "必须 ATC 许可、双向无线电及 C 模式应答机（所有航空器均提供间隔）。"
    },
    C: {
      name: "Classe C",
      color: "#6D4AFF",
      limits: "De la surface à 4 000 ft AGL (aéroports à fort trafic IFR)",
      limitsZh: "地面至 4 000 ft AGL（IFR 交通繁忙的中大型机场周围）",
      rules: "Clairance ATC, radio bidirectionnelle et transpondeur Mode C requis.",
      rulesZh: "需要双向无线电与 C 模式应答机；IFR 与 IFR/VFR 之间提供管制间隔。"
    },
    D: {
      name: "Classe D",
      color: "#0F766E",
      limits: "De la surface à 2 500 ft AGL (aéroports à trafic modéré, CTR/TMA)",
      limitsZh: "地面至 2 500 ft AGL（中等繁忙机场，如常见 CTR/TMA）",
      rules: "Communication radio bidirectionnelle requise ; clairance ATC requise pour l'IFR (en France, VFR en D sous clairance).",
      rulesZh: "要求双向无线电通信；IFR 需 ATC 许可，提供 IFR 间间隔与交通情报。"
    },
    E: {
      name: "Classe E",
      color: "#2563EB",
      limits: "Espace contrôlé qui n'est ni A, B, C ni D (jusqu'à, sans inclure, la classe A)",
      limitsZh: "不属于 A/B/C/D 的管制空域（向上延伸至 A 类下界但不含 A 类）",
      rules: "Clairance ATC requise pour l'IFR ; VFR autorisé sans clairance (radio recommandée/requise selon cas).",
      rulesZh: "IFR 必须获 ATC 许可并受管制；VFR 无需放行即可进入。"
    },
    F: {
      name: "Classe F",
      color: "#B8892B",
      limits: "Espace aérien d'advisory (conseil)",
      limitsZh: "咨询空域（Advisory Airspace）",
      rules: "L'ATC fournit un service d'information de vol ; pas de séparation IFR/VFR fournie ; radio bidirectionnelle requise.",
      rulesZh: "ATC 提供飞行情报与咨询服务，不提供强制管制间隔，要求双向通信。"
    },
    G: {
      name: "Classe G",
      color: "#1B7A5A",
      limits: "Espace aérien non contrôlé (de la surface jusqu'à la classe E)",
      limitsZh: "非管制空域（地面向上至管制空域下界）",
      rules: "Pas de clairance ATC requise ; communication radio non requise (mais recommandée).",
      rulesZh: "无需 ATC 放行许可，通信非强制但强烈建议守听。"
    }
  },

  glossary: [
    { lec: 'S1', fr: 'Cap (Cv / Cm / Cc)', en: 'Heading (HDG)', zh: '航向', defFr: "Direction vers laquelle le nez de l'avion est orienté (mesurée depuis le Nord).", defZh: '飞机纵轴（机头）在水平面上的指向，以北为基准顺时针量取。' },
    { lec: 'S1', fr: 'Route (Rv / Rm)', en: 'Track (TRK)', zh: '航迹', defFr: "Trajectoire réelle suivie par l'aéronef au-dessus du sol.", defZh: '飞机相对地面的实际对地运动轨迹方向。' },
    { lec: 'S1', fr: 'Vitesse Vraie / Propre (Vp / TAS)', en: 'True Airspeed (TAS)', zh: '真空速', defFr: "Vitesse réelle de l'aéronef par rapport à la masse d'air non perturbée.", defZh: '飞机相对周围未扰动空气介质的实际速度。' },
    { lec: 'S1', fr: 'Vitesse Sol (Vs / GS)', en: 'Ground Speed (GS)', zh: '地速', defFr: "Vitesse de l'aéronef par rapport au sol (\\(\\vec{V}_{GS} = \\vec{V}_{TAS} + \\vec{V}_{wind}\\)).", defZh: '飞机相对地面的实际运动速度（真空速与风矢量的矢量和）。' },
    { lec: 'S1', fr: 'Dérive (X)', en: 'Drift Angle', zh: '偏流角', defFr: "Angle entre le cap et la route (positive à droite, négative à gauche).", defZh: '侧风引起的航向与航迹夹角；右偏为正(+)，左偏为负(−)。' },
    { lec: 'S1', fr: 'Angle de Correction de Cap (WCA)', en: 'Wind Correction Angle', zh: '风偏修正角', defFr: "Angle dont le pilote oriente le nez dans le vent pour maintenir la route (\\(\\text{WCA} = -X\\)).", defZh: '为抵消侧风偏流，机头主动偏向来风方向的角度（与偏流方向相反）。' },
    { lec: 'S1', fr: 'LNAV / VNAV', en: 'Lateral / Vertical Navigation', zh: '水平/垂直导航', defFr: "Découplage de la trajectoire 3D : LNAV \\((X,Y)\\) sur le ND, VNAV \\((Z,t)\\) sur le PFD.", defZh: '三维轨迹解耦：LNAV 管水平航路（ND），VNAV 管垂直剖面（PFD）。' },
    { lec: 'S1', fr: 'Mille Nautique (NM)', en: 'Nautical Mile', zh: '海里', defFr: "\\(1'\\) d'arc de méridien \\(= 1\\,852\\,\\text{m} = 6\\,076.1\\,\\text{ft}\\) (uniquement sur un méridien !).", defZh: '地球子午线上 1′ 纬度弧长 = 1.852 km，只能在经线上量取。' },
    { lec: 'S1', fr: 'Nœud (kt)', en: 'Knot', zh: '节', defFr: "\\(1\\,\\text{kt} = 1\\,\\text{NM/h} \\approx 1.852\\,\\text{km/h}\\) (\\(120\\,\\text{kt} = 2\\,\\text{NM/min}\\)).", defZh: '航空速度单位，1 节 = 1 海里/小时，极大便利推算导航心算。' },
    { lec: 'S2', fr: 'Géoïde', en: 'Geoid', zh: '大地水准面', defFr: "Surface équipotentielle du niveau moyen de la mer ; physiquement réelle mais irrégulière.", defZh: '考虑重力异常的「平均海平面」等势面，真实但不规则、无法简单公式化。' },
    { lec: 'S2', fr: 'Ellipsoïde / WGS-84', en: 'Ellipsoid / WGS-84', zh: '椭球体 / WGS-84', defFr: "Best fit mathématique du géoïde (\\(a = 6\\,378\\,137\\,\\text{m}\\), \\(f = \\frac{1}{298.257223563}\\)) ; langue commune du GNSS.", defZh: '以部分物理真实性换取数学可计算性的全球统一基准，GPS/FMS 共同语言。' },
    { lec: 'S2', fr: 'Déclinaison magnétique (Dm / VAR)', en: 'Magnetic Variation', zh: '磁偏角', defFr: "Angle entre Nord Vrai (\\(N_v\\)) et Nord Magnétique (\\(N_m\\)) ; Est (\\(+\\)), Ouest (\\(-\\)).", defZh: '真北与磁北的夹角；东偏为正(+)，西偏为负(−)，须从航图等偏线读当地值。' },
    { lec: 'S2', fr: 'Déviation compas (d / DEV)', en: 'Compass Deviation', zh: '罗偏角 / 罗差', defFr: "Angle entre \\(N_m\\) et \\(N_c\\) dû aux perturbations magnétiques de l'avion.", defZh: '磁北与罗北的夹角，由飞机金属结构、发动机与航电干扰引起，因机因航向而异。' },
    { lec: 'S2', fr: 'Ligne isogone / agone', en: 'Isogonic / Agonic line', zh: '磁等偏线 / 无偏线', defFr: "Courbe d'égale déclinaison magnétique ; ligne agone = déclinaison \\(0^\\circ\\).", defZh: '磁偏角相同点的连线；零磁偏线称为无偏线。' },
    { lec: 'S2', fr: 'Grand cercle / Petit cercle', en: 'Great / Small Circle', zh: '大圆 / 小圆', defFr: "Grand cercle : plan passe par le centre de la Terre (plus court chemin) ; Petit cercle : parallèles hors équateur.", defZh: '大圆平面过地心，为球面最短路径（赤道及所有经线）；除赤道外纬线皆为小圆。' },
    { lec: 'S2', fr: 'UTC (Temps Universel Coordonné)', en: 'Coordinated Universal Time', zh: '协调世界时', defFr: "Point d'ancrage temporel unique de l'aviation mondiale (\\(15^\\circ\\) de longitude \\(= 1\\,\\text{h}\\)).", defZh: '全球航空唯一时间锚点，飞行计划/管制/气象报文统一使用。' },
    { lec: 'S3', fr: 'Relèvement (QDM / QTE)', en: 'Bearing', zh: '方位角', defFr: "Angle mesuré depuis le Nord jusqu'à la station (vrai ou magnétique ; TO).", defZh: '从北方向顺时针量至导航台的角度（向台方向 TO）。' },
    { lec: 'S3', fr: 'Gisement (Gt)', en: 'Relative Bearing (RB)', zh: '相对方位 / 侧角', defFr: "Angle nez de l'avion \\(\\rightarrow\\) station, lu directement sur l'ADF (repère avion / body frame).", defZh: '从机头顺时针量至导航台的角度，ADF 仪表直接读数（机体系）。' },
    { lec: 'S3', fr: 'Radiale VOR (QDR)', en: 'VOR Radial', zh: 'VOR 径向线', defFr: "Direction magnétique DEPUIS la station VOR vers l'avion (\\(\\text{FROM} = \\text{Relèvement} \\pm 180^\\circ\\)).", defZh: '以磁北为基准、自 VOR 台向外发射的射线方向（背台 FROM = 方位 ± 180°）。' },
    { lec: 'S3', fr: 'ADF / NDB', en: 'Automatic Direction Finder / NDB', zh: '自动定向仪 / 无方向信标', defFr: "Balise MF (\\(190\\text{–}535\\,\\text{kHz}\\)) + récepteur ADF donnant le gisement ; sensible aux orages et effet de nuit (\\(\\sim 5^\\circ\\)).", defZh: '中波无方向信标与机载自动定向仪；易受雷电、夜间效应干扰，精度约 5°。' },
    { lec: 'S4', fr: 'Orthodromie vs Loxodromie', en: 'Great Circle vs Rhumb Line', zh: '大圆航线 vs 等角航线', defFr: "Orthodromie = plus court chemin (cap variable) ; Loxodromie = cap constant (plus longue).", defZh: '大圆航线最短但航向不断变化；等角航线与经线夹角恒定但更长。' },
    { lec: 'S4', fr: "Navigation à l'estime (DR)", en: 'Dead Reckoning', zh: '航位推算 / 推测领航', defFr: "Navigation au cap et à la montre sans référence extérieure ; cercle d'incertitude \\(R = V_p/10\\) par heure.", defZh: '无外部信号时按航向+计时的推算领航；每小时不确定圈半径 = Vp/10。' },
    { lec: 'S4', fr: 'Facteur de base (Fb / Fbav)', en: 'Base Factor', zh: '基础时间系数', defFr: "Temps en minutes pour parcourir \\(1\\,\\text{NM}\\) : \\(F_b = \\frac{60}{V_p}\\) (sans vent), \\(F_{bav} = \\frac{60}{V_s}\\) (avec vent).", defZh: '每飞行 1 海里所需分钟数，用于快速口算飞行时间与最大偏流。' },
    { lec: 'S5', fr: 'Projection conforme', en: 'Conformal Projection', zh: '等角投影', defFr: "Conserve localement les angles (rapporteur fiable), pas les distances (Mercator, Lambert, Stéréographique).", defZh: '局部保角不保距：量角可信，量距必须回到经线纬度分度尺。' },
    { lec: 'S5', fr: 'DME (Distance oblique)', en: 'DME (Slant Range)', zh: '测距机（斜距）', defFr: "Mesure UHF (\\(962\\text{–}1213\\,\\text{MHz}\\)) de la distance oblique avion–station, supérieure à la distance horizontale.", defZh: '测得飞机到台站的空间斜距而非水平距离；高高度近距离时差异最显著。' },
    { lec: 'S5', fr: 'SID / STAR', en: 'Standard Instrument Departure / Arrival', zh: '标准仪表离场 / 进场', defFr: "Procédures publiées reliant la piste au réseau en-route (SID) et l'en-route à l'approche (STAR).", defZh: '跑道→航路（SID）与航路→进近（STAR）的标准化公布程序。' },
    { lec: 'S5', fr: 'Approche 2D vs 3D', en: '2D vs 3D Approach', zh: '二维 vs 三维进近', defFr: "2D = guidage latéral seul (VOR/NDB, MDA) ; 3D = guidage latéral + vertical (ILS/APV, DA).", defZh: '指引导维度而非精度等级：2D 仅横向引导，3D 同时具备横向与垂直引导。' },
    { lec: 'S6', fr: 'Hauteur (AGL) / Altitude (AMSL) / FL', en: 'Height / Altitude / Flight Level', zh: '真高 / 海拔 / 飞行高度层', defFr: "Trois lectures, deux instruments : radio-altimètre (AGL), baro-altimètre au QNH (AMSL) ou STD (FL).", defZh: '同一位置三种读数仅用两种仪表：无线电高度表测 AGL，气压高度表换基准测 AMSL/FL。' },
    { lec: 'S6', fr: 'ISA (Atmosphère Standard)', en: 'International Standard Atmosphere', zh: '国际标准大气', defFr: "\\(15^\\circ\\text{C}\\), \\(1013.25\\,\\text{hPa}\\) au niveau de la mer, \\(-2^\\circ\\text{C}/1\\,000\\,\\text{ft}\\), tropopause \\(36\\,089\\,\\text{ft}\\) (\\(-56.5^\\circ\\text{C}\\)).", defZh: '气压高度表换算的参考大气模型；近地面 1 hPa ≈ 28 ft。' },
    { lec: 'S6', fr: 'QNH / QFE / STD', en: 'QNH / QFE / Standard Setting', zh: '修正海压 / 场压 / 标准气压', defFr: "QNH \\(\\rightarrow\\) altitude (élévation au sol) ; QFE \\(\\rightarrow 0\\,\\text{ft}\\) au terrain ; STD \\(1013.25\\) \\(\\rightarrow\\) niveau de vol.", defZh: 'QNH 地面读机场标高；QFE 地面读 0；STD 1013.25 hPa 保证高空垂直间隔统一。' },
    { lec: 'S6', fr: 'TA / Couche / TL', en: 'Transition Altitude / Layer / Level', zh: '过渡高度 / 过渡层 / 过渡高度层', defFr: "Montée : \\(\\text{QNH}\\rightarrow\\text{STD}\\) à la TA ; Descente : \\(\\text{STD}\\rightarrow\\text{QNH}\\) au TL ; couche \\(\\ge 1\\,000\\,\\text{ft}\\).", defZh: '爬升过 TA 切 STD，下降过 TL 切回 QNH；两者之间过渡层厚度不少于 1 000 ft。' },
    { lec: 'S6', fr: 'Erreur de température', en: 'Cold Temperature Error', zh: '低温高度误差', defFr: "Par temps froid, l'altimètre surestime (\\(\\approx 4\\,\\text{ft}/^\\circ\\text{C}/1\\,000\\,\\text{ft}\\)) : « From hot to cold, look out below ».", defZh: '冷空气密度大导致气压面被压低：高度表读数偏高、飞机实际更低，易发进近撞地。' },
    { lec: 'S6', fr: 'TOD & Règle des 3°', en: 'Top of Descent & 3° Rule', zh: '下降顶点与 3° 规则', defFr: "\\(3^\\circ \\approx 300\\,\\text{ft/NM} \\approx 5\\% \\Rightarrow \\text{TOD (NM)} = \\frac{\\Delta h}{300}\\) et \\(V_z\\text{ (ft/min)} \\approx 5 \\times GS\\text{ (kt)}\\).", defZh: '同一 3° 轨迹角规则的两个核心工程用法：算下降起始距离与匹配下降率。' }
  ],

  examTraps: [
    {
      lec: 'S2–S5',
      titleFr: "Piège 1 · Signe de \\(D_m\\) Ouest",
      titleZh: "陷阱 1 · 西磁偏角符号",
      wrong: "\\(D_m = 5^\\circ\\text{W} \\Rightarrow R_m = 090^\\circ - 5^\\circ = 085^\\circ\\)",
      right: "\\(D_m\\) Ouest est NÉGATIF (\\(-5^\\circ\\)) \\(\\Rightarrow R_m = 090^\\circ - (-5^\\circ) = 095^\\circ\\) (« moins par moins fait plus »)",
      zh: "口诀：真→磁「东减西加」，磁→真「东加西减」。西偏为负，代入 \\(R_m = R_v - D_m\\) 必然负负得正！"
    },
    {
      lec: 'S4–S6',
      titleFr: "Piège 2 · Signe de la dérive gauche (\\(X < 0\\))",
      titleZh: "陷阱 2 · 左偏流角符号",
      wrong: "Vent de droite \\(\\rightarrow\\) dérive gauche \\(10^\\circ\\) \\(\\Rightarrow C_m = 095^\\circ - 10^\\circ = 085^\\circ\\)",
      right: "Dérive gauche \\(\\rightarrow X = -10^\\circ \\Rightarrow C_m = R_m - (-10^\\circ) = 105^\\circ\\) (nez dans le vent à droite !)",
      zh: "右侧来风把飞机吹向左（\\(X\\) 为负），机头必须向右顶风修正，\\(C_m = R_m - (-X)\\) 数值变大！"
    },
    {
      lec: 'S2–S5',
      titleFr: "Piège 3 · Mesurer une distance sur un parallèle",
      titleZh: "陷阱 3 · 经差直接当海里",
      wrong: "Sur \\(60^\\circ\\text{N}\\), \\(1^\\circ\\) de longitude \\(= 60\\,\\text{NM}\\)",
      right: "\\(1'\\text{ de longitude} = \\cos\\varphi\\,\\text{NM} \\Rightarrow\\) sur \\(60^\\circ\\text{N}\\) : \\(60' \\times \\cos 60^\\circ = 30\\,\\text{NM}\\) (erreur \\(\\times 2\\) sinon !)",
      zh: "\\(1\\,\\text{NM} = 1'\\) 弧长仅在经线（大圆）上成立；东西向纬线距离永远必须乘 \\(\\cos\\varphi\\)！"
    },
    {
      lec: 'S5',
      titleFr: "Piège 4 · Droite sur une carte Mercator",
      titleZh: "陷阱 4 · 墨卡托图上的直线",
      wrong: "La ligne droite sur Mercator est le plus court chemin (orthodromie)",
      right: "Sur Mercator, la droite est une LOXODROMIE (cap constant) — PLUS LONGUE que l'orthodromie !",
      zh: "墨卡托图把等角航线画成直线，大圆航线反而弯向极地但更短（\\(30^\\circ\\text{N}\\) 跨 \\(120^\\circ\\) 经度短 \\(326\\,\\text{NM}\\)）。"
    },
    {
      lec: 'S5',
      titleFr: "Piège 5 · Mesurer \\(R_v\\) sur une verticale de grille",
      titleZh: "陷阱 5 · 用图框竖线量真航迹",
      wrong: "Aligner le rapporteur sur le bord de la feuille / verticale de grille",
      right: "Toujours mesurer depuis le MÉRIDIEN LOCAL (Nord vrai), sens horaire !",
      zh: "在圆锥投影（Lambert）中经线向极地收敛，不与图框平行；必须以当地经线（真北）起量。"
    },
    {
      lec: 'S3',
      titleFr: "Piège 6 · Confondre Gisement, Relèvement et Radiale",
      titleZh: "陷阱 6 · 混淆三个方位角基准",
      wrong: "Radiale VOR = Relèvement ; ou Gisement mesuré depuis le Nord",
      right: "Gisement = nez \\(\\rightarrow\\) station (ADF) ; Relèvement = Nord \\(\\rightarrow\\) station (TO) ; Radiale = station \\(\\rightarrow\\) avion (\\(\\text{FROM} = R \\pm 180^\\circ\\))",
      zh: "记住三基准：相对方位自机头，方位自北向台，径向线自台向外（\\(\\pm 180^\\circ\\) 且须统一磁基准）。"
    },
    {
      lec: 'S3',
      titleFr: "Piège 7 · Oublier \\(\\pmod{360^\\circ}\\) ou mauvais repère droite/gauche",
      titleZh: "陷阱 7 · 忘做模 360° 或左右判断错基准",
      wrong: "\\(\\text{Cap } 350^\\circ + \\text{Gisement } 45^\\circ = 395^\\circ\\) ; ou utiliser le relèvement au lieu du cap actuel",
      right: "\\(395^\\circ - 360^\\circ = 035^\\circ\\) ; si négatif \\(+360^\\circ\\). Droite/Gauche : \\(G_t = R - \\text{Cap}_{\\text{actuel}}\\) (\\(\\lt 180^\\circ\\) droite, \\(\\gt 180^\\circ\\) gauche).",
      zh: "方位角永远落在 \\(000^\\circ\\text{–}360^\\circ\\)；判断导航台在左还是在右，基准永远是当前机头航向。"
    },
    {
      lec: 'S5',
      titleFr: "Piège 8 · Prendre le DME pour une distance horizontale",
      titleZh: "陷阱 8 · 把 DME 当水平距离",
      wrong: "DME = 5 NM signifie 5 NM au sol",
      right: "Le DME mesure la DISTANCE OBLIQUE (\\(D_{\\text{oblique}} = \\sqrt{D_{\\text{sol}}^2 + h^2}\\)) : à FL300 (\\(\\approx 5\\,\\text{NM}\\)) au-dessus de la station, DME \\(\\approx 5\\,\\text{NM}\\) !",
      zh: "DME 测的是空间斜距 \\(\\sqrt{D_{\\text{sol}}^2 + h^2}\\)，在近台、高高度时斜距误差最显著。"
    },
    {
      lec: 'S5',
      titleFr: "Piège 9 · Assimiler 2D/3D à un niveau de précision",
      titleZh: "陷阱 9 · 把 2D/3D 当精度等级",
      wrong: "Toute approche 3D est forcément une approche de précision (ILS)",
      right: "2D = guidage latéral seul ; 3D = latéral + vertical (inclut précision ILS ET APV à guidage vertical).",
      zh: "2D/3D 描述的是引导维度，3D 不等同于精密进近。"
    },
    {
      lec: 'S6',
      titleFr: "Piège 10 · Trois lectures = trois instruments ?",
      titleZh: "陷阱 10 · 三种读数误当三块表",
      wrong: "Un instrument différent pour AGL, AMSL et FL",
      right: "DEUX instruments seulement : radio-altimètre (AGL), et un SEUL baro-altimètre (QNH \\(\\rightarrow\\) AMSL ; STD \\(\\rightarrow\\) FL).",
      zh: "只有两块表！海拔与高度层共用同一块气压高度表，切换的只是基准气压窗口。"
    },
    {
      lec: 'S6',
      titleFr: "Piège 11 · Changer le calage à la TA en descente",
      titleZh: "陷阱 11 · 上升下降都在 TA 切基准",
      wrong: "En montée et en descente, on change toujours à la TA (5 000 ft)",
      right: "Montée : \\(\\text{QNH} \\rightarrow \\text{STD}\\) à la TA ; Descente : \\(\\text{STD} \\rightarrow \\text{QNH}\\) au TL (couche de transition \\(\\ge 1\\,000\\,\\text{ft}\\)).",
      zh: "上升过过渡高度 TA 切 STD，下降过过渡高度层 TL 切回 QNH；两个方向在不同面切换！"
    },
    {
      lec: 'S6',
      titleFr: "Piège 12 · Temps froid & \\(1\\,\\text{hPa} \\approx 28\\,\\text{ft}\\) en haute altitude",
      titleZh: "陷阱 12 · 低温读数方向与 28 ft 适用范围",
      wrong: "Par temps froid, l'altimètre indique trop bas ; \\(1\\,\\text{hPa} = 28\\,\\text{ft}\\) au FL300",
      right: "Temps froid \\(\\rightarrow\\) altimètre SURESTIME (avion PLUS BAS !). \\(1\\,\\text{hPa} \\approx 28\\,\\text{ft}\\) n'est valable que près du sol.",
      zh: "冷天空气密，等压面下降，表读偏高、真实更低（From hot to cold, look out below）；高空 \\(1\\,\\text{hPa}\\) 对应远大于 \\(28\\,\\text{ft}\\)。"
    }
  ],

  quizQuestions: [
    {
      lec: 'S1',
      qFr: "Lors d'une panne soudaine ou d'une dégradation météo en vol, quelle est la hiérarchie absolue des tâches du pilote ?",
      qZh: "空中遭遇突发故障或恶劣天气时，飞行员绝对的任务优先级顺序是什么？",
      opts: [
        "Communicate \\(\\rightarrow\\) Navigate \\(\\rightarrow\\) Aviate",
        "Aviate \\(\\rightarrow\\) Navigate \\(\\rightarrow\\) Communicate",
        "Navigate \\(\\rightarrow\\) Aviate \\(\\rightarrow\\) Communicate",
        "Aviate \\(\\rightarrow\\) Communicate \\(\\rightarrow\\) Navigate"
      ],
      ans: 1,
      expFr: "Règle d'or (Cours 1) : \\(\\text{AVIATE} \\rightarrow \\text{NAVIGATE} \\rightarrow \\text{COMMUNICATE}\\). « Si l'avion n'est pas contrôlé, la navigation n'a plus aucun sens. »",
      expZh: "黄金法则：先操纵（Aviate），再导航（Navigate），最后通信（Communicate）。失去姿态与速度控制，导航毫无意义。"
    },
    {
      lec: 'S1',
      qFr: "Un avion maintient une route désirée de 090° avec \\(\\text{TAS} = 180\\,\\text{kt}\\) et un vent traversier pur du Sud (180° / 30 kt). Quel cap doit-il afficher pour rester sur la route 090° ?",
      qZh: "飞机欲保持预定航迹 090°，TAS = 180 kt，遇正南侧风 180°/30 kt，应飞什么航向才能抵消偏流？",
      opts: ["080° (correction gauche ~10°)", "090° (aucune correction)", "100° (correction droite ~9.6°)", "120° (correction droite 30°)"],
      ans: 2,
      expFr: "Vent du Sud (180°) vient de la DROITE pour une route Est (090°). \\(\\sin(\\text{WCA}) = \\frac{30}{180} = 0.1667 \\Rightarrow \\text{WCA} \\approx 9.59^\\circ\\). \\(\\text{Cap} = 090^\\circ + 9.59^\\circ \\approx 100^\\circ\\).",
      expZh: "飞 090°（向东）时，180° 南风来自右侧，机头须向右迎风修正：\\(\\text{WCA} = \\arcsin(30/180) \\approx 9.6^\\circ\\)，应飞航向 \\(090^\\circ + 9.6^\\circ \\approx 100^\\circ\\)。"
    },
    {
      lec: 'S1',
      qFr: "Dans les classes d'espace aérien (A à G), quelle classe commence à FL180 et n'autorise que les vols IFR ?",
      qZh: "在 A 到 G 类空域中，哪一类从 FL180 起算且仅允许 IFR 仪表飞行？",
      opts: ["Classe A", "Classe B", "Classe E", "Classe G"],
      ans: 0,
      expFr: "La Classe A commence à FL180 et au-dessus : opérations IFR uniquement, clairance ATC obligatoire. De A à G, le contrôle ATC diminue.",
      expZh: "A 类空域管制最严格（FL180 及以上，仅限 IFR）；从 A 到 G，ATC 管制程度逐级递减。"
    },
    {
      lec: 'S2',
      qFr: "Pourquoi la navigation moderne (GPS/FMS) utilise-t-elle l'ellipsoïde WGS-84 plutôt que le géoïde pour les calculs ?",
      qZh: "为什么大地水准面更接近真实地球，现代导航计算（GPS/FMS）却仍以 WGS-84 椭球体为基准？",
      opts: [
        "Parce que le géoïde ne tient pas compte de la gravité",
        "Parce que l'ellipsoïde sacrifie une part de réalité physique pour être mathématiquement calculable",
        "Parce que le WGS-84 est une sphère parfaite de 40 000 km",
        "Parce que le géoïde varie uniquement aux pôles"
      ],
      ans: 1,
      expFr: "Le géoïde reflète les anomalies de gravité mais est trop irrégulier pour une formule simple. L'ellipsoïde WGS-84 (\\(a = 6\\,378\\,137\\,\\text{m}\\), \\(f = 1/298.257\\)) est le « best fit » calculable.",
      expZh: "大地水准面因重力异常而不规则、无法简单公式化；WGS-84 旋转椭球体「以部分物理真实性换取数学可计算性」，成为全球导航共同语言。"
    },
    {
      lec: 'S2',
      qFr: "Si \\(R_v = 120^\\circ\\) et \\(D_m = 10^\\circ\\text{W}\\) (\\(-10^\\circ\\)), quelle est la route magnétique \\(R_m\\) ?",
      qZh: "已知真航迹 \\(R_v = 120^\\circ\\)，当地磁偏角 \\(D_m = 10^\\circ\\text{W}\\)（\\(-10^\\circ\\)），磁航迹 \\(R_m\\) 是多少？",
      opts: ["110°", "120°", "130°", "100°"],
      ans: 2,
      expFr: "\\(R_m = R_v - D_m = 120^\\circ - (-10^\\circ) = 130^\\circ\\). Piège classique : « moins par moins fait plus » quand \\(D_m\\) est Ouest !",
      expZh: "代入 \\(R_m = R_v - D_m = 120^\\circ - (-10^\\circ) = 130^\\circ\\)（真→磁：东减西加，西偏负负得正）。"
    },
    {
      lec: 'S2',
      qFr: "Sur le parallèle \\(60^\\circ\\text{N}\\), quelle distance réelle correspond à un écart de \\(1^\\circ\\) de longitude ?",
      qZh: "在北纬 \\(60^\\circ\\text{N}\\) 纬线上，\\(1^\\circ\\) 经度差对应的实际距离是多少海里？",
      opts: ["60 NM", "45 NM", "30 NM", "15 NM"],
      ans: 2,
      expFr: "Sur un parallèle de latitude \\(\\varphi\\) : \\(D = \\Delta\\lambda \\times 60 \\times \\cos\\varphi = 1 \\times 60 \\times \\cos 60^\\circ = 60 \\times 0.5 = 30\\,\\text{NM}\\). Jamais de conversion directe en NM sur un parallèle !",
      expZh: "纬线上 \\(1'\\) 经度 \\(= \\cos\\varphi\\,\\text{NM}\\)，因此在 \\(60^\\circ\\text{N}\\) 上 \\(1^\\circ\\) 经度 \\(= 60 \\times \\cos 60^\\circ = 30\\,\\text{NM}\\)。"
    },
    {
      lec: 'S2',
      qFr: "Un vol quitte Paris à 09:00 heure locale d'hiver (UTC+1) pour un temps de vol de 11 h 30 vers Shanghai (UTC+8). Quelle est l'heure locale d'arrivée à Shanghai ?",
      qZh: "航班于巴黎冬令时（UTC+1）09:00 起飞，飞行 11 小时 30 分前往上海（UTC+8），落地上海当地时间是几点？",
      opts: ["20:30 même jour", "02:30 lendemain", "03:30 lendemain", "04:30 lendemain"],
      ans: 2,
      expFr: "Méthode en 3 étapes : ① \\(09:00 - 1\\text{h} = 08:00\\text{ UTC}\\) ; ② \\(08:00 + 11\\text{h}30 = 19:30\\text{ UTC}\\) ; ③ \\(19:30 + 8\\text{h} = 03:30\\text{ local (lendemain)}\\).",
      expZh: "三步法：① \\(09:00 - 1\\text{h} = 08:00\\text{ UTC}\\)；② \\(+11\\text{h}30 = 19:30\\text{ UTC}\\)；③ \\(+8\\text{h} =\\) 次日 03:30 当地时间。"
    },
    {
      lec: 'S3',
      qFr: "Vous maintenez un cap magnétique de 090° et l'aiguille de votre ADF indique un gisement de 135°. Quels sont le relèvement de la station et la radiale VOR sur laquelle vous vous trouvez ?",
      qZh: "飞机保持磁航向 090°，ADF 读出相对方位 135°。导航台的方位和飞机所在的 VOR 径向线分别是多少？",
      opts: [
        "Relèvement 225° · Radiale 045°",
        "Relèvement 045° · Radiale 225°",
        "Relèvement 315° · Radiale 135°",
        "Relèvement 225° · Radiale 225°"
      ],
      ans: 0,
      expFr: "\\(\\text{Relèvement} = \\text{Cap} + \\text{Gisement} = 090^\\circ + 135^\\circ = 225^\\circ\\) (TO). \\(\\text{Radiale} = \\text{Relèvement} \\pm 180^\\circ = 225^\\circ - 180^\\circ = 045^\\circ\\) (FROM, avion au NE de la station).",
      expZh: "方位 \\(R = 090^\\circ + 135^\\circ = 225^\\circ\\)（向台 TO）；径向线 \\(= R - 180^\\circ = 045^\\circ\\)（背台 FROM，飞机位于台站东北方）。"
    },
    {
      lec: 'S3',
      qFr: "Avec un cap de 350° et un gisement ADF de 045°, quel est le relèvement de la station ?",
      qZh: "航向 350°，ADF 相对方位 045°，导航台的方位角是多少？",
      opts: ["395°", "035°", "305°", "215°"],
      ans: 1,
      expFr: "\\(R = 350^\\circ + 45^\\circ = 395^\\circ \\pmod{360^\\circ} = 395^\\circ - 360^\\circ = 035^\\circ\\).",
      expZh: "\\(350^\\circ + 45^\\circ = 395^\\circ\\)，超过 \\(360^\\circ\\) 须减 \\(360^\\circ\\)，得 035°。"
    },
    {
      lec: 'S3',
      qFr: "Dans la question précédente (station au relèvement 225°), si votre destination est au cap 270°, où se situe la station par rapport à votre avion ?",
      qZh: "若导航台位于方位 225°，而你的航向改为 270°，此时导航台在飞机的哪一侧？",
      opts: ["Devant à droite (045°)", "À gauche (315°, 45° arrière-gauche)", "Droit devant (000°)", "À droite (135°, arrière-droite)"],
      ans: 1,
      expFr: "\\(G_t = R - \\text{Cap} = 225^\\circ - 270^\\circ = -45^\\circ \\equiv 315^\\circ \\pmod{360^\\circ}\\). Comme \\(315^\\circ \\gt 180^\\circ\\), la station est à GAUCHE (45° arrière-gauche).",
      expZh: "\\(G_t = 225^\\circ - 270^\\circ = -45^\\circ \\equiv 315^\\circ\\)；因为 \\(\\gt 180^\\circ\\)，导航台在飞机左侧（左后方 45°）。"
    },
    {
      lec: 'S4',
      qFr: "Un avion vole à \\(V_p = 120\\,\\text{kt}\\) avec un vent de \\(30\\,\\text{kt}\\) et un angle au vent \\(\\alpha = 60^\\circ\\) (vent avant-gauche, \\(\\sin 60^\\circ \\approx 0.8\\), \\(\\cos 60^\\circ = 0.5\\)). Quelle est sa dérive \\(X\\) et sa vitesse sol \\(V_s\\) ?",
      qZh: "飞机真空速 \\(V_p = 120\\,\\text{kt}\\)，风速 \\(30\\,\\text{kt}\\)，角风 \\(\\alpha = 60^\\circ\\)（左前方顶风，\\(\\sin 60^\\circ \\approx 0.8\\)，\\(\\cos 60^\\circ = 0.5\\)），偏流 \\(X\\) 与地速 \\(V_s\\) 各是多少？",
      opts: ["\\(X = +12^\\circ\\) (droite), \\(V_s = 105\\,\\text{kt}\\)", "\\(X = -12^\\circ\\) (gauche), \\(V_s = 135\\,\\text{kt}\\)", "\\(X = +15^\\circ\\) (droite), \\(V_s = 90\\,\\text{kt}\\)", "\\(X = +6^\\circ\\) (droite), \\(V_s = 105\\,\\text{kt}\\)"],
      ans: 0,
      expFr: "\\(F_b = 60/120 = 0.5\\) ; \\(X_m = 0.5 \\times 30 = 15^\\circ\\) ; \\(X = 15 \\times 0.8 = +12^\\circ\\) (vent de gauche \\(\\rightarrow\\) dérive droite). \\(V_{\\text{eff}} = 30 \\times 0.5 = 15\\,\\text{kt}\\) (face) \\(\\Rightarrow V_s = 120 - 15 = 105\\,\\text{kt}\\).",
      expZh: "\\(F_b = 0.5\\)，\\(X_m = 15^\\circ\\)，\\(X = 15 \\times 0.8 = +12^\\circ\\)（左风右偏）；顶风 \\(V_{\\text{eff}} = 15\\,\\text{kt}\\)，\\(V_s = 120 - 15 = 105\\,\\text{kt}\\)（Cours 4 完整算例）。"
    },
    {
      lec: 'S4',
      qFr: "En navigation à l'estime (DR) avec \\(V_p = 120\\,\\text{kt}\\) sur un trajet de \\(60\\,\\text{NM}\\) (durée \\(30\\,\\text{min}\\)), quel est le rayon du cercle d'incertitude à l'arrivée ?",
      qZh: "航位推算（DR）飞行，\\(V_p = 120\\,\\text{kt}\\)，航程 60 NM（飞行 30 分钟），到达时的不确定圈半径是多少？",
      opts: ["12 NM", "6 NM", "3 NM", "24 NM"],
      ans: 1,
      expFr: "\\(R = \\frac{V_p}{10} \\times t_{\\text{heures}} = 12\\,\\text{NM/h} \\times 0.5\\,\\text{h} = 6\\,\\text{NM}\\).",
      expZh: "不确定圈半径规则：每飞行 1 小时 \\(= V_p / 10 = 12\\,\\text{NM}\\)；飞行 30 分钟即 0.5 小时，半径为 \\(6\\,\\text{NM}\\)。"
    },
    {
      lec: 'S5',
      qFr: "Sur une carte en projection de Mercator, la ligne droite tracée entre deux points A et B représente :",
      qZh: "在墨卡托（Mercator）投影航图上，连接 A、B 两点的直线代表什么航线？",
      opts: [
        "L'orthodromie (le plus court chemin)",
        "Une loxodromie (cap constant, plus longue que l'orthodromie)",
        "Un arc DME",
        "Un grand cercle exact"
      ],
      ans: 1,
      expFr: "Vote piège (Cours 5 E7) : Sur Mercator, les loxodromies sont des droites et l'orthodromie s'incurve vers le pôle — la droite est donc PLUS LONGUE !",
      expZh: "墨卡托图核心特性：等角航线（Loxodromie）是直线，大圆航线弯向极地但更短。"
    },
    {
      lec: 'S5',
      qFr: "Quelle est la séquence correcte des 6 phases d'un vol IFR ?",
      qZh: "一次标准 IFR 仪表飞行的 6 个阶段正确顺序是什么？",
      opts: [
        "Aéroport \\(\\rightarrow\\) STAR \\(\\rightarrow\\) En-route \\(\\rightarrow\\) SID \\(\\rightarrow\\) Approche \\(\\rightarrow\\) Piste",
        "Aéroport \\(\\rightarrow\\) SID \\(\\rightarrow\\) En-route \\(\\rightarrow\\) STAR \\(\\rightarrow\\) Approche \\(\\rightarrow\\) Piste",
        "Aéroport \\(\\rightarrow\\) En-route \\(\\rightarrow\\) SID \\(\\rightarrow\\) STAR \\(\\rightarrow\\) Approche \\(\\rightarrow\\) Piste",
        "Aéroport \\(\\rightarrow\\) SID \\(\\rightarrow\\) Approche \\(\\rightarrow\\) En-route \\(\\rightarrow\\) STAR \\(\\rightarrow\\) Piste"
      ],
      ans: 1,
      expFr: "SID = Standard Instrument Departure (piste \\(\\rightarrow\\) en-route) ; STAR = Standard Arrival Route (en-route \\(\\rightarrow\\) approche).",
      expZh: "机场 → SID（标准离场）→ En-route（航路）→ STAR（标准进场）→ Approche（进近）→ 跑道。"
    },
    {
      lec: 'S5',
      qFr: "Quelle est la différence fondamentale entre une approche 2D et une approche 3D ?",
      qZh: "二维进近（2D）与三维进近（3D）的本质区别是什么？",
      opts: [
        "2D est en VFR, 3D est en IFR",
        "2D fournit un guidage latéral seul ; 3D fournit un guidage latéral ET vertical",
        "3D signifie obligatoirement une précision centimétrique GNSS",
        "2D n'utilise jamais de DME"
      ],
      ans: 1,
      expFr: "2D / 3D décrit la dimension de guidage (latéral seul vs latéral + vertical), pas un niveau de précision !",
      expZh: "2D/3D 是引导维度：2D 只有横向引导（如 VOR/NDB，用 MDA），3D 兼有横向与垂直引导（如 ILS 或 APV，用 DA）。"
    },
    {
      lec: 'S6',
      qFr: "À un instant donné, le pilote peut connaître sa Hauteur (AGL), son Altitude (AMSL) et son Niveau de Vol (FL). Combien d'instruments distincts sont nécessaires pour ces trois lectures ?",
      qZh: "同一时刻飞行员有真高（AGL）、海拔（AMSL）、飞行高度层（FL）三种读数，它们一共用到几种仪表？",
      opts: [
        "3 instruments différents",
        "2 instruments : le radio-altimètre (AGL) et l'altimètre barométrique (AMSL au QNH, FL au STD)",
        "1 seul altimètre barométrique",
        "2 instruments : GNSS et variomètre"
      ],
      ans: 1,
      expFr: "Trois références verticales, DEUX instruments : le radio-altimètre pour l'AGL, et le même altimètre barométrique (calage QNH ou STD) pour l'AMSL et le FL.",
      expZh: "三种垂直读数、两种仪表：离地高度用无线电高度表；海拔与高度层共用同一块气压高度表（换的只是基准）。"
    },
    {
      lec: 'S6',
      qFr: "Votre altimètre barométrique affiche \\(5\\,000\\,\\text{ft}\\) dans une masse d'air très froide (\\(\\text{ISA} - 20^\\circ\\text{C}\\)). Quelle est approximativement votre altitude vraie ?",
      qZh: "极寒天气（\\(\\text{ISA} - 20^\\circ\\text{C}\\)）下，气压高度表显示 5 000 ft，飞机此时的真实海拔高度大约是多少？",
      opts: ["5 400 ft (l'avion est plus haut)", "5 000 ft (aucun effet)", "4 600 ft (l'avion est 400 ft plus bas)", "4 200 ft (l'avion est 800 ft plus bas)"],
      ans: 2,
      expFr: "\\(\\text{Erreur} \\approx 4\\,\\text{ft}/^\\circ\\text{C}/1\\,000\\,\\text{ft} \\Rightarrow 4 \\times 20 \\times 5 = 400\\,\\text{ft}\\). Par temps froid, l'altimètre SURESTIME : « From hot to cold, look out below » \\(\\Rightarrow 5\\,000 - 400 = 4\\,600\\,\\text{ft}\\) !",
      expZh: "冷天空气密导致高度表读数偏高、飞机实际更低：误差 \\(= 4 \\times 20 \\times 5 = 400\\,\\text{ft}\\) → 真实高度 \\(\\approx 4\\,600\\,\\text{ft}\\)！"
    },
    {
      lec: 'S6',
      qFr: "En croisière au FL 180 (18 000 ft), vous devez descendre vers un terrain d'élévation 600 ft avec une GS de 140 kt selon un plan de 3°. Quels sont votre TOD et votre taux de descente \\(V_z\\) ?",
      qZh: "在 FL 180 巡航，需按 3° 轨迹角下降至标高 600 ft 的机场，地速 GS = 140 kt。下降顶点 TOD 与下降率 \\(V_z\\) 各是多少？",
      opts: [
        "TOD ≈ 58 NM · Vz ≈ 700 ft/min",
        "TOD ≈ 60 NM · Vz ≈ 1 400 ft/min",
        "TOD ≈ 30 NM · Vz ≈ 700 ft/min",
        "TOD ≈ 58 NM · Vz ≈ 420 ft/min"
      ],
      ans: 0,
      expFr: "\\(\\Delta h = 18\\,000 - 600 = 17\\,400\\,\\text{ft}\\). \\(\\text{TOD} = \\frac{17\\,400}{300} = 58\\,\\text{NM}\\). \\(V_z \\approx 5 \\times GS = 5 \\times 140 = 700\\,\\text{ft/min}\\). Double contrôle : \\(t = \\frac{17\\,400}{700} \\approx 24.9\\,\\text{min} = \\frac{58}{140} \\times 60\\,\\text{min}\\) ✓ !",
      expZh: "\\(\\Delta h = 17\\,400\\,\\text{ft} \\Rightarrow \\text{TOD} = 17\\,400 \\div 300 = 58\\,\\text{NM}\\)；\\(V_z = 5 \\times 140 = 700\\,\\text{ft/min}\\)；时间 25 min 与距离校验完全一致！"
    }
  ]
};
