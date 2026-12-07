---
source_pdf: "ZFAI - P2023 - AV 7002 - Intro Nav - Cours 2 - FD 2.pdf"
guide_pdf: "ZFAI - P2023 - AV 7001 - Intro Nav - Guide 2 - FD.pdf"
course: "Introduction à la Navigation Aérienne (AV 7001/7002)"
lecture: 2
title_fr: "Classe 2 : Référentiels Terrestres & Gestion du Temps"
title_zh: "第二讲：地球参考系与时间管理"
instructor: "Franck Dubarry"
date: "2026.09.22"
slides: 38
topics:
  - Earth Models Progression (Sphere -> Geoid -> Ellipsoid -> WGS-84)
  - Magnetic Navigation & The Three Norths (True, Magnetic, Compass)
  - Variation (Dm/VAR), Drift (X), Deviation (d/DEV) & Heading Conversion Chain
  - Latitude & Longitude, Great Circle vs Small Circle, Nautical Mile
  - Time Zones & UTC 3-Step Conversion
---

# Classe 2 : Référentiels Terrestres & Gestion du Temps（第二讲：地球参考系与时间管理）

> **Source**: `ZFAI - P2023 - AV 7002 - Intro Nav - Cours 2 - FD 2.pdf` (38 slides) & `Guide 2` (4 pages)

---

## Partie 1 · Progression des Modèles de la Terre（地球模型四级递进 · Slides 04–13）

> *« Comment déterminer précisément la position d'un avion ? »*

$$\textbf{Sphère} \longrightarrow \textbf{Géoïde} \longrightarrow \textbf{Ellipsoïde de révolution} \longrightarrow \textbf{WGS-84}$$

1. **Étape 1 · Sphère — Le modèle idéal（理想球体）**
   - Circonférence terrestre de référence : **$40\,000\text{ km}$**.
   - Comporte : Pôle Nord, Pôle Sud, Axe des pôles, Équateur, Hémisphères Nord & Sud.
   - *Point clé* : *« Pour une sphère idéale, le système latitude/longitude suffit à décrire n'importe quelle position. »*
   - En réalité, la Terre est légèrement aplatie aux pôles.
2. **Étape 2 · Géoïde — Le niveau moyen（大地水准面）**
   - Surface équipotentielle du « niveau moyen de la mer », tenant compte de l'inhomogénéité de la gravité terrestre (anomalies de gravité positives/négatives).
   - *Point clé* : *« Le géoïde est plus proche de la réalité physique, mais irrégulier et non calculable par formule simple. »*
3. **Étape 3 · Ellipsoïde de révolution — L'approximation mathématique（旋转椭球体）**
   - Ellipsoïde oblat ajusté au géoïde (« meilleur ajustement » / *best fit*).
   - *Point clé* : *« L'ellipsoïde sacrifie une part de réalité physique pour la calculabilité mathématique. »*（以部分物理真实性换取数学可计算性）
4. **Étape 4 · WGS-84 — La langue commune de la navigation（WGS-84 全球大地基准）**
   - *World Geodetic System 1984* : référentiel mondial à paramètres fixes, origine au centre de masse de la Terre $(0,0,0)$.
   - **Demi-grand axe (rayon équatorial)** : $a = 6\,378\,137\text{ m}$
   - **Aplatissement** : $f = \dfrac{a - b}{a} = \dfrac{1}{298.257223563}$
   - *Point clé* : *« WGS-84 est la "langue commune" de la navigation mondiale »* (GPS, GNSS, FMS).

---

## Partie 2 · Bases de la Navigation Magnétique & Les Trois Nords（地磁导航与三北体系 · Slides 14–27）

### La Loi du Navigateur（领航法则 · Slide 15）
- L'orientation est basée sur un système circulaire de **$360°$** (`000°/360° = N`, `090° = E`, `180° = S`, `270° = O`).
- *« Une route est toujours mesurée dans le sens des aiguilles d'une montre (Sens Horaire). »*（航线永远顺时针量取）

### Les Trois Nords（三北体系）
| Nord | Symbole | Définition (FR / ZH) |
|---|---|---|
| **Nord Vrai** *(True North)* | `Nv` / `TN` | Extrémité nord de l'axe de rotation de la Terre (Pôle Nord géographique). Référence de **toutes les cartes aéronautiques** (`Rv`, `Cv`). |
| **Nord Magnétique** *(Magnetic North)* | `Nm` / `MN` | Position du pôle Nord magnétique (champ magnétique terrestre), dérive lentement dans le temps. Direction pointée par l'aiguille du compas (`Rm`, `Cm`). |
| **Nord Compas** *(Compass North)* | `Nc` | Direction du zéro du compas à bord, perturbée par les champs magnétiques propres de l'avion (`Cc`). |

### Les Trois Corrections Angulaires（三个修正角）
1. **Déclinaison magnétique (`Dm` / `VAR`)** — 磁偏角 : Angle entre `Nv` et `Nm`.
   - **Est (+)** si `Nm` est à l'est de `Nv` ; **Ouest (−)** si `Nm` est à l'ouest de `Nv`.
   - **Ligne isogone**（磁等偏线）: relie les points de même déclinaison ; **Ligne agone**（无偏线）: déclinaison $= 0°$.
   - *Point clé* : La déclinaison change selon la position $\rightarrow$ toujours lire l'isogone locale sur la carte !
