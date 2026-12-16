<div align="center">

# Tianjiyao · AI Metaphysics Engineering Docs

**🔮 Public Technical Documentation, Architecture Whitepapers & Engineering Practices for Tianjiyao**

[![GitHub Stars](https://img.shields.io/github/stars/wych1987/tianjiyao-ai-fortune?style=social)](https://github.com/wych1987/tianjiyao-ai-fortune)
[![GitHub Forks](https://img.shields.io/github/forks/wych1987/tianjiyao-ai-fortune?style=social)](https://github.com/wych1987/tianjiyao-ai-fortune/fork)
[![Tech Docs](https://img.shields.io/badge/docs-docs.tianjiyao.com-5f67ee)](https://docs.tianjiyao.com)
[![Live App](https://img.shields.io/badge/live-tianjiyao.com-d98a4e)](https://tianjiyao.com/en?utm_source=github&utm_medium=readme_en&utm_campaign=repo_badge)
[![License](https://img.shields.io/badge/docs%20license-MIT-green)](https://github.com/wych1987/tianjiyao-ai-fortune/blob/main/LICENSE)

[🌐 Live App (EN)](https://tianjiyao.com/en?utm_source=github&utm_medium=readme_en&utm_campaign=hero_nav) · [📚 Engineering Docs](https://docs.tianjiyao.com) · [📖 Metaphysics Wiki](https://wiki.tianjiyao.com) · [💬 Discussions](https://github.com/wych1987/tianjiyao-ai-fortune/discussions)

[English 🌍](./README.en.md) | [简体中文 🇨🇳](./README.md)

</div>

---

> [!NOTE]
> **About This Repository**  
> This repository hosts the **official public engineering documentation and architecture showcase** for **[Tianjiyao (tianjiyao.com)](https://tianjiyao.com/en?utm_source=github&utm_medium=readme_en&utm_campaign=repo_note)**, built with VitePress and published at [docs.tianjiyao.com](https://docs.tianjiyao.com).  
> The core SaaS application is **closed-source**, and there is **currently no public developer API**. Here we openly share how Tianjiyao designs deterministic astronomical charting engines, LLM prompt safety guardrails, evaluation workflows, and multi-site SEO/GEO infrastructure.

---

## 📖 Table of Contents

- [Platform Overview & Live Tools](#-platform-overview--live-tools)
- [Engineering Highlights](#-engineering-highlights)
- [Three-Site Ecosystem](#-three-site-ecosystem)
- [Documentation Index](#-documentation-index)
- [Local Docs Preview](#-local-docs-preview)
- [Repository Structure](#-repository-structure)
- [Community & Feedback](#-community--feedback)

---

## 🌟 Platform Overview & Live Tools

**Tianjiyao (天机爻)** bridges traditional Chinese metaphysics, astronomical timekeeping, and modern Large Language Models (LLMs) in a multilingual web platform supporting Simplified Chinese, Traditional Chinese, and English.

Our core architectural principle is **Deterministic Charting + Constrained AI Interpretation**: birth charts, solar terms, true solar time adjustments, and hexagrams are computed purely by deterministic code, while LLMs only receive structured chart JSON and domain guardrails to generate grounded, empathetic explanations.

### Live Online Modules

| Module | Capabilities | Live Link |
|--------|--------------|-----------|
| 🔮 **BaZi (Four Pillars)** | Heavenly Stems & Earthly Branches, solar term boundaries, True Solar Time calibration, Ten Gods & luck cycles | [Try BaZi Reading](https://tianjiyao.com/en/bazi?utm_source=github&utm_medium=readme_en&utm_campaign=feature_table) |
| ☯️ **Zhouyi LiuYao (I Ching)** | Coin-toss hexagram casting, changing lines, Najia system & 64 Hexagrams reference | [Cast a Hexagram](https://tianjiyao.com/en/ai-divination?utm_source=github&utm_medium=readme_en&utm_campaign=feature_table) |
| 🌟 **Ziwei Doushu** | 14 major stars, 12 palaces, Three Fangs Four Rights & Four Transformations | [Open Ziwei Chart](https://tianjiyao.com/en/ziwei?utm_source=github&utm_medium=readme_en&utm_campaign=feature_table) |
| 🃏 **Online Tarot** | Single-card, three-card, and Celtic Cross spreads with contextual interpretation | [Try Free Tarot](https://tianjiyao.com/en/tarot?utm_source=github&utm_medium=readme_en&utm_campaign=feature_table) |
| 💕 **Compatibility & More** | AI relationship matching (Hepan), palmistry, dream interpretation, daily sign & annual forecasts | [Explore All Tools](https://tianjiyao.com/en/free-fortune?utm_source=github&utm_medium=readme_en&utm_campaign=feature_table) |

---

## ⚙️ Engineering Highlights

```
┌──────────────────────────────────────────────────────────────────────┐
│            User Layer (Web / Mobile · EN / zh-CN / zh-TW)            │
└──────────────────────────────────┬───────────────────────────────────┘
                                   │
                                   ▼
┌──────────────────────────────────────────────────────────────────────┐
│       Frontend & Edge: Next.js (App Router · SSR/SSG) + CDN          │
└──────────────────────────────────┬───────────────────────────────────┘
                                   │
          ┌────────────────────────┴────────────────────────┐
          ▼                                                 ▼
┌───────────────────────────┐               ┌───────────────────────────┐
│  Deterministic Engines    │               │  AI Guardrail & Eval Layer│
│ • True Solar Time & Lon.  │               │ • Source Layering & RAG   │
│ • Solar Terms & BaZi      ├──────────────►│ • Anti-Doomsday Prompts   │
│ • LiuYao Najia & Ziwei    │  Chart JSON   │ • Streaming & Rubrics     │
└───────────────────────────┘               └──────────────┬────────────┘
                                                           │
                                                           ▼
┌──────────────────────────────────────────────────────────────────────┐
│       Data & Cache: PostgreSQL (Supabase) · MongoDB · Redis          │
└──────────────────────────────────────────────────────────────────────┘
```

- **Zero Chart Hallucination**: Separating astronomical calculation (Equation of Time, longitude offset, solar terms, hexagram bitmasks) from LLM synthesis guarantees 100% reproducible charts.
- **Safety & Evaluation Discipline**: Prompt boundary specs prevent absolute fatalistic claims, medical/legal/financial advice, and model overconfidence, backed by failure-case evaluation rubrics.
- **Multilingual SEO & GEO**: Unified `en` / `zh` / `zh-TW` Next.js routing, JSON-LD schemas, and machine-readable `llms.txt` files across all properties.

---

## 🌐 Three-Site Ecosystem

| Property | URL | Focus |
|----------|-----|-------|
| **Main SaaS App** | [tianjiyao.com/en](https://tianjiyao.com/en?utm_source=github&utm_medium=readme_en&utm_campaign=ecosystem) | Interactive BaZi, I Ching, Ziwei, Tarot, and compatibility tools |
| **Knowledge Wiki** | [wiki.tianjiyao.com](https://wiki.tianjiyao.com) | Metaphysics encyclopedia, classical methodology & AI evaluation guides |
| **Engineering Docs** | [docs.tianjiyao.com](https://docs.tianjiyao.com) | Public system architecture, algorithmic deep dives & growth engineering |

---

## 📚 Documentation Index

*(Note: The documentation site on `docs.tianjiyao.com` is primarily authored in Chinese.)*

- **Architecture & AI Engineering**
  - [System Architecture Overview](https://docs.tianjiyao.com/architecture/)
  - [Frontend Architecture (Next.js SSR/SSG)](https://docs.tianjiyao.com/architecture/frontend)
  - [Backend Architecture (Serverless)](https://docs.tianjiyao.com/architecture/backend)
  - [AI Engine Design](https://docs.tianjiyao.com/architecture/ai-engine)
  - [Prompt Boundaries, Safety Guardrails & Evaluation](https://docs.tianjiyao.com/architecture/prompt-safety-and-eval)
  - [Database & Caching Architecture](https://docs.tianjiyao.com/architecture/database)
- **Tech Stack & Specialized Engineering**
  - [Full-Stack Selection & ADRs](https://docs.tianjiyao.com/tech-stack/)
  - [Metaphysics Charting & True Solar Time Engineering](https://docs.tianjiyao.com/tech-stack/metaphysics-algorithms)
  - [Multilingual Routing, SEO & GEO](https://docs.tianjiyao.com/tech-stack/seo-and-geo)
- **Engineering Blog**
  - [Deep Dive into AI Fortune-Telling Architecture](https://docs.tianjiyao.com/blog/ai-fortune-telling)
  - [BaZi Algorithm Explained](https://docs.tianjiyao.com/blog/bazi-algorithm)
  - [True Solar Time & LiuYao Hexagram Modeling](https://docs.tianjiyao.com/blog/liuyao-and-solar-time)
  - [Three-Site SEO & Traffic Strategy](https://docs.tianjiyao.com/blog/seo-strategy)

---

## 🛠️ Local Docs Preview

To preview or contribute to the VitePress documentation locally (requires Node.js 18+):

```bash
# 1. Clone the documentation repository
git clone https://github.com/wych1987/tianjiyao-ai-fortune.git
cd tianjiyao-ai-fortune

# 2. Install VitePress dependencies
npm install

# 3. Start local dev server (http://localhost:5173)
npm run docs:dev

# 4. Build static site & check for dead links
npm run docs:build

# 5. Preview production build
npm run docs:preview
```

---

## 📁 Repository Structure

```
tianjiyao-ai-fortune/
├── docs/                          # VitePress source files
│   ├── .vitepress/config.js       # Site config, SEO/GEO head tags & JSON-LD
│   ├── architecture/              # Architecture & AI safety whitepapers
│   ├── tech-stack/                # Stack decisions, charting & SEO/GEO docs
│   ├── blog/                      # Engineering & algorithm deep-dive articles
│   ├── public/                    # Static assets (logo.png, og-image.png, robots.txt, llms.txt)
│   └── index.md                   # Docs homepage
├── distribution/                  # Launch copy & traffic playbook (non-site files)
├── .github/
│   ├── workflows/deploy.yml       # GitHub Pages auto-deployment workflow
│   └── metadata.json              # Machine-readable organization schema
├── BLOG_CTA_TEMPLATE.md           # CTA templates for technical articles
├── DEPLOY.md                      # Deployment & DNS setup guide
├── POST_DEPLOYMENT_CHECKLIST.md   # Launch & indexing verification checklist
├── CODE_OF_CONDUCT.md             # Community guidelines
├── README.md                      # Chinese README
└── README.en.md                   # This file
```

---

## 🤝 Community & Feedback

- 🐛 **Docs Feedback & Bug Reports**: [GitHub Issues](https://github.com/wych1987/tianjiyao-ai-fortune/issues)
- 💬 **Engineering & AI Prompt Discussions**: [GitHub Discussions](https://github.com/wych1987/tianjiyao-ai-fortune/discussions)
- 📧 **Contact**: `contact@tianjiyao.com` · Twitter/X: [@tianjiyao_ai](https://x.com/tianjiyao_ai)
- 📜 **Code of Conduct**: [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)

---

<div align="center">

**If you find these engineering notes helpful, leave a ⭐ Star and try the live platform at [tianjiyao.com](https://tianjiyao.com/en?utm_source=github&utm_medium=readme_en&utm_campaign=footer_cta)!**

Made with ❤️ by [Tianjiyao Team](https://tianjiyao.com/en) · Docs License: [MIT](./LICENSE)

</div>
