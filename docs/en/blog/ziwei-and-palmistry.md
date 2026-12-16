---
description: How Tianjiyao implements Ziwei Doushu's 12-palace star placement arithmetic, quality-gated multimodal palmistry extraction, and balanced AI relationship compatibility matching.
---

# Ziwei Doushu Star Placement & Multimodal Palmistry / Compatibility Engines

Beyond BaZi and I Ching, **[Tianjiyao](https://tianjiyao.com/en?utm_source=docs&utm_medium=en_blog&utm_campaign=ziwei_palmistry)** also runs production engines for **Ziwei Doushu (Purple Star Astrology)**, **AI Palmistry**, and **Relationship Compatibility (Hepan)**. Here is how each is modeled cleanly in engineering.

---

## 1. Ziwei Doushu: Modulo-12 Palace Ring & Star Arithmetic

Because Ziwei Doushu relies on lunar dates and 12 Earthly Branch palaces (`0..11`), modeling the chart as a circular 12-slot array makes core spatial relationships trivial:

```typescript
export function getSanfangSizheng(palaceIndex: number) {
  const norm = ((palaceIndex % 12) + 12) % 12;
  return {
    self: norm,
    opposite: (norm + 6) % 12,
    trineA: (norm + 4) % 12,
    trineB: (norm + 8) % 12,
  };
}
```

Once the Five Elements Bureau (`2 | 3 | 4 | 5 | 6`) is derived from the Life Palace's Nayin element, the Ziwei Star's palace position follows an exact quotient-and-parity offset formula—eliminating fragile 150-cell manual lookup tables—while the Tianfu Star sits symmetrically across the Yin–Shen axis (`(16 - ziweiIdx) % 12`).

---

## 2. Multimodal AI Palmistry: Quality Gate Before Vision Synthesis

Passing blurry or cropped palm photos directly to a vision LLM invites confident fabrication. Our pipeline enforces a strict schema gate first:

1. **Quality Gate**: Evaluate lighting, sharpness, and full-palm visibility; reject low-clarity inputs politely instead of guessing lines.
2. **Controlled Feature Extraction**: Output a typed `PalmFeatureSchema` where ambiguous zones are explicitly tagged `unknown`.
3. **Medical Boundary Filter**: Strip lifespan predictions or clinical diagnosis claims before generating traditional personality & communication reflections.

---

## 3. Compatibility (Hepan) as a Communication Playbook

Instead of reducing two complex people into a fatalistic pass/fail score, the deterministic engine computes:
- **Five-Element Complementarity** between Partner A's useful elements and Partner B's chart balance
- **Stem/Branch Harmonies & Clashes** quantifying communication friction points
- **Synchronized Luck-Cycle Windows** highlighting shared high-stress years

The LLM then frames results differently for romantic partners, business co-founders, or friends—providing actionable communication strategies rather than anxiety-inducing verdicts.

---

## Experience Live

- 🌟 [Ziwei Doushu Charting (EN)](https://tianjiyao.com/en/ziwei?utm_source=docs&utm_medium=en_blog&utm_campaign=ziwei_palmistry)
- ✋ [AI Palmistry Reading (EN)](https://tianjiyao.com/en/palmistry?utm_source=docs&utm_medium=en_blog&utm_campaign=ziwei_palmistry)
- 💕 [AI Compatibility Analysis (EN)](https://tianjiyao.com/en/hepan?utm_source=docs&utm_medium=en_blog&utm_campaign=ziwei_palmistry)
