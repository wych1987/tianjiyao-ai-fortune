---
layout: home
description: Official public engineering documentation and architecture whitepapers for Tianjiyao (tianjiyao.com), covering deterministic BaZi/I Ching/Ziwei charting, True Solar Time, LLM safety guardrails, and multilingual SEO/GEO.

hero:
  name: "Tianjiyao"
  text: "AI Metaphysics Engineering Docs"
  tagline: Deterministic Astronomical Charting × Safety-Bounded AI Readings · Public Docs for tianjiyao.com
  image:
    src: /logo.png
    alt: Tianjiyao Logo
  actions:
    - theme: brand
      text: Read Architecture
      link: /en/architecture/
    - theme: alt
      text: Try Live App (EN)
      link: https://tianjiyao.com/en?utm_source=docs&utm_medium=en_home&utm_campaign=hero_cta
    - theme: alt
      text: GitHub Repo
      link: https://github.com/wych1987/tianjiyao-ai-fortune

features:
  - icon: 🏗️
    title: Decoupled Deterministic + AI Architecture
    details: Birth charts and hexagrams are computed strictly in deterministic TypeScript before any LLM sees the prompt.
    link: /en/architecture/
    linkText: System Overview

  - icon: 🧮
    title: Astronomical Calendar & True Solar Time
    details: Ecliptic solar longitude for 24 Solar Terms, Spencer's Equation of Time, longitude offset, and historical DST handling.
    link: /en/tech-stack/metaphysics-algorithms
    linkText: Charting Engineering

  - icon: ☯️
    title: 6-Bit I Ching (LiuYao) Bitmask Engine
    details: Models all 64 hexagrams as 6-bit integers with XOR changing lines and programmatic Eight Palaces / Najia lookups.
    link: /en/blog/liuyao-and-solar-time
    linkText: LiuYao & Solar Time

  - icon: 🛡️
    title: 4-Layer Prompt Safety & Evaluation
    details: Source-layered retrieval, anti-doomsday phrasing rules, boundary warnings, and failure-case regression rubrics.
    link: /en/architecture/prompt-safety-and-eval
    linkText: Guardrails & Eval

  - icon: 🌟
    title: Ziwei Doushu & Multimodal Palmistry
    details: Modular star-placement arithmetic, quality-gated palm feature extraction, and multi-dimensional relationship matching.
    link: /en/blog/ziwei-and-palmistry
    linkText: Ziwei & Palmistry

  - icon: 🌍
    title: Multilingual SEO & GEO Infrastructure
    details: Unified zh / zh-TW / en routing, hreflang, JSON-LD, and machine-readable llms.txt across three coordinated domains.
    link: https://tianjiyao.com/en?utm_source=docs&utm_medium=en_home&utm_campaign=feature_card
    linkText: Visit Live Portal
---

## 🚀 About Tianjiyao & This Documentation Site

**[Tianjiyao (tianjiyao.com/en)](https://tianjiyao.com/en?utm_source=docs&utm_medium=en_home&utm_campaign=about_section)** is an online Chinese metaphysics and Tarot SaaS platform offering **BaZi (Four Pillars), Zhouyi LiuYao (I Ching), Ziwei Doushu, Tarot spreads, AI Relationship Compatibility (Hepan), Palmistry, and Dream Interpretation** in English, Simplified Chinese, and Traditional Chinese.

> [!NOTE] Repository Scope
> The core SaaS codebase is closed-source, and there is **no public developer API**. This site (`docs.tianjiyao.com`) and its [GitHub repository](https://github.com/wych1987/tianjiyao-ai-fortune) publish our system architecture, astronomical charting math, LLM safety guardrails, and SEO/GEO engineering practices.

<p align="center">
  <a href="https://tianjiyao.com/en?utm_source=docs&utm_medium=en_home&utm_campaign=preview_banner" target="_blank">
    <img src="/images/tianjiyao-preview.png" alt="Tianjiyao AI Metaphysics Platform Preview" style="border-radius: 12px; max-width: 760px; width: 100%; border: 1px solid rgba(226, 155, 96, 0.35);" />
  </a>
</p>

### Three-Site Ecosystem

| Property | URL | Audience & Purpose |
|----------|-----|--------------------|
| 🌐 **Main SaaS App** | [tianjiyao.com/en](https://tianjiyao.com/en?utm_source=docs&utm_medium=en_home&utm_campaign=ecosystem) | End users — interactive BaZi, I Ching, Ziwei, Tarot, and compatibility tools |
| 📖 **Knowledge Wiki** | [wiki.tianjiyao.com](https://wiki.tianjiyao.com/?utm_source=docs&utm_medium=en_home&utm_campaign=ecosystem) | Metaphysics encyclopedia, study maps, and AI evaluation methodology (CN) |
| 💻 **Engineering Docs** | [docs.tianjiyao.com/en/](https://docs.tianjiyao.com/en/) | Developers & AI engineers — architecture whitepapers, math, and safety specs |

---

<div style="text-align: center; margin-top: 36px; padding: 26px 20px; background: linear-gradient(135deg, #2b2220 0%, #24263b 100%); border: 1px solid rgba(226, 155, 96, 0.35); border-radius: 14px;">
  <h3 style="color: #f7f3ed; margin-top: 0; margin-bottom: 10px;">✨ Experience Deterministic Charting + AI Interpretation Live</h3>
  <p style="color: #d6cfc7; margin-bottom: 20px;">Try BaZi Four Pillars, I Ching LiuYao casting, Ziwei Doushu, and Tarot readings free online</p>
  <a href="https://tianjiyao.com/en?utm_source=docs&utm_medium=en_home&utm_campaign=bottom_banner" target="_blank" style="display: inline-block; padding: 12px 28px; background: #d98a4e; color: #161412; border-radius: 8px; text-decoration: none; font-weight: bold; margin: 4px 8px;">
    Launch Tianjiyao (EN) →
  </a>
  <a href="https://tianjiyao.com/en/bazi?utm_source=docs&utm_medium=en_home&utm_campaign=bottom_banner" target="_blank" style="display: inline-block; padding: 12px 24px; background: rgba(255,255,255,0.08); color: #f7f3ed; border: 1px solid rgba(255,255,255,0.22); border-radius: 8px; text-decoration: none; font-weight: 600; margin: 4px 8px;">
    Try BaZi Charting
  </a>
</div>
