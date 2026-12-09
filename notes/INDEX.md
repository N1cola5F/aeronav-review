---
title: "Introduction à la Navigation Aérienne (AV 7001) — AI Agent Knowledge Base Index"
course: "《空中导航导论》 / Introduction à la Navigation Aérienne (Beihang–ENAC / ZFAI)"
instructor: "Franck Dubarry"
preprocessed_files: 6
source_pdfs: 10
---

# Introduction à la Navigation Aérienne — Base de Connaissances & Index（课程知识库总索引）

This directory contains the preprocessed, AI-agent-ready Markdown transcriptions of all **6 lectures** (190 slides) and **4 bilingual study guides** of **AV 7001 — Introduction à la Navigation Aérienne** (Beihang–ENAC).

---

## 1. Lecture Index（分讲索引）

| File | Lecture | French Original Title | 中文标题 | Source PDFs |
|---|---|---|---|---|
| [01_Cours1_Concepts_et_Cinematique.md](./01_Cours1_Concepts_et_Cinematique.md) | **Classe 1** | Concepts de Base & Cinématique du Vol | 基础概念与飞行运动学 | `Cours 1` (29p) + `Guide 1` (3p) |
| [02_Cours2_Referentiels_et_Temps.md](./02_Cours2_Referentiels_et_Temps.md) | **Classe 2** | Référentiels Terrestres & Gestion du Temps | 地球参考系与时间管理 | `Cours 2` (38p) + `Guide 2` (4p) |
| [03_Cours3_Navigation_Laterale_1.md](./03_Cours3_Navigation_Laterale_1.md) | **Classe 3** | Navigation Latérale 1 — Position & Direction | 横向导航 1：位置与方向 | `Cours 3` (26p) |
| [04_Cours4_Navigation_Laterale_2.md](./04_Cours4_Navigation_Laterale_2.md) | **Classe 4** | Navigation Latérale 2 — Distance, Trajectoires & Vent | 横向导航 2：距离、航迹与风 | `Cours 4` (31p) |
| [05_Cours5_Cartographie_et_IFR.md](./05_Cours5_Cartographie_et_IFR.md) | **Classe 5** | Cartes Aéronautiques, Routes & Procédures IFR | 航图、航路与仪表飞行程序 | `Cours 5` (35p) + `第五讲指南` (4p) |
| [06_Cours6_Navigation_Verticale_et_Integration.md](./06_Cours6_Navigation_Verticale_et_Integration.md) | **Classe 6** | Navigation Verticale & Intégration A→B | 垂直导航与 A→B 综合 | `Class 6` (31p) + `第六讲指南` (4p) |

### Tutorials (TD 1–4) · 原版 PDF 与 Markdown
- **Original Handout PDF**: [AV7001_TD1-4_Original.pdf](../td/AV7001_TD1-4_Original.pdf) (8 pages)
- **TD 1**: [TD1_Fundamentals_of_Air_Navigation.md](../td/TD1_Fundamentals_of_Air_Navigation.md)
- **TD 2**: [TD2_Position_Direction_and_Magnetic_References.md](../td/TD2_Position_Direction_and_Magnetic_References.md)
- **TD 3**: [TD3_Distance_Wind_Speed_and_IFR_Routes.md](../td/TD3_Distance_Wind_Speed_and_IFR_Routes.md)
- **TD 4**: [TD4_Integrated_Flight_Navigation_A_to_B.md](../td/TD4_Integrated_Flight_Navigation_A_to_B.md)

---

## 2. Master Formula Sheet（全课核心公式速查表）

### A. Unités & Géométrie Terrestre
- $1\text{ NM} = 1'\text{ de latitude (sur méridien)} = 1.852\text{ km} = 6\,076.1\text{ ft}$
- $1\text{ kt} = 1\text{ NM/h} \approx 1.852\text{ km/h}$ · $1\text{ ft} = 0.3048\text{ m}$
- **Sur un parallèle** : $1'\text{ de longitude} = \cos\varphi\text{ NM}$ ; $D_{\text{par}} = \Delta\lambda° \times 60 \times \cos\varphi$
- **WGS-84** : $a = 6\,378\,137\text{ m}$, $f = (a-b)/a = 1/298.257223563$
- **Rotation terrestre & Fuseaux** : $360° / 24\text{ h} \Rightarrow 15° = 1\text{ h} \Rightarrow 1° = 4\text{ min}$

### B. Directions, Trois Nords & Radio-Navigation
- **Chaîne Carte $\rightarrow$ Cockpit** :
  $$R_m = R_v - D_m \qquad C_m = R_m - X \qquad C_c = C_m - d$$
  *(Signes : $D_m$ Est $+$, Ouest $-$ ; $X$ droite $+$, gauche $-$ ; $d$ Est $+$, Ouest $-$)*
