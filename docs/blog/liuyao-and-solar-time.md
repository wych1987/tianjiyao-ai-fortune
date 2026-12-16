---
description: 工程实战分享：如何基于天文均时差与出生地经度计算真太阳时，并用 TypeScript 位运算与查表模型实现周易六爻起卦、变卦、八宫世应与纳甲装卦。
---

# 工程实战：真太阳时校准与周易六爻装卦算法实现

::: info 📖 阅读信息
**发布时间：** 2026-12-16  
**阅读时长：** 约 14 分钟  
**难度级别：** 🔥🔥 中级  
**标签：** 真太阳时 · 周易六爻 · 纳甲算法 · TypeScript · 天文历法
:::

在上一篇[八字算法详解](/blog/bazi-algorithm)中，我们拆解了节气定月与干支推算逻辑。而在真实生产环境中，无论是八字还是周易六爻，工程师最容易踩的两个坑分别是：**把标准区时当真太阳时**，以及**六爻装卦规则硬编码导致扩展困难**。

本文直接分享天机爻（[tianjiyao.com](https://tianjiyao.com/zh?utm_source=docs&utm_medium=blog&utm_campaign=liuyao-and-solar-time)）在工程实践中的两套核心纯代码实现：**天文真太阳时校准**与**基于 6-bit 整数模型的六爻装卦引擎**。

---

## 一、为什么要做真太阳时（True Solar Time）校准？

我们日常使用的“北京时间”是**东经 120° 的平太阳时**。但太阳在正午升到正南（当地真太阳时 12:00）的时刻受两个物理因素影响：

1. **地理经度差**：地球每小时自转 15°，因此经度每相差 **1°**，地方平太阳时就相差 **4 分钟**。例如成都（约东经 104.06°）比东经 120° 慢了 `(120 - 104.06) × 4 ≈ 63.8 分钟`。
2. **均时差（Equation of Time, EoT）**：由于地球公转轨道是椭圆且存在黄赤交角，太阳在一年中每日经过中天的时间并不均匀，真太阳时与平太阳时之间存在约 **-14.2 分钟到 +16.4 分钟** 的周期性偏差。

> 因此：**真太阳时 = 标准区时 + 经度时差 + 均时差（EoT）**

### TypeScript 实现：Spencer 均时差公式与真太阳时计算

在工程中，使用经典的 **Spencer (1971) 傅里叶级数近似公式** 计算均时差，精度通常可达 ±30 秒内，完全满足排盘时辰划分需求：

```typescript
export interface SolarTimeInput {
  /** 标准区时对应的时间戳（建议先按当地时区解析，含历史夏令时修正） */
  localStandardDate: Date;
  /** 出生地或起卦地经度（东经为正，西经为负；如北京 116.4074，成都 104.0668） */
  longitude: number;
  /** 标准时区中央经线（中国北京时间统一为 120） */
  standardMeridian?: number;
}

export interface SolarTimeResult {
  trueSolarDate: Date;
  longitudeOffsetMinutes: number;
  equationOfTimeMinutes: number;
  totalOffsetMinutes: number;
}

/** 计算一年中的第几天（1..366） */
function getDayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  return Math.floor(diff / 86_400_000);
}

/**
 * Spencer (1971) 均时差近似公式（返回值单位：分钟）
 */
export function calculateEquationOfTime(date: Date): number {
  const dayOfYear = getDayOfYear(date);
  const hourDecimal =
    date.getHours() + date.getMinutes() / 60 + date.getSeconds() / 3600;

  // 日角 gamma（弧度）
  const gamma =
    ((2 * Math.PI) / 365) * (dayOfYear - 1 + (hourDecimal - 12) / 24);

  const eotMinutes =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma));

  return eotMinutes;
}

/**
 * 计算真太阳时
 */
export function calculateTrueSolarTime(input: SolarTimeInput): SolarTimeResult {
  const meridian = input.standardMeridian ?? 120;

  // 1. 经度偏移（每度 4 分钟）
  const longitudeOffsetMinutes = (input.longitude - meridian) * 4;

  // 2. 天文均时差
  const equationOfTimeMinutes = calculateEquationOfTime(input.localStandardDate);

  // 3. 合成总偏移
  const totalOffsetMinutes = longitudeOffsetMinutes + equationOfTimeMinutes;

  const trueSolarDate = new Date(
    input.localStandardDate.getTime() + totalOffsetMinutes * 60_000
  );

  return {
    trueSolarDate,
    longitudeOffsetMinutes: Number(longitudeOffsetMinutes.toFixed(2)),
    equationOfTimeMinutes: Number(equationOfTimeMinutes.toFixed(2)),
    totalOffsetMinutes: Number(totalOffsetMinutes.toFixed(2)),
  };
}
```

#### 工程边界注意点
- **历史夏令时（DST）**：1986–1991 年中国夏季（约 4 月中旬至 9 月中旬）曾实行夏令时，输入若为当时手表时间，必须先减 1 小时再算真太阳时。
- **早晚子时**：真太阳时落在 `23:00–23:59` 时，时柱为子时，但日柱是否切换需由明确策略参数控制（通常区分“晚子时日柱不变”或“过 23 点统一换日柱”）。

### 在线验证：真太阳时偏差试算

可以直接在下方调整城市与时间（例如测试“成都 23:30”），直观观察**未校准真太阳时直接排盘会怎样跨时辰错位**：

<TrueSolarTimeCalculator />

---

## 二、周易六爻的数据建模：用 6-bit 整数表达一卦

周易六爻由自下而上的 **6 个爻（初爻到上爻）** 组成。在传统铜钱摇卦中，每次三枚铜钱出现 0/1/2/3 个背面，对应四种爻态：

| 背面数量 | 传统称呼 | 阴阳属性 | 是否动爻 | 本卦 bit | 变卦 bit |
|---------|---------|---------|---------|---------|---------|
| 3 背（0 字） | **老阳（○）** | 阳（1） | 是（阳变阴） | `1` | `0` |
| 2 背（1 字） | **少阴（--）** | 阴（0） | 否 | `0` | `0` |
| 1 背（2 字） | **少阳（—）** | 阳（1） | 否 | `1` | `1` |
| 0 背（3 字） | **老阴（×）** | 阴（0） | 是（阴变阳） | `0` | `1` |

如果用 **bit 0 表示初爻、bit 5 表示上爻**，那么任意六十四卦都可以无损压缩成一个 `0..63` 的整数（6-bit 位掩码）！

- **本卦（Base Hexagram）**：6 个爻的初始阴阳位组合
- **动爻掩码（Moving Mask）**：凡是老阳/老阴，对应 bit 设为 `1`
- **变卦（Changed Hexagram）**：只需一次按位异或 **`changed = base ^ movingMask`**！

```typescript
export type CoinLineValue = 6 | 7 | 8 | 9;
// 6 = 老阴(动), 7 = 少阳(静), 8 = 少阴(静), 9 = 老阳(动)

export interface HexagramBits {
  baseCode: number;       // 0..63，bit0=初爻, bit5=上爻
  changedCode: number;    // 变卦 0..63
  movingMask: number;     // 动爻位掩码
  movingLines: number[];  // 动爻列表（1..6）
  lowerTrigram: number;   // 下卦（内卦）0..7
  upperTrigram: number;   // 上卦（外卦）0..7
}

export function castHexagramFromLines(lines: CoinLineValue[]): HexagramBits {
  if (lines.length !== 6) {
    throw new Error('六爻起卦必须恰好包含 6 个爻（自初爻至上爻）');
  }

  let baseCode = 0;
  let movingMask = 0;
  const movingLines: number[] = [];

  lines.forEach((val, idx) => {
    const isYang = val === 7 || val === 9; // 少阳、老阳为阳爻
    const isMoving = val === 6 || val === 9; // 老阴、老阳为动爻

    if (isYang) baseCode |= 1 << idx;
    if (isMoving) {
      movingMask |= 1 << idx;
      movingLines.push(idx + 1);
    }
  });

  const changedCode = baseCode ^ movingMask;

  return {
    baseCode,
    changedCode,
    movingMask,
    movingLines,
    lowerTrigram: baseCode & 0b111,
    upperTrigram: (baseCode >> 3) & 0b111,
  };
}
```

### 顺便秒算“互卦”与“错卦/综卦”

用 6-bit 模型实现传统推演关系非常优雅：
- **错卦（旁通卦）**：所有爻阴阳反转 → `baseCode ^ 0b111111`
- **互卦**：二三四爻作下卦、三四五爻作上卦 → `(((baseCode >> 1) & 0b111) | (((baseCode >> 2) & 0b111) << 3))`

---

## 三、纳甲装卦、八宫归属与世应推演

光有卦象还不够，传统六爻断卦依赖完整的**京房纳甲装卦**步骤：

```
6-bit 本卦编码
   │
   ├──► [1] 查八宫世应表：确定本卦所属“宫”（如乾宫/坎宫）、五行“宫位”、世爻(1..6)与应爻(1..6)
   │
   ├──► [2] 纳甲装地支：分别根据内卦(0..7)与外卦(0..7)映射 6 个爻的地支与五行
   │
   ├──► [3] 推导六亲：对比“本宫五行”与“各爻地支五行”的生克关系（父母/兄弟/子孙/妻财/官鬼）
   │
   └──► [4] 装六神：根据起卦日（真太阳时）的日天干，自初爻起顺排青龙、朱雀、勾陈、螣蛇、白虎、玄武
```

### 1. 八卦纳甲地支表（核心静态规则）

八卦各自拥有固定配属的**内三爻地支**与**外三爻地支**（以 `0b000..0b111` 索引八经卦，bit0=初爻）：

```typescript
// 3-bit 八卦编码：坤000(0)、震001(1)、坎010(2)、兑011(3)、艮100(4)、离101(5)、巽110(6)、乾111(7)
export const TRIGRAM_BRANCHES: Record<
  number,
  { name: string; inner: [string, string, string]; outer: [string, string, string] }
> = {
  0b111: { name: '乾', inner: ['子', '寅', '辰'], outer: ['午', '申', '戌'] },
  0b000: { name: '坤', inner: ['未', '巳', '卯'], outer: ['丑', '亥', '酉'] },
  0b001: { name: '震', inner: ['子', '寅', '辰'], outer: ['午', '申', '戌'] },
  0b010: { name: '坎', inner: ['寅', '辰', '午'], outer: ['申', '戌', '子'] },
  0b100: { name: '艮', inner: ['辰', '午', '申'], outer: ['戌', '子', '寅'] },
  0b110: { name: '巽', inner: ['丑', '亥', '酉'], outer: ['未', '巳', '卯'] },
  0b101: { name: '离', inner: ['卯', '丑', '亥'], outer: ['酉', '未', '巳'] },
  0b011: { name: '兑', inner: ['巳', '卯', '丑'], outer: ['亥', '酉', '未'] },
};
```

### 2. 八宫递变推导（无需死背 64 卦位置表）

更干净的工程写法是**直接从八纯卦按京房八宫变化掩码推导**：
- 第 0 世（纯卦）：变掩码 `0b000000`，世在 6 爻（上爻）
- 一世卦：反转第 1 爻（`0b000001`），世在 1 爻
- 二世卦：反转第 1–2 爻（`0b000011`），世在 2 爻
- 三世卦：反转第 1–3 爻（`0b000111`），世在 3 爻
- 四世卦：反转第 1–4 爻（`0b001111`），世在 4 爻
- 五世卦：反转第 1–5 爻（`0b011111`），世在 5 爻
- 游魂卦：五世基础上反转第 4 爻（`0b010111`），世在 4 爻
- 归魂卦：游魂基础上反转下三爻（`0b010000`），世在 3 爻

```typescript
const PALACE_TRANSITIONS = [
  { mask: 0b000000, shi: 6, label: '本宫纯卦' },
  { mask: 0b000001, shi: 1, label: '一世' },
  { mask: 0b000011, shi: 2, label: '二世' },
  { mask: 0b000111, shi: 3, label: '三世' },
  { mask: 0b001111, shi: 4, label: '四世' },
  { mask: 0b011111, shi: 5, label: '五世' },
  { mask: 0b010111, shi: 4, label: '游魂' },
  { mask: 0b010000, shi: 3, label: '归魂' },
] as const;

// 从 8 个纯卦生成 64 卦 -> { 宫位, 世爻, 应爻 } 映射表
export function buildPalaceLookup() {
  const map = new Map<number, { palaceCode: number; shi: number; ying: number; label: string }>();

  for (let trigram = 0; trigram < 8; trigram++) {
    const pureHexagram = trigram | (trigram << 3);
    for (const step of PALACE_TRANSITIONS) {
      const code = pureHexagram ^ step.mask;
      const ying = ((step.shi + 2) % 6) + 1; // 世应相隔三位
      map.set(code, { palaceCode: trigram, shi: step.shi, ying, label: step.label });
    }
  }
  return map;
}
```

短短十几行代码，即可在启动时生成 100% 完备、无遗漏的 64 卦八宫世应索引表，且变卦同样按“本卦所属宫位五行”推导六亲——**这正是纯代码引擎比让 LLM 自己推理纳甲可靠得多的原因**。

---

## 四、将结构化卦盘交给 AI 解读

确定性代码算出完整盘面 JSON（含本卦、变卦、动爻、世应、用神参考、旬空与日辰月建冲合关系）后，再由 AI 引擎结合提问背景与安全边界护栏输出白话解释与行动建议，整个链路既能保证传统规则的严谨性，也能兼顾阅读体验。

---

## 💫 在线体验六爻起卦与四柱推算

读完实现思路，想亲自体验真太阳时校准与六爻装卦效果？

::: tip 🎯 免费在线体验
👉 **[在线周易六爻起卦（tianjiyao.com）](https://tianjiyao.com/zh/ai-divination?utm_source=docs&utm_medium=blog&utm_campaign=liuyao-and-solar-time)**

✨ 推荐同时体验：
- ☯️ **[易经六十四卦全查询](https://tianjiyao.com/zh/64-gua?utm_source=docs&utm_medium=blog&utm_campaign=liuyao-and-solar-time)** — 卦象、卦辞与爻辞白话对照
- 🧮 **[四柱推算器（真太阳时校准）](https://tianjiyao.com/zh/bazi/four-pillars-calculator?utm_source=docs&utm_medium=blog&utm_campaign=liuyao-and-solar-time)** — 经度差与干支即时换算
- 📖 **[天机爻周易 Wiki 教程](https://wiki.tianjiyao.com/yijing/najia-system.html?utm_source=docs&utm_medium=blog&utm_campaign=liuyao-and-solar-time)** — 纳甲装卦与断卦规则百科
:::

---

## 相关链接

- [命理排盘与天文历法工程](/tech-stack/metaphysics-algorithms)
- [八字算法详解：从天干地支到命盘生成](/blog/bazi-algorithm)
- [Prompt 边界、安全护栏与评测体系](/architecture/prompt-safety-and-eval)
- [更多技术博客](/blog/)
