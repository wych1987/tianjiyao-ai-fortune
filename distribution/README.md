# 🚀 分发与引流物料包（Distribution Playbook）

本目录沉淀了 **天机爻（[tianjiyao.com](https://tianjiyao.com/zh)）** 及其公开技术文档站（[docs.tianjiyao.com](https://docs.tianjiyao.com)）的首轮冷启动分发物料，全部基于**“闭源 SaaS 主站 + 公开技术白皮书与算法文档（无开放 API）”**的真实定位编写，**可直接复制使用**。

---

## 📁 物料目录清单

| 文件 | 适用平台 | 包含内容 |
|-----|---------|---------|
| [github-and-directories.md](./github-and-directories.md) | GitHub / AI 工具导航站 / Awesome 列表 | Repo About 文案、15 个精选 Topics、Discussions 置顶帖、国内外 AI 导航站提交表单文案 |
| [zh-tech-communities.md](./zh-tech-communities.md) | 掘金 / 思否 / V2EX / 知乎 | 1 篇可直接首发的硬核技术长文 + V2EX 诚恳分享贴 + 知乎 2 篇高赞结构问答 |
| [en-and-social.md](./en-and-social.md) | Dev.to / Hashnode / Reddit / X / 小红书 / 即刻 | 1 篇英文技术长文 + X 中英双语 Launch Thread + Reddit 贴 + 小红书/即刻图文脚本 |

---

## 📅 首轮 7 天冷启动执行节奏（建议）

| 天数 | 动作 | 目标与预期效果 |
|-----|------|---------------|
| **Day 1** | 推送最新仓库更新到 GitHub，配置 Repo About / Topics / Social Preview，在 GSC & Bing 提交 `docs.tianjiyao.com/sitemap.xml` | 修复门面、激活 OG 预览、启动技术文档长尾词收录 |
| **Day 2** | 在 **掘金** 与 **思否** 发布长文《做一个 AI 命理平台，我踩过的 4 个技术坑》 | 吸引工程师读者，获取中文技术社区自然阅读与主站试用流量 |
| **Day 3** | 在 **V2EX (`/go/share`)** 发布轻量分享贴，并在 **GitHub Discussions** 置顶欢迎帖 | 获取真实早期产品反馈、精准纠错与初期 Star |
| **Day 4** | 发布 **Dev.to / Hashnode** 英文长文 + **X (Twitter)** 5 条技术拆解 Thread | 面向海外开发者与 AI 社区建立英语背书，导流 `tianjiyao.com/en` |
| **Day 5** | 提交 5–8 个高权重 **AI 工具导航站**（Toolify / Futurepedia / TAAFT / AIbase 等） | 获取稳定外链（Backlinks）与持续工具目录流量 |
| **Day 6** | 在 **知乎** 回答 2 个高搜索量相关提问 + **即刻/小红书** 发一条工程幕后笔记 | 覆盖泛用户搜索心智与独立开发者圈层 |
| **Day 7** | 复盘 GA4 / PostHog 中 `utm_source` 来源漏斗，对跳出率高或点击率高的渠道加码 | 保留高转化渠道，迭代下一批技术/科普专题 |

---

## 📊 统一 UTM 追踪矩阵

| 渠道 | 推荐着陆页 URL（可直接复制） |
|-----|----------------------------|
| **GitHub About** | `https://tianjiyao.com/zh?utm_source=github&utm_medium=about&utm_campaign=repo_traffic` |
| **GitHub README** | 已内置在 `README.md` 与 `README.en.md` 各个对应功能按钮上 |
| **掘金 / 思否** | `https://tianjiyao.com/zh/bazi?utm_source=juejin&utm_medium=post&utm_campaign=tech_deep_dive` |
| **V2EX** | `https://tianjiyao.com/zh?utm_source=v2ex&utm_medium=post&utm_campaign=share_launch` |
| **知乎** | `https://tianjiyao.com/zh/ai-divination?utm_source=zhihu&utm_medium=answer&utm_campaign=metaphysics_ai` |
| **Dev.to / Hashnode** | `https://tianjiyao.com/en?utm_source=devto&utm_medium=post&utm_campaign=en_architecture` |
| **Reddit** | `https://tianjiyao.com/en?utm_source=reddit&utm_medium=post&utm_campaign=sideproject` |
| **X (Twitter)** | `https://tianjiyao.com/en?utm_source=x&utm_medium=thread&utm_campaign=launch_v1` |
| **AI 工具导航站** | `https://tianjiyao.com/en?utm_source=directory&utm_medium=referral&utm_campaign=ai_directories` |

---

## ⚠️ 社区发布合规与防删帖守则

1. **先给价值，再放链接**：技术社区（掘金/V2EX/Reddit/Dev.to）严禁纯广告帖，正文中**代码、架构思考、踩坑复盘必须占 90% 以上**，链接仅作为“完整白皮书与在线演示”。
2. **绝不夸大或虚假承诺**：不写“100% 精准”“开源全部代码”“开放免费 API”等与现状不符的话术；明确声明传统文化与自我认知参考属性，远离医疗/投资/绝对化断语。
3. **链接集中且克制**：单个问答或帖子中，外链控制在 **1–3 个以内**（优先导流 `docs.tianjiyao.com` 与 `tianjiyao.com`），避免被平台风控判定为批量引流号。
