---
source_pdf: "ZFAI - P2023 - AV 7001 - Intro Nav - Cours 5 - FD 5.pdf"
guide_pdf: "第五讲_预习与复习指南_v1.pdf"
course: "Introduction à la Navigation Aérienne (AV 7001)"
lecture: 5
title_fr: "Classe 5 : Cartes Aéronautiques, Routes & Procédures IFR"
title_zh: "第五讲：航图、航路与仪表飞行程序"
instructor: "Franck Dubarry"
date: "2026.11"
slides: 35
topics:
  - Map Projections (Conformal: Mercator, Lambert Conformal Conic, Stereographic)
  - Great Circle vs Rhumb Line on Projections
  - Reading Aeronautical Charts (Scale, Latitude Graduation, Symbols, LFBO / LFCI)
  - Full Chart-to-Cockpit Worked Example (E15-E22)
  - IFR 6-Phase Flight Structure (Airport -> SID -> En-route -> STAR -> Approach -> Runway)
  - En-route Fixing (Radial VOR + DME Arc, Waypoints, Airways)
  - 2D (Classic) vs 3D (Precision / APV) Approaches
  - Multi-source Navigation Fusion (Ground Aids + GNSS + INS)
---

# Classe 5 : Cartes Aéronautiques, Routes & Procédures IFR（第五讲：航图、航路与仪表飞行程序）

> **Source**: `ZFAI - P2023 - AV 7001 - Intro Nav - Cours 5 - FD 5.pdf` (35 slides) & `第五讲_预习与复习指南_v1.pdf` (4 pages)
> **Fil conducteur** : *une vraie carte · une vraie route · un vrai calcul*（一张真图 · 一条真航迹 · 一次真计算）

---

## Bloc 1 · Projections Cartographiques : Pourquoi la Carte « Ment »（投影与航图 · Slides 05–09）

