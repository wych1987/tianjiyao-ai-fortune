<div align="center">

# 天机爻 · Tianjiyao Engineering Docs

**🔮 线上 AI 命理平台公开技术文档、架构白皮书与工程实践中心**

[![GitHub Stars](https://img.shields.io/github/stars/wych1987/tianjiyao-ai-fortune?style=social)](https://github.com/wych1987/tianjiyao-ai-fortune)
[![GitHub Forks](https://img.shields.io/github/forks/wych1987/tianjiyao-ai-fortune?style=social)](https://github.com/wych1987/tianjiyao-ai-fortune/fork)
[![Tech Docs](https://img.shields.io/badge/docs-docs.tianjiyao.com-5f67ee)](https://docs.tianjiyao.com)
[![Live App](https://img.shields.io/badge/live-tianjiyao.com-d98a4e)](https://tianjiyao.com/zh?utm_source=github&utm_medium=readme&utm_campaign=repo_badge)
[![License](https://img.shields.io/badge/docs%20license-MIT-green)](https://github.com/wych1987/tianjiyao-ai-fortune/blob/main/LICENSE)

[🌐 在线体验主站](https://tianjiyao.com/zh?utm_source=github&utm_medium=readme&utm_campaign=hero_nav) · [📚 技术文档站](https://docs.tianjiyao.com) · [📖 命理百科 Wiki](https://wiki.tianjiyao.com) · [💬 讨论与反馈](https://github.com/wych1987/tianjiyao-ai-fortune/issues)

[简体中文 🇨🇳](./README.md) | [English 🌍](./README.en.md)

</div>

---

> [!NOTE]
> **仓库定位说明**  
> 本仓库是闭源商业 SaaS 产品 **[天机爻（tianjiyao.com）](https://tianjiyao.com/zh?utm_source=github&utm_medium=readme&utm_campaign=repo_note)** 的**官方公开技术文档与工程实践仓库**（基于 VitePress 构建并部署在 [docs.tianjiyao.com](https://docs.tianjiyao.com)）。  
> 核心生产业务源码为闭源运营，**当前暂不提供第三方开放 API**；我们在此公开系统架构、天文历法与排盘算法原理、LLM 安全护栏与评测方法，以及三站协同 SEO/GEO 增长实践，供开发者交流与直接体验线上产品。

---

## 📖 目录

- [平台定位与在线体验](#-平台定位与在线体验)
- [为什么值得阅读这份技术文档](#-为什么值得阅读这份技术文档)
- [核心工程设计亮点](#-核心工程设计亮点)
- [三站联动内容生态](#-三站联动内容生态)
- [技术文档目录导航](#-技术文档目录导航)
- [本地预览文档站](#-本地预览文档站)
- [仓库结构](#-仓库结构)
- [反馈与共建](#-反馈与共建)

---

## 🌟 平台定位与在线体验

**天机爻（Tianjiyao）** 是一个将 **传统东方术数体系、现代天文历法计算与大语言模型（LLM）** 结合的在线智能分析平台，支持简体中文、繁体中文与英文三语访问。

在产品落地中，我们坚持**“确定性排盘计算 + 约束型 AI 解读”**原则：所有命盘、卦象、节气与真太阳时修正均由程序严谨计算，AI 只负责在知识约束与安全边界内做结构化解读与行动建议，避免大模型“凭空编造命盘”。

### 线上可用功能矩阵（主站直达）

| 模块 | 核心能力 | 线上入口 |
|------|---------|---------|
| 🔮 **生辰八字排盘** | 四柱干支、真太阳时校准、节气交接、五行十神、大运流年 | [立即体验八字排盘](https://tianjiyao.com/zh/bazi?utm_source=github&utm_medium=readme&utm_campaign=feature_table) |
| 🧮 **四柱干支推算器** | 轻量快查年月日时四柱干支与经度真太阳时校准 | [打开四柱推算器](https://tianjiyao.com/zh/bazi/four-pillars-calculator?utm_source=github&utm_medium=readme&utm_campaign=feature_table) |
| ☯️ **周易六爻起卦** | 铜钱起卦、本卦/变卦、动爻世应与六十四卦对照 | [在线六爻起卦](https://tianjiyao.com/zh/ai-divination?utm_source=github&utm_medium=readme&utm_campaign=feature_table) |
| 🌟 **紫微斗数排盘** | 十四主星、十二宫位、三方四正与四化分析 | [在线紫微排盘](https://tianjiyao.com/zh/ziwei?utm_source=github&utm_medium=readme&utm_campaign=feature_table) |
| 🃏 **塔罗在线占卜** | 单牌、三牌阵与凯尔特十字牌阵在线抽牌解读 | [免费塔罗抽牌](https://tianjiyao.com/zh/tarot?utm_source=github&utm_medium=readme&utm_campaign=feature_table) |
| 💕 **合盘与专项工具** | 双人合盘配对、AI 看手相、解梦、在线取名、每日灵签与流年运势 | [探索全部工具](https://tianjiyao.com/zh/free-fortune?utm_source=github&utm_medium=readme&utm_campaign=feature_table) |

---

## 💡 为什么值得阅读这份技术文档

如果你正在构建**垂直领域 AI 应用**、**传统文化数字化产品**或**内容型增长矩阵**，本仓库的公开文档浓缩了我们在真实线上运营中踩过的坑与落地解法：

1. **解决“LLM 胡说八道排盘”的架构范式**  
   如何把天文节气、真太阳时、五虎遁/五鼠遁、六爻纳甲装卦等确定性规则从 Prompt 中剥离出来，保证底盘 100% 可复现。
2. **垂直领域 AI 的“防玄学幻觉与过度承诺”护栏**  
   如何在提供情绪价值和条理化建议的同时，避免模型给出恐吓性断言，并守住医疗、法律、投资决策边界。
3. **多语种出海与 SEO / GEO 实战经验**  
   如何通过 Next.js（`zh` / `zh-TW` / `en`）、JSON-LD 结构化数据、`llms.txt` 与“主站 + Wiki + Docs”三站联动获取持续自然搜索流量。

---

## ⚙️ 核心工程设计亮点

```
┌──────────────────────────────────────────────────────────────────────┐
│                   用户端（Web / Mobile / 简·繁·英）                   │
└──────────────────────────────────┬───────────────────────────────────┘
                                   │
                                   ▼
┌──────────────────────────────────────────────────────────────────────┐
│          前端与边缘层：Next.js (App Router · SSR/SSG) + CDN          │
└──────────────────────────────────┬───────────────────────────────────┘
                                   │
          ┌────────────────────────┴────────────────────────┐
          ▼                                                 ▼
┌───────────────────────────┐               ┌───────────────────────────┐
│   确定性排盘计算引擎       │               │   AI 解读与安全护栏引擎    │
│ • 真太阳时 & 经度修正      │               │ • 资料分层 & 知识检索     │
│ • 节气交接 & 四柱八字      ├──────────────►│ • Prompt 边界 & 反恐吓约束 │
│ • 六爻纳甲 & 紫微安星      │  结构化盘面    │ • 流式输出 & 人工评测集    │
└───────────────────────────┘               └──────────────┬────────────┘
                                                           │
                                                           ▼
┌──────────────────────────────────────────────────────────────────────┐
│      存储与缓存层：PostgreSQL (Supabase) · MongoDB · Redis Cache      │
└──────────────────────────────────────────────────────────────────────┘
```

- **前后端与边缘加速**：Next.js SSR/SSG 兼顾复杂交互体验与搜索引擎抓取，配合 Cloudflare CDN 实现全球低延迟访问。
- **确定性内核优先**：四柱、节气、真太阳时、六十四卦二进制映射、紫微星曜均在代码层做单元测试验证。
- **评测驱动的 Prompt 迭代**：围绕资料污染、过度自信与高风险越界建立评测集与打分模板，持续回归验证解读质量。

---

## 🌐 三站联动内容生态

天机爻采用清晰分工的三站流量与内容矩阵：

| 站点 | 地址 | 定位与受众 | 核心内容 |
|------|------|-----------|---------|
| **产品主站** | [tianjiyao.com](https://tianjiyao.com/zh?utm_source=github&utm_medium=readme&utm_campaign=ecosystem) | 终端用户 / 在线体验与转化 | 八字、六爻、紫微、塔罗、合盘、取名等实时工具与解读 |
| **命理 Wiki** | [wiki.tianjiyao.com](https://wiki.tianjiyao.com) | 命理学习者 / 问题型检索流量 | 十神、格局、六十甲子、六十四卦、学习地图与 AI 命理方法论 |
| **技术文档站** | [docs.tianjiyao.com](https://docs.tianjiyao.com) | 开发者 / AI 工程师 / 技术决策者 | 系统架构、历法排盘算法、AI 安全边界与 SEO/GEO 工程白皮书 |

---

## 📚 技术文档目录导航

全部文档已发布至 **[docs.tianjiyao.com](https://docs.tianjiyao.com)**，支持全站本地搜索与暗色模式：

### 1. 系统架构与 AI 工程
- [系统架构总览](https://docs.tianjiyao.com/architecture/) — 整体分层、核心原则与多区域部署视图
- [前端架构设计](https://docs.tianjiyao.com/architecture/frontend) — Next.js App Router、SSR/SSG/CSR 策略与性能优化
- [后端架构设计](https://docs.tianjiyao.com/architecture/backend) — Serverless 计算、网关治理与可观测性
- [AI 引擎设计](https://docs.tianjiyao.com/architecture/ai-engine) — 排盘预处理、知识检索、Prompt 编排与流式响应
- [Prompt 边界、安全护栏与评测体系](https://docs.tianjiyao.com/architecture/prompt-safety-and-eval) — 防幻觉、去恐吓、合规免责与评测 Rubric
- [数据库与缓存设计](https://docs.tianjiyao.com/architecture/database) — Supabase (PostgreSQL)、MongoDB 与 Redis 混合架构

### 2. 技术栈与专项工程
- [全栈技术选型详解](https://docs.tianjiyao.com/tech-stack/) — 技术栈对比与工程决策记录（ADR）
- [排盘算法与真太阳时校准](https://docs.tianjiyao.com/tech-stack/metaphysics-algorithms) — 历法、节气、经度时差与多术数统一抽象
- [多语言路由与 SEO/GEO 工程](https://docs.tianjiyao.com/tech-stack/seo-and-geo) — 简繁英架构、`hreflang`、JSON-LD 与 `llms.txt` 实践

### 3. 深度技术博客
- [AI 占卜技术实现深度解析](https://docs.tianjiyao.com/blog/ai-fortune-telling)
- [八字算法详解：从天干地支到命盘生成](https://docs.tianjiyao.com/blog/bazi-algorithm)
- [真太阳时校准与周易六爻装卦算法实战](https://docs.tianjiyao.com/blog/liuyao-and-solar-time)
- [SEO 优化策略：三站联动打造流量生态](https://docs.tianjiyao.com/blog/seo-strategy)

---

## 🛠️ 本地预览文档站

如果你想在本地预览、校对或向本技术文档仓库提交 PR（需 Node.js 18+）：

```bash
# 1. 克隆文档仓库
git clone https://github.com/wych1987/tianjiyao-ai-fortune.git
cd tianjiyao-ai-fortune

# 2. 安装文档构建依赖（VitePress）
npm install

# 3. 启动本地热重载文档服务（默认访问 http://localhost:5173）
npm run docs:dev

# 4. 构建静态站点并检查死链
npm run docs:build

# 5. 预览构建产物
npm run docs:preview
```

> 说明：`npm run docs:build` 会将站点输出至 `docs/.vitepress/dist`，并自动生成 `sitemap.xml` 与复制 `docs/public/` 下的 `robots.txt`、`llms.txt`、`og-image.png` 等资源。

---

## 📁 仓库结构

```
tianjiyao-ai-fortune/
├── docs/                          # VitePress 技术文档站源码
│   ├── .vitepress/config.js       # 站点配置、SEO/GEO Meta、JSON-LD 与导航
│   ├── architecture/              # 架构与 AI 安全/评测白皮书
│   ├── tech-stack/                # 技术选型、历法算法与 SEO/GEO 专题
│   ├── blog/                      # 工程复盘与算法深度博客
│   ├── public/                    # 静态资源（logo.png、og-image.png、robots.txt、llms.txt）
│   └── index.md                   # 文档站首页
├── distribution/                  # 渠道分发物料与引流文案库（非站点页面）
├── .github/
│   ├── workflows/deploy.yml       # GitHub Pages 自动构建与部署工作流
│   └── metadata.json              # 项目结构化知识卡片
├── BLOG_CTA_TEMPLATE.md           # 博客文末引流 CTA 规范模板
├── DEPLOY.md                      # 文档站部署与域名绑定指南
├── POST_DEPLOYMENT_CHECKLIST.md   # 上线与索引追踪清单
├── CODE_OF_CONDUCT.md             # 社区行为准则
├── README.md                      # 中文仓库主页
└── README.en.md                   # English README
```

---

## 🤝 反馈与共建

虽然主站业务代码为闭源运营，但我们非常欢迎在文档与算法探讨层面的交流：

- 🐛 **文档勘误 / 死链反馈 / 公式讨论**：提交 [GitHub Issues](https://github.com/wych1987/tianjiyao-ai-fortune/issues)
- 💬 **技术架构与 AI 提示词交流**：加入 [GitHub Discussions](https://github.com/wych1987/tianjiyao-ai-fortune/discussions)
- 📝 **改进文档内容**：Fork 仓库并提交 Pull Request，请遵守 [社区行为准则](./CODE_OF_CONDUCT.md)
- 📧 **商务或技术联系**：`contact@tianjiyao.com` · Twitter/X：[@tianjiyao_ai](https://x.com/tianjiyao_ai)

---

<div align="center">

**如果这些架构与算法拆解对你有启发，欢迎点个 ⭐ Star 支持，也欢迎前往 [天机爻主站](https://tianjiyao.com/zh?utm_source=github&utm_medium=readme&utm_campaign=footer_cta) 亲自体验！**

Made with ❤️ by [Tianjiyao Team](https://tianjiyao.com/zh) · License: [MIT (Docs)](./LICENSE)

</div>
