---
source_pdf: "ZFAI - P2023 - AV 7001 - Intro Nav - Cours 1 - FD 1.pdf"
guide_pdf: "ZFAI - P2023 - AV 7001 - Intro Nav - Guide 1 - FD.pdf"
course: "Introduction à la Navigation Aérienne (AV 7001)"
lecture: 1
title_fr: "Classe 1 : Concepts de Base & Cinématique du Vol"
title_zh: "第一讲：基础概念与飞行运动学"
instructor: "Franck Dubarry"
date: "2026.09.15"
slides: 29
topics:
  - 3D Air Navigation vs 2D Land Navigation
  - 5 Fundamental Questions & 6 Key Parameters
  - Aeronautical Units (ft, NM, kt)
  - 5 Fundamental Navigation Terms & Airspace Classes A–G
  - Aviate -> Navigate -> Communicate
  - LNAV vs VNAV (3D Trajectory Decoupling)
  - Navigation Modes (VFR, IFR, Dead Reckoning)
  - Navigation Aids Overview (VOR, NDB/ADF, DME, GNSS/GPS, IRS/INS)
  - Triangle of Velocities & Wind Correction Angle (WCA)
---

# Classe 1 : Concepts de Base & Cinématique du Vol（第一讲：基础概念与飞行运动学）

> **Source**: `ZFAI - P2023 - AV 7001 - Intro Nav - Cours 1 - FD 1.pdf` (29 slides) & `Guide 1` (3 pages)

---

## Slide 01–04 · Structure du Cours & Objectifs（课程架构与本讲目标）

### Structure du Cours (6 Séances)
1. **Classe 1** : Concepts de Base & Cinématique du Vol（基础概念与飞行运动学）
2. **Classe 2** : Référentiels Terrestres & Gestion du Temps（地球参考系与时间管理）
3. **Classe 3** : Navigation Latérale 1 — Position & Direction（横向导航 1：位置与方向）
4. **Classe 4** : Navigation Latérale 2 — Trajectoires & Vent（横向导航 2：距离、航迹与风）
5. **Classe 5** : Cartographie, Procédures & Espaces IFR（航图、航路与仪表飞行程序）
6. **Classe 6** : Navigation Verticale (VNAV) & Intégration A→B（垂直导航与 A→B 综合）

### Objectifs Globaux du Semestre（学期总目标）
1. **Modéliser la Trajectoire 3D** : Découpler et résoudre les équations en LNAV (plan horizontal) et VNAV (profil vertical).
2. **Maîtriser la Cinématique sous Vent** : Construire analytiquement le triangle des vitesses $\vec{V}_{TAS}, \vec{V}_{wind}, \vec{V}_{GS}$ et calculer le $WCA$.
3. **Exploiter les Référentiels & Cartes** : Naviguer en WGS-84, appliquer les corrections magnétiques (`True → Mag → Compass`) et choisir la bonne projection.
4. **Résoudre un Problème d'Intégration A → B** : Intégrer contraintes de vitesse, temps (UTC), carburant, procédures IFR et altimétrie (QNH / STD).

### 5 Objectifs Clés de la Séance 1
1. Définir la navigation à travers 5 questions fondamentales.
2. Manipuler les unités aéronautiques (`ft`, `NM`, `kt`).
3. Appliquer la règle « **Aviate → Navigate → Communicate** ».
4. Différencier `LNAV / VNAV` et `VFR / IFR / Dead Reckoning`.
5. Calculer l'effet du vent via le **Triangle des Vitesses**.

---

## Slide 05 · Qu'est-ce que la Navigation Aérienne ?（陆地与空中导航对比）

| Critère | Navigation Terrestre (2D) | Navigation Aérienne (3D) |
|---|---|---|
| **Réseau**（网络） | Routes fixes, contraintes（固定约束道路） | Espace aérien 3D, voies aériennes (Airways)（三维空域、空中航路） |
| **Référence**（参照） | Repères visuels au sol（地面目视地标） | Cartes, GNSS, Centrale Inertielle (IRS)（航图、卫星、惯导） |
| **Vitesse**（速度） | Faible, arrêt possible（低速、可停车） | Grande vitesse, **arrêt impossible**（高速、绝不能停住） |
| **Facteur Météo**（气象） | Vent négligeable（风可忽略） | **Masse d'air en mouvement (Vent Majeur)**（流体介质高速运动，风直接叠加） |

