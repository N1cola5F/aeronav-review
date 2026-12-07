---
source_pdf: "ZFAI - P2023 - AV 7001 - Intro Nav - Cours 3 - FD 3.pdf"
course: "Introduction à la Navigation Aérienne (AV 7001)"
lecture: 3
title_fr: "Classe 3 : Navigation Latérale 1 — Position & Direction"
title_zh: "第三讲：水平导航 1——位置与方向"
instructor: "Franck Dubarry"
date: "2026.10.15"
slides: 26
topics:
  - Elastic Review (Rotation/UTC, Sign of Dm, Nautical Mile on 60°N)
  - Four Directions (Cap, Route, Relèvement, Gisement)
  - Gisement 4 Quadrants & ADF Direct Measurement (Body Frame)
  - Core Formula: Relèvement = Cap + Gisement (mod 360°)
  - VOR Radial: Radiale = Relèvement + 180° (mod 360°) & TO/FROM
  - Navigation Display (ND) Reading
  - WCA Complete Derivation & Cross-check with Fb
---

# Classe 3 : Navigation Latérale 1 — Position & Direction（第三讲：水平导航 1——位置与方向）

> **Source**: `ZFAI - P2023 - AV 7001 - Intro Nav - Cours 3 - FD 3.pdf` (26 slides)

---

## Slides 01–06 · Objectifs & Révision Élastique（目标与弹性复习）

### Objectifs d'Apprentissage
1. **Distinguer les trois directions** : `relèvement`（方位）, `gisement`（相对方位）, `radiale`（径向线）.
2. **Appliquer** $\text{Relèvement} = \text{Cap} + \text{Gisement}\pmod{360°}$ dans les deux sens.
3. **Lire les instruments** : `ADF`, `VOR (TO/FROM)` et `ND`.
4. **Maintenir une route sous vent** : `WCA`, `GS` et cap corrigé.

### Révision Élastique — Pièges Classiques（三大高频陷阱）
- **Rotation & Heure (Slide 04)** : $360°/24\text{ h} \Rightarrow 15° = 1\text{ h} \Rightarrow 4\text{ min par degré}$.
- **Piège 1 — Signes de `Dm` (Slide 05)** :
  - $R_m = R_v - D_m$ (`vrai → mag`) · $R_v = R_m + D_m$ (`mag → vrai`).
  - *Mnémonique* : **Mag $\rightarrow$ Vrai** : Est on ajoute, Ouest on retranche（磁→真：东加西减）；**Vrai $\rightarrow$ Mag** : Est on retranche, Ouest on ajoute（真→磁：东减西加）.
  - Ex : $R_v = 120°$, $D_m = 15°\text{ E} \Rightarrow R_m = 105°$ ; si $D_m = 10°\text{ W} (-10°) \Rightarrow R_m = 120° - (-10°) = 130°$.
- **Piège 2 — Le mille nautique sur parallèle (Slide 06)** :
  - Sur le parallèle $60°\text{ N}$, $1°$ de longitude $= 60' \times \cos 60° = \mathbf{30\text{ NM}}$.
  - *Règle vitale* : *« Jamais de conversion directe d'un écart de longitude en NM ! »*

---

## Slides 07–11 · Les Quatre Directions, Gisement & ADF（四个方向量、相对方位与 ADF）

### Les Quatre Directions sur un Schéma (Slide 08)
| Terme (FR) | Anglais | 中文 | Référentiel & Définition |
|---|---|---|---|
| **Cap** | Heading | 航向 | Direction du nez de l'avion (mesurée depuis le Nord). |
| **Route** | Track | 航迹 | Trajectoire suivie au sol (sans vent : `Route = Cap`). |
| **Relèvement** | Bearing (`QDM`/`QTE`) | 方位 | Angle **Nord $\rightarrow$ station** (mesuré depuis le Nord ; vrai ou magnétique : $R_m = R_v - D_m$). |
| **Gisement** | Relative Bearing (`RB`) | 相对方位 | Angle **nez de l'avion $\rightarrow$ station** (mesuré dans le **repère avion / body frame**). |

### Gisement : Les 4 Quadrants (Slide 10)
- `000°` : devant (nez / 正前方)
- `090°` : à droite (正右方)
- `180°` : derrière (queue / 正后方)
- `270°` : à gauche (正左方)
- **Repère rapide** : $\text{gisement} < 180° \Rightarrow \textbf{droite}$ (右侧) · $\text{gisement} > 180° \Rightarrow \textbf{gauche}$ (左侧).

### Le Radio-Compas (ADF) : Une Mesure, Pas un Calcul (Slide 11)
- **ADF** = *Automatic Direction Finder* ; station émettrice = **NDB** (balise non directionnelle, gamme MF).
- **Point clé** : *« Le gisement se lit DIRECTEMENT sur l'instrument. C'est une mesure dans le repère avion (body frame), pas un calcul. »* (Cadran fixe : `0 = nez`, `90 = droite`, aiguille pointe vers la station).
- **Limites** : sensible aux orages (cumulonimbus), éclairs, effet de nuit ; précision $\approx 5°$.

---

## Slides 12–16 · Formules Clés, Radiale VOR & Lecture du ND（核心公式、VOR 径向线与 ND 读图）

