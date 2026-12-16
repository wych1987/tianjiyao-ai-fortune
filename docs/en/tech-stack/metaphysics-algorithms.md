---
description: Engineering architecture for Tianjiyao's deterministic Chinese metaphysics calculation kernels, covering True Solar Time, 24 Solar Terms, historical DST, and golden snapshot verification.
---

# Metaphysics Charting & Astronomical Timekeeping

Tianjiyao ([tianjiyao.com/en](https://tianjiyao.com/en?utm_source=docs&utm_medium=en_tech&utm_campaign=metaphysics_algorithms)) runs deterministic calculation kernels across **BaZi, Zhouyi LiuYao, Ziwei Doushu, Tarot, and Compatibility (Hepan)** atop one shared astronomical timekeeping layer.

---

## Astronomical Time & True Solar Time Pipeline

Standard clock time differs from solar time at a birthplace due to **timezone meridian offsets** and the **Equation of Time (EoT)**:

```
Input: Gregorian Date + Local Clock Time + Birthplace Longitude + Historical TZ Rules
   │
   ▼
[1] Normalize to UTC & Julian Day (JD)
   │   • Handles historical DST windows (e.g., China 1986–1991)
   ▼
[2] Compute Longitude Offset
   │   • (birthLongitude - standardMeridian) × 4 minutes
   ▼
[3] Apply Equation of Time (Spencer 1971 Fourier Series)
   │   • Corrects seasonal orbital eccentricity & axial tilt (-14m to +16m)
   ▼
[4] Output True Solar Time + Solar Ecliptic Longitude λ☉
```

### Verify It Yourself (Interactive Demo)

Test a western city like **Chengdu (`104.07°E`) at `23:30` Beijing Time (`120°E`)** below to see how skipping True Solar Time shifts the Two-Hour Branch:

<TrueSolarTimeCalculator lang="en" />

---

## Unified Engine Matrix

| Engine | Primary Inputs | Deterministic Math | Verified Output |
|---|---|---|---|
| **BaZi (Four Pillars)** | True Solar Time, gender, Zi-hour policy | Solar ecliptic longitude (every 15°), JD day modulo, Five Tigers / Five Rats | Four Pillars, Hidden Stems, Ten Gods, Luck Cycles |
| **Zhouyi LiuYao** | Casting timestamp, 6-line sequence | 6-bit hexagram integer (`0..63`), XOR changed mask, Eight Palaces & Najia | Base/Changed/Mutual hexagrams, Shi/Ying, Six Relatives |
| **Ziwei Doushu** | Lunar conversion (with leap-month policy), birth hour | Bureau (`2..6`), Ziwei/Tianfu dual-series lookup, Three Fangs Four Rights | 12 Palaces, 14 Major Stars, Four Transformations |
| **Tarot** | Spread type, card indices & orientations | 78-card Major/Minor Arcana mapping & positional slot semantics | Structured spread slots JSON |

---

## Verification & CI Regression Suite

1. **Solar Term Accuracy**: Verified against astronomical almanacs across 1900–2100 within minute-level precision, including tests within ±5 minutes of *Lichun* (Start of Spring).
2. **Historical DST Dataset**: Validates 1986–1991 summer births in China with automatic 1-hour DST rollback before solar calibration.
3. **Full 64-Hexagram Invariants**: Tests every single one of the 64 hexagrams for valid Najia Earthly Branches, Six Relatives, and Shi/Ying positions.
4. **Golden Snapshots**: Hundreds of edge-case charts run on every build to guarantee zero silent drift.

---

## Next Steps

- [Engineering Deep Dive: True Solar Time & 6-Bit LiuYao Modeling](/en/blog/liuyao-and-solar-time)
- [Engineering Deep Dive: Ziwei Doushu & Multimodal Palmistry](/en/blog/ziwei-and-palmistry)
- 🌐 [Try Live BaZi Charting on Tianjiyao](https://tianjiyao.com/en/bazi?utm_source=docs&utm_medium=en_tech&utm_campaign=metaphysics_algorithms)
