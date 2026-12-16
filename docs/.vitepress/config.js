import { defineConfig } from 'vitepress'

const DOCS_SITE_URL = 'https://docs.tianjiyao.com'
const MAIN_SITE_URL = 'https://tianjiyao.com'
const SITE_DESCRIPTION =
  '天机爻官方技术文档与工程白皮书，公开 AI 命理平台（tianjiyao.com）的系统架构、排盘算法、真太阳时校准、Prompt 安全边界与三站 SEO/GEO 工程实践。'

function buildCanonicalUrl(relativePath) {
  if (!relativePath || relativePath === 'index.md') {
    return `${DOCS_SITE_URL}/`
  }

  if (relativePath.endsWith('/index.md')) {
    return `${DOCS_SITE_URL}/${relativePath.replace(/\/index\.md$/, '')}/`
  }

  return `${DOCS_SITE_URL}/${relativePath.replace(/\.md$/, '')}`
}

function buildPageSchema({ relativePath, title, description, canonicalUrl }) {
  const isBlogArticle =
    relativePath.startsWith('blog/') && !relativePath.endsWith('/index.md')

  const schema = {
    '@context': 'https://schema.org',
    '@type': isBlogArticle ? 'TechArticle' : 'WebPage',
    name: title,
    description,
    url: canonicalUrl,
    inLanguage: 'zh-CN',
    isPartOf: {
      '@type': 'WebSite',
      name: '天机爻技术文档',
      url: DOCS_SITE_URL,
    },
  }

  if (isBlogArticle) {
    schema.headline = title
    schema.author = {
      '@type': 'Organization',
      name: 'Tianjiyao Team',
      url: MAIN_SITE_URL,
    }
    schema.publisher = {
      '@type': 'Organization',
      name: 'Tianjiyao',
      logo: {
        '@type': 'ImageObject',
        url: `${DOCS_SITE_URL}/logo.png`,
      },
    }
  }

  return schema
}

