/* ==========================================================================
   AeroNav Study System — Course Data (AV 7001 / Beihang–ENAC)
   English Exam Edition + Bilingual EN/ZH, TD 1–4 & LFMT 11-1 Approach Plate
   ========================================================================== */

window.AERONAV_DATA = {
  tenFormulas: [
    {
      id: 1,
      lec: 'S2',
      expr: '1\\,\\text{NM} \\approx 1\'\\text{ lat.}',
      en: "1 minute of latitude arc along a meridian = \\(1\\,852\\text{ m}\\) (along a parallel: \\(\\times \\cos\\varphi\\))",
      zh: "子午线上 \\(1'\\) 纬度弧长 = 1 海里 = \\(1.852\\text{ km}\\)（纬线上须乘 \\(\\cos\\varphi\\)）"
    },
    {
      id: 2,
      lec: 'S2–S4',
      expr: '\\text{MT} = \\text{TT} - \\text{Var} \\quad|\\quad \\text{MH} = \\text{MT} - X \\quad|\\quad \\text{CH} = \\text{MH} - \\text{Dev}',
      en: "Chart \\(\\rightarrow\\) Cockpit Chain (Var East \\(+\\), West \\(-\\); Drift \\(X\\) right \\(+\\), left \\(-\\))",
      zh: "航图到驾驶舱换算链（磁差东正西负；右偏正、左偏负；西差/左偏注意负负得正）"
    },
    {
      id: 3,
      lec: 'S3',
      expr: '\\text{QDM / Bearing} = \\text{HDG} + \\text{RB} \\pmod{360^\\circ}',
      en: "Body frame \\(\\rightarrow\\) NED transform; \\(\\text{Radial (FROM)} = \\text{Bearing (TO)} \\pm 180^\\circ\\)",
      zh: "方位 = 航向 + 相对方位（模 \\(360^\\circ\\)）；VOR 径向线 = 方位 \\(\\pm 180^\\circ\\)"
    },
    {
      id: 4,
      lec: 'S4',
      expr: 'F_b = \\frac{60}{\\text{TAS}}',
      en: "No-wind base factor (in \\(\\text{min/NM}\\)); no-wind flight time \\(T_{\\text{nw}} = F_b \\times D\\)",
      zh: "无风基础系数（分钟/海里）；无风飞行时间 \\(T_{\\text{nw}} = F_b \\times D\\)"
    },
    {
      id: 5,
      lec: 'S4',
      expr: 'X_m = F_b \\times V_w',
      en: "Maximum drift angle (deg) for a pure \\(90^\\circ\\) crosswind",
      zh: "最大偏流角（度），对应 \\(90^\\circ\\) 正侧风时的偏流"
    },
    {
      id: 6,
      lec: 'S4',
      expr: 'X = X_m \\sin\\alpha = V_t \\times F_b',
      en: "Drift angle approximation; exact form: \\(\\sin(\\text{WCA}) = V_t / \\text{TAS}\\)",
      zh: "偏流角估算式（精确式为 \\(\\sin(\\text{WCA}) = V_t / \\text{TAS}\\)）"
    },
    {
      id: 7,
      lec: 'S4',
      expr: '\\text{GS} = \\text{TAS} \\pm V_{\\text{eff}}',
      en: "Ground Speed: \\(+\\) tailwind (faster), \\(-\\) headwind (slower); \\(V_{\\text{eff}} = V_w\\cos\\alpha\\)",
      zh: "地速 = 真空速 \\(\\pm\\) 有效风（顺风加、顶风减）"
    },
    {
      id: 8,
      lec: 'S5',
      expr: 'T_w = F_{bw} \\times D',
      en: "Time with wind (Method 1: \\(F_{bw} = 60/\\text{GS}\\); Method 2: \\(T_{\\text{nw}} \\pm T_{\\text{nw}} \\cdot t_c\\))",
      zh: "含风飞行时间（方法 1 严谨；方法 2 查 \\(t_c\\) 修正表交叉验证）"
    },
    {
      id: 9,
      lec: 'S6',
      expr: '1\\,\\text{hPa} \\approx 28\\,\\text{ft (near surface)}',
      en: "ISA: \\(15^\\circ\\text{C}\\), \\(1013.25\\,\\text{hPa}\\), \\(-2^\\circ\\text{C}/1\\,000\\,\\text{ft}\\); cold error \\(\\approx 4\\,\\text{ft}/^\\circ\\text{C}/1\\,000\\,\\text{ft}\\)",
      zh: "近地面气压梯度（高空不可直接套）；冷天误差约 \\(4\\,\\text{ft}/^\\circ\\text{C}/1\\,000\\,\\text{ft}\\)"
    },
    {
      id: 10,
      lec: 'S6',
      expr: 't = \\frac{\\Delta h}{V_z} \\quad|\\quad 3^\\circ \\approx 300\\,\\text{ft/NM}',
      en: "3° Glide/Descent Rule: \\(\\text{TOD (NM)} = \\Delta h / 300\\); \\(V_z\\text{ (ft/min)} \\approx 5 \\times \\text{GS (kt)}\\)",
      zh: "升降时间与 \\(3^\\circ\\) 下降规则（一式两用：定下降顶点 TOD、定下降率 \\(V_z\\)）"
    }
  ],

  airspaceClasses: {
    A: {
      name: "Class A",
      color: "#C81E4B",
      limits: "FL 180 and above (high-altitude / long-range routes)",
      limitsZh: "FL 180 及以上（高空远程巡航空域）",
      rules: "IFR operations only. ATC clearance and two-way radio communication mandatory.",
      rulesZh: "仅允许 IFR 仪表飞行；必须获得 ATC 放行许可并保持双向无线电通信。"
    },
    B: {
      name: "Class B",
      color: "#1F5FA8",
      limits: "Surface to 10,000 ft MSL (major hub airports, 'upside-down wedding cake')",
      limitsZh: "地面至 10,000 ft MSL（最繁忙的大型枢纽机场周围，倒置婚礼蛋糕结构）",
      rules: "ATC clearance, two-way radio, and Mode C transponder required (IFR & VFR separated).",
      rulesZh: "必须 ATC 许可、双向无线电及 C 模式应答机（所有航空器均提供间隔）。"
    },
    C: {
      name: "Class C",
      color: "#6D4AFF",
      limits: "Surface to 4,000 ft AGL (airports with high IFR traffic)",
      limitsZh: "地面至 4,000 ft AGL（IFR 交通繁忙的中大型机场周围）",
      rules: "ATC clearance / two-way radio & Mode C required (IFR–IFR and IFR–VFR separation).",
      rulesZh: "需要双向无线电与 C 模式应答机；IFR 与 IFR/VFR 之间提供管制间隔。"
    },
    D: {
      name: "Class D",
      color: "#0F766E",
      limits: "Surface to 2,500 ft AGL (moderate traffic airports, CTR/TMA)",
      limitsZh: "地面至 2,500 ft AGL（中等繁忙机场，如常见 CTR/TMA）",
      rules: "Two-way radio mandatory; ATC clearance required for IFR (traffic info provided).",
      rulesZh: "要求双向无线电通信；IFR 需 ATC 许可，提供 IFR 间间隔与交通情报。"
    },
    E: {
      name: "Class E",
      color: "#2563EB",
      limits: "Controlled airspace that is not A, B, C, or D (extends up to, not including, Class A)",
      limitsZh: "不属于 A/B/C/D 的管制空域（向上延伸至 A 类下界但不含 A 类）",
      rules: "ATC clearance required for IFR; VFR permitted without clearance.",
      rulesZh: "IFR 必须获 ATC 许可并受管制；VFR 无需放行即可进入。"
    },
    F: {
      name: "Class F",
      color: "#B8892B",
      limits: "Advisory airspace (uncontrolled routes with advisory service)",
      limitsZh: "咨询空域（Advisory Airspace）",
      rules: "ATC provides flight information and advisory service; no mandatory separation; radio required.",
      rulesZh: "ATC 提供飞行情报与咨询服务，不提供强制管制间隔，要求双向通信。"
    },
    G: {
      name: "Class G",
      color: "#1B7A5A",
      limits: "Uncontrolled airspace (surface up to overlying controlled airspace)",
      limitsZh: "非管制空域（地面向上至管制空域下界）",
      rules: "No ATC clearance required; two-way radio not mandatory (recommended).",
      rulesZh: "无需 ATC 放行许可，通信非强制但强烈建议守听。"
    }
  },

  glossary: [
    { lec: 'S1', en: 'Heading (TH / MH / CH)', abbr: 'HDG (Cv / Cm / Cc)', zh: '航向', defEn: 'Direction the aircraft nose is pointing in the horizontal plane, measured clockwise from North.', defZh: '飞机纵轴（机头）在水平面上的指向，以北为基准顺时针量取。' },
    { lec: 'S1', en: 'Track (TT / MT)', abbr: 'TRK (Rv / Rm)', zh: '航迹', defEn: 'Actual horizontal path followed by the aircraft over the ground.', defZh: '飞机相对地面的实际对地运动轨迹方向。' },
    { lec: 'S1', en: 'True Airspeed (TAS)', abbr: 'TAS (Vp)', zh: '真空速', defEn: 'True speed of the aircraft relative to the undisturbed air mass.', defZh: '飞机相对周围未扰动空气介质的实际速度。' },
    { lec: 'S1', en: 'Ground Speed (GS)', abbr: 'GS (Vs)', zh: '地速', defEn: 'Actual speed of the aircraft relative to the ground (\\(\\vec{V}_{\\text{GS}} = \\vec{V}_{\\text{TAS}} + \\vec{V}_{\\text{wind}}\\)).', defZh: '飞机相对地面的实际运动速度（真空速与风矢量的矢量和）。' },
    { lec: 'S1', en: 'Drift Angle (X)', abbr: 'Drift (X)', zh: '偏流角', defEn: 'Angle between Heading and Track caused by crosswind (positive right, negative left).', defZh: '侧风引起的航向与航迹夹角；右偏为正(+)，左偏为负(−)。' },
    { lec: 'S1', en: 'Wind Correction Angle (WCA)', abbr: 'WCA', zh: '风偏修正角', defEn: 'Angle the pilot points the nose into the wind to stay on track (\\(\\text{WCA} = -X\\)).', defZh: '为抵消侧风偏流，机头主动偏向来风方向的角度（与偏流方向相反）。' },
    { lec: 'S1', en: 'LNAV / VNAV', abbr: 'LNAV / VNAV', zh: '水平/垂直导航', defEn: '3D trajectory decoupling: LNAV manages \\((X,Y)\\) on ND; VNAV manages \\((Z,t)\\) on PFD.', defZh: '三维轨迹解耦：LNAV 管水平航路（ND），VNAV 管垂直剖面（PFD）。' },
    { lec: 'S1', en: 'Nautical Mile (NM)', abbr: '1 NM = 1,852 m', zh: '海里', defEn: "\\(1'\\) of latitude arc along a meridian \\(= 1\\,852\\,\\text{m} = 6\\,076.1\\,\\text{ft}\\) (only along meridians!).", defZh: '地球子午线上 1′ 纬度弧长 = 1.852 km，只能在经线上量取。' },
    { lec: 'S1', en: 'Knot (kt)', abbr: '1 kt = 1 NM/h', zh: '节', defEn: "\\(1\\,\\text{kt} = 1\\,\\text{NM/h} \\approx 1.852\\,\\text{km/h}\\) (\\(120\\,\\text{kt} = 2\\,\\text{NM/min}\\)).", defZh: '航空速度单位，1 节 = 1 海里/小时，极大便利推算导航心算。' },
    { lec: 'S2', en: 'Geoid', abbr: 'MSL Equipotential', zh: '大地水准面', defEn: 'Physical equipotential surface of mean sea level; physically true but mathematically irregular.', defZh: '考虑重力异常的「平均海平面」等势面，真实但不规则、无法简单公式化。' },
    { lec: 'S2', en: 'Ellipsoid / WGS-84', abbr: 'WGS-84', zh: '椭球体 / WGS-84', defEn: "Mathematical best fit of the geoid (\\(a = 6\\,378\\,137\\,\\text{m}\\), \\(f = 1/298.257\\)); common GNSS datum.", defZh: '以部分物理真实性换取数学可计算性的全球统一基准，GPS/FMS 共同语言。' },
    { lec: 'S2', en: 'Magnetic Variation (Var)', abbr: 'VAR (Dm)', zh: '磁偏角 / 磁差', defEn: 'Angle between True North (TN) and Magnetic North (MN); East (\\(+\\)), West (\\(-\\)).', defZh: '真北与磁北的夹角；东偏为正(+)，西偏为负(−)，须从航图等偏线读当地值。' },
    { lec: 'S2', en: 'Compass Deviation (Dev)', abbr: 'DEV (d)', zh: '罗偏角 / 罗差', defEn: 'Angle between MN and Compass North (CN) caused by aircraft internal magnetic fields.', defZh: '磁北与罗北的夹角，由飞机金属结构、发动机与航电干扰引起，因机因航向而异。' },
    { lec: 'S2', en: 'Isogonic / Agonic Line', abbr: 'Isogonal', zh: '磁等偏线 / 无偏线', defEn: 'Line of equal magnetic variation; an agonic line has \\(0^\\circ\\) variation.', defZh: '磁偏角相同点的连线；零磁偏线称为无偏线。' },
    { lec: 'S2', en: 'Great Circle / Small Circle', abbr: 'GC / Small Circle', zh: '大圆 / 小圆', defEn: 'Great circle: plane through Earth center (shortest path); Small circle: parallels except Equator.', defZh: '大圆平面过地心，为球面最短路径（赤道及所有经线）；除赤道外纬线皆为小圆。' },
    { lec: 'S2', en: 'Coordinated Universal Time', abbr: 'UTC (Z)', zh: '协调世界时', defEn: "Global aviation single time anchor (\\(15^\\circ\\) longitude \\(= 1\\,\\text{h}\\), \\(1^\\circ = 4\\,\\text{min}\\)).", defZh: '全球航空唯一时间锚点，飞行计划/管制/气象报文统一使用。' },
    { lec: 'S3', en: 'Bearing (QDM / QTE)', abbr: 'BRG (TO station)', zh: '方位角（向台）', defEn: 'Clockwise angle from North (True or Magnetic) TO the navigation station.', defZh: '从北方向顺时针量至导航台的角度（向台方向 TO）。' },
    { lec: 'S3', en: 'Relative Bearing (RB)', abbr: 'RB (Gt)', zh: '相对方位 / 侧角', defEn: 'Clockwise angle from aircraft nose TO the station, read directly on the ADF card.', defZh: '从机头顺时针量至导航台的角度，ADF 仪表直接读数（机体系）。' },
    { lec: 'S3', en: 'VOR Radial (QDR)', abbr: 'RAD (FROM)', zh: 'VOR 径向线', defEn: 'Magnetic bearing FROM the VOR station to the aircraft (\\(\\text{FROM} = \\text{QDM} \\pm 180^\\circ\\)).', defZh: '以磁北为基准、自 VOR 台向外发射的射线方向（背台 FROM = 方位 ± 180°）。' },
    { lec: 'S3', en: 'ADF / NDB', abbr: 'MF 190–535 kHz', zh: '自动定向仪 / 无方向信标', defEn: 'MF ground beacon + airborne ADF pointer giving RB; affected by thunderstorms and night effect (\\(\\sim 5^\\circ\\)).', defZh: '中波无方向信标与机载自动定向仪；易受雷电、夜间效应干扰，精度约 5°。' },
    { lec: 'S4', en: 'Great Circle vs Rhumb Line', abbr: 'Orthodromy vs Loxo', zh: '大圆航线 vs 等角航线', defEn: 'Great circle = shortest distance (changing heading); Rhumb line = constant heading (longer).', defZh: '大圆航线最短但航向不断变化；等角航线与经线夹角恒定但更长。' },
    { lec: 'S4', en: 'Dead Reckoning (DR)', abbr: 'DR · R = TAS/10', zh: '航位推算', defEn: 'Navigating by heading, speed, and time without external fixes; uncertainty circle \\(R = \\text{TAS}/10\\) per hour.', defZh: '无外部信号时按航向+计时的推算领航；每小时不确定圈半径 = TAS/10。' },
    { lec: 'S4', en: 'Base Factor (Fb / Fbw)', abbr: 'Fb = 60 / TAS', zh: '基础时间系数', defEn: 'Minutes required to cover \\(1\\,\\text{NM}\\): \\(F_b = 60/\\text{TAS}\\) (no wind), \\(F_{bw} = 60/\\text{GS}\\) (with wind).', defZh: '每飞行 1 海里所需分钟数，用于快速口算飞行时间与最大偏流。' },
    { lec: 'S5', en: 'Conformal Projection', abbr: 'Mercator / Lambert / Stereo', zh: '等角投影', defEn: 'Preserves local angles (protractor valid), not distances; distance scale must come from meridian latitude ticks.', defZh: '局部保角不保距：量角可信，量距必须回到经线纬度分度尺。' },
    { lec: 'S5', en: 'DME (Slant Range)', abbr: 'UHF 962–1213 MHz', zh: '测距机（斜距）', defEn: 'UHF slant distance between aircraft and beacon; overhead FL 300 station still reads \\(\\approx 4.94\\,\\text{NM}\\).', defZh: '测得飞机到台站的空间斜距而非水平距离；高高度近距离时差异最显著。' },
    { lec: 'S5', en: 'SID / STAR', abbr: 'Terminal Procedures', zh: '标准仪表离场 / 进场', defEn: 'Published routes linking runway to en-route airways (SID) and en-route to approach (STAR).', defZh: '跑道→航路（SID）与航路→进近（STAR）的标准化公布程序。' },
    { lec: 'S5', en: '2D vs 3D Approach', abbr: 'Lateral vs L+V', zh: '二维 vs 三维进近', defEn: '2D = lateral guidance only (LOC/VOR/NDB, uses MDA); 3D = lateral + vertical (ILS/APV, uses DA).', defZh: '指引导维度而非精度等级：2D 仅横向引导，3D 同时具备横向与垂直引导。' },
    { lec: 'S5', en: 'IAF / FAF / MAP', abbr: 'Approach Fixes', zh: '起始/最后进近定位点 / 复飞点', defEn: 'Initial Approach Fix (e.g. ESPIG), Final Approach Fix (D6.2 FG / FF30R), Missed Approach Point (D1.0 FG).', defZh: '进近程序关键定位点：IAF（如 ESPIG）、FAF（如 D6.2 FG）及复飞点 MAP（D1.0 FG）。' },
    { lec: 'S5', en: 'MSA (Minimum Sector Altitude)', abbr: '25 NM / 1,000 ft ROC', zh: '最低扇区高度', defEn: 'Emergency altitude providing at least 1,000 ft obstacle clearance within 25 NM of the specified navaid.', defZh: '以指定导航台为中心 25 NM 半径扇区内至少保证 1,000 ft 超障余度的安全高度。' },
    { lec: 'S5', en: 'DA(H) / MDA(H) / CDFA', abbr: 'Decision / Minimum Alt.', zh: '决断高度 / 最低下降高度', defEn: 'DA(H): 3D decision point (initiate missed approach without dive below); MDA(H): 2D floor not to descend below.', defZh: 'DA(H) 用于 3D 精密进近（决断，允许轻微下滑惯性）；MDA(H) 用于 2D 非精密进近（绝不可下穿）。' },
    { lec: 'S5', en: 'TCH & RVR', abbr: 'Threshold Crossing / Vis', zh: '跑道入口高与跑道视程', defEn: 'TCH (e.g. 50 ft): height of ILS glideslope over threshold; RVR (e.g. R750m): instrumented runway visibility.', defZh: 'TCH 为下滑道过跑道入口高度（通常 50 ft）；RVR 为仪器测定的跑道视程最低标准。' },
    { lec: 'S6', en: 'Height / Altitude / Flight Level', abbr: 'AGL / AMSL / FL', zh: '真高 / 海拔 / 飞行高度层', defEn: 'Three vertical readings using two instruments: Radio Altimeter (AGL) and Baro Altimeter (QNH → AMSL; STD → FL).', defZh: '同一位置三种读数仅用两种仪表：无线电高度表测 AGL，气压高度表换基准测 AMSL/FL。' },
    { lec: 'S6', en: 'ISA (Std Atmosphere)', abbr: '15°C / 1013.25 hPa', zh: '国际标准大气', defEn: "Sea level \\(15^\\circ\\text{C}\\), \\(1013.25\\,\\text{hPa}\\), lapse rate \\(-2^\\circ\\text{C}/1\\,000\\,\\text{ft}\\), tropopause \\(36\\,089\\,\\text{ft}\\) (\\(-56.5^\\circ\\text{C}\\)).", defZh: '气压高度表换算的参考大气模型；近地面 1 hPa ≈ 28 ft。' },
    { lec: 'S6', en: 'QNH / QFE / STD', abbr: 'Altimeter Settings', zh: '修正海压 / 场压 / 标准气压', defEn: 'QNH → elevation on ground; QFE → 0 ft on runway; STD 1013.25 hPa → Flight Levels en-route.', defZh: 'QNH 地面读机场标高；QFE 地面读 0；STD 1013.25 hPa 保证高空垂直间隔统一。' },
    { lec: 'S6', en: 'TA / Transition Layer / TL', abbr: 'TA → STD · TL → QNH', zh: '过渡高度 / 过渡层 / 过渡高度层', defEn: 'Climb: set STD at TA; Descent: set QNH at TL; layer thickness ≥ 1,000 ft.', defZh: '爬升过 TA 切 STD，下降过 TL 切回 QNH；两者之间过渡层厚度不少于 1,000 ft。' },
    { lec: 'S6', en: 'Cold Temperature Error', abbr: '4 ft / °C / 1,000 ft', zh: '低温高度误差', defEn: "In cold air, pressure levels compress and the altimeter OVERREADS: 'From hot to cold, look out below!'", defZh: '冷空气密度大导致气压面被压低：高度表读数偏高、飞机实际更低，易发进近撞地。' },
    { lec: 'S6', en: 'TOD & 3° Descent Rule', abbr: 'Δh/300 · Vz ≈ 5×GS', zh: '下降顶点与 3° 规则', defEn: "\\(3^\\circ \\approx 300\\,\\text{ft/NM} \\approx 5\\% \\Rightarrow \\text{TOD} = \\Delta h/300\\) and \\(V_z \\approx 5 \\times \\text{GS}\\).", defZh: '同一 3° 轨迹角规则的两个核心工程用法：算下降起始距离与匹配下降率。' }
  ],

  examTraps: [
    {
      lec: 'S2–S5',
      titleEn: "Trap 1 · West Variation Sign",
      titleZh: "陷阱 1 · 西磁偏角符号",
      wrong: "\\(\\text{Var} = 5^\\circ\\text{W} \\Rightarrow \\text{MT} = 090^\\circ - 5^\\circ = 085^\\circ\\)",
      right: "West variation is NEGATIVE (\\(-5^\\circ\\)) \\(\\Rightarrow \\text{MT} = 090^\\circ - (-5^\\circ) = 095^\\circ\\) ('True to Mag: East is Least, West is Best')",
      zh: "口诀：真→磁「东减西加」，磁→真「东加西减」。西偏为负，代入 \\(\\text{MT} = \\text{TT} - \\text{Var}\\) 必然负负得正！"
    },
    {
      lec: 'S4–S6',
      titleEn: "Trap 2 · Left Drift Sign (\\(X < 0\\))",
      titleZh: "陷阱 2 · 左偏流角符号",
      wrong: "Right crosswind \\(\\rightarrow\\) left drift \\(10^\\circ\\) \\(\\Rightarrow \\text{MH} = 095^\\circ - 10^\\circ = 085^\\circ\\)",
      right: "Left drift \\(\\rightarrow X = -10^\\circ \\Rightarrow \\text{MH} = \\text{MT} - (-10^\\circ) = 105^\\circ\\) (turn nose RIGHT into the wind!)",
      zh: "右侧来风把飞机吹向左（\\(X\\) 为负），机头必须向右顶风修正，\\(\\text{MH} = \\text{MT} - (-X)\\) 数值变大！"
    },
    {
      lec: 'S2–S5',
      titleEn: "Trap 3 · Longitude Spacing on a Parallel",
      titleZh: "陷阱 3 · 经差直接当海里",
      wrong: "At \\(60^\\circ\\text{N}\\), \\(1^\\circ\\) of longitude \\(= 60\\,\\text{NM}\\)",
      right: "\\(1'\\text{ lon} = \\cos\\varphi\\,\\text{NM} \\Rightarrow\\) at \\(60^\\circ\\text{N}\\): \\(60' \\times \\cos 60^\\circ = 30\\,\\text{NM}\\) (otherwise 2× error!)",
      zh: "\\(1\\,\\text{NM} = 1'\\) 弧长仅在经线（大圆）上成立；东西向纬线距离永远必须乘 \\(\\cos\\varphi\\)！"
    },
    {
      lec: 'S5',
      titleEn: "Trap 4 · Straight Line on Mercator Chart",
      titleZh: "陷阱 4 · 墨卡托图上的直线",
      wrong: "A straight line on a Mercator chart is the shortest path (Great Circle)",
      right: "On Mercator, a straight line is a RHUMB LINE (constant heading) — LONGER than the Great Circle!",
      zh: "墨卡托图把等角航线画成直线，大圆航线反而弯向极地但更短（\\(30^\\circ\\text{N}\\) 跨 \\(120^\\circ\\) 经度短 \\(326\\,\\text{NM}\\)）。"
    },
    {
      lec: 'S5',
      titleEn: "Trap 5 · Measuring TT on Page Grid Vertical",
      titleZh: "陷阱 5 · 用图框竖线量真航迹",
      wrong: "Align the plotter with the sheet margin or chart grid vertical",
      right: "Always measure clockwise from the LOCAL MERIDIAN (True North), especially on Lambert charts!",
      zh: "在圆锥投影（Lambert）中经线向极地收敛，不与图框平行；必须以当地经线（真北）起量。"
    },
    {
      lec: 'S3',
      titleEn: "Trap 6 · Confusing RB, QDM, and VOR Radial",
      titleZh: "陷阱 6 · 混淆三个方位角基准",
      wrong: "VOR Radial = Bearing TO station; or Relative Bearing measured from North",
      right: "RB = nose → station (ADF); QDM = North → station (TO); Radial = station → aircraft (\\(\\text{FROM} = \\text{QDM} \\pm 180^\\circ\\))",
      zh: "记住三基准：相对方位自机头，方位自北向台，径向线自台向外（\\(\\pm 180^\\circ\\) 且须统一磁基准）。"
    },
    {
      lec: 'S3',
      titleEn: "Trap 7 · Forgetting \\(\\pmod{360^\\circ}\\) or Wrong Left/Right Reference",
      titleZh: "陷阱 7 · 忘做模 360° 或左右判断错基准",
      wrong: "\\(\\text{HDG } 350^\\circ + \\text{RB } 45^\\circ = 395^\\circ\\); or testing Left/Right using bearing instead of current heading",
      right: "\\(395^\\circ - 360^\\circ = 035^\\circ\\). Side check: \\(\\text{RB} = \\text{BRG} - \\text{HDG}_{\\text{current}}\\) (\\(\\lt 180^\\circ\\) right, \\(\\gt 180^\\circ\\) left).",
      zh: "方位角永远落在 \\(000^\\circ\\text{–}360^\\circ\\)；判断导航台在左还是在右，基准永远是当前机头航向。"
    },
    {
      lec: 'S5',
      titleEn: "Trap 8 · Treating DME Reading as Ground Distance (or Ignoring DME Offset)",
      titleZh: "陷阱 8 · 把 DME 当水平距离或忽略偏置差",
      wrong: "DME = 5 NM means 5 NM along ground, or D6.2 FG equals D6.2 FJR",
      right: "DME reads SLANT RANGE (\\(\\sqrt{D_{\\text{gnd}}^2 + h^2}\\)), and collocated/offset beacons differ (e.g. LFMT: D6.2 FG = D6.5 FJR)!",
      zh: "DME 测的是空间斜距；同时务必看清台名后缀（如 LFMT 图上 FAF 为 D6.2 FG，对应 FJR 台为 D6.5 FJR）。"
    },
    {
      lec: 'S5',
      titleEn: "Trap 9 · Equating 2D/3D Approach with Accuracy Grade",
      titleZh: "陷阱 9 · 把 2D/3D 当精度等级",
      wrong: "Every 3D approach is a precision ILS approach",
      right: "2D = lateral guidance only (MDA); 3D = lateral + vertical guidance (includes Precision ILS and APV).",
      zh: "2D/3D 描述的是引导维度，3D 不等同于精密进近。"
    },
    {
      lec: 'S6',
      titleEn: "Trap 10 · Three Vertical Readings = Three Instruments?",
      titleZh: "陷阱 10 · 三种读数误当三块表",
      wrong: "Separate hardware instruments for AGL, AMSL, and FL",
      right: "Only TWO instruments: Radio Altimeter (AGL) and ONE Baro Altimeter (QNH → AMSL; STD → FL).",
      zh: "只有两块表！海拔与高度层共用同一块气压高度表，切换的只是基准气压窗口。"
    },
    {
      lec: 'S6',
      titleEn: "Trap 11 · Resetting Altimeter at TA During Descent",
      titleZh: "陷阱 11 · 上升下降都在 TA 切基准",
      wrong: "Reset at 5,000 ft (TA) during both climb and descent",
      right: "Climb: QNH → STD at TA; Descent: STD → QNH at TL (Transition Layer \\(\\ge 1\\,000\\,\\text{ft}\\)).",
      zh: "上升过过渡高度 TA 切 STD，下降过过渡高度层 TL 切回 QNH；两个方向在不同面切换！"
    },
    {
      lec: 'S6',
      titleEn: "Trap 12 · Cold Temperature Error Sign & High-Altitude 28 ft/hPa",
      titleZh: "陷阱 12 · 低温读数方向与 28 ft 适用范围",
      wrong: "In cold air the altimeter reads too low; \\(1\\,\\text{hPa} = 28\\,\\text{ft}\\) holds at FL 300",
      right: "Cold air → altimeter OVERREADS (true aircraft LOWER: 'From hot to cold, look out below'). \\(28\\,\\text{ft/hPa}\\) is valid near surface only.",
      zh: "冷天空气密，等压面下降，表读偏高、真实更低；高空 \\(1\\,\\text{hPa}\\) 对应远大于 \\(28\\,\\text{ft}\\)。"
    }
  ],

  quizQuestions: [
    {
      lec: 'S1',
      qEn: "During an in-flight failure or weather deterioration, what is the absolute pilot task hierarchy taught in Class 1?",
      qZh: "空中遭遇突发故障或恶劣天气时，飞行员绝对的任务优先级顺序是什么？",
      opts: [
        "Communicate \\(\\rightarrow\\) Navigate \\(\\rightarrow\\) Aviate",
        "Aviate \\(\\rightarrow\\) Navigate \\(\\rightarrow\\) Communicate",
        "Navigate \\(\\rightarrow\\) Aviate \\(\\rightarrow\\) Communicate",
        "Aviate \\(\\rightarrow\\) Communicate \\(\\rightarrow\\) Navigate"
      ],
      ans: 1,
      expEn: "Golden rule (Class 1 / TD 1 Ex.3): \\(\\text{AVIATE} \\rightarrow \\text{NAVIGATE} \\rightarrow \\text{COMMUNICATE}\\). 'If the aircraft is not flown under control, navigation has no meaning.'",
      expZh: "黄金法则：先操纵（Aviate），再导航（Navigate），最后通信（Communicate）。失去姿态与速度控制，导航毫无意义。"
    },
    {
      lec: 'S1 / TD1',
      qEn: "What is the exact meaning of \\(\\text{TAS} = 140\\,\\text{kt}\\) for a 15-minute leg, and how long does \\(210\\,\\text{NM}\\) take at \\(140\\,\\text{kt}\\) (TD 1 Ex.2)?",
      qZh: "速度 140 kt 飞 15 分钟能飞多远？飞完 210 NM 需要多少小时多少分钟（TD 1 练习 2）？",
      opts: [
        "30 NM · 1 h 20 min",
        "35 NM · 1 h 30 min",
        "40 NM · 1 h 45 min",
        "35 NM · 2 h 00 min"
      ],
      ans: 1,
      expEn: "\\(15\\,\\text{min} = 0.25\\,\\text{h} \\Rightarrow 140 \\times 0.25 = 35\\,\\text{NM}\\). \\(t = \\frac{210}{140} = 1.5\\,\\text{h} = 1\\,\\text{h}\\,30\\,\\text{min}\\).",
      expZh: "15 分钟即 0.25 小时，\\(140 \\times 0.25 = 35\\,\\text{NM}\\)；\\(210 \\div 140 = 1.5\\,\\text{h} = 1\\,\\text{h}\\,30\\,\\text{min}\\)。"
    },
    {
      lec: 'S1',
      qEn: "Which ICAO airspace class starts at FL 180 and permits IFR flights ONLY with mandatory ATC clearance?",
      qZh: "在 A 到 G 类空域中，哪一类从 FL 180 起算且仅允许 IFR 仪表飞行？",
      opts: ["Class A", "Class B", "Class E", "Class G"],
      ans: 0,
      expEn: "Class A begins at FL 180 and above: IFR only, ATC clearance mandatory. Control strictness decreases from A to G.",
      expZh: "A 类空域管制最严格（FL180 及以上，仅限 IFR）；从 A 到 G，ATC 管制程度逐级递减。"
    },
    {
      lec: 'S2',
      qEn: "Why do modern GNSS/FMS systems compute coordinates on the WGS-84 ellipsoid rather than the physical Geoid?",
      qZh: "为什么大地水准面更接近真实地球，现代导航计算（GPS/FMS）却仍以 WGS-84 椭球体为基准？",
      opts: [
        "Because the Geoid ignores Earth's gravity",
        "Because the ellipsoid trades physical irregularity for an exact mathematical reference",
        "Because WGS-84 is a perfect 40,000 km sphere",
        "Because the Geoid only exists at the poles"
      ],
      ans: 1,
      expEn: "The Geoid reflects gravity anomalies and cannot be expressed by a simple closed formula. WGS-84 (\\(a = 6\\,378\\,137\\,\\text{m}\\), \\(f = 1/298.257\\)) is the computable global standard.",
      expZh: "大地水准面因重力异常而不规则、无法简单公式化；WGS-84 旋转椭球体「以部分物理真实性换取数学可计算性」，成为全球导航共同语言。"
    },
    {
      lec: 'S2 / TD2',
      qEn: "Convert the coordinate \\(31^\\circ 30'\\text{N}\\) into decimal degrees and identify its hemispheres (TD 2 Ex.2).",
      qZh: "将纬度 \\(31^\\circ 30'\\text{N}\\) 换算为十进制度，并指出所处半球（TD 2 练习 2）：",
      opts: [
        "31.30° · Northern Hemisphere",
        "31.50° · Northern Hemisphere",
        "31.60° · Southern Hemisphere",
        "30.50° · Eastern Hemisphere"
      ],
      ans: 1,
      expEn: "\\(31^\\circ + \\frac{30'}{60} = 31.5^\\circ\\text{N}\\) (Northern Hemisphere; since \\(1^\\circ = 60'\\), never write \\(31.30^\\circ\\)!).",
      expZh: "1° = 60′，所以 \\(30' \\div 60 = 0.5^\\circ\\)，即 \\(31.5^\\circ\\)（北半球，切勿写成 31.30°）。"
    },
    {
      lec: 'S2',
      qEn: "Given True Track \\(\\text{TT} = 120^\\circ\\) and Magnetic Variation \\(\\text{Var} = 10^\\circ\\text{W}\\) (\\(-10^\\circ\\)), what is the Magnetic Track (\\(\\text{MT}\\))?",
      qZh: "已知真航迹 \\(\\text{TT} = 120^\\circ\\)，当地磁差 \\(\\text{Var} = 10^\\circ\\text{W}\\)（\\(-10^\\circ\\)），磁航迹 \\(\\text{MT}\\) 是多少？",
      opts: ["110°", "120°", "130°", "100°"],
      ans: 2,
      expEn: "\\(\\text{MT} = \\text{TT} - \\text{Var} = 120^\\circ - (-10^\\circ) = 130^\\circ\\). Classic sign trap: minus-a-negative becomes plus when variation is West!",
      expZh: "代入 \\(\\text{MT} = \\text{TT} - \\text{Var} = 120^\\circ - (-10^\\circ) = 130^\\circ\\)（真→磁：东减西加，西差负负得正）。"
    },
    {
      lec: 'S2',
      qEn: "Along the \\(60^\\circ\\text{N}\\) parallel, what real ground distance corresponds to a longitude difference of \\(1^\\circ\\)?",
      qZh: "在北纬 \\(60^\\circ\\text{N}\\) 纬线上，\\(1^\\circ\\) 经度差对应的实际距离是多少海里？",
      opts: ["60 NM", "45 NM", "30 NM", "15 NM"],
      ans: 2,
      expEn: "Along a parallel of latitude \\(\\varphi\\): \\(D = \\Delta\\lambda \\times 60 \\times \\cos\\varphi = 1 \\times 60 \\times \\cos 60^\\circ = 30\\,\\text{NM}\\).",
      expZh: "纬线上 \\(1'\\) 经度 \\(= \\cos\\varphi\\,\\text{NM}\\)，因此在 \\(60^\\circ\\text{N}\\) 上 \\(1^\\circ\\) 经度 \\(= 60 \\times \\cos 60^\\circ = 30\\,\\text{NM}\\)。"
    },
    {
      lec: 'S2 / TD1',
      qEn: "An aircraft departs at 22:45 UTC with a planned EET of 1 h 35 min. What is the ETA in UTC (TD 1 Ex.5)?",
      qZh: "飞机于 22:45 UTC 起飞，预计飞行 1 小时 35 分，到达时间（ETA UTC）是多少（TD 1 练习 5）？",
      opts: ["23:20 UTC same day", "00:20 UTC next day (J+1)", "01:20 UTC next day", "23:80 UTC same day"],
      ans: 1,
      expEn: "\\(22:45 + 1\\,\\text{h}\\,35\\,\\text{min} = 24:20 \\equiv 00:20\\,\\text{UTC}\\) on the NEXT calendar day (date crosses midnight UTC).",
      expZh: "\\(22:45 + 1\\,\\text{h}\\,35\\,\\text{min} = 24:20\\)，即次日（J+1）00:20 UTC，跨过世界时午夜日期变更。"
    },
    {
      lec: 'S2',
      qEn: "A flight departs Paris at 09:00 local winter time (UTC+1) for an 11 h 30 flight to Shanghai (UTC+8). What is the local arrival time in Shanghai?",
      qZh: "航班于巴黎冬令时（UTC+1）09:00 起飞，飞行 11 小时 30 分前往上海（UTC+8），落地上海当地时间是几点？",
      opts: ["20:30 same day", "02:30 next day", "03:30 next day", "04:30 next day"],
      ans: 2,
      expEn: "3-Step Method: ① \\(09:00 - 1\\,\\text{h} = 08:00\\,\\text{UTC}\\); ② \\(08:00 + 11\\,\\text{h}30 = 19:30\\,\\text{UTC}\\); ③ \\(19:30 + 8\\,\\text{h} = 03:30\\,\\text{local (next day)}\\).",
      expZh: "三步法：① \\(09:00 - 1\\,\\text{h} = 08:00\\,\\text{UTC}\\)；② \\(+11\\,\\text{h}30 = 19:30\\,\\text{UTC}\\)；③ \\(+8\\,\\text{h} =\\) 次日 03:30 当地时间。"
    },
    {
      lec: 'S3',
      qEn: "Maintaining a Magnetic Heading of 090°, your ADF indicates a Relative Bearing of 135°. What are the Magnetic Bearing (QDM) to the station and your VOR Radial?",
      qZh: "飞机保持磁航向 090°，ADF 读出相对方位 135°。导航台的向台方位和飞机所在的 VOR 径向线分别是多少？",
      opts: [
        "QDM 225° · Radial 045°",
        "QDM 045° · Radial 225°",
        "QDM 315° · Radial 135°",
        "QDM 225° · Radial 225°"
      ],
      ans: 0,
      expEn: "\\(\\text{QDM} = \\text{MH} + \\text{RB} = 090^\\circ + 135^\\circ = 225^\\circ\\) (TO). \\(\\text{Radial} = \\text{QDM} \\pm 180^\\circ = 045^\\circ\\) (FROM, aircraft NE of station).",
      expZh: "方位 \\(R = 090^\\circ + 135^\\circ = 225^\\circ\\)（向台 TO）；径向线 \\(= R - 180^\\circ = 045^\\circ\\)（背台 FROM，飞机位于台站东北方）。"
    },
    {
      lec: 'S3',
      qEn: "With Heading 350° and ADF Relative Bearing 045°, what is the station Bearing?",
      qZh: "航向 350°，ADF 相对方位 045°，导航台的方位角是多少？",
      opts: ["395°", "035°", "305°", "215°"],
      ans: 1,
      expEn: "\\(\\text{BRG} = 350^\\circ + 45^\\circ = 395^\\circ \\pmod{360^\\circ} = 035^\\circ\\).",
      expZh: "\\(350^\\circ + 45^\\circ = 395^\\circ\\)，超过 \\(360^\\circ\\) 须减 \\(360^\\circ\\)，得 035°。"
    },
    {
      lec: 'S3',
      qEn: "If the station lies on Magnetic Bearing 225° and your aircraft turns to Heading 270°, where is the station relative to your nose?",
      qZh: "若导航台位于方位 225°，而你的航向改为 270°，此时导航台在飞机的哪一侧？",
      opts: ["Ahead right (045°)", "On the LEFT (315°, 45° aft-left)", "Dead ahead (000°)", "On the RIGHT (135°)"],
      ans: 1,
      expEn: "\\(\\text{RB} = \\text{BRG} - \\text{HDG} = 225^\\circ - 270^\\circ = -45^\\circ \\equiv 315^\\circ\\). Since \\(315^\\circ > 180^\\circ\\), the station is on your LEFT.",
      expZh: "\\(\\text{RB} = 225^\\circ - 270^\\circ = -45^\\circ \\equiv 315^\\circ\\)；因为 \\(> 180^\\circ\\)，导航台在飞机左侧（左后方 45°）。"
    },
    {
      lec: 'S4 / TD3',
      qEn: "Training case (TD 3 Ex.3): Desired track 090°, TAS 140 kt, Wind 180°/20 kt (pure crosswind from South). Approximately what Heading and GS result?",
      qZh: "TD 3 练习 3 算例：预定航迹 090°，TAS = 140 kt，正南侧风 180°/20 kt。所需航向与约略地速是多少？",
      opts: [
        "Turn left (~082°) · GS ≈ 160 kt",
        "Turn right (~098°, WCA ≈ +8.2°) · GS ≈ 138.6 kt (≈ 140 kt)",
        "Keep 090° · GS = 120 kt",
        "Turn right (~110°) · GS = 140 kt"
      ],
      ans: 1,
      expEn: "Wind from 180° hits the RIGHT side of an eastbound track (090°), so turn RIGHT into wind: \\(\\sin(\\text{WCA}) \\approx 20/140 \\Rightarrow \\text{WCA} \\approx +8.2^\\circ \\Rightarrow \\text{HDG} \\approx 098^\\circ\\). Pure crosswind leaves \\(\\text{GS} = 140\\cos(8.2^\\circ) \\approx 138.6\\,\\text{kt}\\).",
      expZh: "飞 090° 遇 180° 南风来自右侧，机头须向右修正约 \\(\\arcsin(20/140) \\approx +8.2^\\circ\\)（航向 098°）；纯侧风地速略小于真空速 \\(\\approx 138.6\\,\\text{kt}\\)。"
    },
    {
      lec: 'S4',
      qEn: "An aircraft flies at \\(\\text{TAS} = 120\\,\\text{kt}\\) with a 30 kt wind at angle \\(\\alpha = 60^\\circ\\) (front-left, \\(\\sin 60^\\circ \\approx 0.8\\), \\(\\cos 60^\\circ = 0.5\\)). Find drift \\(X\\) and GS.",
      qZh: "飞机真空速 \\(\\text{TAS} = 120\\,\\text{kt}\\)，风速 30 kt，风角 \\(\\alpha = 60^\\circ\\)（左前方顶风，\\(\\sin 60^\\circ \\approx 0.8\\)，\\(\\cos 60^\\circ = 0.5\\)），偏流 \\(X\\) 与地速 GS 各是多少？",
      opts: ["\\(X = +12^\\circ\\) (right), \\(\\text{GS} = 105\\,\\text{kt}\\)", "\\(X = -12^\\circ\\) (left), \\(\\text{GS} = 135\\,\\text{kt}\\)", "\\(X = +15^\\circ\\), \\(\\text{GS} = 90\\,\\text{kt}\\)", "\\(X = +6^\\circ\\), \\(\\text{GS} = 105\\,\\text{kt}\\)"],
      ans: 0,
      expEn: "\\(F_b = 60/120 = 0.5\\); \\(X_m = 0.5 \\times 30 = 15^\\circ\\); \\(X = 15 \\times 0.8 = +12^\\circ\\) (wind from left pushes aircraft right). \\(V_{\\text{eff}} = 30 \\times 0.5 = 15\\,\\text{kt}\\) (head) \\(\\Rightarrow \\text{GS} = 120 - 15 = 105\\,\\text{kt}\\).",
      expZh: "\\(F_b = 0.5\\)，\\(X_m = 15^\\circ\\)，\\(X = 15 \\times 0.8 = +12^\\circ\\)（左风右偏）；顶风 \\(V_{\\text{eff}} = 15\\,\\text{kt}\\)，\\(\\text{GS} = 120 - 15 = 105\\,\\text{kt}\\)。"
    },
    {
      lec: 'S4',
      qEn: "Using Dead Reckoning (DR) at \\(\\text{TAS} = 120\\,\\text{kt}\\) for 30 minutes (60 NM), what is the radius of the arrival uncertainty circle?",
      qZh: "航位推算（DR）飞行，\\(\\text{TAS} = 120\\,\\text{kt}\\)，飞行 30 分钟，到达时的不确定圈半径是多少？",
      opts: ["12 NM", "6 NM", "3 NM", "24 NM"],
      ans: 1,
      expEn: "\\(R = \\frac{\\text{TAS}}{10} \\times t_{\\text{hours}} = 12\\,\\text{NM/h} \\times 0.5\\,\\text{h} = 6\\,\\text{NM}\\).",
      expZh: "不确定圈半径规则：每飞行 1 小时 \\(= \\text{TAS} / 10 = 12\\,\\text{NM}\\)；飞行 30 分钟即 0.5 小时，半径为 \\(6\\,\\text{NM}\\)。"
    },
    {
      lec: 'S5',
      qEn: "On a Mercator chart, what path does a straight line between two points A and B represent?",
      qZh: "在墨卡托（Mercator）投影航图上，连接 A、B 两点的直线代表什么航线？",
      opts: [
        "Great Circle (shortest distance)",
        "Rhumb Line / Loxodrome (constant heading, longer than Great Circle)",
        "DME Arc",
        "Exact polar geodesic"
      ],
      ans: 1,
      expEn: "Mercator trap: rhumb lines are straight lines, while the shorter Great Circle bows toward the pole!",
      expZh: "墨卡托图核心特性：等角航线（Rhumb Line）是直线，大圆航线弯向极地但更短。"
    },
    {
      lec: 'S5',
      qEn: "What is the standard chronological sequence of the 6 phases of an IFR flight (TD 3 Ex.4)?",
      qZh: "一次标准 IFR 仪表飞行的 6 个阶段正确顺序是什么（TD 3 练习 4）？",
      opts: [
        "Airport \\(\\rightarrow\\) STAR \\(\\rightarrow\\) En-route \\(\\rightarrow\\) SID \\(\\rightarrow\\) Approach \\(\\rightarrow\\) Runway",
        "Airport \\(\\rightarrow\\) SID \\(\\rightarrow\\) En-route \\(\\rightarrow\\) STAR \\(\\rightarrow\\) Approach \\(\\rightarrow\\) Runway",
        "Airport \\(\\rightarrow\\) En-route \\(\\rightarrow\\) SID \\(\\rightarrow\\) STAR \\(\\rightarrow\\) Approach \\(\\rightarrow\\) Runway",
        "Airport \\(\\rightarrow\\) SID \\(\\rightarrow\\) Approach \\(\\rightarrow\\) En-route \\(\\rightarrow\\) STAR \\(\\rightarrow\\) Runway"
      ],
      ans: 1,
      expEn: "SID = Standard Instrument Departure (runway → en-route); STAR = Standard Terminal Arrival Route (en-route → approach).",
      expZh: "机场 → SID（标准离场）→ En-route（航路）→ STAR（标准进场）→ Approach（进近）→ 跑道。"
    },
    {
      lec: 'S5',
      qEn: "What is the fundamental distinction between a 2D and a 3D instrument approach?",
      qZh: "二维进近（2D）与三维进近（3D）的本质区别是什么？",
      opts: [
        "2D is VFR; 3D is IFR",
        "2D provides lateral guidance only (MDA); 3D provides BOTH lateral and vertical guidance (DA)",
        "3D always means centimetric GNSS precision",
        "2D cannot use DME distances"
      ],
      ans: 1,
      expEn: "2D / 3D refers to guidance dimensions (lateral only vs lateral + vertical), NOT accuracy classification!",
      expZh: "2D/3D 是引导维度：2D 只有横向引导（如 LOC/VOR，用 MDA），3D 兼有横向与垂直引导（如 ILS 或 APV，用 DA）。"
    },
    {
      lec: 'S6',
      qEn: "How many distinct hardware instruments are required to obtain Height (AGL), Altitude (AMSL), and Flight Level (FL)?",
      qZh: "同一时刻获取真高（AGL）、海拔（AMSL）、飞行高度层（FL）三种读数，一共用到几种仪表？",
      opts: [
        "3 separate instruments",
        "2 instruments: Radio Altimeter (AGL) + 1 Barometric Altimeter (QNH → AMSL, STD → FL)",
        "1 single barometric altimeter",
        "2 instruments: GNSS and VSI"
      ],
      ans: 1,
      expEn: "Three vertical references, TWO instruments: Radio Altimeter for AGL, and ONE Baro Altimeter whose reference window switches between QNH and STD.",
      expZh: "三种垂直读数、两种仪表：离地高度用无线电高度表；海拔与高度层共用同一块气压高度表（换的只是基准）。"
    },
    {
      lec: 'S6 / TD4',
      qEn: "In TD 4 Ex.3, a flight is cleared at FL 180 while departure QNH is 1008 hPa. What does 'FL 180' mean?",
      qZh: "在 TD 4 练习 3 中，巡航高度层为 FL 180，出发地 QNH = 1008 hPa。FL 180 的精确物理定义是什么？",
      opts: [
        "18,000 ft geometric height above the runway",
        "18,000 ft pressure altitude above the 1013.25 hPa (STD) isobaric datum",
        "18,000 ft above mean sea level corrected to 1008 hPa",
        "1,800 meters above the terrain"
      ],
      ans: 1,
      expEn: "Flight Levels (FL 180 = 18,000 ft barometric pressure altitude) are ALWAYS referenced to STD 1013.25 hPa — never confuse them with QNH altitude or geometric altitude!",
      expZh: "飞行高度层 FL 180 永远是以标准大气 1013.25 hPa（STD）等压面为基准的 18,000 ft 气压高度，不是真实几何海拔。"
    },
    {
      lec: 'S6',
      qEn: "Your barometric altimeter indicates 5,000 ft in very cold air (\\(\\text{ISA} - 20^\\circ\\text{C}\\)). What is your approximate true altitude?",
      qZh: "极寒天气（\\(\\text{ISA} - 20^\\circ\\text{C}\\)）下，气压高度表显示 5,000 ft，飞机此时的真实海拔高度大约是多少？",
      opts: ["5,400 ft (higher)", "5,000 ft (no error)", "4,600 ft (400 ft lower)", "4,200 ft (800 ft lower)"],
      ans: 2,
      expEn: "\\(\\text{Error} \\approx 4\\,\\text{ft}/^\\circ\\text{C}/1\\,000\\,\\text{ft} = 4 \\times 20 \\times 5 = 400\\,\\text{ft}\\). Cold air → altimeter OVERREADS ('From hot to cold, look out below') → true altitude \\(\\approx 4\\,600\\,\\text{ft}\\)!",
      expZh: "冷天空气密导致高度表读数偏高、飞机实际更低：误差 \\(= 4 \\times 20 \\times 5 = 400\\,\\text{ft}\\) → 真实高度 \\(\\approx 4\\,600\\,\\text{ft}\\)！"
    },
    {
      lec: 'S6',
      qEn: "Cruising at FL 180 (18,000 ft), descending on a 3° path to an airport at 600 ft elevation with GS = 140 kt: what are your TOD and Rate of Descent \\(V_z\\)?",
      qZh: "在 FL 180 巡航，需按 3° 轨迹角下降至标高 600 ft 的机场，地速 GS = 140 kt。下降顶点 TOD 与下降率 \\(V_z\\) 各是多少？",
      opts: [
        "TOD = 58 NM · Vz ≈ 700 ft/min",
        "TOD = 60 NM · Vz ≈ 1,400 ft/min",
        "TOD = 30 NM · Vz ≈ 700 ft/min",
        "TOD = 58 NM · Vz ≈ 420 ft/min"
      ],
      ans: 0,
      expEn: "\\(\\Delta h = 18\\,000 - 600 = 17\\,400\\,\\text{ft}\\). \\(\\text{TOD} = 17\\,400 / 300 = 58\\,\\text{NM}\\). \\(V_z \\approx 5 \\times 140 = 700\\,\\text{ft/min}\\). Time check: \\(17\\,400/700 \\approx 24.9\\,\\text{min}\\) matches \\((58/140)\\times 60\\) ✓!",
      expZh: "\\(\\Delta h = 17\\,400\\,\\text{ft} \\Rightarrow \\text{TOD} = 17\\,400 \\div 300 = 58\\,\\text{NM}\\)；\\(V_z = 5 \\times 140 = 700\\,\\text{ft/min}\\)。"
    },
    {
      lec: 'LFMT 11-1',
      qEn: "On the Montpellier LFMT 11-1 (ILS Z or LOC Z Rwy 30R) chart, what is the DME offset between FG (ILS DME) and FJR (VOR/DME), and how is DA(H) 206'(200') referenced?",
      qZh: "在蒙彼利埃 LFMT 11-1 进近图上，FG 台与 FJR 台的 DME 距离差是多少？决断高 DA(H) 206'(200') 是相对哪个标高？",
      opts: [
        "No offset (0 NM) · Referenced to Apt Elev 17'",
        "FJR reads 0.3 NM GREATER than FG (e.g. D6.2 FG = D6.5 FJR) · Referenced to Rwy 30R thresh 6'",
        "FG reads 0.3 NM greater than FJR · Referenced to Rwy 30R thresh 6'",
        "FJR reads 1.0 NM greater than FG · Referenced to 1013 hPa"
      ],
      ans: 1,
      expEn: "Look at the fixes on the chart: MAP D1.0 FG = D1.3 FJR; 4.0 LOC D4.0 FG = D4.3 FJR; FAF D6.2 FG = D6.5 FJR (exact +0.3 NM FJR offset because FJR sits 0.3 NM further downrange). Also \\(206' - 200' = 6'\\) confirms heights are above Rwy 30R threshold (Rwy 6', NOT Apt Elev 17'!).",
      expZh: "图中所有关键点均显示 FJR 读数比 FG 多 0.3 NM（D6.2 FG = D6.5 FJR）；且 \\(206' - 200' = 6'\\) 说明括号内高（HAT）严格以 30R 跑道入口标高 6 ft 为基准。"
    },
    {
      lec: 'LFMT 11-1',
      qEn: "On LFMT 11-1 at GS = 140 kt on the 3.00° glidepath, what exact ROD is published in the conversion table, and where do you climb during Missed Approach?",
      qZh: "在 LFMT 11-1 图上，地速 140 kt 沿 3.00° 下滑道下降时，表中给出的准确下降率是多少？复飞程序应如何爬升？",
      opts: [
        "700 ft/min · Climb straight ahead to 3,000' then turn left to ESPIG",
        "743 ft/min · Climb straight ahead to 310', turn RIGHT up to 3,000' to intercept R-329 FJR → D6.0 FJR → RIGHT to VOR → ESPIG 3,000'",
        "849 ft/min · Hold at D6.2 FG at 2,000'",
        "637 ft/min · Direct turn south at 580'"
      ],
      ans: 1,
      expEn: "The LFMT conversion table gives exact \\(743\\,\\text{ft/min}\\) for 140 kt on a \\(3.00^\\circ\\) path (\\(140 \\times 101.27 \\times \\tan 3^\\circ = 743\\,\\text{ft/min}\\); mental rule \\(5 \\times 140 = 700\\)). Missed Approach turns RIGHT (avoiding terrain to W/SW) via R-329 FJR up to 3,000' to D6.0 FJR, then RIGHT to VOR → ESPIG 3,000'.",
      expZh: "精确算表读数为 743 ft/min（对应精确 3.00° = 318.4 ft/NM）；复飞先直爬 310'，右转爬 3,000' 切 R-329 至 D6.0 FJR，再右转进 FJR VOR 并回 ESPIG 等待在 3,000'。"
    }
  ],

  lfmtZones: {
    all: {
      badge: "COMPLETE PLATE OVERVIEW · 全图总览",
      title: "LFMT/MPL 11-1 — Montpellier/Méditerranée ILS Z or LOC Z Rwy 30R",
      titleZh: "蒙彼利埃地中海机场 (LFMT) 30R 跑道 ILS Z / LOC Z 仪表进近图全解析",
      box: { top: 2, left: 6, width: 88, height: 95 },
      bodyEn: "This Jeppesen Chart <strong>11-1</strong> (Eff/dated <code>30 OCT 26</code>, PANS OPS) governs both the <strong>3D Precision ILS Z</strong> approach (Glideslope <code>3.00°</code>, <code>DA(H) 206'–226'</code>) and the <strong>2D Non-Precision LOC Z (GS out)</strong> approach (CDFA <code>DA/MDA(H) 330'(324')</code>) to <strong>Runway 30R</strong> at Montpellier, France. Every red handwritten note on the classroom sheet corresponds to the standard 6 reading zones — click buttons ①–⑥ above to inspect each section with exact aviation calculations.",
      bodyZh: "这是法国蒙彼利埃机场（LFMT）30R 跑道的 Jeppesen <strong>11-1 仪表进近图</strong>（PANS OPS 标准），同时涵盖 <strong>3D 精密进近（ILS Z）</strong> 与 <strong>2D 非精密进近（LOC Z, 下滑道失效）</strong> 两套程序。图中原先所有的红笔课堂笔记，已系统梳理为以下 6 个标准读图区，点击上方 ①–⑥ 按钮可逐区高亮拆解。"
    },
    header: {
      badge: "ZONE ① · HEADER & COMMS",
      title: "Airport ID, Runway, Approach Name & Sequential Radio Frequencies",
      titleZh: "图头识别与从上至下无线电调频顺序",
      box: { top: 3.5, left: 10, width: 80, height: 8.5 },
      bodyEn: "<ul style='margin:0;padding-left:18px;'><li><strong>Airport & Chart:</strong> <code>LFMT/MPL</code> (Montpellier/Méditerranée, France), Index <code>11-1</code> = First ILS/LOC approach chart.</li><li><strong>Approach Title:</strong> <code>ILS Z or LOC Z Rwy 30R</code> (<code>Z</code> = primary PBN/conventional procedure among Z/Y variants).</li><li><strong>Comms Strip (Left → Right = Flight Chronology):</strong> <code>ATIS 124.130</code> (weather & QNH) → <code>MONTPELLIER Approach 130.855 / 131.055</code> → <code>Tower 118.780</code> (North incl. 12L/30R) / <code>118.205</code> (South incl. 12R/30L) → <code>Ground 121.955</code>.</li></ul>",
      bodyZh: "<ul style='margin:0;padding-left:18px;'><li><strong>机场与图号：</strong><code>LFMT/MPL</code>（法国蒙彼利埃），<code>11-1</code> 表示 30R 跑道主 ILS/LOC 图。</li><li><strong>通信频率（左→右即飞行先后）：</strong><code>ATIS 124.130</code> 抄收本场天气与 QNH → <code>Approach 130.855/131.055</code> 进近管制 → <code>Tower 118.780</code>（管含 30R 在内的北跑道）→ <code>Ground 121.955</code> 地面滑行管制。</li></ul>"
    },
    briefing: {
      badge: "ZONE ② · BRIEFING STRIP & MISSED APCH",
      title: "Briefing Strip Summary, Altitude References & Missed Approach Procedure",
      titleZh: "进近简令条、三类基准设置与两套复飞程序",
      box: { top: 12, left: 10, width: 80, height: 12.5 },
      bodyEn: "<ul style='margin:0;padding-left:18px;'><li><strong>Briefing Boxes:</strong> LOC <code>FG 108.55</code> | Final Apch Crs <code>303°</code> | FAF <code>D6.2 FG</code> at <code>2000'(1994')</code> | ILS DA(H) Refer to Minimums | <code>Apt Elev 17'</code> vs <code>Rwy 6'</code> (heights subtract <code>6'</code>!).</li><li><strong>Barometric Strip:</strong> <code>Alt Set: hPa</code> | <code>Trans level: By ATC</code> | <code>Trans alt: 5000'</code> (set QNH at TL on descent, STD at 5,000' on missed approach climb!).</li><li><strong>Missed Approach (ILS):</strong> Climb straight ahead to <code>310'</code>, turn <strong>RIGHT</strong> up to <code>3000'</code> intercepting <code>R-329 FJR</code> to <code>D6.0 FJR</code>, turn RIGHT (<code>MAX 185 KT</code>) to VOR, then join <code>ESPIG</code> hold at <code>3000'</code>. <em>(LOC GS out: do not turn before MAP D1.0 FG!)</em></li></ul>",
      bodyZh: "<ul style='margin:0;padding-left:18px;'><li><strong>简令条关键参数：</strong>航向道 <code>FG 108.55</code>；最终进近航迹 <code>303°</code>；FAF <code>D6.2 FG</code> 要求 <code>2000' (1994')</code>（验证：<code>2000 - 1994 = 6'</code>，确认高以跑道入口 6 ft 为准，非机场标高 17 ft！）。</li><li><strong>过渡高与气压单位：</strong>气压单位 <code>hPa</code>，过渡高度层 <code>By ATC</code>，过渡高度 <code>5000'</code>。</li><li><strong>复飞程序：</strong>直爬 <code>310'</code> 右转爬升至 <code>3000'</code> 切 <code>R-329 FJR</code> 到 <code>D6.0 FJR</code>，右转（≤185 kt）回台再进 <code>ESPIG 3000'</code> 等待（LOC 进近需飞过 MAP 后才可转弯）。</li></ul>"
    },
    msa: {
      badge: "ZONE ③ · MSA FJR VOR",
      title: "Minimum Sector Altitude (MSA) Centered on FREJORGUES VOR (FJR)",
      titleZh: "以 FJR VOR 为中心的 25 NM 最低扇区安全高度 (MSA)",
      box: { top: 24.5, left: 73, width: 17, height: 18 },
      bodyEn: "<ul style='margin:0;padding-left:18px;'><li><strong>Sector 1 (North / NW, inbound tracks between <code>084°</code> and <code>194°</code>):</strong> <code>5000'</code> (higher terrain north towards Cévennes) — reduced to <code>4800'</code> or <code>1900'</code> within <code>9 NM</code> if DME available.</li><li><strong>Sector 2 (South / East / Sea):</strong> <code>2800'</code> — reduced to <code>2300'</code> or <code>1900'</code> within <code>9 NM</code> with DME.</li><li><strong>Exam Key Point:</strong> Bearings shown inside the MSA circle are tracks <strong>TOWARDS</strong> the FJR VOR facility, guaranteeing at least <code>1,000 ft</code> obstacle clearance within <code>25 NM</code>.</li></ul>",
      bodyZh: "<ul style='margin:0;padding-left:18px;'><li><strong>1 扇区（北/西北山地侧，向台航迹 084°–194°）：</strong><code>5000'</code>（有 DME 时可降至 4800'，9 NM 内 1900'）。</li><li><strong>2 扇区（南/东海岸侧）：</strong><code>2800'</code>（有 DME 降为 2300'，9 NM 内 1900'）。</li><li><strong>必考考点：</strong>MSA 扇区边界角度为<strong>向台（TO FJR）航迹</strong>，半径 25 NM 内至少提供 1,000 ft 超障余度。</li></ul>"
    },
    plan: {
      badge: "ZONE ④ · PLAN VIEW",
      title: "Plan View: Navaids, Hold Pattern, DME Offset & Transition Routing",
      titleZh: "平面俯视图：导航台、ESPIG 等待程序与 0.3 NM DME 偏置",
      box: { top: 24.5, left: 10, width: 80, height: 34.5 },
      bodyEn: "<ul style='margin:0;padding-left:18px;'><li><strong>Two Key Stations:</strong> <code>FJR VOR/DME 114.45</code> (on airport north side) and ILS/DME <code>FG 108.55</code> (Course <code>303°</code>) + Locator <code>339 FG</code>.</li><li><strong>Crucial 0.3 NM Offset:</strong> Because FJR DME is <code>0.3 NM</code> further downrange than FG DME, every fix shows dual distances: <code>D1.0 FG = D1.3 FJR [ML30R]</code>, <code>D4.0 FG = D4.3 FJR</code>, <code>D6.2 FG = D6.5 FJR [FF30R]</code>, <code>ESPIG D6.7 FG = D7.0 FJR</code>!</li><li><strong>IAF & Holding at ESPIG:</strong> Turn right/inbound <code>304°</code>, outbound <code>124°</code> (Right turns, standard! Wait: <code>304°</code> inbound leg, right turn outbound <code>124°</code>, <code>MHA 2000'</code>, <code>MAX 220 KT / FL080</code>, <code>1400T</code> = 1,400 ft above terrain?). Note also restricted areas <code>LF(R)-2173A / 108C</code> surrounding the coastline.</li><li><strong>Recommended Altitudes Table (LOC GS out):</strong> Gives FJR DME vs FG DME check altitudes every 1 NM (e.g., at <code>4.0 FG DME</code> = <code>1300'</code>).</li></ul>",
      bodyZh: "<ul style='margin:0;padding-left:18px;'><li><strong>双台偏置（极易考）：</strong>本场有 <code>FJR VOR/DME 114.45</code> 与跑道侧 <code>ILS DME FG 108.55</code>，二者相距 <code>0.3 NM</code>，故图上同一位置全部给出双距离（如 FAF 为 <code>D6.2 FG = D6.5 FJR</code>）。</li><li><strong>IAF 起始进近与等待：</strong><code>ESPIG</code> 为 IAF（<code>D6.7 FG / D7.0 FJR</code>），等待航线入航 <code>304°</code>、出航 <code>124°</code>、最低等待高度 <code>MHA 2000'</code>、限速 <code>MAX 220 KT</code>、最大高度 <code>FL080</code>。</li><li><strong>LOC 下滑道失效对照表：</strong>左下角按 FJR DME 列出建议高度（2.0–6.0 NM），中下部按 FG DME 列出（2.0–6.0 NM，如 D4.0 FG 对应 1300'），供 2D 非精密进近交叉核对。</li></ul>"
    },
    profile: {
      badge: "ZONE ⑤ · PROFILE VIEW & ROD TABLE",
      title: "Vertical Profile, 3.00° Glidepath Geometry & Speed → ROD Table",
      titleZh: "垂直剖面图：3.00° 下滑道计算与地速-下降率换算表",
      box: { top: 57, left: 10, width: 80, height: 22 },
      bodyEn: "<ul style='margin:0;padding-left:18px;'><li><strong>Descent Sequence:</strong> From <code>D12.0 FJR</code> / <code>ESPIG</code> at <code>2000'</code> → intercept <code>3.00°</code> Glideslope (Maltese Cross / FAF at <code>D6.2 FG</code> = <code>2000'</code>) → pass <code>D4.0 FG</code> (<code>GS 1300'</code>, LOC stepdown <code>1300'</code>) → pass <code>Lctr D1.8 FG</code> (<code>GS 610'</code>, min stepdown <code>580'</code>) → <code>MAP D1.0 FG</code> → Threshold crossing height <code>TCH 50'</code> above <code>Rwy 6'</code>!</li><li><strong>Why does <code>D6.2 FG</code> read <code>2000'</code>?</strong> Exact check: \\((6.2\\,\\text{NM} \\times 318.4\\,\\text{ft/NM}) + 50'\\text{ TCH} + 6'\\text{ Thresh} \\approx 2\\,030'\\) (glide intercept right at <code>2,000'</code>!).</li><li><strong>3.00° GS Table Verification:</strong> <code>70 kt → 372</code>, <code>90 → 478</code>, <code>100 → 531</code>, <code>120 → 637</code>, <code>140 → 743</code>, <code>160 → 849 ft/min</code>. Exact formula \\(V_z = \\text{GS} \\times 101.27 \\times \\tan 3.00^\\circ = 5.308 \\times \\text{GS}\\) (compare with Class 6 mental rule \\(5 \\times \\text{GS}\\)!).</li></ul>",
      bodyZh: "<ul style='margin:0;padding-left:18px;'><li><strong>垂直轨迹与检查点：</strong>从 <code>D12.0 FJR</code>（最低 <code>2000'</code>）经 <code>ESPIG</code> 进入，在马耳他十字标志（FAF <code>D6.2 FG</code>）截获 <code>3.00°</code> 下滑道；过 <code>D4.0 FG</code> 核对 <code>GS 1300'</code>（LOC 不低于 1300'），过 <code>Lctr D1.8 FG</code> 核对 <code>GS 610'</code>（LOC 不低于 580'），最终以 <code>TCH 50'</code> 越过 6 ft 跑道入口。</li><li><strong>下表速度-下降率换算（3.00° 精确解）：</strong>例如 140 kt 对应 <code>743 ft/min</code>（精确公式 \\(5.31 \\times \\text{GS}\\)，课堂心算公式为 \\(5 \\times \\text{GS} = 700\\)）。</li></ul>"
    },
    minimums: {
      badge: "ZONE ⑥ · MINIMUMS (DA/MDA/Circling)",
      title: "Straight-In Minimums (ILS 3D vs LOC CDFA 2D) & Circle-to-Land",
      titleZh: "最低着陆标准：ILS (3D) vs LOC CDFA (2D) 及盘旋禁区",
      box: { top: 79.2, left: 10, width: 80, height: 17.5 },
      bodyEn: "<ul style='margin:0;padding-left:18px;'><li><strong>ILS (3D Precision, Full ALS):</strong> Aircraft Approach Category <code>A: DA(H) 206'(200')</code>, <code>B/C: 216'(210')</code>, <code>D: 226'(220')</code> with <code>RVR 750m</code> (Cat D <code>800m</code>; <code>ALS out</code> rises to <code>R1200m</code>). Note \\(\\text{DA} - \\text{DH} = 6'\\) = Rwy 30R threshold elevation!</li><li><strong>LOC (GS out · 2D CDFA):</strong> <code>DA/MDA(H) 330'(324')</code> (i.e. \\(324' + 6' = 330'\\)); Visibility/RVR <code>1000m</code> (ALS in) or <code>1400m</code> (ALS out).</li><li><strong>Circle-to-Land:</strong> Strictly <strong>Prohibited Southwest of RWY</strong>! Minima by speed category (e.g., Cat B max 135 kt: <code>630'(624') V1600m</code>; Cat C max 180 kt: <code>830'(824') V2400m</code>). Height above thresh is also based on Rwy 30R <code>6'</code> (Note 2).</li></ul>",
      bodyZh: "<ul style='margin:0;padding-left:18px;'><li><strong>ILS 精密进近标准（全进近灯开启）：</strong>A 类飞机 <code>DA(H) 206'(200')</code>，B/C 类 <code>216'(210')</code>，D 类 <code>226'(220')</code>，RVR 最低 <code>750m</code>（D 类 <code>800m</code>）；进近灯熄灭（<code>ALS out</code>）提高至 <code>1200m</code>。</li><li><strong>LOC（下滑道失效 · 2D CDFA 连续下降）：</strong><code>MDA(H) 330'(324')</code>（\\(324' + 6' = 330'\\)），视程最低 <code>1000m / 1400m</code>。</li><li><strong>盘旋进近 (Circle-to-Land)：</strong>明确标注<strong>跑道西南侧禁止盘旋</strong>（城镇/障碍物）；B 类 <code>630'(624') V1600m</code>，C 类 <code>830'(824') V2400m</code>。</li></ul>"
    }
  },

  tdGuide: {
    td1: {
      badge: "TD 1 · FUNDAMENTALS & EXAM TIER-1 DRILLS",
      title: "Units (NM / kt / ft), 3D Priorities & UTC Midnight Rollover",
      titleZh: "TD 1 核心精讲：航空单位心算、AVIATE 优先级与跨午夜 UTC 时间",
      html: `
        <div class="grid-2">
          <div class="mini-box">
            <strong>Ex.1 &amp; Ex.3 — 6 Questions &amp; Pilot Priority Hierarchy</strong>
            <div style="font-size:0.87rem;margin-top:6px;">
              <strong>6 Core Parameters:</strong> Position (\\(\\varphi,\\lambda\\)), Direction (HDG/TRK), Distance (NM), Speed (TAS/GS kt), Time (UTC/ETE), Altitude (AMSL/FL/AGL).<br/>
              <strong>Priority under workload:</strong> <code>1. AVIATE → 2. NAVIGATE → 3. COMMUNICATE</code> (correct lateral/pitch flight path BEFORE answering ATC radio!).<br/>
              <strong>LNAV vs VNAV classification:</strong> Intercepting airway / tracking WPT = <strong>LNAV</strong>; Descent profile / altitude constraint = <strong>VNAV</strong>.
            </div>
            <div class="zh zh-sub" style="margin-top:6px;">考频极高的 QCM 考点：先稳定飞机操纵（Aviate），再修正航迹（Navigate），最后应答无线电（Communicate）；水平航路/航点属 LNAV，剖面与高度约束属 VNAV。</div>
          </div>
          <div class="mini-box">
            <strong>Ex.2 &amp; Ex.5 — Worked Unit &amp; UTC Calculations</strong>
            <div style="font-size:0.87rem;margin-top:6px;">
              • <code>120 kt</code> = \\(120/60 = \\mathbf{2.0\\text{ NM/min}}\\) → <code>60 NM</code> takes <strong>30 min</strong>.<br/>
              • <code>15 min</code> at <code>140 kt</code> = \\(140 \\times 0.25 = \\mathbf{35\\text{ NM}}\\).<br/>
              • <code>210 NM</code> at <code>140 kt</code> = \\(210/140 = 1.5\\,\\text{h} = \\mathbf{1\\text{ h }30\\text{ min}}\\).<br/>
              • <code>3,000 ft</code> = \\(3000 \\times 0.3048 = \\mathbf{914.4\\text{ m}}\\) ; <code>FL 120</code> = <code>12,000 ft</code> = \\(\\mathbf{3,657.6\\text{ m}}\\).<br/>
              • <code>22:45 UTC + 1h 35m</code> = <code>24:20</code> = <strong>00:20 UTC (Next Day J+1)</strong>.
            </div>
            <div class="zh zh-sub" style="margin-top:6px;">注意跨零点 UTC 日期变更（22:45 + 1h35 = 次日 00:20 UTC），以及英尺换米系数 \\(0.3048\\)。</div>
          </div>
        </div>
      `
    },
    td2: {
      badge: "TD 2 · POSITION, REFERENCES & PROJECTIONS",
      title: "Earth Models (WGS-84), Decimal Degrees, Relative Bearing & Three Norths",
      titleZh: "TD 2 核心精讲：地球模型、度分转小数、相对方位与三北换算",
      html: `
        <div class="grid-2">
          <div class="mini-box">
            <strong>Ex.1 &amp; Ex.2 — WGS-84 &amp; Coordinate Parsing</strong>
            <div style="font-size:0.87rem;margin-top:6px;">
              • <strong>Matching:</strong> Sphere = simplified model; Geoid = mean sea level equipotential surface; Ellipsoid = mathematical approximation; WGS-84 = global GNSS datum.<br/>
              • <strong>Hemispheres:</strong> <code>31°12'N, 121°30'E</code> (Shanghai) = Northern / Eastern; <code>22°18'S, 043°12'W</code> (Rio) = Southern / Western.<br/>
              • <strong>Decimal conversion:</strong> \\(31^\\circ 30'\\text{N} = 31 + 30/60 = \\mathbf{31.5^\\circ\\text{N}}\\).
            </div>
            <div class="zh zh-sub" style="margin-top:6px;">注意经纬度永远按「先纬后经、带 N/S/E/W 半球」读取；60 进制分秒转十进制度除以 60。</div>
          </div>
          <div class="mini-box">
            <strong>Ex.3, 4, 5 — Heading/Track, RB &amp; Charts</strong>
            <div style="font-size:0.87rem;margin-top:6px;">
              • <strong>Ex.3:</strong> HDG <code>090°</code>, target 20° right of nose → <strong>RB = 020°</strong> (QDM = 110°). Track <code>080° ≠ HDG 090°</code> → <strong>Drift X = −10° (left)</strong>. Directly behind = <strong>RB 180°</strong>.<br/>
              • <strong>Ex.4 Chain:</strong> <code>True (TN) ─[Var]→ Magnetic (MN) ─[Dev]→ Compass (CN)</code>.<br/>
              • <strong>Ex.5:</strong> Lambert = mid-latitude aeronautical charts; Mercator = straight rhumb lines; Stereographic = polar regions. <code>16:20 UTC + 2h15m</code> = <strong>18:35 UTC</strong>.
            </div>
            <div class="zh zh-sub" style="margin-top:6px;">正后方相对方位为 180°；航向 090° 而航迹 080° 说明存在 10° 左偏流（右侧有来风）。</div>
          </div>
        </div>
      `
    },
    td3: {
      badge: "TD 3 · WIND TRIANGLE & IFR ROUTE SEQUENCE",
      title: "Wind Triangle Geometry, Crosswind Approximation & 6-Phase IFR Flight",
      titleZh: "TD 3 核心精讲：速度三角形、侧风偏流修正与 IFR 六阶段规划",
      html: `
        <div class="grid-2">
          <div class="mini-box">
            <strong>Ex.1, 2, 3 — Wind Effects &amp; Worked Crosswind Case</strong>
            <div style="font-size:0.87rem;margin-top:6px;">
              • <strong>Ex.2:</strong> TAS <code>140 kt</code>: 20 kt headwind → <strong>120 kt</strong>; 20 kt tailwind → <strong>160 kt</strong>. At 120 kt, 90 NM takes <strong>45 min</strong>. <code>175 NM in 1h15m (1.25 h)</code> → \\(\\text{GS} = 175 / 1.25 = \\mathbf{140\\text{ kt}}\\).<br/>
              • <strong>Ex.3 Case:</strong> Track <code>090°</code>, TAS <code>140 kt</code>, Wind <code>180°/20 kt</code> (blowing FROM South → vector points North <code>000°</code>).<br/>
              • Pilot must turn <strong>RIGHT</strong> (into the southern wind): \\(\\sin(\\text{WCA}) \\approx 20/140 = 0.143 \\Rightarrow \\text{WCA} \\approx +8.2^\\circ\\) → <strong>Heading ≈ 098°</strong>.<br/>
              • Crosswind GS: \\(140 \\times \\cos 8.2^\\circ \\approx \\mathbf{138.6\\text{ kt}}\\) (≈ TAS, slightly less).
            </div>
            <div class="zh zh-sub" style="margin-top:6px;">可直接在上方 Lab 05 点击 <code>TD 3 Ex.3</code> 预设按钮动态演示该侧风算例！</div>
          </div>
          <div class="mini-box">
            <strong>Ex.4 &amp; Ex.5 — IFR Route Sequencing &amp; Leg Summation</strong>
            <div style="font-size:0.87rem;margin-top:6px;">
              • <strong>Correct Sequence:</strong> Runway Departure → <code>SID</code> → En-route → <code>STAR</code> → Approach → Destination Runway.<br/>
              • <strong>Ex.5 En-route Planning:</strong> Total = \\(35 + 48 + 62 + 25 = \\mathbf{170\\text{ NM}}\\). At <code>GS = 150 kt</code>: \\(t = (170 / 150) \\times 60 = \\mathbf{68\\text{ min} = 1\\text{ h }08\\text{ min}}\\).<br/>
              • <strong>2 Other Operational Factors:</strong> Upper winds / GS changes, SID &amp; STAR lateral/vertical distances, cruise altitude (FL/MSA), fuel reserves &amp; alternate airport.
            </div>
            <div class="zh zh-sub" style="margin-top:6px;">除航段距离外，实飞还必须考虑风速风向变化、SID/STAR 本身航程、巡航高度/MSA、燃油余量及备降场。</div>
          </div>
        </div>
      `
    },
    td4: {
      badge: "TD 4 · FULL EXAM TEMPLATE (PART 2 PROBLEM MODEL)",
      title: "Complete 8-Task Integrated Point A → Point B Problem (Exact Reference Solution)",
      titleZh: "TD 4 考题母版精讲：完整 A→B 综合航行计算 8 步标准答题模板",
      html: `
        <div class="axiom-box" style="margin-bottom:10px;">
          <div class="axiom-fr"><strong>Scenario:</strong> Dep A (<code>31°12'N, 121°30'E</code>) → Dest B (<code>30°00'N, 123°00'E</code>) · Planned Dist <code>100 NM</code> · TAS <code>150 kt</code> · Wind <code>330°/20 kt</code> · Desired Track <code>120°</code> · Cruise <code>FL 180</code> · Dep <code>02:20 UTC</code> · QNH <code>1008 hPa</code> (STD <code>1013.25 hPa</code>).</div>
          <div class="zh zh-pane">这是与期末大题（Part 2）最贴近的完整航线综合题，务必熟练掌握以下 8 步规范作答流程（也可在 Lab 05 点击 <code>TD 4 Ex.3</code> 动态验证）：</div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Task</th><th>Step-by-Step Solution (English Exam Format)</th><th>Key Result &amp; 中文要点</th></tr></thead>
            <tbody>
              <tr><td><strong>1</strong></td><td>A: <code>31°12'N, 121°30'E</code> (N / E Hemispheres); B: <code>30°00'N, 123°00'E</code> (N / E Hemispheres).</td><td>Both N &amp; E · 同属北东半球</td></tr>
              <tr><td><strong>2</strong></td><td>No-wind time: \\(T_{\\text{nw}} = \\frac{D}{\\text{TAS}} \\times 60 = \\frac{100}{150} \\times 60 = \\mathbf{40\\text{ min}}\\) (since \\(F_b = 60/150 = 0.40\\text{ min/NM}\\)).</td><td><strong>40.0 min</strong> (无风基准时间)</td></tr>
              <tr><td><strong>3</strong></td><td>Relative wind angle \\(\\alpha = |330^\\circ - 120^\\circ| = 210^\\circ \\Rightarrow 150^\\circ\\) off nose (\\(30^\\circ\\) aft-left!) → <strong>TAILWIND + LEFT crosswind</strong>; pilot must steer <strong>LEFT</strong> into wind (Heading &lt; 120°).</td><td><strong>Tailwind + Turn Left</strong> (顺风+左修)</td></tr>
              <tr><td><strong>4</strong></td><td>\\(V_{\\text{eff}} = +20\\cos 30^\\circ \\approx +17.3\\,\\text{kt}\\) ; \\(V_t = 20\\sin 30^\\circ = 10\\,\\text{kt}\\). Exact \\(\\text{WCA} = \\arcsin(10/150) \\approx -3.8^\\circ\\) → <strong>HDG ≈ 116°</strong>; \\(\\text{GS} = 150\\cos 3.8^\\circ + 17.3 \\approx \\mathbf{167\\text{ kt}}\\) (mental: \\(150 + 17 = 167\\)).</td><td><strong>HDG ≈ 116° · GS ≈ 167 kt</strong></td></tr>
              <tr><td><strong>5</strong></td><td>En-route time: \\(t = \\frac{100}{167} \\times 60 \\approx \\mathbf{36\\text{ min}}\\). Dep <code>02:20 UTC</code> + <code>36 min</code> = <strong>ETA 02:56 UTC</strong>.</td><td><strong>ETE 36 min · ETA 02:56 UTC</strong></td></tr>
              <tr><td><strong>6</strong></td><td><strong>FL 180</strong> means flying on the <strong>18,000 ft pressure-altitude isobar</strong> referenced to <code>STD 1013.25 hPa</code> (above TA, QNH 1008 hPa is NOT set for cruise separation).</td><td>Pressure Alt @ <code>1013.25 hPa</code></td></tr>
              <tr><td><strong>7</strong></td><td><strong>LNAV:</strong> A/B coords, 100 NM, Track 120°, HDG 116°, GS 167 kt. <strong>VNAV:</strong> FL 180, QNH 1008 vs STD, climb/descent TOD &amp; \\(V_z\\).</td><td>Decoupled LNAV / VNAV</td></tr>
              <tr><td><strong>8</strong></td><td><strong>Missing Operational Assumptions:</strong> Climb/descent fuel &amp; time (TOD \\(= \\Delta h/300\\)), local Magnetic Variation (converting TT 120° → MT), non-standard OAT error, SID/STAR route distances &amp; ATC clearances.</td><td>Always state ≥3 real assumptions!</td></tr>
            </tbody>
          </table>
        </div>
      `
    }
  },

  shortestPath: {
    stages: [
      {
        id: "s1",
        step: "Stage 01",
        mins: 25,
        anchors: ["TD 1", "LFMT ①②"],
        titleEn: "Foundations, Aeronautical Units & UTC Time Anchor",
        titleZh: "三维基础、航空单位与 UTC 时间锚点",
        whyEn: "Locks in the pilot priority rule, LNAV/VNAV decoupling, unit arithmetic, and UTC date rollover — freeing mental bandwidth before geometry and wind.",
        whyZh: "先用 25 分钟拿下最稳定基础分：飞行员任务优先级、LNAV/VNAV 解耦、单位心算与跨午夜 UTC 时间加减。",
        items: [
          {
            id: "p01",
            coverage: "dual",
            coverageLabel: "DUAL ★ TD + CHART",
            source: "TD 1 Ex.1 & 3 · TD 4 Ex.3(7) · LFMT ①–⑤",
            titleEn: "3D Air-Mass Kinematics, Priority Hierarchy & LNAV/VNAV Decoupling",
            titleZh: "三维气团本质、任务优先级与 LNAV/VNAV 解耦",
            detailEn: "Master the 5 questions / 6 parameters, apply <code>AVIATE → NAVIGATE → COMMUNICATE</code> under workload, and decouple <strong>LNAV</strong> (lateral track, LOC <code>303°</code>, waypoints) from <strong>VNAV</strong> (vertical profile, GS <code>3.00°</code>, FL/altitude constraints).",
            detailZh: "熟记 5 大问题与 6 大参数；高压场景先操纵（Aviate）再导航（Navigate）后通信（Communicate）；准确区分水平轨迹（LNAV，如航向道 303°）与垂直剖面（VNAV，如 3.00° 下滑道）。",
            links: [
              { label: "TD 1 Guide", href: "#mod-exam-td", td: "td1" },
              { label: "Module 01", href: "#mod-1" }
            ]
          },
          {
            id: "p02",
            coverage: "dual",
            coverageLabel: "DUAL ★ TD + CHART",
            source: "TD 1 Ex.2 · LFMT ①⑤⑥",
            titleEn: "Aeronautical Units & Mental Speed/Distance/Altitude Conversions",
            titleZh: "航空单位（NM / kt / ft）与快速心算换算",
            detailEn: "Fluent conversions: \\(120\\,\\text{kt} = 2\\,\\text{NM/min}\\) (\\(60\\,\\text{NM} \\rightarrow 30\\,\\text{min}\\)); \\(15\\,\\text{min}\\) at \\(140\\,\\text{kt} = 35\\,\\text{NM}\\); \\(210\\,\\text{NM}\\) at \\(140\\,\\text{kt} = 1\\,\\text{h}\\,30\\,\\text{min}\\); \\(1\\,\\text{ft} = 0.3048\\,\\text{m}\\) (\\(3\\,000\\,\\text{ft} = 914.4\\,\\text{m}\\), \\(\\text{FL 120} = 12\\,000\\,\\text{ft} = 3\\,657.6\\,\\text{m}\\)).",
            detailZh: "熟练口算与换算：120 kt = 2 NM/min；140 kt 飞 15 分钟 = 35 NM、飞 210 NM = 1 小时 30 分；英尺换米乘 0.3048（进近图所有高程与 FL 均基于 ft）。",
            links: [
              { label: "Lab 01 Converter", href: "#mod-1", lab: "1" },
              { label: "TD 1 Ex.2", href: "#mod-exam-td", td: "td1" }
            ]
          },
          {
            id: "p03",
            coverage: "td",
            coverageLabel: "TD CORE",
            source: "TD 1 Ex.4–5 · TD 2 Ex.5B",
            titleEn: "Navigation Modes (VFR / IFR / DR), 3 Navaid Families & UTC Rollover",
            titleZh: "导航模式（VFR/IFR/DR）、三大设施族与跨午夜 UTC",
            detailEn: "Contrast VFR, IFR, and DR limitations; match <code>VOR/DME/NDB</code> (ground), <code>GNSS/GPS/Galileo</code> (satellite), and <code>IRS/INS</code> (inertial); compute UTC ETAs including midnight rollover (<code>08:30 + 2h40 = 11:10 UTC</code>; <code>22:45 + 1h35 = 00:20 UTC J+1</code>).",
            detailZh: "掌握 VFR/IFR/DR 适用与局限；匹配地基/卫星/惯导三类设施；熟练计算 UTC 到达时间并注意跨零点日期变更（J+1）。",
            links: [
              { label: "Lab 02B UTC", href: "#mod-2", lab: "2b" },
              { label: "TD 1 Ex.4–5", href: "#mod-exam-td", td: "td1" }
            ]
          }
        ]
      },
      {
        id: "s2",
        step: "Stage 02",
        mins: 30,
        anchors: ["TD 2", "LFMT ③④"],
        titleEn: "Earth Datum, Coordinates, Three Norths & Radio Bearings",
        titleZh: "地球基准、经纬度、三北换算与无线电方位",
        whyEn: "Directly connects TD 2's reference definitions and angular transforms with the inbound/outbound radial geometry on approach plates.",
        whyZh: "将 TD 2 的地球基准、坐标转换与三北换算，直接对接到进近图的向台/背台径向线（MSA 与复飞 R-329）。",
        items: [
          {
            id: "p04",
            coverage: "td",
            coverageLabel: "TD CORE",
            source: "TD 2 Ex.1–2 · TD 4 Ex.3(1)",
            titleEn: "Earth Model Progression (WGS-84) & Coordinate / Decimal Parsing",
            titleZh: "地球四级模型（WGS-84）与经纬度半球/小数换算",
            detailEn: "Match <code>Sphere → Geoid → Ellipsoid → WGS-84</code> and explain why GNSS needs a common mathematical datum; read latitude first, longitude second, identify N/S & E/W hemispheres, and convert \\(D^\\circ M'\\) via \\(\\div 60\\) (e.g., \\(31^\\circ 30'\\text{N} = 31.5^\\circ\\text{N}\\)).",
            detailZh: "分清球体、大地水准面、椭球体与 WGS-84；永远先读纬度后读经度并核对 N/S/E/W 半球；度分转小数除以 60（31°30′ = 31.5°）。",
            links: [
              { label: "Module 02", href: "#mod-2" },
              { label: "TD 2 Ex.1–2", href: "#mod-exam-td", td: "td2" }
            ]
          },
          {
            id: "p05",
            coverage: "dual",
            coverageLabel: "DUAL ★ TD + CHART",
            source: "TD 2 Ex.3 · Class 3 · LFMT ③④",
            titleEn: "Heading, Track, RB (ADF) & VOR Radial (TO / FROM) Geometry",
            titleZh: "航向、航迹、相对方位 RB 与 VOR 径向线（TO/FROM）",
            detailEn: "Apply \\(\\text{QDM} = \\text{HDG} + \\text{RB} \\pmod{360^\\circ}\\) and \\(\\text{Radial (FROM)} = \\text{QDM} \\pm 180^\\circ\\) (\\(000^\\circ\\) ahead, \\(090^\\circ\\) right, \\(180^\\circ\\) behind, \\(270^\\circ\\) left). Unlocks <code>TD 2 Ex.3</code> (<code>HDG 090°</code>, <code>RB 020°</code>, track <code>080°</code> → left drift) AND <code>LFMT</code> MSA inbound tracks (<code>084°/194° TO FJR</code>), Missed Approach <code>R-329 FJR</code> (FROM), and <code>ESPIG</code> hold (<code>304°/124°</code>).",
            detailZh: "掌握方位 = 航向 + 相对方位与径向线 ±180° 互换：既解 TD 2 练习 3（航向 090°、右侧 20° 即 RB 020°、航迹 080° 为左偏），又直接看懂 LFMT 图上 MSA 向台角、复飞 R-329 背台径向线与 ESPIG 等待航线。",
            links: [
              { label: "Lab 04 ADF/VOR", href: "#mod-3", lab: "4" },
              { label: "TD 2 Ex.3", href: "#mod-exam-td", td: "td2" },
              { label: "LFMT Zone ③", href: "#mod-lfmt", lfmt: "msa" }
            ]
          },
          {
            id: "p06",
            coverage: "td",
            coverageLabel: "TD CORE",
            source: "TD 2 Ex.4–5 · TD 3 Ex.4C–D",
            titleEn: "Three Norths Chain (Var / Dev) & 3 Conformal Chart Projections",
            titleZh: "三北换算链（磁差/罗差）与三大等角地图投影",
            detailEn: "Link <code>True ─[Var]→ Magnetic ─[Dev]→ Compass</code> via \\(\\text{MT} = \\text{TT} - \\text{Var}\\) and \\(\\text{MH} = \\text{MT} - X\\) (guard West/Left double-negative sign traps; TD 2 Ex.4D requires conceptual Dev only). Match <code>Mercator</code> (straight rhumb lines, low lat), <code>Lambert</code> (mid-lat aero), and <code>Stereographic</code> (polar).",
            detailZh: "理顺真北→磁北→罗北换算链与真磁加减口诀（TD 2 明确罗差仅考概念不考数值算）；熟记墨卡托、兰伯特、极射赤面三大等角投影的变形与适用场景。",
            links: [
              { label: "Lab 03 3-Norths", href: "#mod-3", lab: "3" },
              { label: "Lab 06 Projections", href: "#mod-5", lab: "6" },
              { label: "TD 2 Ex.4–5", href: "#mod-exam-td", td: "td2" }
            ]
          }
        ]
      },
      {
        id: "s3",
        step: "Stage 03",
        mins: 35,
        anchors: ["TD 3", "TD 4", "LFMT ④"],
        titleEn: "Route Geometry, Wind Triangle & 6-Phase IFR Structure",
        titleZh: "大圆/等角航线、速度三角形与 IFR 六阶段",
        whyEn: "Carries the core calculation engine of Part 2: turning wind direction FROM, TAS, and track into WCA, Heading, GS, and ETE, plus IFR phase & DME slant range logic.",
        whyZh: "本阶段是 Part 2 计算大题的核心引擎：把航距、来风向、TAS 准确算出偏流修正、航向、地速与飞行时间，并打通 IFR 六阶段与 DME 斜距。",
        items: [
          {
            id: "p07",
            coverage: "td",
            coverageLabel: "TD CORE",
            source: "TD 3 Ex.1 · Class 2/4/5",
            titleEn: "Great Circle vs. Rhumb Line & Meridian vs. Parallel Distance Rule",
            titleZh: "大圆航线 vs 等角航线与经纬线量距铁律",
            detailEn: "Contrast Great Circle (shortest spherical arc, changing heading) with Rhumb Line (constant meridian angle, straight on Mercator, longer). Apply \\(1'\\text{ lat} = 1\\,\\text{NM}\\) on meridians ONLY; along a parallel use \\(D = \\Delta\\lambda^\\circ \\times 60 \\times \\cos\\varphi\\).",
            detailZh: "分清最短大圆航线与恒向等角航线；牢记 1′ 弧长 = 1 NM 仅在经线上成立，东西向沿纬线必须乘 cos φ。",
            links: [
              { label: "Lab 02A Globe", href: "#mod-2", lab: "2a" },
              { label: "TD 3 Ex.1", href: "#mod-exam-td", td: "td3" }
            ]
          },
          {
            id: "p08",
            coverage: "td",
            coverageLabel: "TD CORE",
            source: "TD 3 Ex.2–3 · TD 4 Ex.3(2–5)",
            titleEn: "Triangle of Velocities, WCA, Ground Speed & ETE Calculation",
            titleZh: "速度三角形作图、WCA 修正、地速 GS 与 ETE",
            detailEn: "Solve \\(\\vec{V}_{\\text{GS}} = \\vec{V}_{\\text{TAS}} + \\vec{V}_{\\text{wind}}\\) (wind reported FROM): turn nose into wind; \\(V_{\\text{eff}} = V_w\\cos\\alpha\\), \\(V_t = V_w\\sin\\alpha\\), \\(\\sin(\\text{WCA}) \\approx V_t/\\text{TAS}\\) (or \\(F_b V_w \\sin\\alpha\\)), \\(\\text{GS} = \\text{TAS}\\cos(\\text{WCA}) \\pm V_{\\text{eff}}\\), \\(\\text{ETE} = (D/\\text{GS})\\times 60\\). Verify <code>TD 3 Ex.3</code> (<code>180°/20kt</code> → <code>HDG ≈ 098°</code>, <code>GS ≈ 138.6 kt</code>) and <code>TD 4 Ex.3</code> (<code>330°/20kt</code> → <code>HDG ≈ 116°</code>, <code>GS ≈ 167 kt</code>, <code>36 min</code>).",
            detailZh: "务必记住风向是「来风方向」，机头向来风一侧修正（迎风偏）；可用 Technique 1（60/GS × D 或 D/GS × 60）一步算出含风时间，并亲手复算 TD 3 与 TD 4 两道标准风三角形题。",
            links: [
              { label: "Lab 05 Wind Triangle", href: "#mod-4", lab: "5" },
              { label: "TD 3 Ex.2–3", href: "#mod-exam-td", td: "td3" }
            ]
          },
          {
            id: "p09",
            coverage: "dual",
            coverageLabel: "DUAL ★ TD + CHART",
            source: "TD 3 Ex.4–5 · TD 4 Ex.4 · LFMT/LFBO",
            titleEn: "6-Phase IFR Sequence, GNSS-Loss Backup & DME Slant Range",
            titleZh: "IFR 六阶段顺序、GNSS 失效备份与 DME 斜距",
            detailEn: "Order <code>Airport → SID → En-route → STAR → Approach → Runway</code>; split terminal vs. en-route; sum legs (<code>35+48+62+25 = 170 NM → 68 min @ 150 kt</code>); state GNSS backup (<code>INS/IRS + VOR/DME + DR</code>) and DME slant range \\(D_{\\text{slant}} = \\sqrt{D_{\\text{gnd}}^2 + h^2}\\).",
            detailZh: "熟记 IFR 六阶段串联、进离场终端区与航路段的划分、GNSS 失效后的惯导+地基+推算备份，以及 DME 测距机给出空间斜距的特性。",
            links: [
              { label: "Module 05", href: "#mod-5" },
              { label: "Lab 07 DME Slant", href: "#mod-5", lab: "7" },
              { label: "TD 3 Ex.4–5", href: "#mod-exam-td", td: "td3" }
            ]
          }
        ]
      },
      {
        id: "s4",
        step: "Stage 04",
        mins: 30,
        anchors: ["TD 4", "LFMT ②⑤"],
        titleEn: "Barometric Altimetry, TA/TL Transition & 3° Vertical Profile",
        titleZh: "气压高度表、TA/TL 基准切换与 3° 垂直剖面",
        whyEn: "Bridges TD 4's vertical questions (FL 180 vs QNH 1008, Vz time) directly to the approach chart's Alt Set, TA 5000', and 3.00° glidepath ROD table.",
        whyZh: "把 TD 4 的垂直导航考题（FL 180 vs QNH 1008、升降时间）与进近图的过渡高度 5000′、3.00° 下降率表完整打通。",
        items: [
          {
            id: "p10",
            coverage: "dual",
            coverageLabel: "DUAL ★ TD + CHART",
            source: "TD 4 Ex.1 & Ex.3(6) · LFMT ②",
            titleEn: "Geometric vs. Barometric Altitude, QNH vs. STD & FL 180 Meaning",
            titleZh: "几何与气压高度、三种读数两种表及 FL 180 定义",
            detailEn: "Distinguish 3 readings with 2 instruments: Radio Altimeter (<code>AGL</code>) + Baro Altimeter (<code>QNH → AMSL</code>, ground = airfield elev e.g. <code>LFMT 17'</code>; <code>STD 1013.25 hPa → FL</code>). Explain <code>FL 180</code> = 18,000 ft pressure-altitude isobar above <code>1013.25 hPa</code> for uniform separation (NOT geometric height).",
            detailZh: "三种垂直读数仅用两块表；记住 QNH 在地面显示机场标高，而 FL 180 永远是相对 STD 1013.25 hPa 等压面的气压高度（用于统一高空垂直间隔），不是几何真高。",
            links: [
              { label: "Lab 08 Altimetry", href: "#mod-6", lab: "8" },
              { label: "TD 4 Ex.1", href: "#mod-exam-td", td: "td4" }
            ]
          },
          {
            id: "p11",
            coverage: "dual",
            coverageLabel: "DUAL ★ TD + CHART",
            source: "TD 4 Ex.2 · Class 6 E14 · LFMT ②",
            titleEn: "TA / TL Transition Rule & Vertical Speed / Time Calculations",
            titleZh: "TA/TL 气压切换规则与垂直速度/时间计算",
            detailEn: "Two directions, two heights: climb through <code>TA</code> (e.g., <code>LFMT 5000'</code>) → set <code>STD</code>; descend through <code>TL</code> (<code>By ATC</code>) → set <code>QNH</code> (layer \\(\\ge 1\\,000\\,\\text{ft}\\)). Compute \\(t = \\Delta h / V_z\\) (<code>6,000/1,000 = 6 min</code>, <code>4,500/1,500 = 3 min</code>, <code>8×750 = 6,000 ft</code>) and note why these are planning approximations.",
            detailZh: "上升过 TA 切 STD，下降过 TL 切回 QNH（过渡层 ≥ 1,000 ft）；掌握 t = Δh ÷ Vz（TD 4 练习 2 原题数值）并理解其属于规划近似值的原因。",
            links: [
              { label: "Module 06", href: "#mod-6" },
              { label: "LFMT Zone ②", href: "#mod-lfmt", lfmt: "briefing" }
            ]
          },
          {
            id: "p12",
            coverage: "dual",
            coverageLabel: "DUAL ★ TD + CHART",
            source: "Class 6 E17–18 · TD 4 · LFMT ⑤",
            titleEn: "3° Glide / Descent Rule (TOD & Vz) vs. Exact Chart 3.00° ROD Table",
            titleZh: "3° 规则（TOD 与 Vz）与进近图精确下降率对照",
            detailEn: "Use one 3° rule two ways: \\(\\text{TOD (NM)} = \\Delta h / 300\\) and \\(V_z\\text{ (ft/min)} \\approx 5 \\times \\text{GS}\\), cross-checked via time. Compare mental rule at <code>140 kt</code> (<code>700 ft/min</code>, \\(300\\,\\text{ft/NM}\\)) with LFMT exact <code>3.00°</code> geometry (\\(318.4\\,\\text{ft/NM}\\), \\(5.31 \\times \\text{GS} = 743\\,\\text{ft/min}\\)).",
            detailZh: "牢记 3° ≈ 300 ft/NM ≈ 5×GS（例如 140 kt 心算 700 ft/min），同时知道进近图下表是精确三角值 5.31×GS（140 kt 查表得 743 ft/min）。",
            links: [
              { label: "Lab 09 3° Profile", href: "#mod-6", lab: "9" },
              { label: "LFMT Zone ⑤", href: "#mod-lfmt", lfmt: "profile" }
            ]
          }
        ]
      },
      {
        id: "s5",
        step: "Stage 05",
        mins: 35,
        anchors: ["LFMT 11-1", "LFBO IAC"],
        titleEn: "Approach Plate 6-Zone Decoding (LFMT 11-1 + LFBO 2D/3D)",
        titleZh: "仪表进近图六区逐项精解（LFMT 11-1 为主）",
        whyEn: "Locks in every high-yield chart-reading question: comms order, Rwy 6' height datum, 0.3 NM DME offset, MSA, 3D ILS vs 2D LOC, and Missed Approach.",
        whyZh: "集中攻克进近图读图必考点：频率顺序、跑道入口 6′ 高程基准、FG/FJR 0.3 NM 偏置、MSA、ILS 与 LOC 区别及复飞路径。",
        items: [
          {
            id: "p13",
            coverage: "chart",
            coverageLabel: "CHART CORE",
            source: "LFMT Zones ①–②",
            titleEn: "Header Comms Flow, Briefing Strip & Height Datum Check (Rwy 6' vs Apt 17')",
            titleZh: "图头频率顺序、简令条与高程基准核对（6′ vs 17′）",
            detailEn: "Read comms left-to-right chronologically (<code>ATIS 124.130 → APP 130.855/131.055 → TWR 118.780 [30R] → GND 121.955</code>); verify <code>LOC FG 108.55</code>, <code>Crs 303°</code>, <code>TA 5000'</code>; prove all HAT heights reference <strong>Rwy 30R thresh <code>6'</code></strong> (<code>DA 206' − DH 200' = 6'</code>; <code>FAF 2000' − 1994' = 6'</code>), NOT <code>Apt Elev 17'</code>.",
            detailZh: "按进近时间流从左到右读出通信频率；核对主台 108.55 FG、航迹 303° 与 TA 5000′；记住括号内高（H）永远减去跑道入口标高 6′，不是机场标高 17′。",
            links: [
              { label: "LFMT Zone ①", href: "#mod-lfmt", lfmt: "header" },
              { label: "LFMT Zone ②", href: "#mod-lfmt", lfmt: "briefing" }
            ]
          },
          {
            id: "p14",
            coverage: "chart",
            coverageLabel: "CHART CORE",
            source: "LFMT Zones ③–④",
            titleEn: "MSA (FJR VOR), +0.3 NM Dual-DME Offset & ESPIG Holding",
            titleZh: "MSA 最低扇区高度、0.3 NM 双台偏置与 ESPIG 等待",
            detailEn: "Read 25 NM MSA centered on <code>FJR VOR 114.45</code> (North Sector 1: <code>5000'</code> due to Cévennes terrain; South Sector 2: <code>2800'</code>; DME reductions inside <code>9 NM</code>); master the <code>+0.3 NM</code> offset (<code>FJR = FG + 0.3 NM</code>: <code>MAP D1.0/1.3</code>, <code>D4.0/4.3</code>, <code>FAF D6.2/6.5</code>, <code>ESPIG D6.7/7.0</code>); decode <code>ESPIG</code> hold (<code>304°</code> inbound / <code>124°</code> outbound, <code>MHA 2000'</code>, <code>MAX 220 KT / FL080</code>) & LOC altitude table.",
            detailZh: "看懂北高南低的 MSA（北 5000′ / 南 2800′，角度指向 FJR 台）；熟记所有定位点 FJR 比 FG 恒多 0.3 NM（D6.2 FG = D6.5 FJR）；掌握 ESPIG 等待方向与高度/速度限制。",
            links: [
              { label: "LFMT Zone ③", href: "#mod-lfmt", lfmt: "msa" },
              { label: "LFMT Zone ④", href: "#mod-lfmt", lfmt: "plan" }
            ]
          },
          {
            id: "p15",
            coverage: "dual",
            coverageLabel: "DUAL ★ TD + CHART",
            source: "LFMT Zones ⑤–⑥ · LFBO 2D/3D · TD 4 Ex.4C",
            titleEn: "Profile Checkpoints, 3D ILS vs. 2D LOC Minimums & Missed Approach",
            titleZh: "剖面核对点、3D ILS vs 2D LOC 最低标准与复飞程序",
            detailEn: "Trace profile: Maltese Cross FAF <code>D6.2 FG (2000')</code> → <code>D4.0 (1300')</code> → <code>Lctr D1.8 (610' GS / 580' LOC stepdown)</code> → <code>MAP D1.0 FG</code> → <code>TCH 50'</code>. Contrast <strong>3D ILS</strong> (<code>DA(H) 206'(200')</code>, <code>R750m</code>) vs. <strong>2D LOC CDFA</strong> (<code>MDA(H) 330'(324')</code>, no turn before MAP), note <strong>SW Circling Prohibited</strong>, and recite Missed Apch (<code>310' → RIGHT 3000' → R-329 → D6.0 FJR → RIGHT MAX 185 KT → VOR → ESPIG 3000'</code>).",
            detailZh: "会核对 D4.0/D1.8 防假下滑道；分清 ILS（3D，决断高 DA）与 LOC（2D，最低下降高 MDA 且过 MAP 才可转复飞）；牢记西南禁止盘旋及右转复飞完整路径。",
            links: [
              { label: "LFMT Zone ⑤", href: "#mod-lfmt", lfmt: "profile" },
              { label: "LFMT Zone ⑥", href: "#mod-lfmt", lfmt: "minimums" },
              { label: "LFBO Charts", href: "#mod-5" }
            ]
          }
        ]
      },
      {
        id: "s6",
        step: "Stage 06",
        mins: 25,
        anchors: ["TD 4 Ex.3", "24 QCM"],
        titleEn: "Full A→B Synthesis, Exam Rubric & Final Trap Sweep",
        titleZh: "A→B 综合闭卷演练、评分规范与全盘扫雷",
        whyEn: "Validates that you can chain every step under exam conditions with required units, cross-checks, and ≥3 operational assumptions.",
        whyZh: "考前最后 25 分钟实战闭环：整题闭卷写全步骤、做交叉验算、补齐“≥3 条运行假设”，并扫清 12 大高频易错陷阱。",
        items: [
          {
            id: "p16",
            coverage: "dual",
            coverageLabel: "DUAL ★ TD + CHART",
            source: "TD 4 Ex.3(1–8) · Class 6 E20–26",
            titleEn: "Closed-Book Dry Run: TD 4 Ex.3 (8 Tasks) & 7-Question A→B Brief",
            titleZh: "闭卷完整演练 TD 4 练习 3 八步大题与七问简令",
            detailEn: "Reproduce TD 4 Ex.3 from scratch (<code>100 NM</code>, <code>TAS 150 kt</code>, <code>Wind 330°/20 kt</code>, <code>Trk 120°</code>, <code>FL 180</code>, <code>02:20 UTC</code> → <code>HDG ≈ 116°</code>, <code>GS ≈ 167 kt</code>, <code>36 min</code>, <code>ETA 02:56 UTC</code>) and Class 6 A→B (<code>81 NM</code>, <code>054°/052°/061°</code>, <code>TOD 30 NM</code>, <code>740 ft/min</code>) with mutual cross-checks.",
            detailZh: "不看答案独立写出 TD 4 练习 3 与第 6 讲 A→B 综合题的完整过程，并用 t × GS ÷ 60 ≈ D、Vz × t_desc ≈ Δh 互相验算。",
            links: [
              { label: "TD 4 Model", href: "#mod-exam-td", td: "td4" },
              { label: "7-Q Brief", href: "#mod-6" }
            ]
          },
          {
            id: "p17",
            coverage: "td",
            coverageLabel: "TD CORE",
            source: "TD 1–4 Rubric · TD 4 Ex.3(8)",
            titleEn: "English Exam Write-Up Rubric & ≥3 Missing Operational Assumptions",
            titleZh: "英文大题给分规范与“至少 3 条运行假设”标准答法",
            detailEn: "Per TD instructions, NEVER write bare numbers: write <strong>Formula + Units + Intermediate Steps + Assumptions</strong>. Always list ≥3 missing details in Part 2: local <code>Magnetic Variation</code> (TT → MT), climb/descent distance, time & fuel (<code>TOD = Δh/300</code>), <code>SID/STAR</code> route lengths, changing winds aloft / non-ISA temperature, and ATC / MSA / alternate fuel.",
            detailZh: "严格按 TD 首页要求作答（公式+单位+中间步骤+假设，忌只写结果）；大题最后一问至少写出 3 条待核实运行条件（磁差、爬升/下降段耗油与距离、SID/STAR 航程、高空风温变化、备降与管制许可）。",
            links: [
              { label: "TD 4 Task 8", href: "#mod-exam-td", td: "td4" },
              { label: "Priority Tiers", href: "#mod-exam-td" }
            ]
          },
          {
            id: "p18",
            coverage: "dual",
            coverageLabel: "DUAL ★ TD + CHART",
            source: "Module 09 · Full Verification",
            titleEn: "Timed Verification: 12 Sign/Concept Traps & 24 English QCM Drill",
            titleZh: "考前终极检验：12 大易错陷阱与 24 题全真英文自测",
            detailEn: "Sweep the fatal traps (West <code>Var</code>, Left <code>X</code>, \\(\\cos\\varphi\\), Mercator rhumb, <code>TA/TL</code>, Cold Air overread, <code>0.3 NM</code> DME offset, <code>Rwy 6'</code> datum) and aim for <code>≥ 20/24</code> on the English QCM drill.",
            detailZh: "逐一排查 12 个易丢分符号与概念陷阱，完成 24 题全英文模拟测试以验证 Part 1 选择题与进近图读图反应速度。",
            links: [
              { label: "24 QCM & Traps", href: "#mod-revision" }
            ]
          }
        ]
      }
    ],
    coverageMatrix: [
      {
        lec: "S1",
        titleEn: "Fundamentals, Units & Airspace",
        titleZh: "基础概念、单位与空域",
        tdHits: "TD 1 Ex.1–5 (6 params, units, AVIATE, LNAV/VNAV, VFR/IFR/DR, UTC)",
        chartHits: "LFMT ft/kt/NM units, LNAV (LOC) vs VNAV (GS) separation",
        stageTag: "Stage 01",
        deferEn: "Airspace A–G exact altitude floors (10k / 4k / 2.5k) & 178s VFR→IMC stat → 5-min Part-1 QCM review",
        deferZh: "空域 A–G 细化边界高度与 178 秒统计仅作 Part 1 QCM 补充"
      },
      {
        lec: "S2",
        titleEn: "Earth Models, 3 Norths & UTC",
        titleZh: "地球模型、三北与时间",
        tdHits: "TD 2 Ex.1–2, 4, 5B (WGS-84, hemispheres, D°M'→deg, TN→MN→CN, UTC)",
        chartHits: "Local Var, 360° clockwise tracks, MSA & Missed Apch magnetic headings",
        stageTag: "Stage 01–02",
        deferEn: "WGS-84 exact numeric constants (a = 6,378,137 m, f = 1/298.257) & Local↔UTC 3-step DST → QCM booster",
        deferZh: "WGS-84 具体常数与巴黎冬夏令时当地时间换算作 QCM 补充"
      },
      {
        lec: "S3",
        titleEn: "Position, RB, QDM & VOR Radial",
        titleZh: "方位角、ADF 与 VOR 径向线",
        tdHits: "TD 2 Ex.3 (HDG vs Track, RB 020°/180°, drift sign)",
        chartHits: "LFMT MSA inbound TO tracks (084°/194°), R-329 FJR FROM, ESPIG hold",
        stageTag: "Stage 02",
        deferEn: "Exact NDB/VOR/DME MHz/kHz frequency bands & ND radar tilt trivia → skip on shortest path",
        deferZh: "无线电具体频段数值与 ND 雷达倾角等细节可跳过"
      },
      {
        lec: "S4",
        titleEn: "Great Circle, Wind Triangle & DR",
        titleZh: "大圆距离、风三角形与推算",
        tdHits: "TD 3 Ex.1–3 & TD 4 Ex.3(2–5) (GC vs Rhumb, WCA, GS, ETE, ETA)",
        chartHits: "GS → ROD table selection & crosswind drift impact on final",
        stageTag: "Stage 03 & 06",
        deferEn: "Mental trig table, Technique 2 tc correction table (use Tech 1 D/GS instead), DR uncertainty radius R = TAS/10×t",
        deferZh: "心算三角表、时间修正表 tc（用 Tech 1 D/GS 替代）及不确定圈可暂缓"
      },
      {
        lec: "S5",
        titleEn: "Projections, Charts & IFR Ops",
        titleZh: "地图投影、航图与 IFR",
        tdHits: "TD 2 Ex.5A, TD 3 Ex.4–5, TD 4 Ex.4 (Mercator/Lambert/Stereo, 6-phase IFR, GNSS backup)",
        chartHits: "Full LFMT 11-1 6-zone decoding + LFBO 2D VOR vs 3D ILS comparison",
        stageTag: "Stage 02–03 & 05",
        deferEn: "LFBO apron hot spots HS1–HS5, TODA/ASDA/LDA & taxiway code letters → skip",
        deferZh: "LFBO 地面滑行道代码与跑道公布距离细节可跳过"
      },
      {
        lec: "S6",
        titleEn: "VNAV, Altimetry & A→B Brief",
        titleZh: "垂直导航、高度表与综合",
        tdHits: "TD 4 Ex.1–3 (QNH/STD/FL 180, Vz time, complete 8-task A→B brief)",
        chartHits: "LFMT Alt Set hPa, TA 5000', TL By ATC, Rwy 6' datum, 3.00° glide & ROD table",
        stageTag: "Stage 04 & 06",
        deferEn: "ISA exact constants (-2°C/1000 ft, 1 hPa ≈ 28 ft) & Cold Temp 4 ft/°C/1000 ft → 5-min QCM booster",
        deferZh: "ISA 递减率与低温 4 ft 误差公式作 Part 1 QCM 补充"
      }
    ]
  }
};
