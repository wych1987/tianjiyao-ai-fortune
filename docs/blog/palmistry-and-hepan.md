---
description: 工程实战解析：天机爻 AI 看手相的多模态质量校验与特征结构化管线，以及双人合盘（Hepan）的多维度关系匹配建模。
---

# AI 看手相多模态管线与双人合盘匹配引擎的工程实现

::: info 📖 阅读信息
**发布时间：** 2026-12-16  
**阅读时长：** 约 11 分钟  
**难度级别：** 🔥🔥 中级  
**标签：** 多模态 AI · 看手相 · 双人合盘 · 安全护栏 · 工程架构
:::

除了文字输入生辰与起卦之外，**天机爻（[tianjiyao.com](https://tianjiyao.com/zh?utm_source=docs&utm_medium=blog&utm_campaign=palmistry-and-hepan)）** 线上还提供了 **AI 看手相（`/zh/palmistry`）** 与 **双人合盘分析（`/zh/hepan`）**。这两项功能在工程上的难点截然不同：前者解决**非结构化图像输入的不确定性与隐私/医疗边界**，后者解决**双人命盘交互组合爆炸与客观、去焦虑的关系表达**。

---

## 一、AI 看手相的多模态工程管线

直接把用户拍的一张手掌照片丢给视觉大模型，往往会遇到三大问题：**照片模糊看不清纹路却“硬编结果”**、**手掌被裁切或左右手混淆**、**把掌纹特征直接和疾病诊断挂钩引发合规风险**。

因此，我们把看手相拆成严谨的四步流水线：

```
用户上传手掌图像（临时处理任务，不长期留存原始隐私图像）
   │
   ▼
[1] 图像质量与前置门控 (Quality Gate)
   • 检查光线、对焦清晰度、掌心完整度与遮挡
   • 不合格直接温和提示重拍，拒绝“模糊猜图”
   │
   ▼
[2] 结构化视觉特征提取 (Structured Extraction)
   • 识别左右手、掌型比例、三大主线（生命线/智慧线/感情线）清晰度与分支
   • 输出受控 JSON Feature Schema（无明确特征标记 unknown）
   │
   ▼
[3] 传统文化知识映射 + 安全边界过滤
   • 结合手相学性格与处世特征梳理
   • 严格屏蔽“寿命长短”“具体疾病诊断”等高危医学断言
   │
   ▼
[4] 生成理性温和的参考建议
```

### 结构化掌纹特征模型（避免大模型自由发挥）

```typescript
export interface PalmFeatureSchema {
  handedness: 'left' | 'right' | 'unknown';
  imageQuality: {
    sharpnessScore: number;       // 0..1，低于阈值直接阻断解读并引导重拍
    palmVisibleRatio: number;
  };
  majorLines: {
    lifeLine: { clarity: 'clear' | 'faint' | 'unclear'; curvature: 'wide' | 'narrow' | 'unknown' };
    headLine: { slope: 'straight' | 'sloped' | 'unknown'; length: 'short' | 'medium' | 'long' | 'unknown' };
    heartLine: { endingZone: 'jupiter' | 'saturn' | 'mixed' | 'unknown' };
  };
  uncertaintyNotes: string[];     // 如反光、局部模糊导致无法判断的部位
}
```

> **核心原则**：当 `clarity === 'unclear'` 时，AI 必须诚实说明“该区域光线或纹路较淡，不宜过度推演”，而不是靠编造填满字数。

---

## 二、双人合盘（Hepan）的多维度匹配建模

双人合盘涉及恋人、夫妻或商业合作搭档的**两套生辰数据联动分析**。如果只是把两个人的八字分别总结一遍拼在一起，体验会显得很割裂；如果简单给一个“匹配度 62 分，不建议在一起”，又会显得武断且缺乏建设性。

### 1. 确定性关系交互矩阵

在算法层，我们先针对 Person A 与 Person B 的盘面计算多维交互指标：

| 维度 | 计算特征 | 工程作用 |
|-----|---------|---------|
| **五行互补度** | A 的喜用神五行与 B 的旺衰五行交集 | 判断两人相处时“资源/能量是互助还是消耗” |
| **干支合冲刑害** | 日柱天干五合、地支六合/三合/六冲/刑害统计 | 量化沟通默契度与潜在冲突触发点 |
| **十神互动角色** | A 的日主在 B 盘中的十神定位（及反向） | 描述双方在关系中天然承担的角色（照料、激励、制衡） |
| **大运同步节奏** | 未来 3–5 年双方关键流年冲合重叠窗口 | 提示容易出现工作/情绪压力同步放大的时间段 |

### 2. 从“打分定生死”转向“沟通说明书”

在 AI 解读层，Prompt 边界协议明确要求：
- **禁止宿命论定论**：不得输出“克夫/克妻”“必定分手/离婚”等恐吓表达；
- **分场景拆解**（情感伴侣 / 事业合伙 / 日常朋友）：同一组“金木相冲”特征，在爱情里表现为“直接锐利、需要给台阶”，在商业合伙里反而可能是“决策果断与细节风控互补”；
- **给出可落地的磨合建议**：针对识别出的冲突点，给出具体沟通节奏建议。

---

## 💫 在线体验手相与合盘分析

::: tip 🎯 免费在线体验
- ✋ **[AI 看手相（tianjiyao.com）](https://tianjiyao.com/zh/palmistry?utm_source=docs&utm_medium=blog&utm_campaign=palmistry-and-hepan)** — 上传清晰掌纹获取传统手相特征梳理与参考建议
- 💕 **[双人合盘分析（tianjiyao.com）](https://tianjiyao.com/zh/hepan?utm_source=docs&utm_medium=blog&utm_campaign=palmistry-and-hepan)** — 感情、合作与人际关系多维匹配解读
- 📖 **[Wiki 关系与合盘专题](https://wiki.tianjiyao.com/practice/comprehensive-compatibility-analysis.html?utm_source=docs&utm_medium=blog&utm_campaign=palmistry-and-hepan)** — 系统学习合盘方法与常见误区
:::

---

## 相关链接

- [Prompt 边界、安全护栏与评测体系](/architecture/prompt-safety-and-eval)
- [AI 引擎设计](/architecture/ai-engine)
- [紫微斗数排盘算法详解](/blog/ziwei-algorithm)
- [更多技术博客](/blog/)