- **Body Frame $\rightarrow$ Monde (NED)** :
  $$\text{Relèvement} = \text{Cap} + \text{Gisement} \pmod{360°}$$
- **VOR Radiale** :
  $$\text{Radiale (FROM)} = \text{Relèvement (TO)} + 180° \pmod{360°}$$

### C. Triangle des Vitesses & Navigation à l'Estime (DR)
- $\vec{V}_{GS} = \vec{V}_{TAS} + \vec{V}_{wind}$
- $V_{\text{eff}} = V_w \cos\alpha$ · $V_t = V_w \sin\alpha$ · $V_s = V_p \pm V_{\text{eff}}$
- **Exact** : $\sin(\text{WCA}) = V_t / V_p$ · $GS = V_p \cos(\text{WCA}) \pm V_{\text{eff}}$
- **Méthode par calcul (en vol)** :
  $$F_b = \frac{60}{V_p} \quad T_{sv} = F_b \times D \quad X_m = F_b \times V_w \quad X = X_m \sin\alpha = V_t \times F_b$$
  - Technique 1 : $F_{bav} = 60 / V_s \Rightarrow T_{av} = F_{bav} \times D$
  - Technique 2 : $t = X_m \cos\alpha \xrightarrow{\text{tableau}} t_c \Rightarrow T_{av} = T_{sv} \pm (T_{sv} \times t_c)$
- **Cercle d'incertitude** : $R = (V_p / 10) \times t_{\text{heures}}$

### D. Navigation Verticale (VNAV) & Altimétrie
- **ISA** : $15°\text{C}$, $1013.25\text{ hPa}$, $-2°\text{C}/1\,000\text{ ft}$, tropopause $36\,089\text{ ft}$ ($-56.5°\text{C}$), $1\text{ hPa} \approx 28\text{ ft}$ *(près du sol)*
- **Erreur de température** : $\approx 4\text{ ft} / °\text{C} / 1\,000\text{ ft}$ (*« From hot to cold, look out below »*)
- **Transition** : Montée `TA` (`QNH → STD`) ; Descente `TL` (`STD → QNH`) ; Couche $\ge 1\,000\text{ ft}$
- **Profil vertical & Règle des 3°** :
  $$t = \frac{\Delta h}{V_z} \qquad 3° \approx 300\text{ ft/NM} \approx 5\% \qquad \text{TOD (NM)} = \frac{\Delta h}{300} \qquad V_z\text{ (ft/min)} \approx 5 \times GS\text{ (kt)}$$

---

## 3. Master Exam Trap Checklist（高频考场易错点总汇）
1. **Signe de `Dm` Ouest** : $D_m = 5°\text{W} = -5° \Rightarrow R_m = R_v - (-5°) = R_v + 5°$ (*moins par moins fait plus*).
2. **Signe de dérive gauche** : Vent venant de droite $\rightarrow$ avion dérive à gauche ($X < 0$) $\rightarrow C_m = R_m - (-|X|) = R_m + |X|$.
3. **Distance en longitude** : Jamais $1' = 1\text{ NM}$ sur un parallèle ! Toujours $\times \cos\varphi$ ($60°\text{N} \Rightarrow \cos 60° = 0.5$).
4. **Ligne droite sur Mercator** : C'est une **loxodromie** (cap constant), **plus longue** que l'orthodromie !
5. **Mesure d'angle sur carte** : Toujours depuis le **méridien local (Nord vrai)**, jamais depuis une verticale de grille.
6. **Gisement vs Relèvement vs Radiale** : Gisement depuis le **nez** (ADF) ; Relèvement depuis le **Nord vers la station** (TO) ; Radiale depuis la **station vers l'avion** (FROM $= R \pm 180°$).
7. **DME = distance oblique (slant range)** : Diffère de la distance horizontale à haute altitude / proche station.
8. **2D vs 3D** : Dimension de guidage (latéral seul vs latéral + vertical), **pas** un niveau de précision.
9. **Trois hauteurs, deux instruments** : Radio-altimètre (AGL) ; Altimètre barométrique (AMSL au QNH **et** FL au STD).
10. **Transition montée vs descente** : Montée à la **TA** (`QNH → STD`), descente au **TL** (`STD → QNH`), pas les deux à la TA !
11. **Temps froid** : L'altimètre **surestime** (indique trop haut) $\Rightarrow$ l'avion est réellement **plus bas**.
12. **$1\text{ hPa} \approx 28\text{ ft}$** : Valable uniquement près du sol, pas à haute altitude.
