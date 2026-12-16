# 项目定位与重构说明（天机爻技术文档站）

## 🎯 仓库真实定位

本仓库（`wych1987/tianjiyao-ai-fortune`）是闭源 SaaS 产品 **[天机爻（tianjiyao.com）](https://tianjiyao.com/zh)** 的**官方公开技术文档站与流量分发工程中心**，基于 **VitePress** 构建并自动部署至 **[docs.tianjiyao.com](https://docs.tianjiyao.com)**。

> 边界说明：主站生产业务源码为闭源运营，**当前不对外提供商业开放 API**。对外文档、README、JSON-LD 与 `llms.txt` 均严格对齐这一边界，专注于展示工程架构、排盘算法、AI 安全护栏及 SEO/GEO 增长实践，并将开发者与技术用户精准引导至主站体验。

---

## 📦 核心页面与能力盘点

### 1. 公开技术文档站（`docs/`）
- **首页**（[docs/index.md](./docs/index.md)）：产品工程定位、三站生态与主站体验入口
- **架构白皮书**（`docs/architecture/`）：
  - 系统架构总览、前端架构、后端架构、AI 引擎设计、数据库设计
  - **Prompt 边界、安全护栏与评测体系**（[prompt-safety-and-eval.md](./docs/architecture/prompt-safety-and-eval.md)）
- **技术栈与工程专题**（`docs/tech-stack/`）：
  - 全栈技术选型
  - **命理排盘与天文历法工程实践**（[metaphysics-algorithms.md](./docs/tech-stack/metaphysics-algorithms.md)）
  - **多语言路由与 SEO / GEO 工程实战**（[seo-and-geo.md](./docs/tech-stack/seo-and-geo.md)）
- **技术博客**（`docs/blog/`）：
  - AI 占卜技术实现、八字算法详解、三站 SEO 策略
  - **真太阳时校准与周易六爻装卦算法实战**（[liuyao-and-solar-time.md](./docs/blog/liuyao-and-solar-time.md)）

### 2. SEO & GEO 基础设施（`docs/public/` & `.vitepress/config.js`）
- 自动生成完整 `sitemap.xml` 并开启 `ignoreDeadLinks: false` 严格死链阻断
- `docs/public/robots.txt`：显式放行搜索引擎与 AI 检索爬虫
- `docs/public/llms.txt` & `llms-full.txt`：面向 ChatGPT / Perplexity / Claude / Gemini 的机器可读摘要索引
- `docs/public/og-image.png`：1200×630 品牌化社交卡片封面

### 3. 首轮分发与引流物料（`distribution/`）
- [distribution/README.md](./distribution/README.md)：7 天冷启动节奏、UTM 参数矩阵与社区合规守则
- [distribution/github-and-directories.md](./distribution/github-and-directories.md)：GitHub About/Topics/Discussions 置顶帖与 AI 导航站提交包
- [distribution/zh-tech-communities.md](./distribution/zh-tech-communities.md)：掘金/思否长文成稿、V2EX 分享贴、知乎问答模板
- [distribution/en-and-social.md](./distribution/en-and-social.md)：Dev.to 英文长文、X 中英 Thread、Reddit 贴与小红书/即刻文案

---

## 🌐 三站联动流向

```
  GitHub / 掘金 / V2EX / Dev.to / X / 搜索 / AI 检索
                         │
                         ▼
       docs.tianjiyao.com（工程白皮书 & 算法深度文）
                         │
            ┌────────────┴────────────┐
            ▼                         ▼
  wiki.tianjiyao.com          tianjiyao.com（/zh · /zh-TW · /en）
 （命理百科与学习路径）         （八字 / 六爻 / 紫微 / 塔罗在线体验）
```
