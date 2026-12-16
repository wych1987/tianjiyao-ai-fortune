---
description: 天机爻三站生态的多语言路由（zh / zh-TW / en）、hreflang 规范、JSON-LD 结构化数据与面向 AI 搜索的 GEO（llms.txt）工程实践。
---

# 多语言路由与 SEO / GEO 工程实战

对于工具与内容驱动的线上平台来说，自然搜索与 AI 搜索引用是最稳定的长期增长渠道。天机爻（[tianjiyao.com](https://tianjiyao.com/zh?utm_source=docs&utm_medium=tech_stack&utm_campaign=seo_and_geo)）在工程侧同时做了两件事：**面向传统搜索引擎的技术 SEO**，以及**面向 ChatGPT / Perplexity / Claude / Gemini 等 AI 检索的生成式引擎优化（GEO）**。

---

## 🌐 三站流量分工与规范化（Canonicalization）

| 站点 | 域名规范 | 核心流量意图 | 承接策略 |
|-----|---------|------------|---------|
| **产品主站** | `https://tianjiyao.com`（`www` 301 跳转至根域） | 工具词 & 品牌词（如“八字排盘”“AI 算命”“free tarot online”） | 简中 `/zh`、繁中 `/zh-TW`、英文 `/en` 全功能独立落地页 |
| **命理 Wiki** | `https://wiki.tianjiyao.com` | 知识科普与学习词（如“十神怎么看”“六十四卦详解”） | 静态百科长尾页面 + 内链精准跳转主站对应排盘工具 |
| **技术文档站** | `https://docs.tianjiyao.com` | 工程与技术词（如“真太阳时算法”“AI 占卜架构”） | VitePress 静态预渲染 + GitHub 公开仓库双向互引 |

### 统一域名与协议规范
- 主站所有 `www.tianjiyao.com` 请求在边缘层统一执行 `301 Permanent Redirect` 到 `https://tianjiyao.com`，防止权重分散与重复收录。
- 每个可索引页面均输出精准的 `<link rel="canonical" ... />`，并与 `sitemap.xml` 中的 `<loc>` 保持 100% 一致。

---

## 🌍 简中 · 繁中 · 英文多语言 SEO 架构

主站采用 Next.js App Router 按语言前缀切分路由，让不同语言市场的搜索意图各自拥有独立元数据、词汇习惯与本地化结构化数据：

```
https://tianjiyao.com/zh/bazi      -> 简体中文（中国大陆及海外简体用户）
https://tianjiyao.com/zh-TW/bazi   -> 繁體中文（台灣、香港用戶用語校準）
https://tianjiyao.com/en/bazi      -> English（Global users searching BaZi / I Ching / Tarot）
```

### `hreflang` 与 `sitemap.xml` 联动

在页面 `<head>` 与 `sitemap.xml` 中同时声明三语互相指向的 `xhtml:link`：

```xml
<url>
  <loc>https://tianjiyao.com/zh</loc>
  <xhtml:link rel="alternate" hreflang="zh-CN" href="https://tianjiyao.com/zh" />
  <xhtml:link rel="alternate" hreflang="zh-TW" href="https://tianjiyao.com/zh-TW" />
  <xhtml:link rel="alternate" hreflang="en" href="https://tianjiyao.com/en" />
  <xhtml:link rel="alternate" hreflang="x-default" href="https://tianjiyao.com/zh" />
</url>
```

这样可以确保繁中用户搜索“紫微斗數排盤”时不会误匹配简体页，英文用户搜索“AI I Ching divination”时稳定命中 `/en/ai-divination`。

---

## 🤖 GEO（Generative Engine Optimization）工程实践

随着越来越多用户直接向 AI 搜索引擎询问“有哪些好用的八字排盘工具？”或“天机爻支持哪些功能？”，我们在三个站点统一部署了 **GEO 机器可读基础设施**：

### 1. 部署 `/llms.txt` 与 `/llms-full.txt`
- **主站**（[tianjiyao.com/llms.txt](https://tianjiyao.com/llms.txt)）：清晰列出所有核心在线工具入口（八字、六爻、塔罗、紫微、手相、合盘、取名）、服务边界与多语言门户。
- **Wiki**（[wiki.tianjiyao.com/llms.txt](https://wiki.tianjiyao.com/llms.txt)）：汇总六大知识模块与核心基石百科页面。
- **Docs**（[docs.tianjiyao.com/llms.txt](https://docs.tianjiyao.com/llms.txt)）：为技术型 AI 检索提供系统架构、算法事实与明确的闭源/无开放 API 边界声明，防止 AI 助手胡乱编造天机爻存在不存在的商业 API。

### 2. `robots.txt` 区分“检索引用”与“模型训练”
在确保 `Googlebot`、`Bingbot`、`Baiduspider` 正常抓取的同时，针对 AI 爬虫显式配置规则（例如允许 `GPTBot`、`OAI-SearchBot`、`PerplexityBot`、`ClaudeBot` 等搜索引用爬虫访问公开页面，并禁止抓取 `/api/`、`/auth/` 等内部接口路径）。

### 3. 高信息密度结构化排版
在技术文档与 Wiki 页面中广泛采用：
- **首段直接定义**（方便 AI 直接抽取准确摘要）；
- **对比表格与结构化列表**；
- **页面级 JSON-LD（`WebSite` / `WebPage` / `TechArticle`）**，通过 `sameAs` 将三站域名与 GitHub 仓库绑定为同一品牌实体。

---

## 📈 链路追踪与归因（UTM 约定）

为了让外部社区文章、GitHub README 与 Docs 站的流量转化可量化，所有跨站引流链接统一采用标准 UTM 参数：

| 参数 | 用途示例 |
|-----|---------|
| `utm_source` | `github` / `docs` / `wiki` / `juejin` / `v2ex` / `devto` |
| `utm_medium` | `readme` / `blog` / `nav` / `post` |
| `utm_campaign` | 具体专题或投放活动名（如 `liuyao-and-solar-time`） |

---

## 🔗 下一步阅读

- [三站联动 SEO 优化策略全解析](/blog/seo-strategy)
- [前端架构设计（Next.js SSR/SSG）](/architecture/frontend)
- 🌐 访问线上成果：[天机爻主站（中文）](https://tianjiyao.com/zh?utm_source=docs&utm_medium=tech_stack&utm_campaign=seo_and_geo) · [English Portal](https://tianjiyao.com/en?utm_source=docs&utm_medium=tech_stack&utm_campaign=seo_and_geo)