> **Point clé** : *« L'avion évolue dans une masse d'air en mouvement tridimensionnelle — l'arrêt est impossible et le vent modifie directement la trajectoire. »*
> （飞机在三维运动的气团中飞行——无法停止，且风直接改变飞行轨迹。）

---

## Slide 06 & 15 · Les 5 Questions Fondamentales & 6 Paramètres Clés（五大核心问题与六大参数）

### Les 5 Questions Fondamentales（导航 5 大核心问题）
1. **Where am I?** (*Où suis-je ?* — 我在哪里？)
2. **Where do I want to go?** (*Où veux-je aller ?* — 我要去哪里？)
3. **How do I get there?** (*Comment y aller ?* — 我怎么去？)
4. **How long will it take?** (*Combien de temps ?* — 需要多长时间？)
5. **At what altitude should I fly?** (*À quelle altitude ?* — 我应该飞多高？)

### Les 6 Paramètres Majeurs（导航 6 大核心参数）
1. **Position** ($\varphi, \lambda$) : Indique où se trouve l'aéronef sur la Terre (coordonnées géographiques lat/lon ou par rapport à une aide VOR/NDB/waypoint). Ex : `Lat. 48° 36' N, Long. 2° 20' E`.
2. **Direction** (Cap / Route) : Correspond à l'azimut, angle par rapport au nord (`0°` à `359°`). Ex : `Cap 090°` (vers l'est).
3. **Distance** ($d$, NM) : Longueur du trajet à parcourir entre deux points (distance orthodromique ou route aérienne). Ex : `450 NM`.
4. **Speed / Vitesse** ($V$, kt) : Rapidité par rapport à l'air (`IAS` / `TAS`) ou au sol (`GS`), exprimée en nœuds (`kt`) ou `km/h`. Ex : `GS 450 kt`.
5. **Time / Temps** ($t$, UTC) : Durée du vol (`ETE`, `TTG`) et heure d'arrivée (`ETA`, UTC ou heure locale). Ex : `Temps de vol 2 h 15`.
6. **Altitude** ($Z$, ft) : Hauteur de l'aéronef par rapport à un niveau de référence, exprimée en pieds (`ft`) ou mètres (`m`), essentielle pour la séparation. Ex : `FL 350 (35 000 ft)`.

> *« Toute la navigation consiste à répondre aux 5 questions en calculant en continu ces 6 paramètres. »*

---

## Slide 07 · Système d'Unités Aéronautiques（航空工程单位体系）

