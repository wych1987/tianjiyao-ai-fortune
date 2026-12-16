# 天机爻技术文档

这是天机爻（[tianjiyao.com](https://tianjiyao.com/zh)）AI 命理平台的公开技术文档仓库，由 [VitePress](https://vitepress.dev/) 构建并部署于 [docs.tianjiyao.com](https://docs.tianjiyao.com)。

> 说明：天机爻主站业务代码为闭源运营，当前暂不提供对外开放 API。本仓库专注于技术架构、排盘算法、AI 工程实践与增长经验的公开沉淀。

## 📚 在线访问

- **技术文档站点**：[https://docs.tianjiyao.com](https://docs.tianjiyao.com)
- **在线产品主站**：[https://tianjiyao.com/zh](https://tianjiyao.com/zh)
- **命理百科 Wiki**：[https://wiki.tianjiyao.com](https://wiki.tianjiyao.com)

## 🚀 本地预览文档

```bash
# 安装依赖
npm install

# 启动本地开发服务器（http://localhost:5173）
npm run docs:dev

# 构建静态站点并检查死链
npm run docs:build

# 预览构建产物
npm run docs:preview
```

## 📖 文档结构

```
docs/
├── .vitepress/                       # VitePress 配置与主题
│   └── config.js
├── architecture/                     # 系统架构与 AI 安全白皮书
│   ├── index.md                      # 架构总览
│   ├── frontend.md                   # 前端架构
│   ├── backend.md                    # 后端架构
│   ├── ai-engine.md                  # AI 引擎
│   ├── prompt-safety-and-eval.md     # Prompt 边界与评测体系
│   └── database.md                   # 数据库设计
├── tech-stack/                       # 技术栈与专项工程
│   ├── index.md                      # 全栈选型
│   ├── metaphysics-algorithms.md     # 排盘算法与真太阳时校准
│   └── seo-and-geo.md                # 多语言与 SEO/GEO 工程
├── blog/                             # 技术博客
│   ├── index.md
│   ├── ai-fortune-telling.md
│   ├── bazi-algorithm.md
│   ├── liuyao-and-solar-time.md
│   └── seo-strategy.md
└── index.md                          # 文档站首页
```

## 🤝 贡献指南

欢迎通过 [GitHub Issues](https://github.com/wych1987/tianjiyao-ai-fortune/issues) 或 Pull Request 帮助我们完善文档：

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b docs/improve-section`)
3. 提交更改 (`git commit -m 'docs: improve explanation'`)
4. 推送到分支 (`git push origin docs/improve-section`)
5. 创建 Pull Request

## 📝 许可证

文档内容基于 [MIT License](https://github.com/wych1987/tianjiyao-ai-fortune/blob/main/LICENSE) 发布。

## 🔗 相关链接

- [天机爻主站（中文）](https://tianjiyao.com/zh)
- [Tianjiyao (English)](https://tianjiyao.com/en)
- [命理百科 Wiki](https://wiki.tianjiyao.com)
- [GitHub 仓库](https://github.com/wych1987/tianjiyao-ai-fortune)
- [Twitter / X](https://x.com/tianjiyao_ai)
