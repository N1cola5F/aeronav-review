---
source_pdf: "导航TD.pdf (pp. 7–8)"
original_copy: "./AV7001_TD1-4_Original.pdf"
course: "Introduction to Air Navigation (AV 7001)"
tutorial: "TD 4"
title: "TD 4 — Integrated Flight Navigation: Point A to Point B"
duration: "180 min"
syllabus_coverage: "Class 6; integration of Classes 1–5"
---

# TD 4 — Integrated Flight Navigation: Point A to Point B

> **Source**: `导航TD.pdf` (pp. 7–8) · [Original PDF](./AV7001_TD1-4_Original.pdf)  
> **Duration**: 3 hours (180 minutes) | **Main references**: Course Class 6, integrating Classes 1–5

## General Instructions

- Students should show **formulas, units, assumptions and intermediate steps**—not only final answers.
- For wind-vector exercises, use a hand-drawn vector triangle or a simple scale drawing. Answers may vary slightly with graphical accuracy.

## Overview and Syllabus Mapping

| Tutorial | Duration | Syllabus coverage | Core output |
|---|---|---|---|
| TD 4 — Integrated navigation | 180 min | Class 6; integration of Classes 1–5 | A-to-B navigation brief covering lateral and vertical parameters |

## Learning Objectives

- Combine position, direction, distance, speed, time and altitude into one navigation brief.
- Distinguish **geometric** from **barometric** altitude and explain `QNH` versus `STD`.
- Calculate a basic climb time from vertical distance and vertical speed.
- Interpret an `IFR` route and identify where lateral and vertical guidance are required.
- Present a coherent, structured navigation solution with assumptions and limitations.

## Three-Hour Session Plan

| Time | Activity | Method / expected output |
|---|---|---|
| 00–15 | Briefing and role allocation | Teams assign navigator, calculator and presenter. |
| 15–35 | Exercise 1: altimetry concepts | QNH/STD, altitude/flight level and ISA reference. |
| 35–55 | Exercise 2: climb/descent calculations | Vertical speed and time calculations. |
| 55–65 | Break | — |
| 65–125 | Exercise 3: integrated A-to-B scenario | Teams calculate distance, heading/track reasoning, GS, time and vertical profile. |
| 125–150 | Exercise 4: IFR route and navigation systems | Annotate route segments, aids and LNAV/VNAV needs. |
| 150–170 | Team briefing | Each team gives a concise 3–4 minute navigation brief. |
| 170–180 | Assessment and reflection | Instructor feedback and individual exit ticket. |

---

## Student Exercises

### Exercise 1 — Altimetry and vertical references (20 minutes)

- **A.** Define **geometric altitude** and **barometric altitude**.
- **B.** What is `QNH` used for at an introductory level?
- **C.** What is the standard pressure setting, in `hPa`, associated with `STD`?
- **D.** Complete: `QNH` is associated with `____`; `STD` is associated with `____`.
- **E.** Explain why pressure altitude is a useful reference concept in aviation.

### Exercise 2 — Vertical speed (20 minutes)

- **A.** An aircraft must climb $6\,000\text{ ft}$ at $1\,000\text{ ft/min}$. Estimate climb time.
- **B.** An aircraft descends $4\,500\text{ ft}$ at $1\,500\text{ ft/min}$. Estimate descent time.
- **C.** A climb takes $8\text{ minutes}$ at an average $750\text{ ft/min}$. Estimate the altitude gained.
- **D.** Explain why these are approximate planning calculations.

### Exercise 3 — Integrated flight scenario (60 minutes)

**Training scenario** (*simplified, not for real flight use*):
- Departure `A`: `31°12' N, 121°30' E`
- Destination `B`: `30°00' N, 123°00' E`
- Planned route distance for this exercise: $100\text{ NM}$
- `TAS`: $150\text{ kt}$
- Wind: `330°/20 kt`; desired track: `120°`
- Planned cruise reference: `FL 180`
- Departure time: `02:20 UTC`
- `QNH` at departure: `1008 hPa`; use `STD 1013.25 hPa` for the stated flight level

**Tasks**:
1. State the coordinates of `A` and `B` and identify their hemispheres.
2. Calculate the no-wind flight time for $100\text{ NM}$ at $150\text{ kt}$.
3. Assess qualitatively whether the wind is likely to have a headwind/tailwind and crosswind component relative to track `120°`. State the likely need for heading correction.
4. Calculate an approximate `GS` using a vector sketch or reasonable component estimate; state assumptions.
5. Estimate en-route time using your `GS` and calculate `ETA UTC`.
6. State what `FL 180` means in the context of `STD`, without converting it to geometric altitude.
7. Identify which parameters belong to `LNAV` and which belong to `VNAV`.
8. List at least three assumptions or missing operational details that would need verification before a real flight.

### Exercise 4 — Route and systems integration (25 minutes)

A simplified IFR flight is: `Airport A → SID → WPT 1 → WPT 2 → STAR → instrument approach → Airport B`.

- **A.** Identify the terminal and en-route portions.
- **B.** For each of these, state one relevant navigation source or concept:
  - `WPT` tracking;
  - distance to a fix;
  - position estimate if `GNSS` is unavailable;
  - vertical path on approach.
- **C.** Explain the relationship between `LNAV` and `VNAV` during an approach.

---

## Reference Solutions & Bilingual Notes（参考解答与双语要点）

