import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { replaceIcons, svgIcon, paths as iconPaths } from '../src/site/icons.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const source = path.join(root, 'src/site')
const read = async name => JSON.parse(await fs.readFile(path.join(source, name), 'utf8'))
const manifest = await read('manifest.json')
const brand = await read('brand.json')
const palette = await read('palette.json')
const interfaces = await read('locales/interface.json')
const services = await read('services.json')
const serviceCard = await fs.readFile(path.join(source,'sections/shared/service-card.html'),'utf8')
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
// This site is published exclusively in Brazilian Portuguese.
const locales = [{prefix:'pt',locale:'pt-BR',index:0,name:'Português do Brasil'}]
// Phone and social links come from brand.json; an empty value never produces a dead link.
const phoneHref = brand.phone ? 'tel:' + (/^\+/.test(brand.phone.trim()) ? '' : '+55') + brand.phone.replace(/[^\d+]/g,'') : null
const whatsappBase = brand.social?.whatsapp || null
const whatsappLink = kind => whatsappBase ? whatsappBase.split('?')[0] + '?text=' + encodeURIComponent(brand.contactMessages?.[kind] || brand.contactMessages?.general || '') : null
if (whatsappBase) brand.social.whatsapp = whatsappLink('general')
const socialNetworks = [['twitter','Twitter','fa-twitter'],['facebook','Facebook','fa-facebook-f'],['instagram','Instagram','fa-instagram'],['linkedin','LinkedIn','fa-linkedin-in']]
const socialMarkup = className => socialNetworks.filter(([key]) => brand.social?.[key]).map(([key,label,icon]) => `<a class="${className}" href="${escape(brand.social[key])}" target="_blank" rel="noopener external" aria-label="${label}" title="${label}"><i class="fab ${icon}"></i></a>`).join('')
const headerSocials = () => `<nav class="header-socials" aria-label="Redes sociais">${[['instagram','Instagram','fa-instagram'],['linkedin','LinkedIn','fa-linkedin-in'],['facebook','Facebook','fa-facebook-f'],['whatsapp','WhatsApp','fa-whatsapp']].filter(([key]) => brand.social?.[key]).map(([key,label,icon]) => brand.social?.[key] ? `<a class="header-social header-social--${key}" href="${escape(brand.social[key])}" target="_blank" rel="noopener external" aria-label="${label}" title="${label}">${svgIcon(icon)}<span class="header-social-label" aria-hidden="true">${label}</span></a>` : `<span class="header-social header-social--${key}" role="img" aria-label="${label}" title="${label}">${svgIcon(icon)}<span class="header-social-label" aria-hidden="true">${label}</span></span>`).join('')}</nav>`
const route = (id, loc) => '/' + manifest.routes[id][loc.index]
const assets = path.join(root, 'public/assets/site')
await fs.mkdir(assets, {recursive:true})
for (const directory of ['css','js','lib','vendor','img']) {
  await fs.cp(path.join(root,'public/charitize',directory),path.join(assets,directory),{recursive:true})
}
// Asset paths are absolute so nested translated URLs work without a base element.
async function rewriteAssets(directory) {
  for (const item of await fs.readdir(directory,{withFileTypes:true})) {
    const file = path.join(directory,item.name)
    if (item.isDirectory()) await rewriteAssets(file)
    else if (/\.(css|js)$/.test(item.name)) {
      let text = await fs.readFile(file,'utf8')
      text = text.replaceAll('/charitize/','/assets/site/')
      if (item.name === 'main.js') text = replaceIcons(text.replace('console.log($videoSrc);','').replaceAll('navText : [', "navElement: 'button',\n        navText : ["))
      if (['bootstrap.min.css','style.css'].includes(item.name)) {
        // Template colours (hex and rgba tints) map onto the client palette.
        const colors = {'#ffac00':palette.cobalt,'#1a685b':palette.navy,'#fdf8ea':palette.ice,'#051311':palette.ink,'#797e88':palette.muted}
        const channels = hex => [1,3,5].map(i => parseInt(hex.slice(i,i+2),16)).join(',')
        const tints = Object.fromEntries(Object.entries(colors).map(([from,to]) => [channels(from),channels(to)]))
        text = text.replace(/#(?:ffac00|1a685b|fdf8ea|051311|797e88)\b/gi,match => colors[match.toLowerCase()])
        text = text.replace(/rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,/g,(all,r,g,b) => tints[`${r},${g},${b}`] ? `rgba(${tints[`${r},${g},${b}`]},` : all)
      }
      await fs.writeFile(file,text)
    }
  }
}
await rewriteAssets(assets)
await fs.writeFile(path.join(assets,'site.css'),`:root {${Object.entries(palette).map(([key,value])=>`--site-${key}:${value};`).join('')}}\n`+await fs.readFile(path.join(source,'styles.css'),'utf8'))
await fs.copyFile(path.join(source,'interactions.js'),path.join(assets,'interactions.js'))
if (['antigerm', 'psychology'].includes(brand.theme)) await fs.copyFile(path.join(source, `${brand.theme}-theme.css`), path.join(assets, `${brand.theme}-theme.css`))
if (['paulo','erika','mauriele','amanda','carol'].includes(brand.variant)) await fs.copyFile(path.join(source, `${brand.variant}-theme.css`), path.join(assets, `${brand.variant}-theme.css`))
if (brand.variant === 'paulo') await fs.copyFile(path.join(source, 'paulo-banners.css'), path.join(assets, 'paulo-banners.css'))
await fs.mkdir(path.join(root,'public/icons'),{recursive:true})
for (const name of Object.keys(iconPaths)) await fs.writeFile(path.join(root,'public/icons',name+'.svg'),svgIcon(name))

// Generated documents are rebuilt together so retired routes cannot remain public.
const generatedRoot = path.resolve(root, 'public/localized')
if (!generatedRoot.startsWith(root + path.sep)) throw new Error('Invalid generated output path')
await fs.rm(generatedRoot, {recursive:true, force:true})
let messageCount
for (const loc of locales) {
  const dictionary = await read(`locales/${loc.locale}.json`)
  const other = locales.find(value => value !== loc)
  const ui = interfaces[loc.locale]
  for (const [prefix,property,fallback] of [['012_345','phone',ui.phone],['info_domain','email',ui.email],['123_street','serviceArea',ui.area]]) {
    for (const key of Object.keys(dictionary).filter(key => key.startsWith(prefix))) dictionary[key] = brand[property] || fallback
  }
  const text = prefix => dictionary[Object.keys(dictionary).find(key => key.startsWith(prefix + '_'))]
  messageCount = Object.keys(dictionary).length
  const output = path.join(root,'public/localized',loc.prefix)
  const languages = () => ''
  function brandMarkup() {
    if (brand.logoIncludesName) return `<a href="${route('index',loc)}" class="site-brand site-brand--wordmark" aria-label="${escape(brand.name)}"><img src="${escape(brand.headerLogo || brand.logo)}" alt="${escape(brand.name)}" width="235" height="68"></a>`
    return `<a href="${route('index',loc)}" class="site-brand" aria-label="${escape(brand.name)}"><img src="${escape(brand.logo)}" alt="" width="54" height="54"><span class="display-5 text-primary m-0">${escape(brand.name)}</span></a>`
  }
  for (const [id, template] of Object.entries(manifest.pages)) {
    let html = await fs.readFile(path.join(source,template),'utf8')
    // Commented section includes stay in source but are not expanded into the preview.
    html = html.replace(/<!--[\s\S]*?-->/g, '')
    const sectionTokens = [...html.matchAll(/\{\{section:([^}]+)\}\}/g)]
    for (const token of sectionTokens) {
      const filename = token[1]
      let section = await fs.readFile(path.join(source,filename),'utf8')
      if (section.includes('{{serviceCards}}')) section = section.replace('{{serviceCards}}',services.map(service => serviceCard.replace(/\{\{service:([^}]+)\}\}/g,(_,key) => ['title','category'].includes(key) ? `{{t:${service[key]}}}` : escape(service[key]))).join('\n'))
      const kind = filename.split('/').at(-1).replace(/\.html$/,'').replace(/-(?:index|about|service|donation|event|feature|team|testimonial|contact|404)$/,'')
      // Stable hook for section-level styling, independent of the language.
      section = section.replace(/<div class="container-fluid/,`<div data-section="${kind}" class="container-fluid`)
      if (kind === 'topbar') {
        section = section.replace(/<a href="\/">\s*<h1[\s\S]*?<\/h1>\s*<\/a>/, brandMarkup()+`<div class="mobile-languages d-lg-none">${brand.theme === 'psychology' ? `<div class="header-tools">${headerSocials()}</div>` : languages(id)}</div>`)
        section = section.replace(/<h6([^>]*)class="([^"]*)"([^>]*)>/g,'<p$1class="h6 $2"$3>').replaceAll('</h6>','</p>')
        section = section.replace(/<span class="text-white">(\{\{t:(012_345|info_domain|123_street)[^}]+\}\})<\/span>/g,(_,token,kind) => `<a class="text-white" href="${kind === '012_345' && phoneHref ? phoneHref : route('contact',loc)}">${token}</a>`)
        section = `<header${brand.theme === 'psychology' && loc.prefix === 'pt' ? ` lang="${['erika','mauriele','amanda','carol'].includes(brand.variant) ? 'pt-BR' : 'pt-BR'}"` : ''}>${section}`
      } else if (kind === 'navbar') {
        section = section.replace(/<div class="d-none d-lg-flex ms-auto">[\s\S]*?<\/div>/,`<div class="navbar-end">${brand.theme === 'psychology' ? `<div class="d-none d-lg-block"><div class="header-tools">${headerSocials()}</div></div>` : `${socialMarkup('nav-social') ? `<div class="nav-socials d-none d-lg-flex">${socialMarkup('nav-social')}</div>` : ''}${languages(id)}`}</div>`)
        section = section.replace('<nav class="navbar ',`<nav aria-label="${escape(ui.nav)}" class="navbar `)
        section = section.replace(/<a class="navbar-brand[^>]*>[\s\S]*?<\/a>/,brandMarkup())
        section += `</header><main id="main-content" tabindex="-1"><h1 class="visually-hidden">${escape(ui.pageTitles[id])}</h1>`
      } else if (kind === 'footer') {
        section = section.replace(/<div class="d-flex pt-3">[\s\S]*?<\/div>/,socialMarkup('btn btn-square btn-primary me-2') ? `<div class="d-flex pt-3">${socialMarkup('btn btn-square btn-primary me-2')}</div>` : '')
        if (phoneHref) section = section.replace(/(<i class="fa fa-phone-alt me-3"><\/i>)(\{\{t:012_345[^}]+\}\})/,`<a class="footer-phone" href="${phoneHref}">$1$2</a>`)
        section = section.replace(/<div class="copyright pt-5">[\s\S]*?(?=\s*<\/div>\s*<\/div>\s*<!-- Footer End)/, `<div class="copyright pt-5"><div class="row align-items-center g-4"><div class="col-md-6">© ${new Date().getUTCFullYear()} ${escape(brand.name)}. ${escape(ui.rights)}${languages(id)}</div><div class="col-md-6 text-md-end"><span class="developer-credit">${escape(ui.developer)} <img src="${escape(brand.developerLogo)}" alt="" width="28" height="28"> <strong>${escape(brand.developerName)}</strong></span>${brand.creditRemovalLicensed ? '' : `<small class="d-block mt-2">${escape(ui.baseDesign)} <a href="https://htmlcodex.com" rel="external">HTML Codex</a></small>`}</div></div></div>`)
        section = `<footer>${section}</footer>`
      }
      if (kind === 'donation') section = section.replace('{{t:healthy_food_a806f}}','{{t:pure_water_17c85}}').replace('/images/servico-colchao.webp','/images/servico-estofados.webp').replace('/images/servico-tapetes.webp','/images/servico-colchao.webp').replace('/images/cadeira-caramelo.webp','/images/servico-protecao.webp')
      if (kind === 'carousel' && brand.theme === 'psychology' && loc.prefix === 'pt') section = section.replace('class="owl-carousel header-carousel', `lang="${['erika','mauriele','amanda','carol'].includes(brand.variant) ? 'pt-BR' : 'pt-BR'}" class="owl-carousel header-carousel`)
      if (!['topbar','navbar','footer','newsletter','video','video-modal','spinner'].includes(kind)) {
        section = section.replace(/<div((?:\s+data-section="[^"]*")?\s+class="container-fluid[^>]*?)>/,`<section aria-label="${escape(ui.sectionNames[kind] ?? ui.pageTitles[id])}"$1>`)
        const end = section.lastIndexOf('</div>')
        if (section.includes('<section ') && end !== -1) section = section.slice(0,end) + '</section>' + section.slice(end+6)
      }
      if (kind === 'footer') section = '</main>' + section
      else if (kind === 'newsletter') {
        // Footer closes the main landmark after this aside; it stays in document flow.
      }
      html = html.replace(token[0],section)
    }
    html = html.replace(/\{\{t:([^}]+)\}\}/g,(_,key) => {
      if (!(key in dictionary)) throw new Error(`Missing ${loc.locale}: ${key}`)
      // **phrase** in a translation marks key information inside body text.
      return escape(dictionary[key]).replace(/\*\*(.+?)\*\*/g,'<strong class="text-highlight">$1</strong>')
    })
    // Quote calls to action ("Pedir orçamento" and its translations) get their own class for the bracket finish.
    const quoteLabels = new Set([dictionary.donate_now_5a8f8, dictionary.let_s_work_together_54317, ui.quote].filter(Boolean).map(label => escape(label).trim()))
    html = html.replace(/<(a|button)\b([^>]*?)class="([^"]*\bbtn\b[^"]*)"([^>]*)>([\s\S]*?)<\/\1>/g,(all,tag,before,cls,after,inner) => quoteLabels.has(inner.replace(/<[^>]+>/g,'').trim()) && !/\bcta-quote\b/.test(cls) ? `<${tag}${before}class="${cls} cta-quote"${after}>${inner}</${tag}>` : all)
    html = html.replace(/<html lang="[^"]*">/,`<html lang="${loc.locale}">`)
    html = html.replace(/<title>[\s\S]*?<\/title>/,`<title>${escape(ui.pageTitles[id])} | ${escape(brand.name)}</title>`)
    html = html.replace('href="/nitiva.svg" rel="icon"',`href="${escape(brand.favicon || brand.logo)}" rel="icon"`)
    html = html.replace(/<meta content="" name="(?:description|keywords)">/g,'')
    const canonical = brand.canonicalOrigin ? brand.canonicalOrigin.replace(/\/$/,'') : ''
    const description = ui.pageDescriptions[id] || ui.description
    const title = `${ui.pageTitles[id]} | ${brand.name}`
    const imagePath = '/images/carol/retrato-claro.webp'
    if (!html.includes('</main>')) html = html.replace('<script ', '</main><script ')
    const seo = `<meta name="description" content="${escape(description)}"><meta name="author" content="${escape(brand.name)}"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="${escape(brand.name)}"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(title)}"><meta name="twitter:description" content="${escape(description)}">${canonical ? `<link rel="canonical" href="${canonical}${route(id,loc)}"><meta property="og:url" content="${canonical}${route(id,loc)}"><meta property="og:image" content="${canonical}${imagePath}"><meta property="og:image:alt" content="Carol Durando, psicóloga e sexóloga"><meta name="twitter:image" content="${canonical}${imagePath}">` : ''}<link rel="stylesheet" href="/assets/site/site.css">`
    html = html.replace('</head>',seo+(['antigerm', 'psychology'].includes(brand.theme) ? `<link rel="stylesheet" href="/assets/site/${brand.theme}-theme.css">` : '')+(['paulo','erika','mauriele','amanda','carol'].includes(brand.variant) ? `<link rel="stylesheet" href="/assets/site/${brand.variant}-theme.css">` : '')+'</head>')
    html = html.replace('<body>',`<body><a class="skip-link" href="#main-content">${escape(ui.skip)}</a>`)
    html = html.replaceAll('/charitize/','/assets/site/')
    html = html.replaceAll('/images/cliente-preparacao-provisorio.webp','/images/servico-estofados.webp').replaceAll('/images/cliente-tapetes-provisorio.webp','/images/servico-tapetes.webp').replaceAll('/images/cliente-sofas-provisorio.webp','/images/sofa-azul.webp')
    html = html.replace(/href="\/(?:([a-z0-9-]+)\.html)?"/g,(all,key) => manifest.routes[key ?? 'index'] ? `href="${route(key ?? 'index',loc)}"` : all)
    html = html.replace(/href="mailto:info@domain.com"/g, `href="${brand.email ? 'mailto:' + escape(brand.email) : route('contact',loc)}"`)
    html = html.replace(/\{\{contact:(appointment|general|lecture)\}\}/g, (_,kind) => escape(whatsappLink(kind) || route('contact',loc)))
    // Replace inactive social/demo links with useful page links; preserve dropdown toggles.
    html = html.replace(/<a([^>]*?)href="(?:|#)"([^>]*)>([\s\S]*?)<\/a>/g,(all,before,after,label) => {
      if ((before+after).includes('dropdown-toggle') || (before+after).includes('back-to-top')) return all
      let target = 'contact'
      if (label.includes(text('about_us'))) target = 'about'
      else if (label.includes(text('our_services'))) target = 'service'
      else if (label.includes(text('read_more'))) target = 'service-detail'
      else if (label.includes(text('home'))) target = 'index'
      return `<a${before}href="${route(target,loc)}"${after}>${label}</a>`
    })
    // A contact button requests a conversation; it never implies a confirmed booking.
    if (whatsappBase) html = html.replace(/<a\b([^>]*?)href="([^"]+)"([^>]*)>([\s\S]*?)<\/a>/g,(all,before,url,after,inner) => {
      const attrs = before + after
      if (!/class="[^"]*\bbtn\b/.test(attrs) || url !== route('contact',loc)) return all
      const content = inner.replace(/<i\b[^>]*><\/i>/g,'').trim()
      return `<a${before}href="${escape(whatsappLink('general'))}"${after} target="_blank" rel="noopener noreferrer">${svgIcon('fa-whatsapp')}${content}</a>`
    })
    // Active states come from page identity, never from the source language.
    html = html.replace(/<a([^>]*href="([^"]+)"[^>]*)>/g,(all,attributes,url) => url === route(id,loc) && /nav-link|dropdown-item/.test(attributes) && !attributes.includes('data-nav-shortcut') ? `<a${attributes.replace(/class="([^"]+)"/,'class="$1 active"')} aria-current="page">` : all)
    html = html.replace(/<iframe\b[^>]*>[\s\S]*?<\/iframe>/g,frame => frame.includes('id="video"') ? frame.replace('<iframe ',`<iframe title="${escape(ui.sectionVideo)}" `) : `<div class="contact-location bg-light p-5 h-100"><img src="${escape(brand.logo)}" alt="" width="80" height="80"><h2 class="h3 mt-4">${escape(ui.contact)}</h2><p>${escape(ui.intro)}</p></div>`)
    html = html.replace(/<script src="\/assets\/site\/mailer\/[^>]+><\/script>/g,'')
    html = html.replace(/<script src="\/assets\/site\/js\/main.js"><\/script>/,`<script src="/assets/site/js/main.js"></script><script src="/assets/site/interactions.js" defer></script>`)
    // Exactly one primary heading; all remaining section titles keep their appearance.
    html = html.replace(/<h1([^>]*)>([\s\S]*?)<\/h1>/g,(_,attributes,text) => {
      const tag = attributes.includes('visually-hidden') ? 'h1' : 'h2'
      return `<${tag}${attributes}>${text}</${tag}>`
    })
    html = html.replace(/<h4 class="d-lg-none m-0">([\s\S]*?)<\/h4>/g,'<p class="h4 d-lg-none m-0">$1</p>')
    html = html.replace(/<h4 class="text-light mb-4">([\s\S]*?)<\/h4>/g,'<h2 class="h4 text-light mb-4">$1</h2>')
    html = html.replace(/<h6 class="text-light">([\s\S]*?)<\/h6>/g,'<p class="h6 text-light">$1</p>')
    html = html.replace(/<h5([^>]*)>([\s\S]*?)<\/h5>/g,(_,attributes,text) => `<h3${attributes.includes('class="') ? attributes.replace('class="','class="h5 ') : ' class="h5"'+attributes}>${text}</h3>`)
    html = html.replace(/<h2([^>]*data-toggle="counter-up"[^>]*)>([^<]+)<\/h2>/g,'<p aria-label="$2"$1>$2</p>')
    html = html.replace(/<img\b([^>]*)>/g,(all,attributes) => {
      if (!attributes.includes('/images/')) return all
      if (attributes.includes('/images/essencia/')) return `<img${attributes} decoding="async" loading="eager">`
      if (attributes.includes('/images/paulo/')) return `<img${attributes} decoding="async"${attributes.includes('banner-consultorio') ? ' fetchpriority="high"' : ' loading="lazy"'}>`
      if (attributes.includes('/images/carol/') || attributes.includes('/images/amanda/') || attributes.includes('/images/giovanna/') || attributes.includes('/images/erika/') || attributes.includes('/images/mauriele/')) return `<img${attributes} decoding="async"${(attributes.includes('retrato-claro') || attributes.includes('retrato-sorrindo') || attributes.includes('retrato-frontal') || attributes.includes('retrato-vermelho') || attributes.includes('retrato-azul')) ? ' fetchpriority="high"' : ' loading="lazy"'}>`
      const alt = attributes.includes('sofa') ? ui.photoSofa : attributes.includes('tapete') ? ui.photoRug : attributes.includes('colchao') ? ui.photoMattress : attributes.includes('cadeira') ? ui.photoChair : ui.photoWork
      return `<img${attributes.replace(/alt="[^"]*"/,`alt="${escape(alt)}"`)} decoding="async"${attributes.includes('rosa-sul-hero') ? ' fetchpriority="high"' : ' loading="lazy"'}>`
    })
    html = html.replace(/<i\b(?![^>]*aria-hidden)([^>]*)>/g,'<i aria-hidden="true"$1>')
    html = replaceIcons(html)
    html = html.replace(/(<button[^>]*class="btn-play"[^>]*>)\s*<span><\/span>/g,`$1${svgIcon('play')}`)
    html = html.replace(/<button([^>]*class="btn-play"[^>]*)>/g,`<button$1 aria-label="${escape(ui.sectionVideo)}">`)
    html = html.replace('<span class="navbar-toggler-icon"></span>',svgIcon('menu'))
    html = html.replace(/<link href="\/assets\/site\/vendor\/(?:7882796a97507271|6bbe7eed60c25ae5)\.css" rel="stylesheet">/g,'')
    html = html.replace(/<button([^>]*class="navbar-toggler[^>]*)>/,`<button$1 aria-label="${escape(dictionary.menu_57f5f)}" aria-controls="navbarCollapse" aria-expanded="false">`)
    html = html.replace(/<a href="#" class="btn btn-lg btn-primary btn-lg-square back-to-top">/,`<a href="#" aria-label="${escape(ui.back)}" class="btn btn-lg btn-primary btn-lg-square back-to-top">`)
    html = html.replace(/<form id="contactForm"[\s\S]*?<\/form>/, renderForm(ui))
    if (id === '404') html = html.replace('</head>','<meta name="robots" content="noindex,follow"></head>')
    html = html.replace(/<!--[^]*?-->/g,'')
    html = html.replace('</head>','<noscript><style>#spinner{display:none!important}.wow{visibility:visible!important}.owl-carousel{display:block!important}.header-carousel>div:not(:first-child){display:none}</style></noscript></head>')
    html = html.replace(/<link rel="preconnect"[^>]*>/g,'')
    // Typography: Bricolage Grotesque for headings, Geist for body text.
    html = html.replace('</head>','<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Geist:wght@300..700&display=swap"></head>')
    html = html.replace('</body>',`<script type="application/json" id="site-messages">${JSON.stringify(ui).replaceAll('<','\\u003c')}</script></body>`)
    html = html.replaceAll('Nítiva',escape(brand.name))
    if (/\{\{|Charitize|Website Template|Lorem ipsum|info@domain|\+012|Street,.*USA/.test(html)) throw new Error(`Unresolved/demo content in ${loc.locale}/${id}`)
    const relative = manifest.routes[id][loc.index]
    const filename = relative ? relative + '.html' : 'index.html'
    const destination = path.join(output,filename)
    await fs.mkdir(path.dirname(destination),{recursive:true})
    if (id === 'index') {
      html = html.replace('data-section="carousel"', 'id="inicio" data-section="carousel"');
      html = html.replaceAll('href="/sobre-nos"', 'href="#sobre-carol"').replaceAll('href="/servicos"', 'href="#atuacao"').replaceAll('href="/contato"', 'href="#contato"').replaceAll('href="/"', 'href="#inicio"');
    }
    await fs.writeFile(destination,html)
  }
}

function renderForm(ui) {
  const fields = [['name',ui.name,'text','name'],['email',ui.mail,'email','email'],['mobile',ui.phoneLabel,'tel','tel'],['location',ui.location,'text','postal-code'],['subject',ui.service,'text','off']]
  return `<form id="contactForm" novalidate aria-describedby="form-notice"><div class="row g-3">${fields.map(([id,label,type,autocomplete]) => `<div class="col-sm-6"><label class="form-label" for="${id}">${escape(label)}${id === 'mobile' ? '' : ' <span aria-hidden="true">*</span>'}</label><input class="form-control" id="${id}" name="${id}" type="${type}" autocomplete="${autocomplete}" maxlength="160"${id === 'mobile' ? '' : ' required'} aria-describedby="${id}-error"><span class="field-error" id="${id}-error" aria-live="polite"></span></div>`).join('')}<div class="col-12"><label class="form-label" for="message">${escape(ui.message)}</label><textarea class="form-control" id="message" name="message" rows="5" maxlength="2000"></textarea></div><div class="col-12"><label class="d-flex align-items-start gap-2"><input type="checkbox" id="consent" name="consent" required aria-describedby="consent-error"><span>${escape(ui.consent)}</span></label><span id="consent-error" class="field-error" aria-live="polite"></span><p class="small mt-3" id="form-notice">${escape(ui.formNotice)}</p><button class="btn btn-primary py-3 w-100" type="submit">${escape(ui.submit)}</button></div></div><div id="request-status" role="status" aria-live="polite" class="mt-4"></div><div id="request-result" hidden><pre class="request-summary bg-light p-3 mt-3" tabindex="0"></pre><button type="button" class="btn btn-secondary copy-request">${escape(ui.copy)}</button></div></form>`
}
// A sitemap needs the client's real production origin; never invent a domain.
if (brand.canonicalOrigin) {
  const origin = brand.canonicalOrigin.replace(/\/$/,'')
  const urls = Object.keys(manifest.pages).filter(id => id !== '404').flatMap(id => locales.map(loc => `<url><loc>${escape(origin+route(id,loc))}</loc></url>`))
  await fs.writeFile(path.join(root,'public/sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`)
}
console.log(`Generated ${Object.keys(manifest.pages).length * locales.length} localized pages; ${messageCount} messages per locale.`)

await fs.writeFile(path.join(root,'public/robots.txt'), `User-agent: *\nAllow: /\n${brand.canonicalOrigin ? 'Sitemap: ' + brand.canonicalOrigin.replace(/\/$/,'') + '/sitemap.xml\n' : ''}`)
