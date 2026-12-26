import { $ } from 'bun'
import { defineConfig, type RenderPlan } from 'simple-markdown-builder'

const LEADING_EMOJI = /(<h[12][^>]*>)(\p{Extended_Pictographic}[^\s\w<]*)\s*/gu

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Pages with `toc: true` in their front matter get a list of their sections
// above the first one.
const addContents = (html: string, plan: RenderPlan) => {
  if (plan.meta.toc !== 'true') return html
  const links = plan.headings
    .filter((heading) => heading.level === 2)
    .map(({ id, text }) => `<li><a href="#${id}">${escapeHtml(text)}</a></li>`)
  return html.replace(
    '<h2 ',
    () =>
      `<nav class="toc" aria-label="On this page"><p>On this page</p><ul>${links.join(' ')}</ul></nav>\n<h2 `,
  )
}

export default defineConfig({
  baseUrl: 'https://ropelabs.org',
  templatePath: 'scripts/template.html',
  homepageTemplatePath: 'scripts/homepage-template.html',
  robots: true,
  lastmod: 'git',
  defaultMeta: {
    title: 'RopeLabs',
    description:
      'A small group of Shibari enthusiasts, providing lessons & info.',
    sidebarTitle: 'RopeLabs',
    sidebarSummary:
      'A small, queer-friendly group of rope enthusiasts, building a friendly and respectful environment for exploring rope safely and openly.',
    backLinkHref: '/',
    backLinkLabel: 'Back to RopeLabs',
    ogImage: '/img/icon-512.png',
  },
  // Applied by the builder to every rendered external link (any host not
  // ending in ropelabs.org). `utm_campaign` is the free slot: the builder
  // skips any URL that already contains `utm_campaign=`, so an individual
  // link can be hand-tagged per page. shop.tsurineko.org reads these three
  // keys first-party into `Order` via its `CapturesAcquisition` concern.
  utmParams: {
    utm_campaign: 'ropelabs',
    utm_medium: 'website',
    utm_source: 'ropelabs',
  },
  markdownOptions: {
    html: true,
    linkify: true,
    typographer: true,
  },
  onPageRendered: (html, plan) =>
    addContents(html, plan).replace(
      LEADING_EMOJI,
      '$1<span class="mark" aria-hidden="true">$2</span>',
    ),
  // Here rather than in a package.json script because the Pages workflow calls
  // `smb build` directly.
  onPagesWritten: async (_plans, outputDir) => {
    await $`bunx tailwindcss -i scripts/site.css -o ${outputDir}/css/site.css --minify`.quiet()
  },
})
