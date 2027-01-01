import { $ } from 'bun'
import {
  defineConfig,
  slugifyAnchor,
  type RenderPlan,
} from 'simple-markdown-builder'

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
      `<nav class="rows" aria-label="On this page"><p>On this page</p><ul>${links.join(' ')}</ul></nav>\n<h2 `,
  )
}

// `<div class="places">` holds a heading per country and one bullet per place,
// `[Name](url), City - description`. Groups the places by city and adds links to
// each country, plus links to each city where a country has a lot of places.
const PLACES = /(<div class="places">)(.*?)(<\/div>)/s
const COUNTRY = /<h3 id="([^"]+)"[^>]*>(.*?)<\/h3>\s*<ul>(.*?)<\/ul>/gs
const PLACE = /^(<a .*?<\/a>.*?), (.*?) - (.*)$/s
const MANY_PLACES = 8

const linkList = (className: string, label: string, items: string[]) =>
  `<nav class="${className}" aria-label="${label}"><ul>${items.map((item) => `<li>${item}</li>`).join(' ')}</ul></nav>`

const groupPlaces = (html: string) =>
  html.replace(PLACES, (_, open: string, body: string, close: string) => {
    const countries: string[] = []
    const sections = body.replace(
      COUNTRY,
      (section, id: string, country: string, list: string) => {
        const places = [...list.matchAll(/<li>(.*?)<\/li>/gs)]
        const cities = new Map<string, string[]>()
        for (const [, place] of places) {
          const match = place.match(PLACE)
          if (!match) {
            throw new Error(
              `${country}: write a place as "[Name](url), City - description", not "${place}"`,
            )
          }
          const [, name, location, description] = match
          for (const city of location.split(' and ')) {
            const entry = `<li>${name}<p>${description}</p></li>`
            cities.set(city, [...(cities.get(city) ?? []), entry])
          }
        }
        const groups = [...cities]
          .sort(([a], [b]) => a.localeCompare(b, 'en'))
          .map(([city, entries]) => ({
            id: `${id}-${slugifyAnchor(city)}`,
            // "Greve (near Copenhagen)": the part in brackets is set smaller.
            label: city.replace(/\(.*\)$/, '<small>$&</small>'),
            entries,
          }))
        countries.push(
          `<a href="#${id}">${country}</a> <small>${places.length}</small>`,
        )
        return [
          section.slice(0, section.indexOf('<ul>')),
          places.length > MANY_PLACES
            ? linkList(
                'cities',
                `Cities in ${country}`,
                groups.map((city) => `<a href="#${city.id}">${city.label}</a>`),
              )
            : '',
          ...groups.map(
            (city) =>
              `<section class="city"><h4 id="${city.id}">${city.label}</h4><ul>${city.entries.join('')}</ul></section>`,
          ),
        ].join('\n')
      },
    )
    return `${open}<p>Rope spaces by country</p>${linkList('countries', 'Countries', countries)}${sections}${close}`
  })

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
    addContents(groupPlaces(html), plan).replace(
      LEADING_EMOJI,
      '$1<span class="mark" aria-hidden="true">$2</span>',
    ),
  // Here rather than in a package.json script because the Pages workflow calls
  // `smb build` directly.
  onPagesWritten: async (plans, outputDir) => {
    const stylesheet = `${outputDir}/css/site.css`
    await $`bunx tailwindcss -i scripts/site.css -o ${stylesheet} --minify`.quiet()
    // GitHub Pages lets browsers keep files for ten minutes, so without this a
    // returning visitor gets a new page with the old styles.
    const version = Bun.hash(await Bun.file(stylesheet).text()).toString(36)
    await Promise.all(
      plans.map(async ({ outputPath }) => {
        const html = await Bun.file(outputPath).text()
        await Bun.write(
          outputPath,
          html.replace('/css/site.css', `/css/site.css?v=${version}`),
        )
      }),
    )
  },
})
