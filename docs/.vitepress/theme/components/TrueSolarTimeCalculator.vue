<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  lang: {
    type: String,
    default: 'zh',
  },
})

const cities = [
  { id: 'chengdu', zh: '成都 (104.07°E)', en: 'Chengdu (104.07°E)', lon: 104.07, meridian: 120 },
  { id: 'beijing', zh: '北京 (116.41°E)', en: 'Beijing (116.41°E)', lon: 116.41, meridian: 120 },
  { id: 'shanghai', zh: '上海 (121.47°E)', en: 'Shanghai (121.47°E)', lon: 121.47, meridian: 120 },
  { id: 'urumqi', zh: '乌鲁木齐 (87.62°E)', en: 'Urumqi (87.62°E)', lon: 87.62, meridian: 120 },
  { id: 'taipei', zh: '台北 (121.56°E)', en: 'Taipei (121.56°E)', lon: 121.56, meridian: 120 },
  { id: 'hongkong', zh: '香港 (114.17°E)', en: 'Hong Kong (114.17°E)', lon: 114.17, meridian: 120 },
  { id: 'sanfrancisco', zh: '旧金山 (122.42°W)', en: 'San Francisco (122.42°W)', lon: -122.42, meridian: -120 },
]

const selectedCity = ref('chengdu')
const longitude = ref(104.07)
const meridian = ref(120)
const dateStr = ref('2026-06-21')
const timeStr = ref('23:30')

function onCityChange(event) {
  const city = cities.find((c) => c.id === event.target.value)
  if (city) {
    selectedCity.value = city.id
    longitude.value = city.lon
    meridian.value = city.meridian
  }
}

function getShichen(hour, isEn) {
  const branches = isEn
    ? ['Zi (23–01)', 'Chou (01–03)', 'Yin (03–05)', 'Mao (05–07)', 'Chen (07–09)', 'Si (09–11)', 'Wu (11–13)', 'Wei (13–15)', 'Shen (15–17)', 'You (17–19)', 'Xu (19–21)', 'Hai (21–23)']
    : ['子时 (23:00–00:59)', '丑时 (01:00–02:59)', '寅时 (03:00–04:59)', '卯时 (05:00–06:59)', '辰时 (07:00–08:59)', '巳时 (09:00–10:59)', '午时 (11:00–12:59)', '未时 (13:00–14:59)', '申时 (15:00–16:59)', '酉时 (17:00–18:59)', '戌时 (19:00–20:59)', '亥时 (21:00–22:59)']
  const idx = Math.floor(((hour + 1) % 24) / 2)
  return branches[idx]
}

const result = computed(() => {
  const [y, m, d] = (dateStr.value || '2026-06-21').split('-').map(Number)
  const [hh, mm] = (timeStr.value || '23:30').split(':').map(Number)
  const localDate = new Date(y || 2026, (m || 6) - 1, d || 21, hh || 0, mm || 0, 0)

  const startOfYear = new Date(localDate.getFullYear(), 0, 0)
  const dayOfYear = Math.floor((localDate.getTime() - startOfYear.getTime()) / 86_400_000)
  const hourDec = localDate.getHours() + localDate.getMinutes() / 60
  const gamma = ((2 * Math.PI) / 365) * (dayOfYear - 1 + (hourDec - 12) / 24)

  const eot =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma))

  const lonOffset = (Number(longitude.value) - Number(meridian.value)) * 4
  const totalOffset = lonOffset + eot

  const solarDate = new Date(localDate.getTime() + totalOffset * 60_000)
  const pad = (n) => String(n).padStart(2, '0')
  const solarFormatted = `${solarDate.getFullYear()}-${pad(solarDate.getMonth() + 1)}-${pad(solarDate.getDate())} ${pad(solarDate.getHours())}:${pad(solarDate.getMinutes())}`

  const isEn = props.lang === 'en'
  const stdBranch = getShichen(localDate.getHours(), isEn)
  const solarBranch = getShichen(solarDate.getHours(), isEn)

  return {
    lonOffset: lonOffset.toFixed(2),
    eot: eot.toFixed(2),
    totalOffset: totalOffset.toFixed(2),
    solarFormatted,
    stdBranch,
    solarBranch,
    shifted: stdBranch !== solarBranch,
  }
})

const t = computed(() =>
  props.lang === 'en'
    ? {
        title: 'Interactive True Solar Time Verification',
        subtitle: 'Live Spencer (1971) Equation of Time + Longitude Offset Demo',
        city: 'Preset City',
        date: 'Clock Date',
        time: 'Clock Time',
        lon: 'Longitude (°E positive)',
        meridian: 'Zone Meridian (°)',
        lonOff: 'Longitude Offset',
        eot: 'Equation of Time',
        total: 'Total Correction',
        solarTime: 'True Solar Time',
        clockHour: 'Clock Two-Hour',
        solarHour: 'Solar Two-Hour',
        shiftedBadge: 'Shifted Two-Hour Pillar!',
        sameBadge: 'Same Two-Hour Pillar',
        min: 'min',
        cta: 'Open Full BaZi & Four Pillars Calculator on Tianjiyao →',
        ctaHref: 'https://tianjiyao.com/en/bazi?utm_source=docs&utm_medium=interactive_widget&utm_campaign=solar_time_calc',
      }
    : {
        title: '真太阳时（True Solar Time）在线交互试算器',
        subtitle: '基于文中 Spencer (1971) 均时差与经度偏移公式实时演算',
        city: '常用城市预设',
        date: '公历日期',
        time: '区时（钟表时间）',
        lon: '出生地经度（东经为正）',
        meridian: '时区基准经线（中国为 120）',
        lonOff: '经度时差',
        eot: '天文均时差 (EoT)',
        total: '总时间修正',
        solarTime: '真太阳时',
        clockHour: '原钟表时辰',
        solarHour: '校准后时辰',
        shiftedBadge: '已跨时辰！直接排盘会出错',
        sameBadge: '未跨时辰，但精确分钟已校准',
        min: '分钟',
        cta: '前往天机爻主站体验完整四柱八字排盘 →',
        ctaHref: 'https://tianjiyao.com/zh/bazi/four-pillars-calculator?utm_source=docs&utm_medium=interactive_widget&utm_campaign=solar_time_calc',
      }
)
</script>