### Exercise 1 — Solution
- **A.** **Geometric altitude**: physical vertical distance measured directly relative to a reference (e.g., `GNSS` above WGS-84 ellipsoid, or `Radio Altimeter` AGL above terrain). **Barometric altitude**: altitude inferred from static atmospheric pressure via the ISA pressure-altitude law.
- **B.** `QNH` is the sea-level pressure datum used below the Transition Altitude (`TA`) so that on the ground the barometric altimeter reads the published **airfield elevation** (`AMSL`).
- **C.** **`1013.25 hPa`**.
- **D.** `QNH` is associated with **`Altitude (AMSL)`**; `STD` is associated with **`Flight Level (FL)`**.
- **E.** Setting all cruising aircraft above `TA` to the common `1013.25 hPa` (`STD`) isobaric datum guarantees consistent vertical separation regardless of local QNH variations.

### Exercise 2 — Solution
- **A.** $t = \dfrac{6\,000\text{ ft}}{1\,000\text{ ft/min}} = \mathbf{6\text{ min}}$.
- **B.** $t = \dfrac{4\,500\text{ ft}}{1\,500\text{ ft/min}} = \mathbf{3\text{ min}}$.
- **C.** $\Delta h = 8\text{ min} \times 750\text{ ft/min} = \mathbf{6\,000\text{ ft}}$.
- **D.** Real climb/descent rates vary with altitude, air density, temperature (`ISA` deviation), aircraft weight, configuration changes, and ATC speed/level restrictions.

### Exercise 3 — Complete 8-Task Reference Solution *(Exam Part 2 Model)*

| Task | Step-by-Step Solution | Key Result |
|---|---|---|
| **1. Coordinates** | `A`: `31°12' N, 121°30' E`; `B`: `30°00' N, 123°00' E`. | Both in **Northern & Eastern** hemispheres |
| **2. No-wind time** | $T_{\text{nw}} = \dfrac{100\text{ NM}}{150\text{ kt}} \times 60 = \mathbf{40\text{ min}}$ *(since $F_b = 60/150 = 0.40\text{ min/NM}$)* | **40.0 min** |
| **3. Wind assessment** | Wind is FROM `330°` (blowing toward `150°`). Track is `120°`. Difference $= 150^\circ - 120^\circ = 30^\circ$ (or $180^\circ - 150^\circ$ aft-left). It has a **tailwind** component and pushes the aircraft **right** (from left), so the pilot must steer **LEFT** into the wind ($\text{HDG} < 120^\circ$). | **Tailwind + Left Crosswind → Steer LEFT** |
| **4. GS & Heading** | $V_{\text{eff}} = +20\cos 30^\circ \approx +17.3\text{ kt}$; $V_t = 20\sin 30^\circ = 10\text{ kt}$. Exact $\text{WCA} = -\arcsin(10/150) \approx -3.8^\circ \Rightarrow \mathbf{\text{HDG} \approx 116^\circ}$. $\text{GS} = 150\cos 3.8^\circ + 17.3 \approx \mathbf{167\text{ kt}}$ *(assuming constant wind & level TAS)*. | **HDG ≈ 116° · GS ≈ 167 kt** |
| **5. ETE & ETA** | $t = \dfrac{100\text{ NM}}{167\text{ kt}} \times 60 \approx \mathbf{36\text{ min}}$. $\text{ETA} = 02:20\text{ UTC} + 36\text{ min} = \mathbf{02:56\text{ UTC}}$. | **ETE 36 min · ETA 02:56 UTC** |
| **6. FL 180** | Flying on the **$18\,000\text{ ft}$ pressure-altitude isobar** referenced to **`STD 1013.25 hPa`** (above `TA`; local departure QNH `1008 hPa` is not used at cruise). | **$18\,000\text{ ft}$ Pressure Alt @ 1013.25 hPa** |
| **7. LNAV / VNAV** | **LNAV**: coordinates `A`/`B`, $100\text{ NM}$, Track `120°`, Heading `116°`, `GS` $167\text{ kt}$. **VNAV**: `FL 180`, `QNH 1008 hPa` vs `STD`, climb/descent `TOD` and $V_z$. | Decoupled 3D trajectories |
| **8. Assumptions** | State $\ge 3$: climb/descent time, distance & fuel (`TOD = Δh/300`); local **Magnetic Variation** (`TT → MT`); `SID`/`STAR` segment distances; non-standard `OAT` temperature error; changing winds aloft & ATC clearances. | **≥ 3 Operational Assumptions** |

### Exercise 4 — Solution
- **A.** **Terminal portions**: `SID`, `STAR`, and `instrument approach`. **En-route portion**: `WPT 1 → WPT 2` (between SID exit and STAR entry).
- **B. Navigation Sources**:
  - `WPT` tracking → **GNSS / FMS** (or `VOR` radial intersection).
  - Distance to a fix → **DME** (*slant range*) or **GNSS** distance.
  - Position estimate if `GNSS` is unavailable → **IRS / INS** (autonomous) updated by ground aids (**VOR/DME**) and **Dead Reckoning (DR)**.
  - Vertical path on approach → **ILS Glideslope (`3.00°`)**, **Baro-VNAV / SBAS** (3D), or stepdown/CDFA altitude vs DME table (2D `LOC`/`VOR`).
- **C.** During an approach, **LNAV** keeps the aircraft aligned with the final approach course (e.g., `LOC 303°`), while **VNAV** controls the descent angle (`3.00°` glidepath), stepdown altitudes, and `DA(H)`/`MDA(H)` compliance—both must stay within limits simultaneously to land safely.
