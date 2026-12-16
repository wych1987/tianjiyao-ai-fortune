# 英文技术社区 & 社媒分发物料（Dev.to / Reddit / X / 小红书 & 即刻）

---

## 一、Dev.to / Hashnode 英文长文成稿（Ready to Publish）

**Title:** `Why We Separated Astronomical Calculation from LLMs in Our AI Chinese Metaphysics App`  
**Tags:** `ai`, `typescript`, `nextjs`, `architecture`  
**Canonical / Source Note:** Share links at bottom with UTM tracking (`utm_source=devto`).

```markdown
When building an AI-powered Chinese metaphysics platform—covering **BaZi (Four Pillars of Destiny)**, **I Ching (Zhouyi LiuYao)**, **Ziwei Doushu**, and **Tarot**—most developers assume the hardest part is writing clever prompts.

In production, we learned the opposite at **Tianjiyao (tianjiyao.com)**: **letting an LLM calculate birth charts or cast hexagrams is the fastest way to lose user trust.**

Here is the core architecture we moved to, and why separating deterministic calculation from constrained AI synthesis made all the difference.

---

### 1. Why LLMs Fail at Traditional Calendar & Charting Math

If you pass a Gregorian birth date directly to an LLM and ask for a BaZi chart, three subtle bugs happen constantly:

1. **Solar Term Boundaries**: BaZi months do not change on the 1st of the lunar month—they change at exact astronomical solar longitudes (every 15°, e.g., *Lichun* / Start of Spring at 315°).
2. **True Solar Time (Longitude + Equation of Time)**: Standard clock time (like Beijing Time at 120°E) drifts significantly from local solar noon. Someone born in western China can be over an hour off—enough to shift the Hour Pillar completely.
3. **Historical Daylight Saving Time**: Users born during China's 1986–1991 DST windows need an automatic 1-hour rollback before solar-time calibration.

Our rule became strict: **LLMs never compute charts.** Pure TypeScript engines compute Julian Days, Spencer's Equation of Time, longitude offset (`4 minutes per degree`), and solar-term intersections first:

```typescript
export function calculateEquationOfTime(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((date.getTime() - start.getTime()) / 86_400_000);
  const hourDecimal = date.getHours() + date.getMinutes() / 60;
  const gamma = ((2 * Math.PI) / 365) * (dayOfYear - 1 + (hourDecimal - 12) / 24);

  return (
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma))
  );
}
```

---

### 2. Modeling I Ching (LiuYao) Hexagrams with 6-Bit Integers

For Zhouyi LiuYao divination, each of the 6 lines is either Yin (`0`) or Yang (`1`). Encoding the six lines into bits `0..5` lets us represent all 64 hexagrams cleanly as `0..63`:

- **Base Hexagram**: 6-bit integer `baseCode`
- **Moving Lines Mask**: 6-bit integer `movingMask` for changing lines (Old Yin `6` / Old Yang `9`)
- **Changed Hexagram**: Single bitwise XOR → `changedCode = baseCode ^ movingMask`
- **Eight Palaces & Shi/Ying Lines**: Derived programmatically from the 8 pure hexagrams using classical transition masks instead of hand-coding 64 lookup rows.

Only after the deterministic engine produces a verified `ChartFactEnvelope` JSON does the LLM receive it.

---

### 3. Guardrails Matter More Than Clever Prompts

Divination and fortune-telling touch sensitive human topics: career uncertainty, relationships, and anxiety. Unconstrained LLMs can hallucinate fatalistic claims ("you are doomed to fail") or cross into medical, legal, or financial advice.

We enforce a four-layer guardrail stack:
1. **Immutable Fact Injection**: System instructions forbid recalculating stems, branches, or hexagrams.
2. **Source-Layered Retrieval**: Classical rules (`L1`) strictly outrank stylistic case references (`L3`).
3. **Anti-Doomsday & Uncertainty Protocols**: Boundary birth times (within ±2 hours of a solar term or around 23:00 Zi hour) trigger explicit uncertainty notes; fatalistic/scare phrasing is blocked.
4. **Failure-Case Regression Suites**: Every prompt change is scored against edge-case calendars and adversarial medical/investment queries.

---

### Read More & Try the Live App

While the core SaaS product is closed-source (with no public API), we published our full engineering whitepapers, TypeScript charting patterns, AI guardrail specs, and multilingual SEO/GEO setup:

- **Public English Engineering Docs**: [https://docs.tianjiyao.com/en/](https://docs.tianjiyao.com/en/?utm_source=devto&utm_medium=post&utm_campaign=en_architecture)
- **Interactive True Solar Time Calculator & LiuYao Code**: [https://docs.tianjiyao.com/en/blog/liuyao-and-solar-time](https://docs.tianjiyao.com/en/blog/liuyao-and-solar-time?utm_source=devto&utm_medium=post&utm_campaign=en_architecture)
- **GitHub Docs Repo**: [https://github.com/wych1987/tianjiyao-ai-fortune](https://github.com/wych1987/tianjiyao-ai-fortune)
- **Live Multilingual App (EN / 中文)**: [https://tianjiyao.com/en](https://tianjiyao.com/en?utm_source=devto&utm_medium=post&utm_campaign=en_architecture)

Feedback on the astronomical math or evaluation rubric design is always welcome!
```

