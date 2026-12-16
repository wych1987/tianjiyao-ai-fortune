# GitHub 门面配置 & AI 工具导航站提交物料

---

## 一、GitHub 仓库右上角 About 设置（直接粘贴）

### 1. Description（建议二选一，英文更利于全球检索）

**英文版（推荐，138 字符）：**
> Official engineering docs & architecture showcase for Tianjiyao (tianjiyao.com) — deterministic BaZi/I Ching charting + safety-bounded AI readings.

**中文补充版（64 字符）：**
> 天机爻（tianjiyao.com）公开技术白皮书：真太阳时排盘、六爻纳甲算法、AI 安全护栏与三站 SEO/GEO 实践。

### 2. Website URL
```text
https://docs.tianjiyao.com
```
*(或者在个人主页/Pin 仓库中将主站链接 `https://tianjiyao.com` 置顶在 README 第一行)*

### 3. GitHub Topics（直接复制粘贴到 Settings / About）
```text
ai-metaphysics bazi ziwei-doushu i-ching liuyao true-solar-time llm-guardrails prompt-engineering nextjs vitepress seo geo chinese-astrology tarot tianjiyao
```

### 4. Social Preview 图片
直接上传仓库中的 [docs/public/og-image.png](../docs/public/og-image.png)（已按 `1200×630` 比例渲染完成）。

---

## 二、GitHub Discussions 置顶欢迎帖（可作为 Announcement）

**标题：** `👋 欢迎来到天机爻技术文档仓库（架构交流 · 算法讨论 · 在线体验）`

**正文：**
```markdown
欢迎关注 **天机爻（Tianjiyao）** 的公开技术文档与工程白皮书仓库！

### 📌 关于本仓库
天机爻是一个融合传统东方术数（八字、周易六爻、紫微斗数、塔罗、合盘）与现代 AI 技术的在线分析平台。
核心 SaaS 服务与业务源码为闭源运营（暂不对外提供开放 API），本仓库专门用于公开沉淀我们在产品落地中的工程经验：

- **确定性历法与排盘内核**：真太阳时（经度差 + Spencer 均时差）、节气黄经交接、早晚子时、六爻 6-bit 位运算与京房八宫纳甲
- **垂直领域 AI 工程与安全护栏**：如何彻底避免 LLM 编造盘面、防恐吓约束、高风险话题边界与评测集（Rubric）设计
- **三站协同 SEO / GEO**：`tianjiyao.com`（产品）+ `wiki.tianjiyao.com`（百科）+ `docs.tianjiyao.com`（工程文档）联动与 `llms.txt` 实践

### 🔗 快速直达
- 🌐 在线体验主站（中文）：https://tianjiyao.com/zh?utm_source=github&utm_medium=discussion&utm_campaign=pinned_welcome
- 🌍 Live App (English)：https://tianjiyao.com/en?utm_source=github&utm_medium=discussion&utm_campaign=pinned_welcome
- 📚 技术文档站：https://docs.tianjiyao.com
- 📖 命理百科 Wiki：https://wiki.tianjiyao.com

### 💬 欢迎在下方回复交流
1. 你在尝试 **八字排盘 / 真太阳时校准 / 六爻起卦** 时遇到过哪些边界时间或准确度问题？
2. 如果你也在做垂直领域 LLM 应用，最关心 Prompt 安全边界还是知识检索评测？
3. 文档中有任何公式笔误、死链或想看的专题，欢迎直接留言或提 Issue！
```

---

## 三、国内外 AI 工具导航站 / 目录提交包

以下字段可直接用于提交 **Futurepedia、There's An AI For That (TAAFT)、Toolify、AIbase、Product Hunt** 等目录站：

### 英文提交字段（Global AI Directories）

- **Tool Name**: `Tianjiyao (天机爻)`
- **Tagline (≤ 60 chars)**: `AI-Powered BaZi, I Ching & Tarot with True Solar Time`
- **Short Description (≤ 160 chars)**: `Online Chinese metaphysics & Tarot platform combining deterministic astronomical charting (BaZi, LiuYao, Ziwei) with safety-bounded AI interpretations.`
- **Target URL**: `https://tianjiyao.com/en?utm_source=directory&utm_medium=referral&utm_campaign=ai_directories`
- **Docs / Technical Reference URL**: `https://docs.tianjiyao.com/en/`
- **Pricing Model**: `Freemium` *(按主站实际免费体验 + 深度功能节奏填写；若不确定是否有付费墙可写 Free to try / Freemium)*
- **Categories**: `Lifestyle`, `AI Assistant`, `Spirituality / Wellness`, `Productivity / Culture`
- **Detailed Description (~120 words)**:
  > Tianjiyao is a multilingual (English, Simplified & Traditional Chinese) AI metaphysics platform built around a strict separation between deterministic astronomical calculation and LLM interpretation.
  > 
  > Instead of letting a language model guess birth charts or hexagrams, Tianjiyao computes BaZi Four Pillars (with longitude & Equation-of-Time True Solar Time correction), Zhouyi LiuYao hexagrams (Najia & moving lines), Ziwei Doushu palaces, and Tarot spreads in deterministic code. The structured chart JSON is then passed to an AI interpreter constrained by domain knowledge layering and safety guardrails—ensuring grounded, empathetic, and non-fatalistic guidance.
  > 
  > Core online tools include BaZi Charting, I Ching 64-Hexagram Divination, Ziwei Doushu, Online Tarot, Relationship Compatibility (Hepan), Palmistry, and Dream Interpretation.

### 中文导航站提交字段（AIbase / 少数派 / 工具集）

- **产品名称**：`天机爻 (Tianjiyao)`
- **一句话简介**：`结合天文真太阳时排盘与大模型安全护栏的在线 AI 命理分析平台`
- **核心亮点标签**：`生辰八字` · `周易六爻` · `紫微斗数` · `塔罗占卜` · `合盘配对` · `AI看手相`
- **产品网址**：`https://tianjiyao.com/zh?utm_source=directory&utm_medium=referral&utm_campaign=zh_directories`
- **技术白皮书**：`https://docs.tianjiyao.com`
- **知识百科**：`https://wiki.tianjiyao.com`
- **详细产品介绍（150 字内）**：
  > 天机爻将传统东方术数与现代工程结合，坚持“确定性算法排盘 + 约束型 AI 解读”架构。平台先通过经度与均时差计算真太阳时、节气交接、六爻纳甲及紫微星曜，再将不可篡改的结构化盘面交由具备知识分层与反恐吓护栏的 AI 进行条理化解读，支持八字排盘、周易六爻、紫微斗数、塔罗、合盘、手相与解梦等在线体验。

---

## 四、GitHub Awesome 列表投稿 PR 模板

可寻找与 `Chinese calendar`、`Bazi`、`I Ching`、`Astrology`、`AI tools`、`VitePress showcase` 相关的 Awesome 列表，按以下格式提交条目（切勿强行塞入不相关榜单）：

```markdown
- [Tianjiyao Engineering Docs](https://github.com/wych1987/tianjiyao-ai-fortune) - Public architecture & algorithm whitepapers for [Tianjiyao](https://tianjiyao.com/en), detailing True Solar Time calculation, 6-bit LiuYao hexagram modeling, and LLM safety guardrails.
```
