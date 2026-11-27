"""Import the requested public HTML Codex demo, retaining its attribution."""
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.parse import urljoin, urlparse
import re, json, hashlib, subprocess, base64

BASE = 'https://demo.htmlcodex.com/3641/Charitize/'
ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public' / 'charitize'
OUT.mkdir(parents=True, exist_ok=True)
seen = {}
pages = []
photos = {
 'carousel-1.jpg': 'rosa-sul-hero.webp', 'carousel-2.jpg': 'sofa-azul.webp',
 'about.jpg': 'cliente-preparacao-provisorio.webp', 'feature.jpg': 'servico-estofados.webp',
 'donation.jpg': 'servico-protecao.webp', 'testimonial.jpg': 'tapete-cinza.webp',
}
gallery = ['cliente-sofas-provisorio.webp','servico-colchao.webp','servico-tapetes.webp',
           'cadeira-caramelo.webp','cliente-preparacao-provisorio.webp','cliente-tapetes-provisorio.webp']
def fetch(url):
    command = "$r=Invoke-WebRequest -Uri '" + url.replace("'", "''") + "'; [Convert]::ToBase64String($r.RawContentStream.ToArray())"
    result = subprocess.run(['pwsh','-NoProfile','-Command',command],capture_output=True,text=True,check=True)
    return base64.b64decode(result.stdout.strip())

def asset(url):
    if url in seen: return seen[url]
    if url.endswith('favicon.ico'): return '/nitiva.svg'
    parsed = urlparse(url)
    if url.startswith(BASE):
        rel = parsed.path.split('/Charitize/',1)[1]
    else:
        ext = Path(parsed.path).suffix or ('.css' if 'fonts.googleapis' in url else '.bin')
        rel = 'vendor/' + hashlib.sha256(url.encode()).hexdigest()[:16] + ext
    dest = OUT / rel
    local = '/charitize/' + rel
    seen[url] = local
    if re.search(r'\.(jpg|jpeg|png|webp|gif)$', parsed.path, re.I) and Path(parsed.path).name not in ['bg.jpg', 'bg-footer.jpg', 'owl.video.play.png']:
        name = Path(parsed.path).name
        photo = photos.get(name, gallery[sum(name.encode()) % len(gallery)])
        seen[url] = '/images/' + photo
        return seen[url]
    try:
        data = fetch(url)
        if rel.endswith('.css'):
            css = data.decode('utf-8')
            def sub(m):
                ref = m.group(1).strip(' "\'')
                if ref.startswith(('data:', '#')): return m.group(0)
                return 'url("' + asset(urljoin(url, ref)) + '")'
            css = re.sub(r'url\(([^)]+)\)', sub, css)
            data = css.encode()
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(data)
        if rel == 'css/style.css':
            with dest.open('a', encoding='utf-8') as css:
                css.write('\n.carousel-img > img, .about-img > img { aspect-ratio: 1; object-fit: cover; }\n.donation-item img { aspect-ratio: 10 / 7; object-fit: cover; }\n.event-item > img { aspect-ratio: 2; object-fit: cover; }\n.team-item img { aspect-ratio: 11 / 13; object-fit: cover; }\n.testimonial-carousel img { aspect-ratio: 1; object-fit: cover; }\n.footer .row.g-2 img { aspect-ratio: 4 / 3; object-fit: cover; }\n')
    except Exception as e:
        print('FAILED', url, str(e), flush=True)
        raise
    return local

queue = ['index.html']
while queue:
    name = queue.pop(0)
    if name in pages: continue
    html = fetch(urljoin(BASE,name)).decode('utf-8')
    for link in re.findall(r'href=["\']([^"\']+\.html)["\']', html):
        if not urlparse(link).scheme and '/' not in link and link not in pages and link not in queue:
            queue.append(link)
    # Remove hosting-only Cloudflare code and demo keyboard/embedding restrictions.
    html = re.sub(r'<script\b[^>]*>.*?</script>', lambda m: m.group(0) if re.search(r'\bsrc=["\'](?!/cdn-cgi|https://static.cloudflareinsights)',m.group(0)) else '', html, flags=re.S|re.I)
    html = re.sub(r'\s+type=["\'][^"\']*-text/javascript["\']', '', html)
    def refs(m):
        attr, quote, ref = m.groups()
        if not ref or ref.startswith(('data:', '#','mailto:','tel:')): return m.group(0)
        if any(host in ref for host in ['youtube.com','google.com/maps']): return m.group(0)
        if ref.endswith('.html') and not urlparse(ref).scheme:
            return attr + '=' + quote + ('/' if ref == 'index.html' else '/' + ref) + quote
        if ref.startswith('/cdn-cgi/l/email-protection'): return attr+'='+quote+'mailto:info@domain.com'+quote
        if attr == 'src' or re.search(r'\.(css|ico)(\?|$)',ref) or 'fonts.googleapis.com/css' in ref:
            return attr+'='+quote+asset(urljoin(BASE,ref))+quote
        return m.group(0)
    html = re.sub(r'\b(src|href)=(["\'])(.*?)\2', refs, html)
    def backgrounds(m):
        ref=m.group(1).strip(' "\'')
        return 'url(' + asset(urljoin(BASE,ref)) + ')'
    html = re.sub(r'url\(([^)]+)\)',backgrounds,html)
    html = re.sub(r'<a[^>]*class="__cf_email__"[^>]*>.*?</a>', 'info@domain.com', html)
    (OUT/name).write_text(html,encoding='utf-8')
    pages.append(name)
    print('PAGE',name,flush=True)
(OUT/'import-manifest.json').write_text(json.dumps({'source':BASE,'pages':pages,'assets':seen},indent=2),encoding='utf-8')
print('Imported',len(pages),'pages and',len(seen),'assets',flush=True)
