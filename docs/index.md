---
layout: home
description: 天机爻（tianjiyao.com）官方公开技术文档与工程白皮书，集中呈现 AI 命理平台的系统架构、天文历法与排盘算法、Prompt 安全边界评测及三站 SEO/GEO 实战。

hero:
  name: "天机爻"
  text: "AI 命理平台工程白皮书"
  tagline: 确定性天文历法排盘 × 有边界的 AI 命理解读 · tianjiyao.com 公开技术文档
  image:
    src: /logo.png
    alt: 天机爻 Logo
  actions:
    - theme: brand
      text: 阅读技术文档
      link: /architecture/
    - theme: alt
      text: 在线体验主站
      link: https://tianjiyao.com/zh?utm_source=docs&utm_medium=home&utm_campaign=hero_cta
    - theme: alt
      text: 命理百科 Wiki
      link: https://wiki.tianjiyao.com/?utm_source=docs&utm_medium=home&utm_campaign=hero_cta

features:
  - icon: 🏗️
    title: 确定性与 AI 解耦架构
    details: 排盘计算与 LLM 解读严格分离，Next.js SSR/SSG + Serverless 架构保障高并发下的可复现性。
    link: /architecture/
    linkText: 查看系统架构

  - icon: 🧮
    title: 天文历法与真太阳时
    details: 基于节气黄经、均时差与出生地经度校准真太阳时，严谨处理早晚子时与节气交界边界。
    link: /tech-stack/metaphysics-algorithms
    linkText: 排盘算法工程

  - icon: ☯️
    title: 多术数规则引擎
    details: 统一抽象生辰八字、周易六爻（纳甲/世应/六亲）、紫微斗数（十四主星/四化）与塔罗牌阵引擎。
    link: /blog/liuyao-and-solar-time
    linkText: 六爻与真太阳时实战

  - icon: 🤖
    title: AI 引擎与知识检索
    details: 结构化命盘 JSON 注入 + 典籍知识分层检索 + 流式生成，让 AI 言之有据而非天马行空。
    link: /architecture/ai-engine
    linkText: AI 引擎设计

  - icon: 🛡️
    title: Prompt 安全边界与评测
    details: 建立防恐吓约束、反幻觉评测集与医疗/法律/投资高风险边界拦截，守住人文关怀底线。
    link: /architecture/prompt-safety-and-eval
    linkText: 安全护栏与评测

  - icon: 📊
    title: 混合存储与多级缓存
    details: PostgreSQL (Supabase) + MongoDB + Redis 分层存储，沉淀热盘缓存与结构化分析历史。
    link: /architecture/database
    linkText: 数据库设计

  - icon: 🌍
    title: 三语路由与 SEO / GEO
    details: 面向简中、繁中、英文（zh/zh-TW/en）配置 hreflang、JSON-LD 与 llms.txt，打造三站流量矩阵。
    link: /tech-stack/seo-and-geo
    linkText: SEO & GEO 工程

  - icon: ⚡
    title: 全栈性能与工程权衡
    details: 深入拆解前端渲染策略、Edge CDN 分发、Serverless 扩缩容与生产可观测性指标。
    link: /tech-stack/
    linkText: 全栈技术选型

  - icon: 📝
    title: 工程复盘与技术博客
    details: 公开分享八字算法细节、AI 占卜落地经验与三站协同获客方案，欢迎交流讨论。
    link: /blog/
    linkText: 浏览技术博客
---

## 🚀 关于本站与天机爻平台

