---
description: High-level system architecture of Tianjiyao (tianjiyao.com), detailing how deterministic astronomical charting engines and constrained LLM synthesis are separated across Next.js, Serverless compute, and hybrid storage.
---

# System Architecture Overview

Tianjiyao ([tianjiyao.com/en](https://tianjiyao.com/en?utm_source=docs&utm_medium=en_arch&utm_campaign=overview)) is built on one core architectural invariant: **Large Language Models must never perform calendar arithmetic, astronomical calculations, or hexagram derivations.**

Every reading splits cleanly into two decoupled phases:
1. **Deterministic Calculation**: Pure code computes True Solar Time, 24 Solar Terms, Four Pillars (BaZi), 6-bit I Ching (LiuYao) Najia tables, Ziwei Doushu star placements, and Tarot spreads.
2. **Constrained AI Synthesis**: The LLM receives an immutable `ChartFact` JSON payload alongside layered classical rules (`L1`) and safety boundary prompts to produce grounded, empathetic natural-language guidance.

![Tianjiyao System Architecture](/diagrams/architecture-overview.svg)

---

## Core Architectural Layers

### 1. Edge & Multilingual Frontend (Next.js App Router)
- **Routes**: Dedicated localized route trees for Simplified Chinese (`/zh`), Traditional Chinese (`/zh-TW`), and English (`/en`) with explicit `hreflang` and canonical tags.
- **Rendering**: SSG for educational and SEO landing pages; SSR and streaming responses for interactive readings and multi-turn Q&A.
- **Delivery**: Cloudflare CDN + Edge caching for sub-second global initial paint.

### 2. Deterministic Metaphysics Kernel
- **Astronomical Timekeeping**: Adjusts standard clock time for historical DST (e.g., China 1986–1991), birthplace longitude (`4 min / degree`), and Spencer's Equation of Time (`-14m` to `+16m`).
- **Modular Engines**: Shared timekeeping layer powering BaZi, Zhouyi LiuYao, Ziwei Doushu, Tarot, and Compatibility (Hepan) engines.
- **Golden Snapshot Tests**: Hundreds of edge-case birth charts (cross-solar-term transitions, 23:00 Zi hour boundaries, leap months) run in CI to prevent regressions.

### 3. AI Orchestration & Safety Layer
- **Immutable Fact Injection**: System instructions forbid recalculating stems, branches, stars, or hexagrams.
- **Source-Layered Retrieval**: Classical axiomatic rules (`L1`) strictly override stylistic case references (`L3`).
- **Guardrails & Rubrics**: Blocks fatalistic/scare claims and enforces non-medical, non-legal, non-financial advice boundaries. See [Prompt Boundaries & Evaluation](/en/architecture/prompt-safety-and-eval).

### 4. Hybrid Persistence & Caching
- **PostgreSQL (Supabase)**: User accounts, permissions, quotas, and transactional records.
- **MongoDB & Vector Index**: Saved chart snapshots, multi-turn reading history, and semantic knowledge retrieval.
- **Redis**: High-frequency chart caching, rate limiting, and session state.

---

## Continue Reading

- [Prompt Boundaries, Safety Guardrails & Evaluation](/en/architecture/prompt-safety-and-eval)
- [Astronomical Charting & True Solar Time Engineering](/en/tech-stack/metaphysics-algorithms)
- [True Solar Time & 6-Bit LiuYao Modeling](/en/blog/liuyao-and-solar-time)
- 🌐 [Try the Live Platform (tianjiyao.com/en)](https://tianjiyao.com/en?utm_source=docs&utm_medium=en_arch&utm_campaign=overview)