// https://vitepress.dev/reference/site-config
export default defineConfig({
  // 基础配置
  title: '天机爻技术文档',
  description: SITE_DESCRIPTION,
  lang: 'zh-CN',
  base: '/',

  // 清理 URL
  cleanUrls: true,

  // 排除仓库根目录说明文件
  srcExclude: ['**/README.md', '**/README.en.md'],

  // 最后更新时间
  lastUpdated: true,

  // 开启死链检查
  ignoreDeadLinks: false,

  // Head 配置 - SEO & GEO 优化
  head: [
    ['link', { rel: 'icon', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#d98a4e' }],
    ['meta', { name: 'author', content: 'Tianjiyao Team' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:site_name', content: '天机爻技术文档' }],
    ['meta', { property: 'og:image', content: `${DOCS_SITE_URL}/og-image.png` }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],

    // 关键词
    [
      'meta',
      {
        name: 'keywords',
        content:
          '天机爻,AI命理,AI占卜,八字排盘算法,真太阳时算法,六爻装卦,紫微斗数,Prompt安全边界,LLM评测,SEO GEO,Next.js,Serverless',
      },
    ],

    // Twitter Card
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:site', content: '@tianjiyao_ai' }],
    ['meta', { name: 'twitter:image', content: `${DOCS_SITE_URL}/og-image.png` }],

    // 站点级结构化数据
    [
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: '天机爻技术文档',
        alternateName: 'Tianjiyao Engineering Docs',
        description: SITE_DESCRIPTION,
        url: DOCS_SITE_URL,
        inLanguage: 'zh-CN',
        publisher: {
          '@type': 'Organization',
          name: 'Tianjiyao',
          url: MAIN_SITE_URL,
          logo: {
            '@type': 'ImageObject',
            url: `${DOCS_SITE_URL}/logo.png`,
          },
          sameAs: [
            MAIN_SITE_URL,
            'https://wiki.tianjiyao.com',
            'https://github.com/wych1987/tianjiyao-ai-fortune',
            'https://x.com/tianjiyao_ai',
          ],
        },
      }),
    ],
  ],

  transformHead({ pageData, title, description }) {
    const canonicalUrl = buildCanonicalUrl(pageData.relativePath)
    const pageDescription =
      pageData.frontmatter?.description || pageData.description || description

    return [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      [
        'meta',
        {
          property: 'og:type',
          content:
            pageData.relativePath.startsWith('blog/') &&
            !pageData.relativePath.endsWith('/index.md')
              ? 'article'
              : 'website',
        },
      ],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: pageDescription }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: pageDescription }],
      [
        'script',
        { type: 'application/ld+json' },
        JSON.stringify(
          buildPageSchema({
            relativePath: pageData.relativePath,
            title,
            description: pageDescription,
            canonicalUrl,
          })
        ),
      ],
    ]
  },

  // Sitemap 自动生成
  sitemap: {
    hostname: DOCS_SITE_URL,
    transformItems(items) {
      return items.map((item) => ({
        ...item,
        changefreq: 'weekly',
        priority: item.url === '/' || item.url === '' ? 1.0 : 0.8,
      }))
    },
  },

  // 主题配置
  themeConfig: {
    logo: '/logo.png',
    siteTitle: '天机爻技术文档',

    // 导航栏
    nav: [
      { text: '首页', link: '/' },
      { text: '架构设计', link: '/architecture/' },
      { text: '技术栈', link: '/tech-stack/' },
      { text: '技术博客', link: '/blog/' },
      {
        text: '在线体验',
        items: [
          {
            text: '天机爻主站',
            link: 'https://tianjiyao.com/zh?utm_source=docs&utm_medium=nav&utm_campaign=header_cta',
          },
          {
            text: '八字排盘',
            link: 'https://tianjiyao.com/zh/bazi?utm_source=docs&utm_medium=nav&utm_campaign=header_cta',
          },
          {
            text: '六爻起卦',
            link: 'https://tianjiyao.com/zh/ai-divination?utm_source=docs&utm_medium=nav&utm_campaign=header_cta',
          },
          {
            text: '紫微斗数',
            link: 'https://tianjiyao.com/zh/ziwei?utm_source=docs&utm_medium=nav&utm_campaign=header_cta',
          },
          {
            text: '命理百科 Wiki',
            link: 'https://wiki.tianjiyao.com/?utm_source=docs&utm_medium=nav&utm_campaign=header_cta',
          },
          {
            text: 'GitHub 仓库',
            link: 'https://github.com/wych1987/tianjiyao-ai-fortune',
          },
        ],
      },
    ],

    // 侧边栏
    sidebar: {
      '/architecture/': [
        {
          text: '架构设计',
          items: [
            { text: '系统架构总览', link: '/architecture/' },
            { text: '前端架构设计', link: '/architecture/frontend' },
            { text: '后端架构设计', link: '/architecture/backend' },
            { text: 'AI 引擎设计', link: '/architecture/ai-engine' },
            { text: 'Prompt 边界与评测体系', link: '/architecture/prompt-safety-and-eval' },
            { text: '数据库与缓存设计', link: '/architecture/database' },
          ],
        },
      ],
      '/tech-stack/': [
        {
          text: '技术栈与工程专题',
          items: [
            { text: '全栈技术选型', link: '/tech-stack/' },
            { text: '排盘算法与真太阳时校准', link: '/tech-stack/metaphysics-algorithms' },
            { text: '多语言与 SEO/GEO 工程', link: '/tech-stack/seo-and-geo' },
          ],
        },
      ],
      '/blog/': [
        {
          text: '技术博客',
          items: [
            { text: '博客首页', link: '/blog/' },
            { text: 'AI 占卜技术实现', link: '/blog/ai-fortune-telling' },
            { text: '八字算法详解', link: '/blog/bazi-algorithm' },
            { text: '真太阳时与六爻装卦实战', link: '/blog/liuyao-and-solar-time' },
            { text: '三站联动 SEO 策略', link: '/blog/seo-strategy' },
          ],
        },
      ],
    },

    // 社交链接
    socialLinks: [
      { icon: 'github', link: 'https://github.com/wych1987/tianjiyao-ai-fortune' },
      { icon: 'twitter', link: 'https://x.com/tianjiyao_ai' },
    ],

    // 页脚
    footer: {
      message: '天机爻工程白皮书与公开技术文档 · 基于 MIT 许可发布文档内容',
      copyright: `Copyright © 2025-${new Date().getFullYear()} Tianjiyao Team · <a href="https://tianjiyao.com/zh?utm_source=docs&utm_medium=footer&utm_campaign=ecosystem" target="_blank">天机爻主站</a> · <a href="https://wiki.tianjiyao.com/?utm_source=docs&utm_medium=footer&utm_campaign=ecosystem" target="_blank">命理 Wiki</a>`,
    },

    // 编辑链接
    editLink: {
      pattern: 'https://github.com/wych1987/tianjiyao-ai-fortune/edit/main/docs/:path',
      text: '在 GitHub 上完善此页',
    },

    lastUpdatedText: '最后更新',

    docFooter: {
      prev: '上一页',
      next: '下一页',
    },

    outline: {
      level: [2, 3],
      label: '页面导航',
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档',
          },
          modal: {
            noResultsText: '无法找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
            },
          },
        },
      },
    },
  },
})