---

## 二、X (Twitter) 首发 Launch Thread

### English Thread (5 Tweets)

- **Tweet 1/5 (Hook):**
  > Most "AI astrology / fortune-telling" apps break the moment you give them a tricky birth time—because LLMs can't do astronomical solar-term math.
  >
  > Here's how we architected **Tianjiyao** (`tianjiyao.com`) by separating deterministic charting from safety-bounded AI readings 🧵👇

- **Tweet 2/5 (True Solar Time):**
  > 1/ Never feed raw clock time to an LLM.
  >
  > Our TypeScript kernel first adjusts for:
  > • Historical DST (e.g. 1986–1991)
  > • Birthplace longitude offset (`4 min / deg`)
  > • Spencer's Equation of Time (`-14m` to `+16m`)
  > • Exact solar ecliptic longitude for the 24 Solar Terms
  >
  > Zero chart hallucinations.

- **Tweet 3/5 (LiuYao Bitmasks):**
  > 2/ For I Ching (Zhouyi LiuYao), every hexagram is a 6-bit integer (`0..63`).
  >
  > Moving lines become a bitmask, so the changed hexagram is literally `base ^ movingMask`, and Eight Palaces / Shi-Ying lines derive cleanly via XOR transitions.
  >
  > Full TS code + interactive calculator here: https://docs.tianjiyao.com/en/blog/liuyao-and-solar-time

- **Tweet 4/5 (AI Guardrails):**
  > 3/ In sensitive lifestyle domains, guardrails > hype.
  >
  > We layer classical rules (`L1`) over stylistic examples (`L3`), ban fatalistic scare phrasing, flag boundary birth hours honestly, and run regression rubrics against adversarial prompts.
  >
  > Spec: https://docs.tianjiyao.com/en/architecture/prompt-safety-and-eval

- **Tweet 5/5 (CTA):**
  > 4/ Our core SaaS is closed-source, but we opened our full engineering docs & SEO/GEO playbook (`llms.txt`, `zh`/`zh-TW`/`en` routing, 3-site ecosystem).
  >
  > ⭐ Docs repo: https://github.com/wych1987/tianjiyao-ai-fortune
  > 🔮 Try live (EN/中文): https://tianjiyao.com/en?utm_source=x&utm_medium=thread&utm_campaign=launch_v1

### 中文 X / 即刻同步动态（精简 1 条）

> 把 AI 命理平台 **天机爻（tianjiyao.com）** 背后的技术架构和踩坑笔记公开整理成了一个技术文档站 `docs.tianjiyao.com`：
>
> 1. **算和解物理隔离**：真太阳时（经度差 + Spencer 均时差）、节气黄经、6-bit 六爻装卦全部纯代码确定性推算，绝不让 LLM 自己猜盘；
> 2. **AI 安全护栏**：资料分层 + 禁用恐吓式绝对断言 + 医疗/法律/投资边界拦截 + 评测集回归；
> 3. **三站协同 SEO/GEO**：主站（`tianjiyao.com`）+ 百科（`wiki.tianjiyao.com`）+ 技术白皮书（`docs.tianjiyao.com`）。
>
> 欢迎做垂直 AI 或喜欢术数算法的朋友围观/点 Star 👇  
> 文档站：https://docs.tianjiyao.com  
> 仓库：https://github.com/wych1987/tianjiyao-ai-fortune  
> 主站体验：https://tianjiyao.com/zh?utm_source=x&utm_medium=post&utm_campaign=launch_zh

