---
source_pdf: "ZFAI - P2023 - AV 7001 - Intro Nav - Cours 4 - FD 4.pdf"
course: "Introduction à la Navigation Aérienne (AV 7001)"
lecture: 4
title_fr: "Classe 4 : Navigation Latérale 2 — Distance, Trajectoires & Vent"
title_zh: "第四讲：横向导航 2——距离、航迹与风"
instructor: "Franck Dubarry"
date: "2026.10.22"
slides: 31
topics:
  - Distance between 2 points (Meridian, Parallel, Orthodromie vs Loxodromie)
  - Dead Reckoning (L'estime : au cap et à la montre)
  - Triangle of Velocities (Vp, Vw, Vs, Veff, Vt, Drift X, Wind Angle alpha)
  - Mental Trigonometry Table (0° to 90°)
  - Base Factor Fb, Maximum Drift Xm, Drift X, Ground Speed Vs
  - Method by Calculation: Technique 1 (Fbav) vs Technique 2 (Time Correction Table tc)
  - Complete Worked Example (30 NM, Vp 120 kt, Wind 020°/30 kt, Dm 4°W, Rm 080°)
  - Circle of Uncertainty (Rayon = Vp/10 per hour of flight)
---

# Classe 4 : Navigation Latérale 2 — Distance, Trajectoires & Vent（第四讲：横向导航 2——距离、航迹与风）

> **Source**: `ZFAI - P2023 - AV 7001 - Intro Nav - Cours 4 - FD 4.pdf` (31 slides)
> **Fil conducteur** : *une distance · un triangle · un vol complet*（一次距离计算 · 一个速度三角形 · 一次完整推算）

---

## Bloc 1 · Distance entre 2 Points & Trajectoires（两点间距离、大圆与等角线 · Slides 04–06）

### D1 — Distance sur un même méridien（同一条经线上的距离）
- **Exemple** : Saint-Pétersbourg ($60°\text{N}$) et Le Caire ($30°\text{N}$) sur le même méridien $030°\text{E}$.
- $\Delta\varphi = 30° \Rightarrow D = 30 \times 60 = \mathbf{1\,800\text{ NM}} = 1\,800 \times 1.852 = \mathbf{3\,334\text{ km}}$.
- *Point clé* : $1\text{ NM} = 1'$ d'arc **uniquement sur un méridien** ($= 1\,852\text{ m}$).

### D2 — Cas particulier : sur le même parallèle（同一条纬线上的距离）
- **Exemple** : Baton Rouge ($090°\text{W}$) et Le Caire ($030°\text{E}$) sur le même parallèle $30°\text{N}$.
- $\Delta\lambda = 90° + 30° = 120°$.
- **Formule** :
  $$D_{\text{parallèle}} = \Delta\lambda\text{ (en degrés)} \times 60 \times \cos(\varphi) = 120 \times 60 \times \cos 30° \approx \mathbf{6\,235\text{ NM}}$$
- ★ **Règle absolue** : Ne jamais convertir un écart de longitude directement en NM ; il faut toujours multiplier par $\cos\varphi$.

### D3 — Orthodromique vs Loxodromique（大圆航线 vs 等角航线）
- Pour Baton Rouge – Le Caire ($30°\text{N}$, $\Delta\lambda = 120°$) :
  - **Route loxodromique** (等角航线 / *rhumb line*, cap constant, suit le parallèle) : **$6\,235\text{ NM}$**.
  - **Route orthodromique** (大圆航线 / *great circle*, *« le chemin le plus court »*, cap variable, s'incurve vers le pôle) : **$5\,909\text{ NM}$**.
  - **Gain** : **$326\text{ NM}$** — plus la latitude est élevée, plus l'écart entre loxodromie et orthodromie est grand.

---

## Bloc 2 · Le Triangle des Vitesses & Formules Simplifiées（速度三角形与实用公式 · Slides 07–16）

### D4 — Navigation à l'Estime (Dead Reckoning / 航位推算)
- *« Nous allons étudier la navigation la plus courante : l'estime, ou navigation au cap et à la montre. »*（按航向 + 按表计时）

### D5–D6 — Construction du Triangle des Vitesses（速度三角形作图）
$$\vec{V}_s = \vec{V}_p + \vec{V}_w$$
1. Tracer $\vec{V}_p$ (flèche simple) : **Vitesse propre (TAS)**, composante horizontale de la vitesse air, orientée selon le **Cap**.
2. À l'extrémité de $\vec{V}_p$, tracer $\vec{V}_w$ (flèche triple) : **Vitesse du vent** (direction où souffle le vent).
3. Relier l'origine de $\vec{V}_p$ à l'extrémité de $\vec{V}_w$ pour obtenir $\vec{V}_s$ (flèche double) : **Vitesse sol (GS)**, orientée selon la **Route**.

### D7–D9 — Les 2 Composantes du Vent, Dérive `X` et Angle au Vent `α`
- **$\alpha$ (angle au vent / 角风)** : angle aigu entre la direction du vent et la route.
- **$V_{\text{eff}}$ (vent effectif / 有效风)** : parallèle à $\vec{V}_s$ et à la route.
  - **Positif (+)** si vent de secteur arrière (*accélère* l'aéronef) ; **Négatif (−)** si vent de secteur avant (*freine* l'aéronef).
  - $V_{\text{eff}} = V_w \cdot \cos\alpha$.
- **$V_t$ (vent traversier / 侧风)** : perpendiculaire à $\vec{V}_s$ et à la route.
  - **Positif (+)** si le vent vient de la **gauche** (dévie l'aéronef vers la **droite**) ; **Négatif (−)** si le vent vient de la **droite** (dévie vers la **gauche**).
  - $V_t = V_w \cdot \sin\alpha$.
  - *Point clé* : *« Il est obligatoire de connaître la composante traversière à l'atterrissage »* (limite de « vent de travers démontré » constructeur).
  - *Point clé* : *« Plus l'avion est lent, plus il est sensible au vent. »*（飞机越慢，对风越敏感）
- **$X$ (dérive / 偏流角)** : angle entre le cap et la route ($X \neq \text{WCA}$ en signe : $\text{WCA} = -X$).

### D10–D11 — Valeurs Trigonométriques Arrondies à Retenir en Vol（空中实用三角函数表）

| Angle $a$ | $0°$ | $10°$ | $20°$ | $30°$ | $45°$ | $60°$ | $70°$ | $80°$ | $90°$ |
|---|---|---|---|---|---|---|---|---|---|
| **$\cos a$** | `1` | `1` | `0.9` | `0.8` | `0.7` | `0.5` | `0.3` | `0.2` | `0` |
| **$\sin a$** | `0` | `0.2` | `0.3` | `0.5` | `0.7` | `0.8` | `0.9` | `1` | `1` |

*(Cercle trigonométrique : axe horizontal = cosinus ; axe vertical = sinus ; $\cos a = \sin(90° - a)$.)*

### D12–D13 — Récapitulatif des Formules Simplifiées Adaptées au Vol（公式小结）
| Grandeur | Formule | Unité / Remarque |
|---|---|---|
| **Facteur de base sans vent** | $F_b = \dfrac{60}{V_p}$ | min / NM |
| **Temps de vol sans vent** | $T_{sv} = F_b \times D$ | minutes |
| **Dérive maximale** | $X_m = F_b \times V_w$ | degrés ($°$) |
| **Dérive** | $X = X_m \times \sin\alpha = V_t \times F_b$ | degrés ($°$) ; droite $(+)$, gauche $(-)$ |
| **Vent effectif** | $V_{\text{eff}} = V_w \times \cos\alpha$ | kt |
| **Vent traversier** | $V_t = V_w \times \sin\alpha$ | kt |
| **Vitesse sol** | $V_s = V_p + V_{\text{eff}}$ (arrière) ou $V_s = V_p - V_{\text{eff}}$ (face) | kt |

---

## Bloc 3 · La Méthode par Calcul — 2 Techniques de Temps de Vol（含风飞行时间计算法 · Slides 14–21）

> *« La méthode graphique offre une grande précision mais n'est pas pratique en vol. On préfère la méthode par calcul pour obtenir cap et temps de vol. »*

### Technique n°1 : Facteur de Base avec Vent `Fbav`（最严谨）
1. $F_{bav} = \dfrac{60}{V_s}$ (avec $V_s = V_p \pm V_{\text{eff}}$)
2. $T_{av} = F_{bav} \times D$ (en minutes)

### Technique n°2 : Correction de Temps `tc`（最简单，适合空中口算）
1. Calculer $t = X_m \times \cos\alpha$ *(perte ou gain brut en $\text{s/min}$ ou $\text{min/h}$ de vol)*.
2. Pondérer selon vent de face ou arrière avec le **Tableau de Corrections** *(NB : le vent de face produit ses effets plus longtemps que le vent arrière !)* :

| $t$ | `2 à 5` | `6 à 9` | `10` | `11` | `12` | `13` | `14 à 19` | `20 et > 20` |
|---|---|---|---|---|---|---|---|---|
| **`tc` vent de face (顶风, `+`)** | `2 à 5` | `t + 1` | `12` | `13` | `15` | `16` | `t + (t - 10)` | `3(t - 10)` |
| **`tc` vent arrière (顺风, `−`)** | `2 à 5` | `t - 1` | `8` | `9` | `10` | `11` | `t - ½ (chiffre des unités)` | `t - (t - 10)/2` |

3. Appliquer :
   $$T_{av} = T_{sv} \pm (T_{sv} \times t_c)$$
   *(si $T_{sv}$ en minutes et $t_c$ en $\text{s/min}$, alors $T_{sv} \times t_c$ est en **secondes** ; $+$ si vent de face, $-$ si vent arrière).*

---

## Bloc 4 · Exemple Pratique Complet（完整算例 · Slides 22–30）

### Données
- Distance $D = 30\text{ NM}$, $V_p = 120\text{ kt}$, Vent $V_w = 020°/30\text{ kt}$, $D_m = 4°\text{W}$ ($-4°$), Route magnétique $R_m = 080°$, Déviation $d = +2°$.

### Résolution en 6 Étapes
1. **Croquis & Angle au vent** : $\alpha = 080° - 020° = 60°$ (vent venant de l'avant-gauche $\Rightarrow$ vent de face + dérive vers la **droite**).
2. **Composantes & Dérive** :
   - $V_{\text{eff}} = 30 \times \cos 60° = 30 \times 0.5 = \mathbf{15\text{ kt}}$ (de face)
   - $V_t = 30 \times \sin 60° \approx 30 \times 0.8 = \mathbf{24\text{ kt}}$
   - $F_b = 60 / 120 = 0.5$ ; $X_m = 0.5 \times 30 = \mathbf{15°}$
   - $X = 15 \times 0.8 = \mathbf{+12°}$ (droite).
3. **Vitesse sol** : $V_s = 120 - 15 = \mathbf{105\text{ kt}}$.
4. **Temps de vol — Technique 1** : $F_{bav} = 60 / 105 \approx 0.57 \Rightarrow T_{av} = 0.57 \times 30 \approx \mathbf{17\text{ min}}$.
5. **Temps de vol — Technique 2 (vérification croisée)** :
   - $T_{sv} = 0.5 \times 30 = 15\text{ min}$
   - $t = 15 \times \cos 60° = 7.5$ ; vent de face $\Rightarrow t_c = t + 1 \approx 8\text{ s/min}$
   - $T_{av} = 15\text{ min} + (15 \times 8\text{ s}) = 15\text{ min} + 120\text{ s} = \mathbf{17\text{ min}}$ ✓.
6. **Caps** :
   - $C_m = R_m - X = 080° - (+12°) = \mathbf{068°}$
   - $C_v = C_m + D_m = 068° + (-4°) = \mathbf{064°}$
   - $C_c = C_m - d = 068° - (+2°) = \mathbf{066°}$.

---

## Bloc 5 · Complément : Cercle d'Incertitude（航位推算的不确定圈 · Slide 31）

- Dans le cadre d'une navigation à l'estime entre $A$ et $B$, on admet un **cercle d'incertitude** de rayon :
  $$R_{\text{incertitude}} = \frac{V_p}{10} \text{ par heure de vol}$$
- **Exemple** : $D = 60\text{ NM}$, $V_p = 120\text{ kt}$ $\Rightarrow$ durée $= 30\text{ min}$ ($0.5\text{ h}$).
  - Incertitude max pour 1 h $= 120 / 10 = 12\text{ NM}$ $\Rightarrow$ pour $30\text{ min}$, rayon $= \mathbf{6\text{ NM}}$.