<template>
  <div class="tst-card">
    <div class="tst-header">
      <div>
        <div class="tst-title">{{ t.title }}</div>
        <div class="tst-sub">{{ t.subtitle }}</div>
      </div>
      <span :class="['tst-badge', result.shifted ? 'warn' : 'ok']">
        {{ result.shifted ? t.shiftedBadge : t.sameBadge }}
      </span>
    </div>

    <div class="tst-grid">
      <label class="tst-field">
        <span>{{ t.city }}</span>
        <select :value="selectedCity" @change="onCityChange">
          <option v-for="c in cities" :key="c.id" :value="c.id">
            {{ props.lang === 'en' ? c.en : c.zh }}
          </option>
        </select>
      </label>

      <label class="tst-field">
        <span>{{ t.date }}</span>
        <input v-model="dateStr" type="date" />
      </label>

      <label class="tst-field">
        <span>{{ t.time }}</span>
        <input v-model="timeStr" type="time" />
      </label>

      <label class="tst-field">
        <span>{{ t.lon }}</span>
        <input v-model.number="longitude" type="number" step="0.01" min="-180" max="180" />
      </label>

      <label class="tst-field">
        <span>{{ t.meridian }}</span>
        <input v-model.number="meridian" type="number" step="15" min="-180" max="180" />
      </label>
    </div>

    <div class="tst-results">
      <div class="tst-metric">
        <small>{{ t.lonOff }}</small>
        <strong>{{ Number(result.lonOffset) >= 0 ? '+' : '' }}{{ result.lonOffset }} {{ t.min }}</strong>
      </div>
      <div class="tst-metric">
        <small>{{ t.eot }}</small>
        <strong>{{ Number(result.eot) >= 0 ? '+' : '' }}{{ result.eot }} {{ t.min }}</strong>
      </div>
      <div class="tst-metric">
        <small>{{ t.total }}</small>
        <strong>{{ Number(result.totalOffset) >= 0 ? '+' : '' }}{{ result.totalOffset }} {{ t.min }}</strong>
      </div>
      <div class="tst-metric highlight">
        <small>{{ t.solarTime }}</small>
        <strong>{{ result.solarFormatted }}</strong>
      </div>
    </div>

    <div class="tst-compare">
      <span>{{ t.clockHour }}：<strong>{{ result.stdBranch }}</strong></span>
      <span class="tst-arrow">→</span>
      <span>{{ t.solarHour }}：<strong class="tst-solar-branch">{{ result.solarBranch }}</strong></span>
    </div>

    <div class="tst-footer">
      <a :href="t.ctaHref" target="_blank" rel="noopener noreferrer" class="tst-cta">
        {{ t.cta }}
      </a>
    </div>
  </div>
</template>

<style scoped>
.tst-card {
  margin: 24px 0;
  padding: 20px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
}
.tst-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 16px;
}
.tst-title {
  font-size: 1.08rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}
.tst-sub {
  font-size: 0.86rem;
  color: var(--vp-c-text-2);
  margin-top: 2px;
}
.tst-badge {
  font-size: 0.78rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
}
.tst-badge.warn {
  background: rgba(217, 138, 78, 0.18);
  color: #d98a4e;
  border: 1px solid rgba(217, 138, 78, 0.45);
}
.tst-badge.ok {
  background: rgba(60, 157, 155, 0.16);
  color: #3c9d9b;
  border: 1px solid rgba(60, 157, 155, 0.4);
}
.tst-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 12px;
  margin-bottom: 16px;
}
.tst-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
}
.tst-field input,
.tst-field select {
  padding: 7px 10px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 0.9rem;
}
.tst-results {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 10px;
  margin-bottom: 14px;
}
.tst-metric {
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.tst-metric small {
  font-size: 0.78rem;
  color: var(--vp-c-text-2);
}
.tst-metric strong {
  font-size: 0.98rem;
  color: var(--vp-c-text-1);
}
.tst-metric.highlight {
  border-color: rgba(217, 138, 78, 0.6);
}
.tst-metric.highlight strong {
  color: #d98a4e;
}
.tst-compare {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
  margin-bottom: 16px;
}
.tst-solar-branch {
  color: #d98a4e;
}
.tst-footer {
  display: flex;
  justify-content: flex-end;
}
.tst-cta {
  display: inline-block;
  padding: 9px 16px;
  border-radius: 8px;
  background: #d98a4e;
  color: #161412 !important;
  font-weight: 700;
  font-size: 0.88rem;
  text-decoration: none !important;
}
.tst-cta:hover {
  opacity: 0.92;
}
</style>