---

## 三、Reddit (`r/SideProject` / `r/nextjs` 工程复盘版)

**Title:** `I documented how we built a multilingual AI Chinese metaphysics platform without letting the LLM hallucinate charts`

**Body:**
```markdown
Hi everyone,

Over the past year we built **Tianjiyao** (`https://tianjiyao.com/en?utm_source=reddit&utm_medium=post&utm_campaign=sideproject`), a multilingual web platform (English, Simplified & Traditional Chinese) for BaZi (Four Pillars), I Ching (LiuYao), Ziwei Doushu, and Tarot readings.

While the main SaaS app is closed-source, I kept getting questions about how we avoid "LLM chart hallucinations" and handle sensitive lifestyle prompts responsibly—so we cleaned up and published our English engineering whitepapers & documentation site (`https://docs.tianjiyao.com/en/`, GitHub repo: `https://github.com/wych1987/tianjiyao-ai-fortune`).

**Key engineering takeaways documented inside:**
- **Deterministic Astronomy First**: Standard clock time fails for BaZi. Our TS calculation layer handles longitude offsets, Spencer's Equation of Time, historical DST, and 24 solar-term ecliptic longitudes before the LLM ever sees anything.
- **6-bit Hexagram Modeling**: Modeling I Ching hexagrams as `0..63` bitmasks makes changing lines (`base ^ movingMask`) and palace lookups clean and testable.
- **4-Layer Prompt Guardrails**: Strict separation between classical rule retrieval (`L1`) and case heuristics (`L3`), anti-fatalistic phrasing rules, and explicit boundary warnings when birth hours fall near solar-term transitions.
- **3-Site SEO / GEO**: Splitting commercial tools (`tianjiyao.com`), learning encyclopedia (`wiki.tianjiyao.com`), and engineering docs (`docs.tianjiyao.com`), unified with `llms.txt` and JSON-LD.

Would love feedback on the documentation clarity, the True Solar Time / LiuYao write-up, or how you handle evaluation rubrics for sensitive vertical LLM apps!
```

---

## 四、小红书 / 即刻图文笔记脚本（面向独立开发者 & 泛兴趣人群）

### 标题备选
- `用代码写“赛博算命”到底难在哪？聊聊真太阳时和 AI 防幻觉`
- `拒绝大模型瞎编排盘！我整理了一套 AI 东方术数技术白皮书`

### 封面文字建议（配图可直接用 `og-image.png` 或主站排盘截图）
- 主标题：`用工程思维做 AI 命理`
- 副标题：`不靠 AI 瞎编排盘｜真太阳时校准 + 安全边界`

### 正文文案
```markdown
最近很多朋友在问，做 AI 八字、六爻、塔罗产品，是不是接个大模型 API 就完事了？

真做上线才会发现，直接让大模型算盘面几乎必翻车：
1️⃣ 大模型分不清农历初一和“二十四节气”交接（八字月柱靠节气）
2️⃣ 不懂“真太阳时”（比如在成都出生，比北京时间慢 60 多分钟，时辰直接差一柱）
3️⃣ 没加安全边界时，模型容易说吓人的绝对化断言

所以我们把「天机爻」背后的工程做法整理了一份公开技术文档（docs.tianjiyao.com）：
✅ 算和解分开：经度差、均时差、节气和六爻装卦全部走纯代码引擎
✅ 四层 AI 护栏：禁恐吓词表 + 资料分层 + 医疗/投资越界提醒
✅ 线上支持免费体验：八字排盘、四柱推算器、周易六爻、紫微斗数、塔罗、合盘

感兴趣技术原理的朋友可以搜 GitHub 仓库 `wych1987/tianjiyao-ai-fortune` 或看文档站，想直接对比真太阳时排盘的也可以去 `tianjiyao.com` 试下～

#独立开发 #AI应用 #大模型工程 #八字排盘 #周易六爻 #真太阳时 #技术分享
```