**天机爻（[tianjiyao.com](https://tianjiyao.com/zh?utm_source=docs&utm_medium=home&utm_campaign=about_section)）** 是一个将传统东方术数与现代 AI 技术结合的在线分析平台，线上提供**生辰八字排盘、四柱干支推算、周易六爻起卦、紫微斗数、塔罗牌占卜、合盘分析、AI 看手相、解梦与在线取名**等服务。

<p align="center">
  <a href="https://tianjiyao.com/zh?utm_source=docs&utm_medium=home&utm_campaign=preview_banner" target="_blank">
    <img src="/images/tianjiyao-preview.png" alt="天机爻 AI 命理平台预览" style="border-radius: 12px; max-width: 760px; width: 100%; border: 1px solid rgba(226, 155, 96, 0.35);" />
  </a>
</p>

> [!NOTE] 公开边界说明
> 主站核心业务代码为闭源商业运营，当前**未对外提供开放 API**。本站点（`docs.tianjiyao.com`）与对应的 [GitHub 文档仓库](https://github.com/wych1987/tianjiyao-ai-fortune) 旨在公开分享天机爻的技术架构、算法设计与 AI 工程实践（亦提供 [English Docs](/en/) 英文导览与 [RSS 订阅](https://docs.tianjiyao.com/feed.xml)）。

### 三站生态分工

| 站点 | 定位 | 适合场景 |
|------|------|---------|
| 🌐 **[天机爻主站](https://tianjiyao.com/zh?utm_source=docs&utm_medium=home&utm_campaign=ecosystem)** | 在线产品与服务体验 | 亲自体验八字、六爻、紫微、塔罗、合盘等在线工具 |
| 📖 **[命理百科 Wiki](https://wiki.tianjiyao.com/?utm_source=docs&utm_medium=home&utm_campaign=ecosystem)** | 传统命理与 AI 方法论知识库 | 系统学习十神、格局、六十四卦、学习地图与评测规范 |
| 💻 **[技术文档 Docs](https://docs.tianjiyao.com)** | 工程白皮书与架构博客 | 了解平台技术架构、历法算法、安全护栏与 SEO/GEO 实践 |

### 推荐阅读路径

::: info 📖 按角色快速切入
1. **想看整体技术架构**：先读 [系统架构总览](/architecture/) 与 [全栈技术选型](/tech-stack/)
2. **关注大模型工程落地**：重点读 [AI 引擎设计](/architecture/ai-engine) 与 [Prompt 边界与评测体系](/architecture/prompt-safety-and-eval)
3. **关注历法与排盘算法**：阅读 [排盘算法与真太阳时校准](/tech-stack/metaphysics-algorithms)、[八字算法详解](/blog/bazi-algorithm) 与 [真太阳时与六爻实战](/blog/liuyao-and-solar-time)
4. **关注独立产品增长**：阅读 [多语言与 SEO/GEO 工程](/tech-stack/seo-and-geo) 与 [三站联动 SEO 策略](/blog/seo-strategy)
:::

### 交流与反馈

如果你在算法公式、工程架构或文档细节上有建议或疑问，欢迎：

1. 前往 [GitHub Discussions](https://github.com/wych1987/tianjiyao-ai-fortune/discussions) 参与技术讨论
2. 提交 [GitHub Issue](https://github.com/wych1987/tianjiyao-ai-fortune/issues) 反馈文档勘误
3. 联系团队邮箱：`contact@tianjiyao.com` · 关注 [@tianjiyao_ai](https://x.com/tianjiyao_ai)

---

<div style="text-align: center; margin-top: 40px; padding: 28px 20px; background: linear-gradient(135deg, #2b2220 0%, #24263b 100%); border: 1px solid rgba(226, 155, 96, 0.35); border-radius: 14px;">
  <h3 style="color: #f7f3ed; margin-top: 0; margin-bottom: 10px;">✨ 看完技术架构，想亲自验证排盘与 AI 解读效果？</h3>
  <p style="color: #d6cfc7; margin-bottom: 20px;">直接前往天机爻主站，免费体验生辰八字、周易六爻、紫微斗数与塔罗占卜</p>
  <a href="https://tianjiyao.com/zh?utm_source=docs&utm_medium=home&utm_campaign=bottom_banner" target="_blank" style="display: inline-block; padding: 12px 28px; background: #d98a4e; color: #161412; border-radius: 8px; text-decoration: none; font-weight: bold; margin: 4px 8px;">
    立即体验天机爻主站 →
  </a>
  <a href="https://tianjiyao.com/zh/bazi?utm_source=docs&utm_medium=home&utm_campaign=bottom_banner" target="_blank" style="display: inline-block; padding: 12px 24px; background: rgba(255,255,255,0.08); color: #f7f3ed; border: 1px solid rgba(255,255,255,0.22); border-radius: 8px; text-decoration: none; font-weight: 600; margin: 4px 8px;">
    八字排盘工具
  </a>
</div>
