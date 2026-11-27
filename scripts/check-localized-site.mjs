import fs from 'node:fs/promises'
import path from 'node:path'

const manifest = JSON.parse(await fs.readFile('src/site/manifest.json','utf8'))
const languages = [['pt','pt-BR']]
const catalogs = await Promise.all(languages.map(async ([,locale]) => JSON.parse(await fs.readFile(`src/site/locales/${locale}.json`,'utf8'))))
const keys = catalogs.map(catalog => Object.keys(catalog).sort().join(','))
if (keys.some(value => value !== keys[0])) throw new Error('The translation catalogs have different keys.')
const interfaces = JSON.parse(await fs.readFile('src/site/locales/interface.json','utf8'))
const interfaceKeys = languages.map(([,locale]) => { if (!interfaces[locale]) throw new Error(`Missing interface strings: ${locale}`); return JSON.stringify(Object.keys(interfaces[locale]).sort()) })
if (interfaceKeys.some(value => value !== interfaceKeys[0])) throw new Error('The interface catalogs have different keys.')
for (const slugs of Object.values(manifest.routes)) if (slugs.length !== languages.length) throw new Error('Every route needs one slug per language.')
for (const catalog of catalogs) if (Object.values(catalog).some(value => !String(value).trim())) throw new Error('Empty translation.')
const routes = new Set(Object.values(manifest.routes).flatMap(slugs => languages.map(([prefix],index) => '/' + slugs[index])))
let checked = 0
for (const [id,slugs] of Object.entries(manifest.routes)) {
  for (const [index,[prefix,locale]] of languages.entries()) {
    const other = languages.filter((_,position) => position !== index)
    const html = await fs.readFile(`public/localized/${prefix}/${slugs[index] || 'index'}.html`,'utf8')
    const assert = (condition,message) => { if (!condition) throw new Error(`${locale}/${id}: ${message}`) }
    assert(html.includes(`<html lang="${locale}">`),'Incorrect language.')
    assert((html.match(/<h1\b/g) || []).length === 1,'Expected exactly one main heading.')
    assert((html.match(/<main\b/g) || []).length === 1 && (html.match(/<\/main>/g) || []).length === 1,'Expected one main landmark.')
    assert(/<header\b[^>]*>/.test(html) && (id === 'index' || html.includes('<footer>')),'Missing header/footer landmarks.')
    assert(!/\{\{|Charitize|HTML Codex|Website Template|Lorem ipsum|Street,.*USA|\+012|info@domain/.test(html),'Unresolved content or unwanted demo branding.')
    if (id !== 'index') assert(html.includes('/brand/vertice-studio.svg') && html.includes('Vértice Studio'),'Missing developer identity.')
    assert(!/<i\b/.test(html) && !/7882796a97507271\.css|6bbe7eed60c25ae5\.css/.test(html),'Legacy icon font remains.')
    assert(!/hreflang=|og:locale:alternate|language-switch|\/flags\//.test(html),'Foreign-language navigation remains.')
    if (id === 'service') {
      assert((html.match(/class="donation-item service-reference-card/g) || []).length === 6,'A service card was removed.')
      assert(html.includes('aria-valuenow="85"') && html.includes('aria-valuenow="95"') && html.includes('aria-valuenow="75"'),'Reference progress bars missing.')
    }
    if (id === 'index') {
      const sections = [...html.matchAll(/<section\b[^>]*data-section="([^"]+)"/g)].map(match => match[1]);
      assert(JSON.stringify(sections) === JSON.stringify(['carousel','intro-strip','about']), 'Presentation should show only hero and About sections.');
    }
    for (const [,href] of html.matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g)) {
      const url = new URL(href.replaceAll('&amp;', '&'))
      assert(url.pathname === '/554791146689', 'Incorrect WhatsApp recipient.')
      assert(Boolean(url.searchParams.get('text')?.trim()), 'Missing WhatsApp introduction.')
    }
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1])
    assert(new Set(ids).size === ids.length,'Duplicate element IDs.')
    assert(html.includes('content="pt_BR"'), 'Incorrect Open Graph locale.')
    assert((html.match(/name="description"/g) || []).length === 1, 'Expected one meta description.')
    const head = html.slice(0,html.indexOf('</head>'))
    assert(!/Nítiva|rosa-sul|higienização|upholstery|pt-PT|en-US|es-ES/i.test(head), 'Outdated metadata remains.')
    assert(head.includes('name="twitter:title"') && head.includes('og:site_name'), 'Missing sharing metadata.')
    for (const match of html.matchAll(/\b(?:href|src)="([^"#]+)"/g)) {
      const url = match[1]
      if (!url.startsWith('/')) continue
      if (routes.has(url)) continue
      assert(await fs.stat(path.join('public',url)).then(stat => stat.isFile()).catch(() => false),`Broken local reference: ${url}`)
    }
    for (const [otherPrefix,otherLocale] of other) {
      const otherIndex = languages.findIndex(([value]) => value === otherPrefix)
      const otherRoute = `/${otherPrefix}${slugs[otherIndex] ? '/' + slugs[otherIndex] : ''}`
      assert(html.includes(`href="${otherRoute}" lang="${otherLocale}"`),'Language switch does not preserve the current page.')
    }
    checked++
  }
}
console.log(`Validated ${checked} localized pages: pt-BR, metadata, landmarks, unique IDs, branding, and local assets.`)
