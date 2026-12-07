---
source_pdf: "Class6_Navigation_verticale_11.12_终版.pdf"
guide_pdf: "第六讲_预习与复习指南_v1.pdf"
course: "Introduction à la Navigation Aérienne (AV 7001)"
lecture: 6
title_fr: "Classe 6 : Navigation Verticale & Intégration A→B"
title_zh: "第六讲：垂直导航与 A→B 综合"
instructor: "Franck Dubarry"
date: "2026.11"
slides: 31
topics:
  - 3D Navigation (LNAV + VNAV)
  - Three Vertical References (Hauteur AGL, Altitude AMSL, Niveau de Vol FL) & Two Instruments
  - International Standard Atmosphere (ISA: 15°C, 1013.25 hPa, -2°C/1000 ft, 1 hPa ≈ 28 ft)
  - Barometric Altimeter Mechanism (Aneroid Capsules, Static Port, Calage Window)
  - Geometric vs Barometric Altitude & Cold Temperature Error (4 ft/°C/1000 ft)
  - Altimeter Settings (QNH, QFE, STD) & Transition Altitude (TA), Layer, Transition Level (TL)
  - Vertical Speed Vz, Climb/Descent Time (t = Δh / Vz), Rule of 3° (TOD = Δh / 300, Vz ≈ 5 × GS)
  - 7-Question A→B Integrated Flight Brief & Full Worked Example (A 43°12'N 001°30'E -> B 44°00'N 003°00'E)
  - Master Course Synthesis: The 10 Formulas of the Course
---

# Classe 6 : Navigation Verticale & Intégration A→B（第六讲：垂直导航与 A→B 综合）

> **Source**: `Class6_Navigation_verticale_11.12_终版.pdf` (31 slides) & `第六讲_预习与复习指南_v1.pdf` (4 pages)
> **Fil conducteur** : *une troisième dimension, puis un vol complet*（先补上第三维，再飞一次完整航程）

---

## Bloc 1 · Pourquoi la Verticale : 3D, Trois « Hauteurs », ISA & Altimètre（三维与标准大气 · Slides 03–08）

