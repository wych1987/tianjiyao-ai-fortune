import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vitepress'

const DOCS_SITE_URL = 'https://docs.tianjiyao.com'
const MAIN_SITE_URL = 'https://tianjiyao.com'

const SITE_DESCRIPTION_ZH =
  '天机爻官方技术文档与工程白皮书，公开 AI 命理平台（tianjiyao.com）的系统架构、排盘算法、真太阳时校准、Prompt 安全边界与三站 SEO/GEO 工程实践。'
const SITE_DESCRIPTION_EN =
  'Official public engineering docs for Tianjiyao (tianjiyao.com) — deterministic BaZi/I Ching/Ziwei charting, True Solar Time, LLM safety guardrails, and multilingual SEO/GEO.'

const BILINGUAL_ROUTE_PAIRS = {
  'index.md': 'en/index.md',
  'architecture/index.md': 'en/architecture/index.md',
  'architecture/prompt-safety-and-eval.md': 'en/architecture/prompt-safety-and-eval.md',
  'tech-stack/metaphysics-algorithms.md': 'en/tech-stack/metaphysics-algorithms.md',
  'blog/index.md': 'en/blog/index.md',
  'blog/liuyao-and-solar-time.md': 'en/blog/liuyao-and-solar-time.md',
}

const REVERSE_BILINGUAL_PAIRS = Object.fromEntries(
  Object.entries(BILINGUAL_ROUTE_PAIRS).map(([zhPath, enPath]) => [enPath, zhPath])
)

function buildCanonicalUrl(relativePath) {
  if (!relativePath || relativePath === 'index.md') {
    return `${DOCS_SITE_URL}/`
  }

  if (relativePath.endsWith('/index.md')) {
    return `${DOCS_SITE_URL}/${relativePath.replace(/\/index\.md$/, '')}/`
  }

  return `${DOCS_SITE_URL}/${relativePath.replace(/\.md$/, '')}`
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function extractBlogFeedItems(srcDir) {
  const dirs = [
    { dir: path.join(srcDir, 'blog'), prefix: 'blog' },
    { dir: path.join(srcDir, 'en', 'blog'), prefix: 'en/blog' },
  ]
  const items = []

  for (const { dir, prefix } of dirs) {
    if (!fs.existsSync(dir)) continue
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith('.md') || file === 'index.md') continue
      const fullPath = path.join(dir, file)
      const content = fs.readFileSync(fullPath, 'utf-8')
      const descMatch = content.match(/^description:\s*(.+)$/m)
      const titleMatch = content.match(/^#\s+(.+)$/m)
      const dateMatch = content.match(/\*\*发布时间：\*\*\s*(\d{4}-\d{2}-\d{2})/)
      const stats = fs.statSync(fullPath)

      const slug = file.replace(/\.md$/, '')
      const link = `${DOCS_SITE_URL}/${prefix}/${slug}`
      const title = titleMatch ? titleMatch[1].trim() : slug
      const description = descMatch ? descMatch[1].trim() : title
      const pubDate = dateMatch
        ? new Date(`${dateMatch[1]}T00:00:00Z`).toUTCString()
        : stats.mtime.toUTCString()

      items.push({ title, link, description, pubDate, sortTime: new Date(pubDate).getTime() })
    }
  }

  return items.sort((a, b) => b.sortTime - a.sortTime)
}

