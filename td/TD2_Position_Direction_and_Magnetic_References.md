---
source_pdf: "导航TD.pdf (pp. 3–4)"
original_copy: "./AV7001_TD1-4_Original.pdf"
course: "Introduction to Air Navigation (AV 7001)"
tutorial: "TD 2"
title: "TD 2 — Position, Direction and Magnetic References"
duration: "180 min"
syllabus_coverage: "Classes 2–3; introductory chart projection concepts from Class 5"
---

# TD 2 — Position, Direction and Magnetic References

> **Source**: `导航TD.pdf` (pp. 3–4) · [Original PDF](./AV7001_TD1-4_Original.pdf)  
> **Duration**: 3 hours (180 minutes) | **Main references**: Course Classes 2–3; introductory chart projection concepts

## General Instructions

- Students should show **formulas, units, assumptions and intermediate steps**—not only final answers.
- For wind-vector exercises, use a hand-drawn vector triangle or a simple scale drawing. Answers may vary slightly with graphical accuracy.

## Overview and Syllabus Mapping

| Tutorial | Duration | Syllabus coverage | Core output |
|---|---|---|---|
| TD 2 — Position & direction | 180 min | Classes 2–3; chart projection concepts from Class 5 | Coordinate interpretation and direction-reference reasoning |

## Learning Objectives

- Explain why aviation uses a common Earth reference system, including `WGS-84`.
- Interpret latitude and longitude and identify hemispheres.
- Distinguish **heading**, **track**, **bearing** and **relative bearing**.
- Explain **true**, **magnetic** and **compass** references, **variation** and **deviation**.
- Recognize the purpose and broad characteristics of `Mercator`, `Lambert Conformal Conic` and `stereographic` projections.
- Use `UTC`/local time concepts without confusing the time reference.

## Three-Hour Session Plan

| Time | Activity | Method / expected output |
|---|---|---|
| 00–15 | Retrieval quiz | Review units, position and the difference between VFR/IFR. |
| 15–40 | Exercise 1: Earth models and WGS-84 | Short written explanations. |
| 40–70 | Exercise 2: coordinates | Plot/identify points on a supplied graticule or blank sketch. |
| 70–80 | Break | — |
| 80–115 | Exercise 3: heading, track and bearings | Diagram-based reasoning. |
| 115–140 | Exercise 4: true/magnetic/compass | Reference-chain interpretation. |
| 140–165 | Exercise 5: chart projections and time | Matching and UTC calculation. |
| 165–180 | Review | Students explain two common navigation misunderstandings. |

---

## Student Exercises

### Exercise 1 — Earth models and WGS-84 (25 minutes)

- **A.** Match each term to its description: `sphere`, `geoid`, `ellipsoid`, `WGS-84`.
  1. Mathematical approximation of Earth's shape.
  2. Simplified representation.
  3. Approximation of mean sea level.
  4. Global geodetic reference system used by modern GNSS and aviation navigation.
- **B.** In 3–4 sentences, explain why an aircraft position needs a common reference system.

### Exercise 2 — Latitude and longitude (30 minutes)

- **A.** For `31°12' N, 121°30' E`, identify the hemisphere for latitude and longitude.
- **B.** For `22°18' S, 043°12' W`, identify the hemisphere for latitude and longitude.
- **C.** Explain the meaning of $0^\circ$ latitude and $0^\circ$ longitude.
- **D.** Convert `31°30' N` to decimal degrees. Show the conversion.

### Exercise 3 — Direction vocabulary (35 minutes)

An aircraft is pointing on heading `090°`. A destination is located `20°` to the right of the aircraft's nose.

- **A.** What is the relative bearing to the destination?
- **B.** If the aircraft's ground track is `080°`, is its track the same as its heading?
- **C.** Define **heading**, **track** and **bearing** in your own words.
- **D.** Give the relative bearing for an object directly behind the aircraft.

### Exercise 4 — True, magnetic and compass references (25 minutes)

- **A.** Define **magnetic variation** and **compass deviation**.
- **B.** Complete the reference sequence: `True` $\rightarrow$ `____` $\rightarrow$ `Magnetic` $\rightarrow$ `____` $\rightarrow$ `Compass`.
- **C.** Explain why a compass indication may not exactly match true heading.
- **D.** *No numerical compass corrections are required; focus on the concepts.*