2. **Dérive (`X`)** — 偏流 : Angle entre le **Cap** (nez de l'avion) et la **Route** (trajectoire au sol) causé par le vent traversier.
   - **Positive (+)** vers la droite ; **Négative (−)** vers la gauche.
3. **Déviation compas (`d` / `DEV`)** — 罗偏角/罗差 : Angle entre `Nm` et `Nc`, dû aux perturbations magnétiques de l'avion (structure métallique, moteurs, électronique). Varie selon chaque avion et chaque cap.
   - **Positive (+)** vers l'Est/droite ; **Négative (−)** vers l'Ouest/gauche.

### La Chaîne de Conversion : « De la Carte au Cockpit »（魔法公式与换算链 · Slides 22–27）

$$\begin{aligned}
R_m &= R_v - D_m \qquad (\text{真航迹} \to \text{磁航迹}) \\
C_m &= R_m - X \qquad\;\; (\text{磁航迹} \to \text{磁航向}) \\
C_c &= C_m - d \qquad\;\; (\text{磁航向} \to \text{罗盘航向})
\end{aligned}$$

- **Vitesse sol** : $V_s = V_p \pm V_{\text{eff}}$ (avec $V_p$ = vitesse propre / TAS par rapport à la masse d'air).
- **Conseil d'examen (Slide 22)** : *« Ne vous trompez pas de signe ! "Moins par moins égale plus" si la Dm est Ouest. »*
- **Tableau de conversion (Slide 27)** :
  - **Déplacement vers le `+`** (vers Vrai / vers Route) : **garder le signe**（保持符号）
  - **Déplacement vers le `−`** (vers Compas / vers Cap) : **changer le signe**（变号）
  - **Exemple du tableau (Slide 27)** : $R_v = 120°$, $D_m = +15°\text{ E}$, $X = +20°$ (droite), $d = +10°\text{ E}$ $\Rightarrow$
    - $R_m = 120° - (+15°) = 105°$
    - $R_c = 105° - (+10°) = 95°$ (ou $C_m = 105° - 20° = 85°$)
    - $C_c = 85° - 10° = 75°$.

---

## Partie 3 · Latitude, Longitude & Géométrie Sphérique（经纬度与球面几何 · Slides 18, 28–34）

- **Grand Cercle (Great Circle / 大圆)** : Cercle dont le plan passe par le centre de la Terre (coupe la sphère en deux parties égales). Ex : **Équateur et tous les méridiens**. *Propriété* : **le chemin le plus court entre deux points sur une sphère**.
- **Petit Cercle (Small Circle / 小圆)** : Cercle dont le plan ne passe pas par le centre de la Terre. Ex : **tous les parallèles sauf l'Équateur**. *Sur une carte ils peuvent paraître droits, mais ne sont pas le plus court chemin.*
- **Méridiens & Longitude ($\lambda$)** : Demi-grands cercles passant par les pôles ; origine = **Méridien de Greenwich ($0°$)** ; mesurée de $0°$ à $180°\text{ E/W}$.
- **Parallèles & Latitude ($\varphi$)** : Petits cercles parallèles à l'équateur ; origine = **Équateur ($0°$)** ; mesurée de $0°$ à $90°\text{ N/S}$.
- **La Règle d'Or de la Précision** : $1° = 60'$ (minutes d'angle).
- **Mille Nautique (NM)** : $1\text{ NM} = 1'$ d'arc de **méridien** $= 1.852\text{ km}$.
  - **RÈGLE VITALE** : *« Cette minute se mesure EXCLUSIVEMENT sur un méridien (échelle des latitudes), jamais sur un parallèle ! »*
  - Sur un parallèle de latitude $\varphi$ : $1'\text{ de longitude} = \cos\varphi\text{ NM}$.

---

## Partie 4 · Système de Temps : Fuseaux Horaires & UTC（时区与 UTC · Slides 35–38）

- **Rotation terrestre** : $360° / 24\text{ h} \Rightarrow \mathbf{15° = 1\text{ heure}}$ ($\mathbf{1° = 4\text{ min}}$).
- **UTC (Temps Universel Coordonné)** : *« Point d'ancrage temporel »* de l'aviation mondiale. Tous les plans de vol, instructions ATC et messages météo (METAR/TAF) utilisent l'UTC.
- **Méthode en 3 étapes** :
  1. `Départ local` $-$ `décalage fuseau départ` $=$ `Départ UTC`
  2. `Départ UTC` $+$ `Temps de vol (EET)` $=$ `Arrivée UTC`
  3. `Arrivée UTC` $+$ `décalage fuseau arrivée` $=$ `Arrivée locale`
- **Exemple Vol Paris – Shanghai (Slide 37)** :
  - Départ Paris `09:00 local` (heure d'hiver `UTC+1` ; *en été `UTC+2`*), EET = `11 h 30`, Shanghai = `UTC+8`.
  - Étape 1 : `09:00 − 01:00 = 08:00 UTC`
  - Étape 2 : `08:00 + 11:30 = 19:30 UTC`
  - Étape 3 : `19:30 + 08:00 = 03:30 local (lendemain)`（次日 03:30）.

---

## Chiffres & Formules Clés（关键数字与公式）
- $40\,000\text{ km}$ (circonférence) · $a = 6\,378\,137\text{ m}$ · $f = 1/298.257223563$ · $1° = 60'$ · $1\text{ NM} = 1.852\text{ km}$ · $15° = 1\text{ h}$
- $R_m = R_v - D_m$ · $C_m = R_m - X$ · $C_c = C_m - d$ · $V_s = V_p \pm V_e$ · $\text{Heure locale} = \text{UTC} \pm \text{décalage}$
