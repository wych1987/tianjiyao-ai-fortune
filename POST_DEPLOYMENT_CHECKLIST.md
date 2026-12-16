# 📋 上线验证与引流执行清单

## 🚀 第一步：验证部署与线上产物

### 1. 检查 GitHub Actions 状态
- [ ] 访问：`https://github.com/wych1987/tianjiyao-ai-fortune/actions`
- [ ] 确认最新的 `Deploy VitePress site to GitHub Pages` 工作流运行成功（包含 `npm run docs:build` 零死链通过）

### 2. 验证核心页面与 SEO/GEO 端点可访问
- [ ] 主页：`https://docs.tianjiyao.com/`
- [ ] 架构专题：`/architecture/`、`/architecture/prompt-safety-and-eval`、`/architecture/ai-engine`
- [ ] 技术栈专题：`/tech-stack/`、`/tech-stack/metaphysics-algorithms`、`/tech-stack/seo-and-geo`
- [ ] 技术博客：`/blog/`、`/blog/liuyao-and-solar-time`、`/blog/bazi-algorithm`、`/blog/seo-strategy`
- [ ] 爬虫与 AI 检索入口：`https://docs.tianjiyao.com/robots.txt`、`https://docs.tianjiyao.com/sitemap.xml`、`https://docs.tianjiyao.com/llms.txt`、`https://docs.tianjiyao.com/og-image.png`

---

## 📊 第二步：提交搜索引擎索引

- [ ] **Google Search Console**：验证 `docs.tianjiyao.com` 并提交 `https://docs.tianjiyao.com/sitemap.xml`
- [ ] **Bing Webmaster Tools**：导入或提交 `https://docs.tianjiyao.com/sitemap.xml`
- [ ] **百度资源平台**：验证域名并提交站点地图 / 主动推送高价值长文 URL

---

## 📣 第三步：GitHub 门面与首轮分发落地（配套物料见 `distribution/`）

### 1. GitHub 仓库优化
- [ ] 使用 [distribution/github-and-directories.md](./distribution/github-and-directories.md) 更新仓库 **About Description**、**Website**、**Topics** 与 **Social Preview**（`docs/public/og-image.png`）
- [ ] 在 GitHub Discussions 发布置顶欢迎帖

### 2. 中文技术社区首发
- [ ] 在 **掘金 / 思否** 发布《做一个 AI 命理平台，我踩过的 4 个技术坑》（正文见 [distribution/zh-tech-communities.md](./distribution/zh-tech-communities.md)）
- [ ] 在 **V2EX `/go/share`** 发布技术白皮书与产品分享贴
- [ ] 在 **知乎** 回答 2 篇“AI 算命技术原理 / 垂直 AI 工程落地”相关提问

### 3. 英文社区与导航站外链
- [ ] 在 **Dev.to / Hashnode** 发布英文架构与算法复盘长文（见 [distribution/en-and-social.md](./distribution/en-and-social.md)）
- [ ] 在 **X (Twitter)** 发布 5 条 Thread，并在 **Reddit** 相关板块做克制的技术交流
- [ ] 提交 5–8 个 AI 工具导航站（Toolify / Futurepedia / TAAFT / AIbase 等）

---

## 📈 第四步：监控与迭代

- [ ] 如需在文档站启用统计，可在 `docs/.vitepress/config.js` 的 `head` 中接入 GA4 或百度统计
- [ ] 每周在主站分析工具中查看 `utm_source`（`github` / `docs` / `juejin` / `v2ex` / `devto` / `x`）带来的访问与体验转化
- [ ] 根据 Search Console 高展现低点击关键词，持续迭代博客标题、摘要与内链 CTA