### E2–E3 — La Navigation est 3D
- Deux avions au même point horizontal, au même instant, au même cap et à la même vitesse peuvent connaître des destins opposés face au relief : **la troisième dimension décide**.
- Un point = `latitude + longitude + altitude`.
- **LNAV** : trajectoire horizontale (route, waypoints, airways). **VNAV** : trajectoire verticale (montée, croisière, descente, contraintes d'altitude).

### E4 — Les Trois « Hauteurs » du Pilote（三种垂直读数、两种仪表）
| Lecture (FR) | Anglais | 中文 | Référence (基准) | Instrument (仪表) | Usage (用途) |
|---|---|---|---|---|---|
| **Hauteur** | Height (`AGL`) | 真高 / 离地高度 | Au-dessus du sol | **Radio-altimètre** | Approche finale, tour de piste (ex : `500 ft AGL`) |
| **Altitude** | Altitude (`AMSL`) | 海拔高度 | Au-dessus du niveau moyen de la mer | **Altimètre barométrique calé au QNH** | Procédures, relief, approche (ex : `LFBO 499 ft`) |
| **Niveau de vol** | Flight Level (`FL`) | 飞行高度层 | Surface isobare standard **`1013.25 hPa`** | **Altimètre barométrique calé au STD** | Croisière IFR, séparation verticale (ex : `FL 100`) |

> ★ **Point clé** : *« Trois références verticales, deux instruments : le radio-altimètre pour l'AGL, l'altimètre barométrique pour l'AMSL et le FL. »*（只有两种仪表，海拔和高度层共用气压高度表，换的只是基准！）

### E5 — L'Atmosphère de Référence : l'ISA（国际标准大气）
- Au niveau moyen de la mer : **$15°\text{C}$** et **$1013.25\text{ hPa}$**.
- Gradient thermique vertical : **$-2°\text{C}$ par $1\,000\text{ ft}$** (jusqu'à la **tropopause** à **$36\,089\text{ ft}$ / $-56.5°\text{C}$**).
- Gradient barométrique **près du sol uniquement** : **$1\text{ hPa} \approx 28\text{ ft}$** *(ne s'applique PAS directement en haute altitude !)*.
- *Principe* : La pression diminue avec l'altitude $\rightarrow$ un baromètre peut « lire » une hauteur à partir de la pression statique.

### E6–E7 — L'Altimètre est un Baromètre（高度表构造与陷阱）
- **Pièces clés** : (1) Capsules anéroïdes (感受静压), (2) Prise statique (静压孔), (3) 3 aiguilles (百/千/万 ft), (4) Volet hachuré (`< 10 000 ft`), (5) Fenêtre de calage (气压基准窗), (6) Bouton de réglage (调压旋钮).
- *« Un altimètre ne mesure pas une hauteur, il mesure une pression et l'affiche en pieds. Le pilote ne choisit qu'une chose : le calage. »*
- **Question piège (E7)** : *Un avion au FL 300 est-il à 30 000 ft au-dessus du sol ?* $\Rightarrow$ **NON !** C'est une altitude-pression sur `1013.25 hPa` ; l'altitude vraie dépend de la pression et de la température du jour, et la hauteur AGL dépend en plus du relief.

---

## Bloc 2 · Altimétrie : Calages, Erreur de Température & Transition（气压基准与误差 · Slides 09–15）

### E9–E11 — Les Trois Calages (`QNH`, `QFE`, `STD`)
1. **QNH** : pression ramenée au niveau de la mer selon l'ISA. Au sol, l'altimètre affiche **l'élévation publiée de l'aérodrome** (ex : `LFBO 499 ft` avec QNH 1015 hPa). Utilisé sous l'altitude de transition.
2. **QFE** : pression à l'aérodrome. Au sol, l'altimètre affiche **`0 ft`** (hauteur au-dessus du terrain). Utile en tour de piste VFR / certaines approches, **pas utilisé en croisière IFR**.
3. **STD (`1013.25 hPa`)** : référence commune au-dessus de l'altitude de transition. `FL = centaines de pieds` (ex : `FL 180 = 18 000 ft` sur `1013.25`).
   - *Pourquoi ?* Pour que la **séparation verticale** (ex : `1 000 ft` entre `FL 100` et `FL 110`) soit totalement indépendante des variations locales de QNH.

### E8 & E12 — Géométrique vs Barométrique & Erreur de Température（温度误差）
- **Altitude géométrique** : distance physique directe (`GNSS` par rapport à l'ellipsoïde ; `radio-altimètre` par rapport au sol), indépendante de l'atmosphère.
- **Altitude barométrique** : déduite de la pression, dépend de l'atmosphère du jour.
- **Erreur de température par temps froid** :
  - Par temps froid, l'air est plus dense $\Rightarrow$ **l'altimètre surestime l'altitude $\Rightarrow$ l'avion est PLUS BAS que ce qui est affiché !**
  - **Formule pratique** : $\text{Erreur} \approx \mathbf{4\text{ ft} \text{ par } °\text{C d'écart à l'ISA, par } 1\,000\text{ ft}}$.
  - **Exemple (E12)** : Altitude affichée $= 5\,000\text{ ft}$, température $= \text{ISA} - 20°\text{C}$ $\Rightarrow$ Erreur $= 4 \times 20 \times 5 = \mathbf{400\text{ ft}} \Rightarrow$ Altitude réelle $\approx \mathbf{4\,600\text{ ft}}$ !
  - **Devise / 口诀** : ***« From hot to cold, look out below »***（从热飞向冷，小心下面 — cause classique de CFIT en approche）.

### E13–E14 & E23 bis — Pièges de Calage & Transition (`TA` / Couche / `TL`)
- **Piège 1 — Oubli de bascule** : `QNH 1008` vs `STD 1013.25` $= 5\text{ hPa} \approx \mathbf{140\text{ ft}}$ d'erreur de séparation !
- **Piège 2 — Mauvais terrain** : conserver le QNH d'un terrain éloigné fausse la lecture ; prendre le QNH du terrain d'arrivée.
- **Règle de transition (2 directions, 2 altitudes !)** :
  - **Altitude de transition (`TA`)** : altitude publiée sur carte (souvent `5 000 ft` en France). **En montée** : passer de **QNH $\rightarrow$ STD** en franchissant la **TA**.
  - **Couche de transition** : espace entre `TA` et `TL`, d'épaisseur **$\ge 1\,000\text{ ft}$**.
  - **Niveau de transition (`TL`)** : premier niveau de vol utilisable au-dessus de la `TA` (ex : `FL 070`). **En descente** : repasser de **STD $\rightarrow$ QNH** en franchissant le **TL**.
- **Vote piège (E14)** : Même sur un aérodrome de haute élévation (`3 000 ft`), on reste en **QNH** au décollage jusqu'à la `TA` !

---

## Bloc 3 · Monter et Descendre : `Vz` & Règle des 3°（垂直剖面与 3° 规则 · Slides 16–19）

### E15–E16 — Taux de Montée / Descente (`Vz`) & Temps Vertical
- **$V_z$** : vitesse verticale lue au **variomètre**, en `ft/min` (ordres de grandeur : avion léger montée `700–1 500 ft/min` ; avion de ligne descente économique `1 500–2 500 ft/min`).
- **Relation pente / vitesse sol** : À angle de trajectoire égal ($3° \approx 5\%$), si la GS double, le $V_z$ double aussi (`120 kt → 600 ft/min` ; `240 kt → 1 200 ft/min`).
- **Temps vertical** :
  $$t\text{ (min)} = \frac{\Delta h\text{ (ft)}}{V_z\text{ (ft/min)}}$$

### E17–E18 — La Règle des 3° : Une Formule, Deux Usages
- **Équivalence fondamentale** : $\mathbf{3° \approx 300\text{ ft/NM} \approx 5\%}$ *(attention : en chinois traduire par 轨迹角, pas 坡度 pour éviter la confusion avec l'inclinaison/roulis)*.
- **Usage 1 — Top of Descent (`TOD`)** :
  $$\text{TOD (NM)} = \frac{\Delta h\text{ (ft)}}{300}$$
- **Usage 2 — Taux de descente (`Vz`)** :
  $$V_z\text{ (ft/min)} \approx 5 \times GS\text{ (kt)}$$
- **Exercice (E18) avec Double Contrôle** : Descente de `FL 180` ($18\,000\text{ ft}$) à terrain $600\text{ ft}$, $GS = 140\text{ kt}$ :
  - $\Delta h = 18\,000 - 600 = 17\,400\text{ ft}$
  - $\text{TOD} = 17\,400 / 300 = \mathbf{58\text{ NM}}$
  - $V_z = 5 \times 140 = \mathbf{700\text{ ft/min}}$
  - $t = 17\,400 / 700 \approx \mathbf{25\text{ min}}$
  - *Double contrôle par la distance* : $58\text{ NM}$ à $140\text{ kt} = 58 / 140 \times 60 = \mathbf{24.9\text{ min}} \approx 25\text{ min}$ ✓.

---

## Bloc 4 · Intégration A→B : Le Brief en Sept Questions（A→B 完整链综合算例 · Slides 20–28）

### Données du Vol (E20)
- **A** : `43°12'N 001°30'E` $\rightarrow$ **B** : `44°00'N 003°00'E` (élévation B $= 1\,000\text{ ft}$)
- $TAS = 140\text{ kt}$, Vent $= 165°/25\text{ kt}$, $D_m = 2°\text{E}$, Croisière `FL 100`, `QNH = 1015 hPa`, Départ `09:00 UTC` (heure d'hiver `UTC+1`).

### Les 7 Réponses Complètes (E21–E26)
| # | Question | Calcul & Méthode | Réponse |
|---|---|---|---|
| **1** | **WHERE** (position) | Latitude d'abord, longitude ensuite, vérifier hémisphères (N / E) | `A 43°12'N 001°30'E → B 44°00'N 003°00'E` |
| **2** | **WHICH DIRECTION** | $\Delta\text{lat}=48'=48\text{ NM}$ ; $\Delta\text{lon}=90'\times\cos 43.6°\approx 65\text{ NM}$ ; $R_v=\arctan(65/48)\approx 054°$ ; $R_m=054°-2°=052°$ ; vent $165°/25\text{ kt}$ $\rightarrow \alpha=|165°-232°|=67°$, $V_t=25\sin 67°\approx 23\text{ kt}$ (droite $\rightarrow$ dérive gauche $X=-9°$) ; $C_m=052°-(-9°)=061°$ | **$R_v\ 054° \cdot R_m\ 052° \cdot C_m\ 061°$** |
| **3** | **HOW FAR** | $D = \sqrt{48^2 + 65^2} \approx 80.8\text{ NM}$ | **$81\text{ NM}$** |
| **4** | **HOW FAST** | $V_e = 25\cos 67° \approx +10\text{ kt}$ (arrière) ; $V_s = 140\cos 9° + 10 \approx 148\text{ kt}$ | **$TAS\ 140\text{ kt} \cdot GS\ 148\text{ kt}$** |
| **5** | **HOW LONG** | $t = 81 / 148 \times 60 \approx 33\text{ min}$ ; `09:00 + 33 min = 09:33 UTC` | **$33\text{ min} \cdot \text{ETA } 09:33\text{ UTC (10:33 loc.)}$** |
| **6** | **HOW HIGH** | Décollage QNH 1015 ; passage TA ($\approx 5\,000\text{ ft}$) $\rightarrow$ STD ; croisière FL 100 ; descente TL (`FL 070`) $\rightarrow$ QNH | **FL 100 · QNH 1015 $\rightarrow$ STD à TA** |
| **7** | **HOW TO FOLLOW** | LNAV (route `052°`, cap `061°`, VOR/DME ou GNSS) + VNAV ($\Delta h=9\,000\text{ ft}$, $\text{TOD}=9\,000/300=30\text{ NM}$, $V_z=5\times 148\approx 740\text{ ft/min}$, durée $\approx 12\text{ min}$) | **Route 052° · TOD 30 NM de B · Vz 740 ft/min** |

*(Question réflexion Guide 6 : Si l'élévation de B passe à $2\,000\text{ ft}$, $\Delta h = 8\,000\text{ ft} \Rightarrow \text{TOD} = 8\,000 / 300 \approx 26.7\text{ NM}$.)*

---

## Bloc 5 · Synthèse Finale : Les 10 Formules du Cours（全课十大公式总表 · Slides 29–30）

| # | Séance | Formule | Signification (FR / ZH) |
|---|---|---|---|
| 1 | **S2** | $1\text{ NM} \approx 1'\text{ lat.}$ | 1 minute de latitude sur un méridien = 1 NM（纬度 1′ ≈ 1 NM） |
| 2 | **S4** | $C_m = R_m - X$ | Cap magnétique（磁航向；$X$ gauche négatif, droite positif） |
| 3 | **S4** | $F_b = 60 / V_p$ | Facteur de base sans vent（基本时间系数） |
| 4 | **S4** | $X_m = F_b \times V_w$ | Dérive maximale（最大偏流） |
| 5 | **S4** | $X = X_m \times \sin\alpha$ | Dérive（偏流角） |
| 6 | **S4** | $V_s = V_p \pm V_{\text{eff}}$ | Vitesse sol（地速；顺风 $+$，顶风 $-$） |
| 7 | **S5** | $T_{av} = F_{bav} \times D$ | Temps de vol avec vent（含风飞行时间） |
| 8 | **S6** | $1\text{ hPa} \approx 28\text{ ft}$ *(près du sol)* | Gradient barométrique près du sol（近地面气压高度） |
| 9 | **S6** | $t = \Delta h / V_z$ | Temps de montée / descente（升降时间） |
| 10 | **S6** | $3° \approx 300\text{ ft/NM}$ | Plan de descente ($\text{TOD}=\Delta h/300$, $V_z\approx 5\times GS$) |
