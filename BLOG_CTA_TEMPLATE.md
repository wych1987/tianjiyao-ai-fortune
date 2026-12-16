# 📝 博客与分发文章 CTA 模板

在技术博客文章或外部社区文章底部，使用以下标准 CTA 区块引导流量回流至 **天机爻主站（`tianjiyao.com`）**、**命理 Wiki（`wiki.tianjiyao.com`）** 与 **技术文档站（`docs.tianjiyao.com`）**。

> 所有导流链接均应携带 UTM 参数，便于在 Google Analytics / PostHog 中评估各文章与渠道的转化效率。

---

## 🎯 模板 1：通用技术文章文末 CTA（Docs 站内）

```markdown
---

## 💫 体验天机爻

读完技术实现，想亲自验证排盘精度与 AI 解读效果？

::: tip 🎯 免费在线体验
👉 **[立即访问天机爻主站](https://tianjiyao.com/zh?utm_source=docs&utm_medium=blog&utm_campaign=ARTICLE_SLUG)**

✨ 线上已开放能力：
- 🔮 **[生辰八字排盘](https://tianjiyao.com/zh/bazi?utm_source=docs&utm_medium=blog&utm_campaign=ARTICLE_SLUG)** — 含真太阳时校准、五行十神与大运流年
- ☯️ **[周易六爻起卦](https://tianjiyao.com/zh/ai-divination?utm_source=docs&utm_medium=blog&utm_campaign=ARTICLE_SLUG)** — 铜钱起卦、本变互卦与六十四卦对照
- 🌟 **[紫微斗数排盘](https://tianjiyao.com/zh/ziwei?utm_source=docs&utm_medium=blog&utm_campaign=ARTICLE_SLUG)** — 十二宫位与四化星曜解析
- 💕 **[AI 合盘配对](https://tianjiyao.com/zh/hepan?utm_source=docs&utm_medium=blog&utm_campaign=ARTICLE_SLUG)** — 情感、合作与关系契合度分析
:::

---

## 相关链接

- [系统架构设计](/architecture/)
- [Prompt 边界与评测体系](/architecture/prompt-safety-and-eval)
- [排盘算法与真太阳时校准](/tech-stack/metaphysics-algorithms)
- [更多技术博客](/blog/)

---

::: info 📬 加入讨论
对算法或工程细节有想法？欢迎前往 [GitHub Discussions](https://github.com/wych1987/tianjiyao-ai-fortune/discussions) 交流！
:::
```

---

## 🎨 模板 2：针对八字 / 真太阳时 / 历法文章

```markdown
---

## 💫 在线体验八字排盘与真太阳时校准

看完算法原理，可以直接用真实出生地经度对比看看排盘差异：

::: tip 🎯 免费使用
👉 **[天机爻 - 在线八字排盘](https://tianjiyao.com/zh/bazi?utm_source=docs&utm_medium=blog&utm_campaign=bazi-article)**  
👉 **[四柱干支推算器（含真太阳时）](https://tianjiyao.com/zh/bazi/four-pillars-calculator?utm_source=docs&utm_medium=blog&utm_campaign=bazi-article)**

✨ 工程亮点：
- ⚡ **确定性计算** — 节气交接、均时差与经度差纯代码推算
- 🤖 **约束型 AI 解读** — 严格基于传入盘面 JSON，不编造干支
- 📖 **知识延伸** — 配套阅读 [Wiki 八字中心](https://wiki.tianjiyao.com/bazi/)
:::
```

---

## 🎨 模板 3：针对周易六爻 / 占卜 / 塔罗文章

```markdown
---

## 💫 在线体验周易六爻起卦

::: tip 🎯 免费在线起卦
👉 **[天机爻 - 周易六爻起卦](https://tianjiyao.com/zh/ai-divination?utm_source=docs&utm_medium=blog&utm_campaign=liuyao-article)**  
👉 **[易经六十四卦全查询](https://tianjiyao.com/zh/64-gua?utm_source=docs&utm_medium=blog&utm_campaign=liuyao-article)**

✨ 功能特点：
- 🪙 **完整纳甲装卦** — 自动生成本卦、变卦、互卦、世应、六亲与六神
- 📖 **原理速查** — 配合 [Wiki 周易六爻教程](https://wiki.tianjiyao.com/yijing/) 阅读
:::
```

---

## 🎨 模板 4：针对 AI 引擎 / Prompt 安全边界文章

```markdown
---

## 💫 体验有边界的 AI 命理对话

想看看四层安全护栏和结构化知识注入在实际交互中的表现？

::: tip 🎯 立即体验
👉 **[天机爻 AI 问卦对话](https://tianjiyao.com/zh/chat?utm_source=docs&utm_medium=blog&utm_campaign=ai-guardrails)**

🤖 工程特性：
- 🛡️ **防幻觉机制** — 排盘与解读分离，模型禁止自行推算干支
- 🌈 **温和理性表达** — 避免恐吓式绝对断言，给出可执行建议
- ⚖️ **明确服务边界** — 坚持传统文化与自我认知定位，不越界替代专业建议
:::
```

---

## 🎨 模板 5：外部技术社区转发文末模板（掘金 / 知乎 / V2EX / Dev.to）

> 注意：掘金、V2EX、知乎等平台对外链审核较严，正文中技术干货必须占 90% 以上，只在文末放 1-2 个克制且真实的参考链接。

```markdown
---

关于这套确定性排盘内核与 AI 安全护栏的完整架构细节、测试用例和三站 SEO/GEO 方案，我都整理在了公开的技术文档站和 GitHub 文档仓库里：

- 技术白皮书与算法笔记：[https://docs.tianjiyao.com](https://docs.tianjiyao.com?utm_source=COMMUNITY&utm_medium=post&utm_campaign=CAMPAIGN)
- GitHub 文档仓库：[https://github.com/wych1987/tianjiyao-ai-fortune](https://github.com/wych1987/tianjiyao-ai-fortune)
- 在线工具主站（可免费体验八字/六爻/紫微/塔罗）：[https://tianjiyao.com/zh](https://tianjiyao.com/zh?utm_source=COMMUNITY&utm_medium=post&utm_campaign=CAMPAIGN)

欢迎在评论区或 GitHub Discussions 交流探讨实现细节，如果觉得思路有参考价值，欢迎给文档仓库点个 Star。
```

---

## 📊 标准 UTM 命名规范

| 参数 | 建议取值 | 说明 |
|-----|---------|------|
| `utm_source` | `github` / `docs` / `wiki` / `juejin` / `v2ex` / `zhihu` / `devto` / `reddit` / `x` / `xiaohongshu` | 流量来源平台 |
| `utm_medium` | `readme` / `blog` / `nav` / `footer` / `post` / `thread` / `directory` | 触达媒介形态 |
| `utm_campaign` | 文章 slug 或活动代号，如 `liuyao-and-solar-time`、`launch_v1` | 具体内容或活动批次 |
