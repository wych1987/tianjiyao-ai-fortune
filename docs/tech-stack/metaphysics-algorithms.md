---
description: 拆解天机爻多术数排盘内核的工程抽象：生辰八字、真太阳时校准、周易六爻、紫微斗数与塔罗牌阵的数据模型与测试验证方式。
---

# 命理排盘与天文历法工程实践

天机爻（[tianjiyao.com](https://tianjiyao.com/zh?utm_source=docs&utm_medium=tech_stack&utm_campaign=metaphysics_algorithms)）线上同时支持**生辰八字、四柱推算、周易六爻、紫微斗数、塔罗占卜与合盘配对**。在工程上，我们把“历法时间校准”作为底层公共设施，再向上抽象出多术数确定性计算引擎。

---

## 🧭 为什么历法与排盘必须走纯代码内核？

许多早期 AI 算命套壳产品直接把公历生日丢给大模型，这会导致三类高频错误：
1. **月柱错乱**：误按农历初一换月，而非按太阳黄经每 15° 的**二十四节气**（如立春、惊蛰、清明）交接瞬间切分。
2. **经度与均时差误差**：北京时间（东经 120° 平太阳时）直接用于成都（东经 ~104°）或乌鲁木齐（东经 ~87.6°），在交界时辰差出整整一个时辰甚至一天。
3. **规则派系漂移**：早晚子时（23:00–23:59 是否换日柱）、闰月归属在紫微与八字中有明确口诀与流派开关，必须在结构化参数中显式可控。

---

## ⏱️ 公共基础设施：天文时间与真太阳时管道

```
输入：公历出生时间 + 地点经纬度 + 时区/夏令时历史规则
  │
  ▼
[1] 转换标准 UTC 儒略日 (Julian Day, JD)
  │   • 处理 1986–1991 中国历史夏令时 (DST) 回拨
  ▼
[2] 计算地方平太阳时偏移
  │   • 经度偏移 = (出生地经度 - 时区基准经度) × 4 分钟
  ▼
[3] 叠加均时差 (Equation of Time, EoT)
  │   • 反映地球椭圆轨道与黄赤交角导致的视太阳快慢波动（约 -14 分 ~ +16 分）
  ▼
[4] 输出 True Solar Time + 太阳黄经 λ☉
      • 供八字节气定月、六爻起卦日辰、紫微定局使用
```

> 相关实操工具已上线主站：[四柱推算器（含真太阳时校准）](https://tianjiyao.com/zh/bazi/four-pillars-calculator?utm_source=docs&utm_medium=tech_stack&utm_campaign=metaphysics_algorithms)。也可直接在下方交互试算各地真太阳时偏差：

<TrueSolarTimeCalculator />

---

## 🧩 多术数内核的统一引擎抽象

尽管不同术数规则迥异，但在工程层都遵循统一的 **Deterministic Chart Pipeline**：

| 引擎 | 核心输入 | 关键计算逻辑 | 核心输出结构 |
|-----|---------|------------|------------|
| **生辰八字引擎** | 真太阳时、性别、早晚子时策略 | 太阳黄经定节气月柱、儒略日连续取模定日柱、五虎遁/五鼠遁定月时、大运顺逆起运岁数 | 四柱干支、藏干、十神、五行权重、大运流年序列 |
| **周易六爻引擎** | 起卦时间（公历/真太阳时）、六次铜钱/数字序列 | 6-bit 卦象编码、动爻异或（XOR）求变卦、八宫归属查世应、纳甲装地支与六亲/六神 | 本卦、变卦、互卦、世应爻、六神与旬空 |
| **紫微斗数引擎** | 农历换算（含闰月处理）、生辰时辰、性别 | 命身宫定位、五行局起紫微星、十四主星及辅煞星安星表、生年/飞星四化 | 十二宫星曜矩阵、三方四正关联、大限流年盘 |
| **塔罗牌阵引擎** | 提问文本、牌阵类型、真随机/用户抽牌索引 | 78 张牌库（大/小阿卡纳）与正逆位状态映射、牌位语义槽位绑定 | 牌阵槽位 JSON + 对应牌义标签 |

---

## ✅ 自动化校验与回归测试策略

传统历法与排盘代码的任何细微改动都可能破坏边界年份结果，因此算法包独立运行在严格单元测试保护下：

1. **节气高精度基准校验**：针对 1900–2100 年区间，以天文历表（如 VSOP87/Meeus 近似算法对比香港天文台历表数据）检验 24 节气交接时刻误差（控制在分钟级以内），并覆盖立春前后 5 分钟的极端边界测试用例。
2. **历史夏令时样本库**：专门收录 1986–1991 年中国夏季实施夏令时期间出生用户的测试样例，确保自动回拨 1 小时后再进行真太阳时计算。
3. **六十四卦与八宫对称性测试**：验证 64 卦全枚举的纳甲干支、世应位置、六亲推算均无缺失或错位。
4. **快照回归（Golden Snapshots）**：上百组典型命盘与复杂组合（跨子时、跨年立春、闰四月/闰七月、合盘双人对比）形成只读快照，每次发布 CI 自动校验零漂移。

---

## 🔗 延伸阅读与体验

- 📐 **算法深潜博客**：
  - [八字算法详解：从天干地支到命盘生成](/blog/bazi-algorithm)
  - [真太阳时校准与周易六爻装卦算法实战](/blog/liuyao-and-solar-time)
- 🌐 **主站在线体验**：
  - [八字排盘](https://tianjiyao.com/zh/bazi?utm_source=docs&utm_medium=tech_stack&utm_campaign=metaphysics_algorithms) · [四柱推算器](https://tianjiyao.com/zh/bazi/four-pillars-calculator?utm_source=docs&utm_medium=tech_stack&utm_campaign=metaphysics_algorithms) · [周易六爻起卦](https://tianjiyao.com/zh/ai-divination?utm_source=docs&utm_medium=tech_stack&utm_campaign=metaphysics_algorithms) · [紫微斗数排盘](https://tianjiyao.com/zh/ziwei?utm_source=docs&utm_medium=tech_stack&utm_campaign=metaphysics_algorithms)