function buildPageSchema({ relativePath, title, description, canonicalUrl, isEn }) {
  const isBlogArticle =
    (relativePath.startsWith('blog/') || relativePath.startsWith('en/blog/')) &&
    !relativePath.endsWith('/index.md')

  const schema = {
    '@context': 'https://schema.org',
    '@type': isBlogArticle ? 'TechArticle' : 'WebPage',
    name: title,
    description,
    url: canonicalUrl,
    inLanguage: isEn ? 'en-US' : 'zh-CN',
    isPartOf: {
      '@type': 'WebSite',
      name: isEn ? 'Tianjiyao Engineering Docs' : '天机爻技术文档',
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
  base: '/',
  cleanUrls: true,
  srcExclude: ['**/README.md', '**/README.en.md'],
  lastUpdated: true,
  ignoreDeadLinks: false,

  head: [
    ['link', { rel: 'icon', href: '/favicon.svg' }],
    [
      'link',
      {
        rel: 'alternate',
        type: 'application/rss+xml',
        title: '天机爻技术博客 RSS',
        href: `${DOCS_SITE_URL}/feed.xml`,
      },
    ],
    ['meta', { name: 'theme-color', content: '#d98a4e' }],
    ['meta', { name: 'author', content: 'Tianjiyao Team' }],
    ['meta', { property: 'og:site_name', content: '天机爻技术文档 · Tianjiyao Docs' }],
    ['meta', { property: 'og:image', content: `${DOCS_SITE_URL}/og-image.png` }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    [
      'meta',
      {
        name: 'keywords',
        content:
          '天机爻,Tianjiyao,AI命理,AI占卜,八字排盘算法,真太阳时算法,六爻装卦,紫微斗数,AI看手相,Prompt安全边界,LLM评测,SEO GEO,Next.js',
      },
    ],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:site', content: '@tianjiyao_ai' }],
    ['meta', { name: 'twitter:image', content: `${DOCS_SITE_URL}/og-image.png` }],
    [
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: '天机爻技术文档',
        alternateName: 'Tianjiyao Engineering Docs',
        description: SITE_DESCRIPTION_ZH,
        url: DOCS_SITE_URL,
        inLanguage: ['zh-CN', 'en-US'],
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

  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      title: '天机爻技术文档',
      description: SITE_DESCRIPTION_ZH,
      themeConfig: {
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
                { text: '真太阳时与六爻装卦实战', link: '/blog/liuyao-and-solar-time' },
                { text: '紫微斗数安星与四化建模', link: '/blog/ziwei-algorithm' },
                { text: 'AI 手相多模态与合盘匹配', link: '/blog/palmistry-and-hepan' },
                { text: 'AI 占卜技术实现', link: '/blog/ai-fortune-telling' },
                { text: '八字算法详解', link: '/blog/bazi-algorithm' },
                { text: '三站联动 SEO 策略', link: '/blog/seo-strategy' },
              ],
            },
          ],
        },
        footer: {
          message: '天机爻工程白皮书与公开技术文档 · 基于 MIT 许可发布文档内容',
          copyright: `Copyright © 2025-${new Date().getFullYear()} Tianjiyao Team · <a href="https://tianjiyao.com/zh?utm_source=docs&utm_medium=footer&utm_campaign=ecosystem" target="_blank">天机爻主站</a> · <a href="https://wiki.tianjiyao.com/?utm_source=docs&utm_medium=footer&utm_campaign=ecosystem" target="_blank">命理 Wiki</a> · <a href="https://docs.tianjiyao.com/feed.xml" target="_blank">RSS</a>`,
        },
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
      },
    },

    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: 'Tianjiyao Engineering Docs',
      description: SITE_DESCRIPTION_EN,
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Architecture', link: '/en/architecture/' },
          { text: 'Algorithms', link: '/en/tech-stack/metaphysics-algorithms' },
          { text: 'Blog', link: '/en/blog/' },
          {
            text: 'Live App',
            items: [
              {
                text: 'Tianjiyao Portal (EN)',
                link: 'https://tianjiyao.com/en?utm_source=docs&utm_medium=nav_en&utm_campaign=header_cta',
              },
              {
                text: 'BaZi Charting',
                link: 'https://tianjiyao.com/en/bazi?utm_source=docs&utm_medium=nav_en&utm_campaign=header_cta',
              },
              {
                text: 'I Ching Divination',
                link: 'https://tianjiyao.com/en/ai-divination?utm_source=docs&utm_medium=nav_en&utm_campaign=header_cta',
              },
              {
                text: 'Ziwei Doushu',
                link: 'https://tianjiyao.com/en/ziwei?utm_source=docs&utm_medium=nav_en&utm_campaign=header_cta',
              },
              {
                text: 'Tarot Readings',
                link: 'https://tianjiyao.com/en/tarot?utm_source=docs&utm_medium=nav_en&utm_campaign=header_cta',
              },
              {
                text: 'Metaphysics Wiki',
                link: 'https://wiki.tianjiyao.com/?utm_source=docs&utm_medium=nav_en&utm_campaign=header_cta',
              },
              {
                text: 'GitHub Repo',
                link: 'https://github.com/wych1987/tianjiyao-ai-fortune',
              },
            ],
          },
        ],
        sidebar: {
          '/en/architecture/': [
            {
              text: 'Architecture & AI Safety',
              items: [
                { text: 'System Overview', link: '/en/architecture/' },
                { text: 'Prompt Boundaries & Guardrails', link: '/en/architecture/prompt-safety-and-eval' },
              ],
            },
          ],
          '/en/tech-stack/': [
            {
              text: 'Core Engineering',
              items: [
                { text: 'Charting & True Solar Time', link: '/en/tech-stack/metaphysics-algorithms' },
              ],
            },
          ],
          '/en/blog/': [
            {
              text: 'Engineering Blog',
              items: [
                { text: 'All Articles', link: '/en/blog/' },
                { text: 'True Solar Time & LiuYao', link: '/en/blog/liuyao-and-solar-time' },
                { text: 'Ziwei & Palmistry Pipeline', link: '/en/blog/ziwei-and-palmistry' },
              ],
            },
          ],
        },
        footer: {
          message: 'Public Engineering Docs for Tianjiyao (tianjiyao.com) · Docs licensed under MIT',
          copyright: `Copyright © 2025-${new Date().getFullYear()} Tianjiyao Team · <a href="https://tianjiyao.com/en?utm_source=docs&utm_medium=footer_en&utm_campaign=ecosystem" target="_blank">Live App</a> · <a href="https://docs.tianjiyao.com/feed.xml" target="_blank">RSS</a>`,
        },
        editLink: {
          pattern: 'https://github.com/wych1987/tianjiyao-ai-fortune/edit/main/docs/:path',
          text: 'Edit this page on GitHub',
        },
        lastUpdatedText: 'Last updated',
        docFooter: {
          prev: 'Previous',
          next: 'Next',
        },
        outline: {
          level: [2, 3],
          label: 'On this page',
        },
      },
    },
  },

  transformHead({ pageData, title, description }) {
    const isEn = pageData.relativePath.startsWith('en/')
    const canonicalUrl = buildCanonicalUrl(pageData.relativePath)
    const pageDescription =
      pageData.frontmatter?.description || pageData.description || description
    const isBlogArticle =
      (pageData.relativePath.startsWith('blog/') ||
        pageData.relativePath.startsWith('en/blog/')) &&
      !pageData.relativePath.endsWith('/index.md')

    const tags = [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:locale', content: isEn ? 'en_US' : 'zh_CN' }],
      ['meta', { property: 'og:type', content: isBlogArticle ? 'article' : 'website' }],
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
            isEn,
          })
        ),
      ],
    ]

    if (!isEn && BILINGUAL_ROUTE_PAIRS[pageData.relativePath]) {
      const enUrl = buildCanonicalUrl(BILINGUAL_ROUTE_PAIRS[pageData.relativePath])
      tags.push(['link', { rel: 'alternate', hreflang: 'zh-CN', href: canonicalUrl }])
      tags.push(['link', { rel: 'alternate', hreflang: 'en', href: enUrl }])
      tags.push(['link', { rel: 'alternate', hreflang: 'x-default', href: canonicalUrl }])
    } else if (isEn && REVERSE_BILINGUAL_PAIRS[pageData.relativePath]) {
      const zhUrl = buildCanonicalUrl(REVERSE_BILINGUAL_PAIRS[pageData.relativePath])
      tags.push(['link', { rel: 'alternate', hreflang: 'zh-CN', href: zhUrl }])
      tags.push(['link', { rel: 'alternate', hreflang: 'en', href: canonicalUrl }])
      tags.push(['link', { rel: 'alternate', hreflang: 'x-default', href: zhUrl }])
    }

    return tags
  },

  sitemap: {
    hostname: DOCS_SITE_URL,
    transformItems(items) {
      return items.map((item) => ({
        ...item,
        changefreq: 'weekly',
        priority: item.url === '/' || item.url === '' || item.url === '/en/' ? 1.0 : 0.8,
      }))
    },
  },

  async buildEnd(siteConfig) {
    const feedItems = extractBlogFeedItems(siteConfig.srcDir)
    const itemsXml = feedItems
      .map(
        (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid>${escapeXml(item.link)}</guid>
      <description>${escapeXml(item.description)}</description>
      <pubDate>${escapeXml(item.pubDate)}</pubDate>
    </item>`
      )
      .join('\n')

    const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>天机爻技术博客 · Tianjiyao Engineering Blog</title>
    <link>${DOCS_SITE_URL}/blog/</link>
    <description>${escapeXml(SITE_DESCRIPTION_ZH)}</description>
    <language>zh-CN</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${DOCS_SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`
    fs.writeFileSync(path.join(siteConfig.outDir, 'feed.xml'), rssXml, 'utf-8')
  },

  themeConfig: {
    logo: '/logo.png',
    siteTitle: '天机爻技术文档',
    socialLinks: [
      { icon: 'github', link: 'https://github.com/wych1987/tianjiyao-ai-fortune' },
      { icon: 'twitter', link: 'https://x.com/tianjiyao_ai' },
    ],
    search: {
      provider: 'local',
    },
  },
})
