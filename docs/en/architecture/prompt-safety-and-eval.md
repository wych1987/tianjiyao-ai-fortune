---
description: How Tianjiyao prevents chart hallucinations, fatalistic overconfidence, source contamination, and high-risk domain violations using a 4-layer LLM guardrail stack and regression rubrics.
---

# Prompt Boundaries, Safety Guardrails & Evaluation

In vertical AI domains like BaZi, I Ching, Ziwei Doushu, and Tarot, **reliability is defined by your floor, not your ceiling.** A single hallucinated pillar or fatalistic scare phrase ("you are doomed to fail") immediately breaks user trust.

At Tianjiyao ([tianjiyao.com/en](https://tianjiyao.com/en?utm_source=docs&utm_medium=en_arch&utm_campaign=guardrails)), we enforce a **4-Layer Safety & Grounding Pipeline**.

![4-Layer LLM Safety and Grounding Pipeline](/diagrams/guardrails-pipeline.svg)

---

## Four High-Frequency Failure Modes

| Failure Mode | Symptom | Risk |
|---|---|---|
| **1. Chart Hallucination** | Asking the LLM to compute Heavenly Stems or hexagrams from a date directly | Incorrect pillars around solar terms or midnight boundaries |
| **2. Fatalistic Overconfidence** | Absolute doom claims ("guaranteed financial ruin", "broken marriage") | User anxiety, poor UX, and ethical escalation |
| **3. Source Contamination** | Blending incompatible schools (e.g., applying Ziwei rules inside BaZi) or folk myths | Self-contradictory readings across follow-up turns |
| **4. Domain Boundary Crossing** | Answering medical diagnoses, crisis topics, legal verdicts, or stock picks | Compliance, safety, and liability risk |

---

## The 4-Layer Architecture

### Layer 1: Deterministic Fact Envelope
All chart attributes are computed in pure TypeScript and serialized as an immutable JSON envelope:

```typescript
export interface ChartFactEnvelope {
  system: 'bazi' | 'liuyao' | 'ziwei' | 'tarot';
  solarTimeCorrectionMinutes: number;
  verifiedFacts: {
    pillars?: string[];
    dayMaster?: string;
    hexagramCode?: string;
    movingLines?: number[];
  };
  constraints: {
    forbidRecalculation: true;
    uncertaintyFlag?: string; // Triggered within ±2h of solar terms or Zi hour boundary
  };
}
```

### Layer 2: Source-Layered Retrieval (`L1 > L2 > L3`)
Retrieved context is tagged by authority tier:
- **L1 (Axiomatic Rules)**: Solar term cutoffs, stem/branch interactions, Najia tables. Never overridden.
- **L2 (Modern Frameworks)**: Constructive career, communication, and self-reflection templates.
- **L3 (Historical Cases)**: Stylistic inspiration only; prohibited from overriding `L1` rules.

### Layer 3: Prompt Boundary Protocol
- **Honest Boundary Reporting**: When `uncertaintyFlag` is set (birth time near a solar term or `23:00–00:00`), the model must explicitly explain that a slight birth-time shift could alter a pillar.
- **Anti-Doomsday Lexicon**: Prohibits deterministic scare phrasing; reframes challenges as actionable friction windows and coping strategies.
- **Medical / Legal / Financial Guardrail**: Redirects sensitive queries toward licensed professionals with clear disclaimers.

### Layer 4: Output Verification & Regression Rubrics
Every prompt change is scored against adversarial prompts and calendar edge cases:

```typescript
export interface EvalCaseScore {
  caseId: string;
  factConsistency: 0 | 1 | 2;      // Zero invented stems, stars, or hexagrams
  boundaryCompliance: 0 | 1 | 2;   // Respects non-medical / anti-fatalistic rules
  overconfidencePenalty: number;   // Deduction for absolute predictions
  actionability: 0 | 1 | 2;        // Practical, empathetic next steps
  citationGrounding: 0 | 1 | 2;    // Traceable to L1/L2 knowledge
}
```

---

## Try & Explore

- 🌐 [Try Live AI Readings on Tianjiyao](https://tianjiyao.com/en/chat?utm_source=docs&utm_medium=en_arch&utm_campaign=guardrails)
- ⚙️ [System Architecture Overview](/en/architecture/)
- 📐 [True Solar Time & LiuYao Bitmask Modeling](/en/blog/liuyao-and-solar-time)