### Formule Clé 1 — Changement de Repère (`body frame → NED`)
$$\boxed{\text{RELÈVEMENT} = \text{CAP} + \text{GISEMENT} \pmod{360°}}$$
- **Sens inverse** : $\text{Gisement} = \text{Relèvement} - \text{Cap} \pmod{360°}$.
- **Règle mod 360°** : Si $\ge 360° \rightarrow$ soustraire $360°$ ; si $< 0° \rightarrow$ ajouter $360°$.
- **Exemples (Slide 13)** :
  - Cap $350° + \text{Gisement } 45° = 395° \rightarrow 395° - 360° = 35°$.
  - Cap $090° + \text{Gisement } 300° = 390° \rightarrow 390° - 360° = 30°$.
  - Cap $060°$, Relèvement $110° \Rightarrow \text{Gisement} = 110° - 60° = 50°$.

### Formule Clé 2 — Radiale VOR ($\pm 180°$) & TO/FROM (Slide 14)
$$\boxed{\text{RADIALE} = \text{RELÈVEMENT} + 180° \pmod{360°}}$$
- La **radiale** est mesurée **depuis la station VOR** par rapport au **Nord magnétique** (les deux grandeurs doivent être dans le même référentiel !).
- **TO / FROM — même droite, deux sens de lecture** :
  - **TO** = vers la station (`relèvement` / `QDM`)
  - **FROM** = en s'éloignant (`radiale` / `QDR`)
- *Exemple* : Relèvement $225°$ (TO) $\Rightarrow$ Radiale $045°$ (FROM) $\Rightarrow$ l'avion est au **NE** de la station.

### Lecture du ND (Navigation Display · Slide 15)
- Exemple réel : `GS 494 kt`, `TAS 471 kt`, `Vent 338°/85 kt`, `Référence de cap : TRUE`, `Waypoint suivant : 5120N` (`51°N / 020°W`), `Relèvement vrai : 089°T`, `Distance : 263 NM`, `ETA : 07h13 UTC`, `Tilt radar : -0.75°`, `Cap ≈ 060°`.
- Question : *« La station est-elle devant ou derrière ? »* $\Rightarrow$ $\text{Gisement} = 089° - 060° \approx 29° \Rightarrow$ **DEVANT (TO), $\approx 30°$ à droite**.

### Erreurs Fréquentes à Éviter (Slide 16)
1. Confondre `gisement` (depuis le nez) et `relèvement` (depuis le Nord).
2. Oublier le `mod 360°` ($395°$ n'est pas une réponse ; si négatif, $+360°$).
3. Inverser la radiale ($\pm 180°$) : toujours demander **TO** ou **FROM** en premier.

---

## Slides 17–21 & 24–26 · Exercices & Dérivation Complète du WCA（练习与 WCA 推导）

### Exercice Principal (Slides 17–21)
- **Données** : Cap magnétique maintenu $C_m = 090°$, ADF gisement $G_t = 135°$, sans vent.
  1. **Relèvement de la station** : $R = C_m + G_t = 090° + 135° = \mathbf{225°}$.
  2. **Radiale VOR** : $\text{Radiale} = 225° - 180° = \mathbf{045°}$ (avion au NE de la station).
  3. **Cap pour voler VERS la station (sans vent)** : $\text{Cap} = \text{Relèvement} = \mathbf{225°}$ (vol TO).
  4. **Si destination au cap $270°$, station à droite ou à gauche ?**
     - $G_t = R - \text{Cap} = 225° - 270° = -45° \equiv \mathbf{315°} > 180° \Rightarrow$ **à GAUCHE** ($45°$ arrière-gauche).

### Exemple Supplémentaire (Slide 24)
- **Données** : Cap $270°$, ADF gisement $200°$.
  1. $R = 270° + 200° = 470° - 360° = \mathbf{110°}$.
  2. $\text{Radiale} = 110° + 180° = \mathbf{290°}$.
  3. Gisement $200°$ (entre $90°$ et $270°$, arrière-gauche) $\Rightarrow$ station derrière $\Rightarrow$ vol **FROM**.

### WCA — Dérivation Complète (Slide 25)
- **Cas** : Relèvement/Route voulue $= 225°$, $TAS = 140\text{ kt}$, Vent $= 180°/20\text{ kt}$.
  - Angle au vent : $\alpha = 225° - 180° = 45°$ (vent venant de l'avant-gauche).
  - Vent traversier : $V_t = 20 \cdot \sin 45° \approx 14\text{ kt}$.
  - Vent effectif : $V_e = -20 \cdot \cos 45° \approx -14\text{ kt}$ (face).
  - $\text{WCA} = \arcsin(14 / 140) \approx 5.8° \approx \mathbf{6°}$ (vérification mentale : $\delta = F_b \cdot V_w \cdot \sin\alpha = \frac{60}{140}\times 20 \times 0.707 \approx 6.1°$).
  - $GS = \sqrt{140^2 - 14^2} - 14.1 \approx 139.3 - 14.1 \approx \mathbf{125\text{ kt}}$.
  - $\text{Cap} = 225° - 6° = \mathbf{219°}$ (vent de gauche $\rightarrow$ correction vers la gauche).

### Révision Plan C — Pièges de Signes (Slide 26)
- **Données** : $R_v = 200°$, $D_m = 8°\text{ W}$ ($-8°$), $X = -5°$ (gauche), $d = 2°\text{ E}$ ($+2°$).
  - $R_m = 200° - (-8°) = \mathbf{208°}$
  - $C_m = 208° - (-5°) = \mathbf{213°}$
  - $C_c = 213° - (+2°) = \mathbf{211°}$.