### Exercise 5 — Projections and time (25 minutes)

- **A.** Match: `Mercator`; `Lambert Conformal Conic`; `stereographic`.
  - Descriptions:
    - **(i)** commonly used for mid-latitude aeronautical charts;
    - **(ii)** rhumb lines appear straight;
    - **(iii)** useful for particular regions including polar/high-latitude applications.
- **B.** A flight departs at `16:20 UTC` and lasts $2\text{ h }15\text{ min}$. Find `ETA UTC`.
- **C.** Explain why a flat chart cannot preserve every geometric property of the Earth.

### Exit Ticket

State one clear difference between **heading** and **track**, and one clear difference between **variation** and **deviation**.

---

## Reference Solutions & Bilingual Notes（参考解答与双语要点）

### Exercise 1 — Solution
- **A. Matching**:
  1. Mathematical approximation of Earth's shape → **`ellipsoid`**
  2. Simplified representation → **`sphere`**
  3. Approximation of mean sea level → **`geoid`**
  4. Global geodetic reference system used by modern GNSS and aviation navigation → **`WGS-84`**
- **B. Why a common reference system?** Different local datums can shift the same $(\varphi, \lambda)$ coordinates by hundreds of meters. Modern GNSS, FMS databases, aeronautical charts, and ATC systems must share one unified geodetic datum (`WGS-84`) so waypoints, airways, and obstacle clearances align globally.

### Exercise 2 — Solution
- **A.** `31°12' N, 121°30' E` → **Northern Hemisphere** (latitude) and **Eastern Hemisphere** (longitude).
- **B.** `22°18' S, 043°12' W` → **Southern Hemisphere** (latitude) and **Western Hemisphere** (longitude).
- **C.** $0^\circ$ latitude = **Equator** (plane perpendicular to Earth's rotation axis midway between poles); $0^\circ$ longitude = **Prime / Greenwich Meridian** (reference meridian dividing East and West longitudes).
- **D.** Since $1^\circ = 60'$, $31^\circ 30'\text{ N} = 31 + \dfrac{30}{60} = \mathbf{31.5^\circ\text{ N}}$. *(Never write `31.30°`!)*

### Exercise 3 — Solution
- **A.** Relative Bearing ($\text{RB}$) is measured clockwise from the aircraft's nose: $\text{RB} = \mathbf{020^\circ}$. *(Note: station Magnetic Bearing $\text{QDM} = \text{HDG} + \text{RB} = 090^\circ + 020^\circ = 110^\circ$.)*
- **B.** **No.** Heading is `090°` while ground track is `080°`, meaning the aircraft is drifting $10^\circ$ left ($X = -10^\circ$) due to wind from the right.
- **C. Definitions**:
  - **Heading**: Direction the aircraft nose points, clockwise from North.
  - **Track**: Actual horizontal path followed by the aircraft over the ground.
  - **Bearing**: Clockwise direction from North (True or Magnetic) toward a station or target.
- **D.** Directly behind the aircraft = $\mathbf{180^\circ}$ relative bearing.

### Exercise 4 — Solution
- **A.** **Magnetic Variation (`Var` / `Dm`)**: angle between True North and Magnetic North due to Earth's geomagnetic field (East $+$, West $-$). **Compass Deviation (`Dev` / `d`)**: angle between Magnetic North and Compass North caused by aircraft internal metallic structures, engines, and electrical currents.
- **B.** `True` $\xrightarrow{\text{Variation}}$ `Magnetic` $\xrightarrow{\text{Deviation}}$ `Compass` (formulas: $\text{MT} = \text{TT} - \text{Var}$, $\text{CH} = \text{MH} - \text{Dev}$).
- **C.** A magnetic compass aligns with the **local disturbed magnetic field inside the cockpit**, which differs from **True North** by both local **Magnetic Variation** and aircraft **Compass Deviation**.

### Exercise 5 — Solution
- **A.** **(i)** `Lambert Conformal Conic` · **(ii)** `Mercator` · **(iii)** `stereographic`.
- **B.** $16:20\text{ UTC} + 2\text{ h }15\text{ min} = \mathbf{18:35\text{ UTC}}$.
- **C.** Flattening a curved spherical/ellipsoidal surface onto a 2D plane unavoidably introduces distortion; a projection can preserve local angles (**conformal**), areas, or distances along selected lines, but **never all three properties everywhere simultaneously**.
