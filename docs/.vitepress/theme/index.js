import DefaultTheme from 'vitepress/theme'
import TrueSolarTimeCalculator from './components/TrueSolarTimeCalculator.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('TrueSolarTimeCalculator', TrueSolarTimeCalculator)
  },
}
