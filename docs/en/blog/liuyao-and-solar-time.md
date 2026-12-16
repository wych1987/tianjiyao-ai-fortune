---
description: TypeScript engineering walkthrough of True Solar Time (Spencer Equation of Time + longitude offset) and 6-bit integer modeling for Zhouyi LiuYao hexagrams, moving lines, and Eight Palaces.
---

# True Solar Time Calibration & 6-Bit I Ching (LiuYao) Modeling

Most naive AI astrology apps break on two subtle engineering details: feeding raw clock time instead of **True Solar Time**, and hardcoding brittle lookup tables for **Zhouyi LiuYao (I Ching)** hexagrams.

Here is how we model both deterministically in TypeScript at **[Tianjiyao](https://tianjiyao.com/en/ai-divination?utm_source=docs&utm_medium=en_blog&utm_campaign=liuyao_solar_time)**.

---

## 1. True Solar Time Calibration in TypeScript

Standard clock time is anchored to a timezone's reference meridian (e.g., `120°E` for Beijing Time). True Solar Time shifts based on:
1. **Longitude Offset**: `(birthLongitude - standardMeridian) * 4` minutes (15° per hour).
2. **Equation of Time (EoT)**: Earth's elliptical orbit and axial tilt create a `-14.2m` to `+16.4m` seasonal drift, accurately modeled with Spencer's (1971) Fourier approximation:

```typescript
export interface SolarTimeInput {
  localStandardDate: Date; // Normalized after historical DST adjustments
  longitude: number;       // Degrees East positive
  standardMeridian?: number;
}

export function calculateEquationOfTime(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((date.getTime() - start.getTime()) / 86_400_000);
  const hourDecimal =
    date.getHours() + date.getMinutes() / 60 + date.getSeconds() / 3600;

  const gamma =
    ((2 * Math.PI) / 365) * (dayOfYear - 1 + (hourDecimal - 12) / 24);

  return (
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma))
  );
}

export function calculateTrueSolarTime(input: SolarTimeInput) {
  const meridian = input.standardMeridian ?? 120;
  const longitudeOffsetMinutes = (input.longitude - meridian) * 4;
  const equationOfTimeMinutes = calculateEquationOfTime(input.localStandardDate);
  const totalOffsetMinutes = longitudeOffsetMinutes + equationOfTimeMinutes;

  return {
    trueSolarDate: new Date(
      input.localStandardDate.getTime() + totalOffsetMinutes * 60_000
    ),
    longitudeOffsetMinutes: Number(longitudeOffsetMinutes.toFixed(2)),
    equationOfTimeMinutes: Number(equationOfTimeMinutes.toFixed(2)),
    totalOffsetMinutes: Number(totalOffsetMinutes.toFixed(2)),
  };
}
```

### Live Interactive Check

<TrueSolarTimeCalculator lang="en" />

---

## 2. Modeling 64 I Ching Hexagrams as 6-Bit Integers

Each LiuYao hexagram has 6 lines from bottom (`bit 0`) to top (`bit 5`). That compresses any of the 64 hexagrams into an integer `0..63`:
- **Base Hexagram**: 6-bit integer `baseCode`
- **Moving Lines Mask**: `movingMask` where Old Yin (`6`) and Old Yang (`9`) set bits to `1`
- **Changed Hexagram**: One bitwise XOR → `changedCode = baseCode ^ movingMask`

```typescript
export type CoinLineValue = 6 | 7 | 8 | 9;

export function castHexagramFromLines(lines: CoinLineValue[]) {
  let baseCode = 0;
  let movingMask = 0;
  const movingLines: number[] = [];

  lines.forEach((val, idx) => {
    if (val === 7 || val === 9) baseCode |= 1 << idx;
    if (val === 6 || val === 9) {
      movingMask |= 1 << idx;
      movingLines.push(idx + 1);
    }
  });

  return {
    baseCode,
    changedCode: baseCode ^ movingMask,
    movingMask,
    movingLines,
    lowerTrigram: baseCode & 0b111,
    upperTrigram: (baseCode >> 3) & 0b111,
  };
}
```

### Deriving All Eight Palaces & Shi/Ying Lines Programmatically

Instead of manually maintaining 64 rows, we generate the entire Jing Fang Eight Palaces table from the 8 pure hexagrams using XOR step masks:

```typescript
const PALACE_TRANSITIONS = [
  { mask: 0b000000, shi: 6, label: 'Pure' },
  { mask: 0b000001, shi: 1, label: '1st Gen' },
  { mask: 0b000011, shi: 2, label: '2nd Gen' },
  { mask: 0b000111, shi: 3, label: '3rd Gen' },
  { mask: 0b001111, shi: 4, label: '4th Gen' },
  { mask: 0b011111, shi: 5, label: '5th Gen' },
  { mask: 0b010111, shi: 4, label: 'Wandering Soul' },
  { mask: 0b010000, shi: 3, label: 'Returning Soul' },
] as const;

export function buildPalaceLookup() {
  const map = new Map<number, { palaceCode: number; shi: number; ying: number; label: string }>();
  for (let trigram = 0; trigram < 8; trigram++) {
    const pureHexagram = trigram | (trigram << 3);
    for (const step of PALACE_TRANSITIONS) {
      const code = pureHexagram ^ step.mask;
      const ying = ((step.shi + 2) % 6) + 1;
      map.set(code, { palaceCode: trigram, shi: step.shi, ying, label: step.label });
    }
  }
  return map;
}
```

---

## Try the Live Engines

- ☯️ [Cast a LiuYao Hexagram Online](https://tianjiyao.com/en/ai-divination?utm_source=docs&utm_medium=en_blog&utm_campaign=liuyao_solar_time)
- 🔮 [Try BaZi Charting with True Solar Time](https://tianjiyao.com/en/bazi?utm_source=docs&utm_medium=en_blog&utm_campaign=liuyao_solar_time)
- 🛡️ [Read Our Prompt Guardrails Spec](/en/architecture/prompt-safety-and-eval)
