---
description: 工程实战分享：拆解紫微斗数排盘核心算法，涵盖农历闰月边界、五行局推导、紫微天府十四主星安星查表、三方四正计算与四化飞星建模。
---

# 紫微斗数排盘算法详解：安星逻辑、五行局与飞星四化建模

::: info 📖 阅读信息
**发布时间：** 2026-12-16  
**阅读时长：** 约 13 分钟  
**难度级别：** 🔥🔥 中级  
**标签：** 紫微斗数 · 排盘算法 · 四化飞星 · TypeScript · 农历历法
:::

相较于四柱八字“以太阳黄经定节气月柱”，**紫微斗数（Ziwei Doushu）** 的排盘底座建立在**农历朔望月与时辰地支**之上，再层层展开十二宫位、五行局、十四主星、辅煞星与四化飞星。

本文拆解天机爻（[tianjiyao.com](https://tianjiyao.com/zh/ziwei?utm_source=docs&utm_medium=blog&utm_campaign=ziwei-algorithm)）在工程实现紫微斗数排盘引擎时的核心数据建模与边界处理方式。

---

## 一、紫微排盘的五步确定性流水线

```
出生时间（公历 + 地点真太阳时校准）
   │
   ▼
[1] 公历转农历（含大小月、闰月拆解策略）
   │
   ▼
[2] 定十二宫（命宫、身宫顺逆起排十二宫位 + 宫干配属）
   │
   ▼
[3] 定五行局（由命宫干支纳音推导水二/木三/金四/土五/火六局）
   │
   ▼
[4] 安十四主星（五行局 + 农历生日查紫微落宫 → 联动天府星系）
   │
   ▼
[5] 安辅煞星与四化（生年四化 + 宫干飞化：禄、权、科、忌）
```

---

## 二、十二宫索引与“三方四正”的模 12 算术

紫微命盘固定有十二地支宫位（`子=0, 丑=1, 寅=2, ..., 亥=11`）。工程上只要把**十二宫建模为长度 12 的环形数组**，所有流派的核心空间关系就能用极简模运算表达：

- **命宫定位**（正月起寅 `idx=2`，顺数生月、逆数生时）：
  - `mingIdx = (2 + (lunarMonth - 1) - hourBranchIndex + 12) % 12`
- **身宫定位**（正月起寅 `idx=2`，顺数生月、顺数生时）：
  - `shenIdx = (2 + (lunarMonth - 1) + hourBranchIndex) % 12`
- **三方四正**（任意目标宫位 `i` 的本宫、对宫与左右三合宫）：

```typescript
export interface SanfangSizheng {
  self: number;       // 本宫
  opposite: number;   // 对宫（迁移/官禄等冲照）
  trineA: number;     // 三合顺位（+4）
  trineB: number;     // 三合逆位（+8）
}

export function getSanfangSizheng(palaceIndex: number): SanfangSizheng {
  const norm = ((palaceIndex % 12) + 12) % 12;
  return {
    self: norm,
    opposite: (norm + 6) % 12,
    trineA: (norm + 4) % 12,
    trineB: (norm + 8) % 12,
  };
}
```

### 闰月边界处理
实际工程中，遇到农历闰月（如闰四月）需在引擎参数中显式提供流派开关（例如：`上半月归本月，下半月归下月` 或 `统一按本月中气/全归下月`），避免隐式写死造成与用户习惯不一致。

---

## 三、五行局与紫微星落宫算法

确定命宫的地支索引与宫干（采用**五虎遁**从年干推出寅宫天干再顺推十二宫干）后，即可按命宫天干地支对应的纳音五行确定**五行局（Bureau Number）**：
- **水二局 (`2`)** · **木三局 (`3`)** · **金四局 (`4`)** · **土五局 (`5`)** · **火六局 (`6`)**

拿到五行局数 `bureau` 与农历生日 `lunarDay`（1..30）后，紫微星落宫遵循经典整除与奇偶补商规律，无需维护笨重的 150 格手工查找表：

```typescript
/**
 * 根据五行局数(2|3|4|5|6)与农历日期(1..30)计算紫微星所在宫位地支索引(0=子..11=亥)
 */
export function calculateZiweiPalaceIndex(
  bureau: 2 | 3 | 4 | 5 | 6,
  lunarDay: number
): number {
  let quotient = Math.floor(lunarDay / bureau);
  const remainder = lunarDay % bureau;

  if (remainder === 0) {
    // 整除：从寅宫(2)顺数 quotient - 1 步
    return (2 + quotient - 1) % 12;
  }

  // 不能整除时，补最小倍数差 offset 使 (lunarDay + offset) 可被 bureau 整除
  const offset = bureau - remainder;
  quotient = Math.floor((lunarDay + offset) / bureau);

  // offset 为奇数时逆退 offset 步，为偶数时顺进 offset 步
  const stepFromYin =
    offset % 2 === 1 ? quotient - 1 - offset : quotient - 1 + offset;

  return (((2 + stepFromYin) % 12) + 12) % 12;
}
```

### 紫微与天府双星系联动
一旦紫微落宫 `ziweiIdx` 确定：
- **紫微星系**（逆行跳步）：紫微(`0`)、天机(`-1`)、太阳(`-3`)、武曲(`-4`)、天同(`-5`)、廉贞(`-8`)；
- **天府基准宫**：天府与紫微关于**寅申轴对称**，即 `tianfuIdx = (16 - ziweiIdx) % 12`（因寅=2、申=8，`2+2=4 ≡ 16 (mod 12)`）；
- **天府星系**（顺行跳步）：天府(`0`)、太阴(`+1`)、贪狼(`+2`)、巨门(`+3`)、天相(`+4`)、天梁(`+5`)、七杀(`+6`)、破军(`+10`)。

---

## 四、四化飞星的数据建模

无论是**生年四化**（由出生年干决定）还是**飞星四化**（由任意宫位的宫干激发，飞入另一宫位），在代码里都只是一张标准的**十天干 → `[禄, 权, 科, 忌]`** 映射表（支持中州/钦天微调开关）：

```typescript
export type SihuaType = '禄' | '权' | '科' | '忌';

export const SIHUA_BY_STEM: Record<string, [string, string, string, string]> = {
  甲: ['廉贞', '破军', '武曲', '太阳'],
  乙: ['天机', '天梁', '紫微', '太阴'],
  丙: ['天同', '天机', '文昌', '廉贞'],
  丁: ['太阴', '天同', '天机', '巨门'],
  戊: ['贪狼', '太阴', '右弼', '天机'],
  己: ['武曲', '贪狼', '天梁', '文曲'],
  庚: ['太阳', '武曲', '太阴', '天同'],
  辛: ['巨门', '太阳', '文曲', '文昌'],
  壬: ['天梁', '紫微', '左辅', '武曲'],
  癸: ['破军', '巨门', '太阴', '贪狼'],
};
```

当把**十二宫星曜 + 三方四正关系 + 生年/宫干四化图谱**全部结构化序列化后，再交给 LLM 结合 [Wiki 紫微专题](https://wiki.tianjiyao.com/ziwei/) 的规则边界做自然语言解读，就能避免大模型在“哪颗星飞入哪一宫”上张冠李戴。

---

## 💫 在线体验紫微斗数排盘

::: tip 🎯 免费在线体验
👉 **[打开天机爻 - 紫微斗数排盘](https://tianjiyao.com/zh/ziwei?utm_source=docs&utm_medium=blog&utm_campaign=ziwei-algorithm)**

✨ 推荐同时了解：
- 📖 **[紫微十四主星 Wiki 百科](https://wiki.tianjiyao.com/ziwei/stars.html?utm_source=docs&utm_medium=blog&utm_campaign=ziwei-algorithm)**
- 📖 **[紫微四化飞星详解](https://wiki.tianjiyao.com/ziwei/four-transformations.html?utm_source=docs&utm_medium=blog&utm_campaign=ziwei-algorithm)**
- ⚖️ **[八字与紫微如何选择对比](https://wiki.tianjiyao.com/practice/bazi-ziwei-comparison.html?utm_source=docs&utm_medium=blog&utm_campaign=ziwei-algorithm)**
:::

---

## 相关链接

- [命理排盘与天文历法工程](/tech-stack/metaphysics-algorithms)
- [Prompt 边界、安全护栏与评测体系](/architecture/prompt-safety-and-eval)
- [更多技术博客](/blog/)
