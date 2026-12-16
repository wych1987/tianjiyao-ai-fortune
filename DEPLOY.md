# 部署指南

## 🚀 部署到 GitHub Pages

本仓库通过 GitHub Actions 自动构建 VitePress 静态文档站，并部署至 `https://docs.tianjiyao.com`。

### 步骤 1: 确认 GitHub Pages 设置

1. 打开仓库：`https://github.com/wych1987/tianjiyao-ai-fortune`
2. 进入 **Settings** > **Pages**
3. **Build and deployment > Source** 选择 **GitHub Actions**
4. Custom domain 设置为 `docs.tianjiyao.com`（与仓库根目录 [CNAME](./CNAME) 一致）

### 步骤 2: 推送代码触发自动部署

```bash
git add .
git commit -m "docs: 更新技术文档与分发配置"
git push origin main
```

推送后，[deploy.yml](./.github/workflows/deploy.yml) 会自动执行：
1. 安装依赖（`npm ci`）
2. 执行 `npm run docs:build`（同时自动校验死链并生成 `sitemap.xml`）
3. 将 `docs/.vitepress/dist` 发布到 GitHub Pages

### 步骤 3: DNS 解析参考

| 类型 | 名称 | 值 |
|------|------|-----|
| CNAME | `docs` | `wych1987.github.io` |

---

## 🧪 本地预览

```bash
# 安装依赖
npm install

# 本地热重载开发（http://localhost:5173）
npm run docs:dev

# 生产构建（含死链检查）
npm run docs:build

# 预览构建产物（http://localhost:4173）
npm run docs:preview
```

---

## 🔍 SEO & GEO 内置配置清单

- [x] `sitemap.xml` 自动生成（构建后输出至 `docs/.vitepress/dist/sitemap.xml`）
- [x] `docs/public/robots.txt`（允许主流搜索引擎与 AI 检索爬虫抓取，指向 `sitemap.xml`）
- [x] `docs/public/llms.txt` 与 `docs/public/llms-full.txt`（GEO 机器可读知识索引）
- [x] `docs/public/og-image.png`（1200×630 社交分享封面）
- [x] 页面级 Canonical URL、Open Graph、Twitter Card 与 JSON-LD（`WebSite` / `WebPage` / `TechArticle`）
- [x] `ignoreDeadLinks: false` 死链阻断构建

---

## 🔗 三站内链协同

- **主站 (`https://tianjiyao.com`)**：在页脚与关于页链接 `https://docs.tianjiyao.com`（技术白皮书）与 `https://wiki.tianjiyao.com`（命理百科）。
- **Wiki (`https://wiki.tianjiyao.com`)**：方法论与术语学习页引导回主站工具体验及 Docs 架构文档。
- **Docs (`https://docs.tianjiyao.com`)**：导航栏、页脚与每篇技术文章末尾均配置带 UTM 的主站体验入口。

---

## 📞 维护联系

- 📧 邮箱：`contact@tianjiyao.com`
- 🐙 Issues：[GitHub Issues](https://github.com/wych1987/tianjiyao-ai-fortune/issues)
- 💬 讨论区：[GitHub Discussions](https://github.com/wych1987/tianjiyao-ai-fortune/discussions)