| 法语术语 | 英语 | 符号 | 标准换算关系 | 物理与几何内涵 |
|---|---|---|---|---|
| **Pied** | Foot | `ft` | $1\text{ ft} = 0.3048\text{ m}$ ($1\text{ m} \approx 3.28\text{ ft}$) | Altitude, hauteur, niveaux de vol (FL). Ex : $37\,000\text{ ft} \approx 11\,277\text{ m}$. |
| **Mille Nautique** | Nautical Mile | `NM` | $1\text{ NM} = 1'\text{ d'arc de latitude} = 1.852\text{ km} = 6\,076.1\text{ ft}$ | Lien direct géométrie terrestre $\leftrightarrow$ distance (子午线上 $1'$ 纬度弧长). |
| **Nœud** | Knot | `kt` | $1\text{ kt} = 1\text{ NM/h} \approx 1.852\text{ km/h}$ | TAS, GS, vent. Simplifie les calculs mentaux : $120\text{ kt} \Rightarrow 2\text{ NM/min}$. |

---

## Slide 08 · Les 5 Termes Fondamentaux de Navigation（五个基础导航方向术语）

1. **COURSE**（预定航线）: *Trajet prévu de l'aéronef* (DE $\rightarrow$ VERS).
2. **CAP (Heading)**（航向）: *Direction vers laquelle le nez de l'aéronef est orienté.*
3. **ROUTE (Track)**（航迹）: *Trajectoire réelle au-dessus du sol.*
4. **RELÈVEMENT (Bearing)**（方位角）: *Direction vers une station (DEPUIS l'aéronef).*
5. **RADIALE (Radial)**（径向线）: *Direction DEPUIS une station (vers l'extérieur de l'aide radio).*

---

## Slide 09–10 · Classes d'Espace Aérien — A, B, C, D, E, F, G（空域分类 A–G）

> *« Souvenez-vous : de la classe A à G, le niveau de contrôle ATC diminue. Sachez toujours où vous êtes, et volez en sécurité ! »*
> （从 A 类到 G 类，ATC 管制严格程度逐级递减。）

| Classe | Nature & Limites typiques | Règles & Exigences ATC |
|---|---|---|
| **Classe A** | Commence à `FL180` et au-dessus ; vols haute altitude / longue distance | **IFR uniquement**. Clairance ATC et radio bidirectionnelle requises. |
| **Classe B** | Entoure les aéroports les plus fréquentés (surface à `10 000 ft MSL`, variable, forme « gâteau de mariage inversé ») | Clairance ATC, radio bidirectionnelle et transpondeur Mode C requis. |
| **Classe C** | Entoure les aéroports plus petits à fort trafic IFR (surface à `4 000 ft AGL`, variable) | Clairance ATC, radio bidirectionnelle et transpondeur Mode C requis. |
| **Classe D** | Entoure les aéroports à trafic modéré (surface à `2 500 ft AGL`, variable) | Communication radio bidirectionnelle requise ; clairance ATC requise pour l'IFR. |
| **Classe E** | Espace aérien contrôlé qui n'est ni A, B, C ni D (surface jusqu'à, sans inclure, la classe A) | Clairance ATC requise pour l'IFR ; VFR autorisé avec radio bidirectionnelle. |
| **Classe F** | Espace aérien d'advisory (conseil) | L'ATC fournit un service d'information de vol ; pas de séparation IFR/VFR fournie par l'ATC ; radio bidirectionnelle requise. |
| **Classe G** | **Espace aérien non contrôlé** (de la surface jusqu'à, sans inclure, la classe E) | Pas de clairance ATC requise ; communication non requise (mais recommandée). |

---

## Slide 11 · Hiérarchisation des Tâches du Pilote（飞行员任务优先级法则）

$$\textbf{AVIATE (Piloter)} \longrightarrow \textbf{NAVIGATE (Naviguer)} \longrightarrow \textbf{COMMUNICATE (Communiquer)}$$

1. **AVIATE (Piloter / 操纵)** : Maintenir le contrôle d'attitude, de vitesse et la sécurité de vol immédiate.
2. **NAVIGATE (Naviguer / 导航)** : Suivre la trajectoire 3D, positionner l'avion par rapport au relief et à la route.
3. **COMMUNICATE (Communiquer / 通信)** : Informer le contrôle aérien (ATC) et exprimer les intentions.

> **Axiome de Sécurité** : *« Si l'avion n'est pas contrôlé (Aviate), la navigation n'a plus aucun sens. »*
>
> **Cas Sécurité VFR $\rightarrow$ IMC (Guide 1)** : Un pilote VFR rencontrant des conditions IMC en montagne doit effectuer immédiatement un demi-tour à 180°. Sans qualification IFR dans les nuages, la désorientation spatiale vestibulaire survient en moyenne en **178 secondes**.

---

## Slide 12–14 · Modélisation de la Trajectoire 3D : LNAV vs VNAV（三维轨迹建模与解耦）

$$\text{Position}(t) = \big[\,\text{Lat}(t),\; \text{Long}(t),\; \text{Alt}(t)\,\big]$$

| Critère | **VNAV** (Vertical Navigation / 垂直导航) | **LNAV** (Lateral Navigation / 水平导航) |
|---|---|---|
| **Fonction principale** | Gestion verticale (altitude, descente, montée) | Gestion latérale (route, waypoints) |
| **Orientation** | Haut / bas $(Z, t)$ | Gauche / droite $(X, Y)$ |
| **Données utilisées** | Profil de vol, performances, contraintes d'espace aérien (SID, STAR, IAF, TA) | Waypoints, GPS, VOR, DME, INS |
| **Affichage typique** | VNAV sur le **PFD** (Primary Flight Display) | LNAV sur le **ND** (Navigation Display, route magenta) |
| **Rôle** | Respecter les altitudes et les pentes | Rester sur la route (calcule dérive / lateral offset) |

> *« LNAV pour la route. VNAV pour l'altitude. La combinaison parfaite pour arriver à destination. »*

---

## Slide 16–23 · Modes & Aides à la Navigation（导航模式与导航设施总览）

### 1. VFR vs IFR（目视飞行规则 vs 仪表飞行规则）
| Critère | **VFR** (Visual Flight Rules / 目视飞行) | **IFR** (Instrument Flight Rules / 仪表飞行) |
|---|---|---|
| **Conditions météo** | Bonnes (visibilité $> 5\text{ km}$, hors nuages) | Toutes conditions (nuit, nuages, brouillard, faible visibilité) |
| **Navigation** | Repères visuels + carte | Instruments + procédures (ATC, RNAV, etc.) |
| **Altitude** | Variable (selon l'espace aérien) | Contrôlée (altitudes / FL IFR) |
| **Contrôle ATC** | Pas obligatoire (sauf espace contrôlé) | **Obligatoire** (suivi permanent) |
| **Équipements** | Basique (GPS en option) | Avionique complète (PFD/ND, autopilote, FMS, radios, GNSS) |
| **Philosophie** | *Le VFR offre la liberté d'observer* | *L'IFR apporte la sécurité de la précision* |

### 2. Dead Reckoning / Navigation à l'estime（航位推算）
- **Définition** : Méthode permettant d'estimer la position d'un aéronef sans référence extérieure (ni GPS, ni VOR, ni repère visuel) à partir de 4 éléments :
  1. **Position de départ connue**（最后已知可靠位置）
  2. **Cap (Heading)**（航向）
  3. **Vitesse (GS ou TAS)**（速度）
  4. **Temps écoulé**（经过时间）
- **Exemple (Slide 17)** : Cap $090°$, $GS = 450\text{ kt}$, temps $1\text{h}30$ $\Rightarrow$ distance $= 450 \times 1.5 = 675\text{ NM}$ au $090°$ de la position initiale.

### 3. Comparatif des Aides Radio, Satellite et Inertielles (Slides 18–23)

| Système | Fréquence / Principe | Fonction & Mesure | Portée / Précision | Limites principales |
|---|---|---|---|---|
| **VOR** *(VHF Omnidirectional Range)* | **VHF** `108.00 – 117.95 MHz` ; comparaison de phase entre signal de référence (360°) et signal variable (30 Hz) | Indique la direction (**radiale** magnétique) vers/depuis la station | 200–300 NM (ligne de vue) | **Ne donne pas la distance** (sauf couplé au DME) ; moins précis à $< 10\text{ NM}$ ; perturbé par le relief. |
| **NDB / ADF** *(Non-Directional Beacon / Automatic Direction Finder)* | **MF/LF** `190 – 535 kHz` ; balise omnidirectionnelle au sol + récepteur directionnel ADF à bord | L'ADF indique le **gisement** (direction vers la station dans le repère avion) | 200–300 NM ; précision limitée ($\sim 5°$) | Sensible aux orages/éclairs (cumulonimbus), effet de nuit, relief, bâtiments. |
| **DME** *(Distance Measuring Equipment)* | **UHF** `962 – 1213 MHz` ; temps de propagation aller-retour d'impulsions radio ($c \approx 300\,000\text{ km/s}$) | Mesure la **distance oblique (slant range)** en NM | 200–300 NM ; précision élevée | **Pas d'information de direction** ; nécessite station au sol ; distance oblique $\neq$ horizontale à haute altitude / proche station. |
| **GNSS / GPS** *(Global Navigation Satellite System)* | Constellations satellitaires : **GPS** (USA, ~31 sat), **Galileo** (Europe, ~30 sat), **BeiDou** (Chine, ~35 sat), **GLONASS** (Russie, ~24 sat) ; $\ge 4$ satellites requis | Position 3D directe (lat, lon, altitude géométrique), GS, temps UTC précis | Mondiale, quelques mètres à centimètres (avec corrections) | Dépend des signaux externes (brouillage/leurrage possible $\rightarrow$ backup INS + aides sol). |
| **IRS / INS** *(Inertial Reference / Navigation System)* | **Gyroscopes** (vitesses angulaires : tangage, roulis, lacet) + **Accéléromètres** (accélérations linéaires) + Calculateur INS | Position, vitesse, attitude en continu ; **100 % autonome** (aucun signal externe) | Haute précision à court terme | **Dérive au cours du temps** (nécessite alignement initial et recalage) ; coût & complexité élevés. |

---

## Slide 24–27 · Cinématique du Vol : Le Triangle des Vitesses & Exercices（速度三角形与算例）

### Équation Vectorielle Fondamentale
$$\vec{V}_{GS} = \vec{V}_{TAS} + \vec{V}_{wind}$$
- $\vec{V}_{TAS}$ : **Vitesse Vraie** (True Airspeed), orientée selon le **Cap (Heading)**.
- $\vec{V}_{wind}$ : **Vecteur Vent** (direction météorologique = d'où vient le vent ; vitesse en kt).
- $\vec{V}_{GS}$ : **Vitesse Sol** (Ground Speed), orientée selon la **Route (Track)**.

### Formules Clés (Guide 1 & Slides 26–27)
- **Angle de correction de cap (WCA)** : $\sin(\text{WCA}) = \dfrac{V_{\text{crosswind}}}{\text{TAS}} = \dfrac{V_{\text{wind}} \cdot \sin\alpha}{\text{TAS}}$
- **Cap à afficher (Heading to Steer)** : $\text{Heading} = \text{Track} + \text{WCA}$ (vent de droite $\rightarrow +$, vent de gauche $\rightarrow -$)
- **Vitesse sol corrigée** : $GS = \text{TAS} \cdot \cos(\text{WCA}) \pm V_{\text{effective}}$
- **Écart latéral sans correction** : $\text{Écart} = V_{\text{crosswind}} \times t$

### Les 3 Exercices de la Séance 1
1. **Exercice 1 — Temps & Fuseaux Horaires** : Décollage `08:15 UTC`, $D = 560\text{ NM}$, $TAS = 240\text{ kt}$ (sans vent), destination `UTC+1`.
   - $t = 560 / 240 = 2.333\text{ h} = 2\text{h}20\text{ min}$
   - $\text{ETA (UTC)} = 08:15 + 02:20 = 10:35\text{ UTC} \Rightarrow \text{Locale} = 11:35$.
2. **Exercice 2 — Dérive sans correction** : Route désirée $090°$, $D = 120\text{ NM}$, $TAS = 180\text{ kt}$, Cap maintenu $090°$, Vent du $180° / 30\text{ kt}$ (Sud).
   - $GS = \sqrt{180^2 + 30^2} \approx 182.5\text{ kt}$
   - Dérive $\alpha = \arctan(30/180) \approx 9.46°$ (vers le Nord)
   - Écart latéral après $40\text{ min}$ ($0.667\text{ h}$) $= 30 \times 0.667 = 20\text{ NM}$ vers le Nord.
3. **Exercice 3 — Correction de Vent (WCA) « Voler en crabe »** : Maintenir Route $090°$, $TAS = 180\text{ kt}$, Vent du $180° / 30\text{ kt}$.
   - $\sin(\text{WCA}) = 30 / 180 = 0.1667 \Rightarrow \text{WCA} \approx 9.59°$
   - $\text{Cap} = 090° + 9.59° = 099.59° \approx 100°$ (vent venant de la droite)
   - $GS = 180 \times \cos(9.59°) \approx 177.48\text{ kt}$ ; $t = 120 / 177.48 \approx 0.676\text{ h} = 40.57\text{ min}$.

---

## Slide 28–29 · Synthèse & Auto-Évaluation（小结与思考题）

> *« La navigation ne consiste pas seulement à savoir où l'on est ; c'est la certitude absolue de savoir où l'on doit aller et comment y arriver en toute sécurité. »*

- **Auto-test (Guide 1)** :
  1. Pourquoi $1'$ de latitude $= 1\text{ NM}$ ? Sur l'équateur, $1°$ de longitude $= 60\text{ NM}$.
  2. Vent venant de la droite : $\text{Heading} > \text{Track}$ (on met le nez dans le vent vers la droite).
  3. Pourquoi « Communicate » n'est jamais prioritaire ? *Aviate $\rightarrow$ Navigate $\rightarrow$ Communicate*.
  4. En altitude, l'air est moins dense donc $\text{TAS} > \text{IAS}$ ; le vent ne change pas la TAS (seulement la GS).