### Le Problème Fondamental (E4)
- Aplatir une sphère impose nécessairement une déformation (*démonstration : pelure d'orange*).
- Toute projection peut préserver certaines propriétés (**Angles**, **Aires**, **Distances**), **jamais les trois à la fois**.
- **Phrase clé** : *« Il n'existe pas de projection parfaite — on choisit selon la tâche et la région. »*
- **Règle aviation** : Une **projection conforme** conserve les **angles** (on peut mesurer une route au rapporteur), pas les distances (on revient toujours à la graduation des méridiens).

### Comparatif des Trois Projections Conformes (E5)
| Projection | Propriété clé | Forme des routes | Usage aéronautique |
|---|---|---|---|
| **Mercator** *(Cylindrique conforme)* | Conforme (angles fidèles) ; **fortes déformations aux hautes latitudes** | **Loxodromies = droites** ; orthodromies = courbes vers le pôle | Navigation à l'estime (cap constant), **basses latitudes / maritime** |
| **Lambert conique conforme** *(兰伯特等角圆锥)* | Conforme ; standard aux **latitudes moyennes** | **Orthodromie $\approx$ droite** *(ou quasi-droite)* ; loxodromie courbe | **Cartes aéronautiques IFR / VFR (France, Europe, mid-latitudes)** |
| **Stéréographique** *(Polaire / 极方位)* | Conforme ; **régions polaires / hautes latitudes** | Orthodromie $\approx$ droite près du pôle | **Routes polaires** |

*(Note sur E6 : sur une carte gnomonique, les orthodromies sont des droites exactes.)*

### Orthodromie vs Loxodromie sur Carte (E6–E7)
- Même paire de points à $30°\text{N}$ : loxodromie $= 6\,235\text{ NM}$, orthodromie $= 5\,909\text{ NM}$ ($\Delta = 326\text{ NM}$).
- **Phrase clé** : *« La rectitude d'une route dépend de la projection ; le compte de miles, lui, ne change pas. »*
- **Piège classique (E7)** : Sur une carte Mercator, la ligne droite entre deux points est une **loxodromie**… et elle est **PLUS LONGUE** que l'orthodromie !

---

## Bloc 2 · Lecture d'une Vraie Carte Aéronautique（航图识读 · Slides 10–16）

### Grille, Échelle & Graduation des Méridiens (E9)
- **Échelle 1:500 000** : $1\text{ cm} = 5\text{ km} \approx 2.7\text{ NM}$.
- **Phrase clé** : *« La graduation des méridiens EST l'échelle des distances : $1' = 1\text{ NM} = 1.852\text{ km}$. »*
- **Jamais de mesure sur un parallèle !** Sur un parallèle : $1'\text{ de longitude} = \cos\varphi\text{ NM}$.

### Symboles Cartographiques Clés (E10–E11)
- **Aérodrome** : cercle avec orientation de piste + altitude/élévation (ex : `LFBO Toulouse Blagnac`, `ALT AD : 499 ft`, `VAR : 2°E (2025)` ; `LFCI Albi Le Sequestre`, `ALT AD : 565 ft`, `43°54'48"N 002°07'00"E`).
- **VOR** : hexagone (fréquence VHF + identifiant Morse, ex : `TOU 117.7`).
- **VOR-DME co-implanté** : hexagone inscrit dans un carré.
  - **DME** : mesure la **distance oblique (*slant range*)**, pas la distance horizontale ! Écart sensible à haute altitude et faible distance horizontale.
- **NDB** : cercles pointillés concentriques (pointage MF).
- **Route aérienne (Airway)** : ligne avec indicatif (ex : `B330`, `T544`, `G393`) et niveaux utilisables (`FL65`, etc.).
- **Waypoint** : triangle avec **code à 5 lettres** (ex : `FINOT`, `LOMRA`, `MONIX`, `RIBOU`, `ASPET`).
- **Limites d'espace aérien / Zones réglementées** : CTR, TMA, CTA, zones `LF(R)`, `LF(D)`, `LF(P)`.
- **Point coté (*Spot height*) & obstacles** : altitude topographique en ft.
- **Cartes d'aérodrome AIP France (E12, E15–E16)** :
  - Approche à vue (`AD 2 LFBO APP 01`), Atterrissage à vue (`AD 2 LFBO ATT 01` avec **Hot Spots HS1–HS5**, distances `TODA/ASDA/LDA`, `PAPI 3.0°`), Mouvements à la surface (`GMC 01` & `GMC 04` classification des taxiways par code avion C/D/E/F).

---

## Bloc 3 · Mesures & Calculs sur Carte — Exemple Complet (E15–E22, Slides 18–26)

### Lecture de Coordonnées — Notation AIP (E18)
1. **Latitude d'abord** (2 chiffres pour les degrés) ;
2. **Longitude ensuite** (3 chiffres pour les degrés, **zéros de tête obligatoires**) ;
3. Degrés $\rightarrow$ minutes $\rightarrow$ secondes : ex. `43°54'48"N 002°07'00"E` (`LFCI Albi Le Sequestre`, `ALT 565 ft`).

### Chaîne Complète « De la Carte au Cockpit » (Données : $V_p = 120\text{ kt}$, Vent $= 180°/20\text{ kt}$)
| Étape | Opération | Résultat |
|---|---|---|
| **① Mesurer la distance** | Reporter $A\text{—}B$ sur la graduation d'un méridien (bande de papier / compas) | $D \approx \mathbf{48\text{ NM}}$ ($\pm 2\text{ NM}$) |
| **② Mesurer la route vraie** | Rapporteur depuis le **méridien local (Nord vrai)**, sens horaire | $R_v \approx \mathbf{090°}$ |
| **③ Lire la déclinaison** | Lire sur les isogones / cartouche de la carte | $D_m = \mathbf{5°\text{W}} = -5°$ |
| **④ Route magnétique** | $R_m = R_v - D_m = 090° - (-5°)$ *(moins par moins fait plus !)* | $R_m = \mathbf{095°}$ |
| **⑤ Angle au vent & composantes** | $\alpha = 180° - 095° = 85°$ ; $V_{\text{eff}} = 20\cos 85° \approx 2\text{ kt}$ (face) ; $V_t = 20\sin 85° \approx 20\text{ kt}$ | $\alpha = 85°$ |
| **⑥ Dérive** | $F_b = 60/120 = 0.5$ ; $X_m = 0.5 \times 20 = 10°$ ; vent venant de droite $\rightarrow$ dérive à gauche | $X = \mathbf{-10°}$ |
| **⑦ Vitesse sol & Cap magnétique** | $V_s = 120 - 2 = \mathbf{118\text{ kt}}$ ; $C_m = R_m - X = 095° - (-10°) = \mathbf{105°}$ | $118\text{ kt} \;/\; 105°$ |
| **⑧ Temps — Technique 1** | $F_{bav} = 60/118 \approx 0.508 \Rightarrow T_{av} = 0.508 \times 48 \approx \mathbf{24.4\text{ min}}$ | $\approx 24\text{ min}$ |
| **⑨ Temps — Technique 2** | $T_{sv} = 0.5 \times 48 = 24\text{ min}$ ; $t = 10\cos 85° \approx 0.87 \rightarrow t_c \approx 1\text{–}1.5\%$ $\Rightarrow \mathbf{24.4\text{ min}}$ ✓ | $\approx 24\text{ min}$ |

- **Contrôle** : $C_v = R_v - X = 090° - (-10°) = 100°$.
- **Question réflexion** : Avec déviation compas $d = +2°$, $C_c = C_m - d = 105° - 2° = \mathbf{103°}$.

---

## Bloc 4 · Structure d'un Vol IFR, Approches & Fusion Multi-Sources（IFR 程序与多源融合 · Slides 27–35）

### Les 6 Phases d'un Vol IFR (E23–E25)
$$\textbf{Aéroport} \longrightarrow \textbf{SID} \longrightarrow \textbf{En-route} \longrightarrow \textbf{STAR} \longrightarrow \textbf{Approche} \longrightarrow \textbf{Piste}$$

1. **SID (*Standard Instrument Departure* / 标准仪表离场)** : Trajet publié et normalisé de la piste vers le réseau de routes en-route (ex : `LFBO SID RNAV RWY 14L/14R`).
2. **En-route (航路阶段)** : Croisière sur les **airways** reliant les **waypoints** (code 5 lettres).
   - **Fix / Positionnement** : intersection **radial VOR + arc DME** (ex : `R090 / D24`), ou directement par **GNSS**.
3. **STAR (*Standard Arrival Route* / 标准进场程序)** : Transition publiée de la phase en-route vers l'approche (ex : `LFBO STAR RNAV RWY 14`, jusqu'à l'IAF).
4. **Approches 2D vs 3D (E26a–E26c)** :
   - **Approche 2D (Classique / 二维进近)** : **Guidage latéral seul** (ex : `VOR/DME RWY 14R`, minimums en `MDA(H)`).
   - **Approche 3D (Précision ou APV / 三维进近)** : **Guidage latéral + vertical** (profil $\approx 3°$, ex : `ILS` = Localizer + Glide Path, minimums en `DA(H)`).
   - ★ **Piège classique** : 2D / 3D désigne la **dimension de guidage**, pas un « niveau de précision » (une approche 3D peut être une approche de précision ILS ou une APV avec guidage vertical).

### Aides à la Navigation : Trois Familles & Fusion Multi-Sources (E27)
- **Sol (地基)** : `VOR` (relèvement), `DME` (distance), `NDB` (pointage).
- **Satellite (卫星)** : `GNSS` (`GPS`, `Galileo`, `BeiDou`), position directe.
- **Inertie (惯性)** : `INS / IRS`, totalement autonome, mais dérive avec le temps (à recaler).
- **Phrase clé** : *« L'avion moderne fusionne plusieurs sources qui se secourent : si le GNSS tombe, l'inertie et les aides sol prennent le relais. »*

---

## Les 5 Pièges Classiques de la Séance 5（易错点清单 · Guide 5）
1. **Convertir un écart de longitude directement en NM** : oubli de $\cos\varphi$ (erreur d'un facteur 2 à $60°\text{N}$).
2. **Mesurer la route depuis une verticale de grille** au lieu du **méridien local (Nord vrai)**.
3. **Prendre la distance DME pour une distance horizontale** : c'est une distance oblique (*slant range*).
4. **Oublier le signe de la dérive gauche ($X < 0$)** : $C_m = R_m - (-X)$ **augmente** $C_m$.
5. **Confondre 2D/3D avec un niveau de précision** : 2D = latéral seul ; 3D = latéral + vertical.
