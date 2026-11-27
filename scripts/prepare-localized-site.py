"""One-time migration of the existing design to maintainable localized sections."""
from pathlib import Path
from html.parser import HTMLParser
from html import escape
import re, json, hashlib

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'src' / 'site'
SOURCE.mkdir(parents=True, exist_ok=True)
translations = {}
rows = '''
Home|Início|Home
About|Sobre nós|About
About Us|Sobre a Nítiva|About Nítiva
Address|Zona de atendimento|Service area
Call Us|Ligue-nos|Call us
Mail Us|Escreva-nos|Email us
Contact|Contacto|Contact
Contact Us|Fale connosco|Contact us
Service|Serviços|Services
Services|Serviços|Services
Service Details|Limpeza de estofos|Upholstery cleaning
Donation|Tratamentos|Treatments
Donations|Tratamentos|Treatments
Donation Details|Proteção dos tecidos|Fabric protection
Event|Intervenções|Cleaning visits
Events|Intervenções|Cleaning visits
Event Details|Preparar a intervenção|Preparing for your visit
Pages|Saiba mais|Explore
Feature|Porquê a Nítiva|Why Nítiva
Our Team|Como trabalhamos|How we work
Testimonial|Cuidados úteis|Care tips
404 Page|Página não encontrada|Page not found
Page Not Found|Página não encontrada|Page not found
Go Back To Home|Voltar ao início|Back to home
Menu|Menu|Menu
Charitize|Nítiva|Nítiva
Charitize - Charity Organization Website Template|Limpeza e higienização de estofos — Nítiva|Upholstery cleaning and care — Nítiva
Your Site Name|Nítiva|Nítiva
Designed By|Design de base por|Base design by
, All Right Reserved.|. Todos os direitos reservados.|. All rights reserved.
Our Office|Fale com a Nítiva|Contact Nítiva
Quick Links|Ligações úteis|Quick links
Business Hours|Atendimento|Customer service
Gallery|Galeria|Gallery
Monday - Friday|Segunda a sexta-feira|Monday–Friday
Saturday|Sábado|Saturday
Sunday|Domingo|Sunday
Closed|Mediante marcação|By appointment
09:00 am - 07:00 pm|Horário a confirmar no contacto|Please contact us for availability
09:00 am - 12:00 pm|Mediante marcação|By appointment
10:00 AM - 18:00 PM|Horário acordado consigo|Scheduled with you
Jan 01 - Jan 10|Data mediante marcação|By appointment
123 Street, NY, USA|Localidade a confirmar no pedido|Location confirmed with your request
123 Street, New York, USA|Localidade a confirmar no pedido|Location confirmed with your request
Location|Localidade|Location
Our Services|Os nossos serviços|Our services
Our Mission|O nosso compromisso|Our commitment
Our Door Are Always Open to More People Who Want to Support Each Others!|Cuidamos dos tecidos que fazem parte do seu dia a dia.|We care for the fabrics you use every day.
Join Hands, Change the World|Mais cuidado para a sua casa|A fresh start for your home
Together for a Better Tomorrow|Limpeza e cuidado para os seus estofos|Fresh, clean upholstery for your home
Together, We Can End Hunger|Renove o conforto da sua casa|Bring comfort back to your home
Together, we can build a world where everyone has the chance to thrive.|Cada tecido merece um cuidado adequado.|Every fabric deserves the right care.
Donate Now|Pedir orçamento|Request a quote
Join Us Now|Fale connosco|Contact us
Read More|Saber mais|Learn more
What We Do for Those in Need.|Cuidados para cada tipo de tecido|Care for every kind of fabric
Pure Water|Limpeza de sofás|Sofa cleaning
Health Care|Limpeza de colchões|Mattress cleaning
Social Care|Limpeza de poltronas|Armchair cleaning
Healthy Food|Limpeza de tapetes|Rug cleaning
Primary Education|Proteção de estofos|Upholstery protection
Residence Facilities|Limpeza de cadeiras|Dining chair cleaning
Food|Estofos|Upholstery
Health|Colchões|Mattresses
Education|Proteção|Protection
Water Treatment|Limpeza de colchões|Mattress cleaning
Education Support|Proteção dos tecidos|Fabric protection
Why Us!|Porquê a Nítiva|Why Nítiva
Few Reasons Why People Choosing Us!|Um serviço pensado para a sua casa|Thoughtful care for your home
Justo magna erat amet|Avaliação do tecido antes da limpeza|Fabric assessment before cleaning
Aliqu diam amet diam et eos|Método adequado a cada peça|The right method for each item
Clita erat ipsum et lorem et sit|Orientações claras sobre a secagem|Clear drying instructions
Our Donation Causes Around the World|Soluções para os seus tecidos|Solutions for your fabrics
Be a Part of a Global Movement|Prepare a sua próxima limpeza|Plan your next cleaning visit
Education Program|Limpeza de sofás e poltronas|Sofa and armchair cleaning
Awareness Program|Limpeza de tapetes|Rug cleaning
Health Care Program|Limpeza de colchões|Mattress cleaning
Let's Donate to Needy People for Better Lives|Peça uma avaliação da sua peça|Tell us what needs cleaning
Meet Our Dedicated Team Members|Do primeiro contacto aos cuidados finais|From your first message to aftercare
Boris Johnson|Avaliação|Assessment
Donald Pakura|Limpeza|Cleaning
Alexander Bell|Cuidados finais|Aftercare
Founder & CEO|Compreender a sua peça|Understanding your item
Project Manager|Aplicar o método adequado|Applying the right method
Volunteer|Orientar a secagem e a utilização|Drying and care guidance
CEO, Founder|Cuidados com os tecidos|Fabric care
What People Say About Our Activities.|Conselhos para cuidar dos seus tecidos|Tips to care for your fabrics
Team Members|Tipos de peças|Types of items
Award Winning|Canais de contacto|Contact channels
Total Projects|Idiomas disponíveis|Available languages
Client's Review|Objetivo: cuidar da sua casa|Goal: care for your home
500|4|4
70|3|3
3000|2|2
7000|1|1
Raised|Avaliação|Assessment
Goal|Orçamento|Quote
$8000|Personalizada|Tailored to you
$10000|Sob consulta|On request
85%|Sofás|Sofas
95%|Colchões|Mattresses
75%|Proteção|Protection
Subscribe the Newsletter|Tem uma peça que precisa de cuidado?|Have an item that needs care?
Don't worry, we won't spam you with emails.|Conte-nos o que pretende limpar e a sua localidade.|Tell us what needs cleaning and where you are located.
Your Name|O seu nome|Your name
Your Email|O seu e-mail|Your email
Enter Your Email|O seu e-mail|Your email
Mobile|Telemóvel|Phone number
Subject|Serviço pretendido|Service requested
Message|Mensagem|Message
Leave a message here|Descreva a peça e o que pretende limpar|Describe the item and what needs cleaning
Send Message|Preparar pedido|Prepare request
Search...|Pesquisar serviços…|Search services…
Frequently Asked Questions|Perguntas frequentes|Frequently asked questions
What services does your charity provide to support the community?|Que peças podem ser limpas?|What items can be cleaned?
How do you ensure that donations are used effectively?|Como é definido o orçamento?|How is the quote calculated?
Who is eligible to receive participate in your programs?|O que devo preparar antes da limpeza?|How should I prepare for cleaning?
Interested with this service?|Pretende limpar os seus estofos?|Need your upholstery cleaned?
Interested with this donation?|Pretende proteger os seus tecidos?|Want to protect your fabrics?
Interested with this event?|Vamos combinar a sua intervenção?|Ready to arrange your visit?
Let's work together|Pedir orçamento|Request a quote
Let's join now|Fale connosco|Contact us
Latest Donations|Outros tratamentos|More treatments
Latest Events|Outras intervenções|More cleaning visits
Terms & Condition|Informações do serviço|Service information
Support|Apoio ao cliente|Customer support
Scroll Down|Ver mais|Explore
Youtube Video|Apresentação do serviço|Service overview
Close|Fechar|Close
Basic radio toggle button group|Escolha o tipo de peça|Choose an item type
If You Have Any Query, Please Contact Us|Diga-nos como podemos ajudar|Tell us how we can help
Please enter your name|Indique o seu nome.|Please enter your name.
Please enter your email|Indique o seu e-mail.|Please enter your email.
Please enter your mobile number|Indique o seu número de telemóvel.|Please enter your phone number.
Not a valid mobile number|Indique um número de telefone válido.|Please enter a valid phone number.
Please enter a subject|Indique o serviço pretendido.|Please enter the service you need.
Please enter your message|Escreva a sua mensagem.|Please enter your message.
breadcrumb animated slideInDown|Percurso de navegação|Breadcrumb
'''
for line in rows.strip().splitlines():
    source, pt, en = line.split('|')
    translations[source] = [pt, en]

paragraphs = [
 ('We believe in creating opportunities', 'Limpeza de sofás, colchões, tapetes e cadeiras, com avaliação do tecido e orientações para cuidar de cada peça. Peça um orçamento e indique a sua localidade.', 'Sofa, mattress, rug, and chair cleaning with fabric assessment and care guidance for every item. Request a quote and tell us your location.'),
 ('Every hand extended', 'O conforto da sua casa começa nos detalhes. Avaliamos o estado e o tipo de tecido para definir o tratamento adequado, sem prometer resultados antes de conhecer a peça.', 'Comfort starts with the details. We assess the condition and fabric type to recommend a suitable treatment, without promising results before reviewing the item.'),
 ('Our mission is', 'Cuidar dos seus estofos com atenção ao tecido, ao estado da peça e às suas necessidades.', 'Care for your upholstery with attention to the fabric, its condition, and your needs.'),
 ('No one should go to bed hungry.', 'Manchas, odores e sujidade merecem uma avaliação cuidada. Fale connosco para perceber qual a solução adequada à sua peça.', 'Stains, odors, and everyday dirt deserve a careful assessment. Contact us to find the right approach for your item.'),
 ('We spread kindness', 'Cada tecido exige um cuidado específico.', 'Every fabric needs specific care.'),
 ('We can change', 'Ajude a conservar as suas peças.', 'Help preserve the items you love.'),
 ('Through your donations', 'Indique o tipo de peça, a sua localidade e o estado do tecido. Estes dados ajudam-nos a preparar uma avaliação adequada ao que precisa.', 'Tell us the item type, your location, and the condition of the fabric. These details help us prepare an assessment tailored to your needs.'),
 ('We work to bring', 'Conheça os serviços e escolha o cuidado adequado para a sua casa.', 'Explore our services and find the right care for your home.'),
 ('We’re creating programs', 'O tratamento é definido de acordo com o material, o estado da peça e as instruções do fabricante. Confirme connosco a adequação do serviço.', 'Treatment depends on the material, the condition of the item, and the manufacturer’s instructions. Contact us to confirm whether the service is suitable.'),
 ('We�re creating programs', 'O tratamento é definido de acordo com o material, o estado da peça e as instruções do fabricante. Confirme connosco a adequação do serviço.', 'Treatment depends on the material, the condition of the item, and the manufacturer’s instructions. Contact us to confirm whether the service is suitable.'),
 ('Education is the foundation', 'Aspire regularmente os tecidos e consulte as instruções do fabricante. Evite aplicar produtos sem testar a compatibilidade numa zona pouco visível.', 'Vacuum fabrics regularly and check the manufacturer’s instructions. Avoid applying products without testing compatibility in an inconspicuous area.'),
 ('Love and compassion', 'Depois da limpeza, aguarde pela secagem completa antes de utilizar a peça. O tempo varia com o tecido, a ventilação e as condições do espaço.', 'After cleaning, allow the item to dry completely before use. Drying time depends on the fabric, ventilation, and room conditions.'),
 ('Lorem ipsum', 'Antes de iniciar o serviço, é importante identificar o tecido, observar as zonas com manchas e conhecer os cuidados recomendados pelo fabricante. O orçamento depende do tipo e dimensão da peça, do seu estado e da localidade. A remoção de todas as manchas não pode ser garantida sem avaliação. No final, receberá orientações sobre a secagem e os cuidados de utilização.', 'Before cleaning begins, it is important to identify the fabric, check stained areas, and review the manufacturer’s care instructions. Pricing depends on the type and size of the item, its condition, and your location. Complete stain removal cannot be guaranteed without an assessment. After cleaning, you will receive drying and care instructions.'),
 ('Integer sit amet', 'Partilhe uma descrição da peça e indique a sua localidade. Sempre que possível, envie fotografias através do canal de contacto acordado. Assim podemos avaliar o serviço pretendido e explicar os próximos passos antes de marcar a intervenção.', 'Describe your item and tell us your location. When possible, share photos through the agreed contact channel. This helps us assess the service you need and explain the next steps before scheduling a visit.'),
 ('Eirmod sed tempor', 'Podemos avaliar sofás, poltronas, colchões, tapetes e cadeiras estofadas. O orçamento e o método dependem do tecido, das dimensões e do estado da peça. Antes da intervenção, desimpeça o acesso e informe-nos de manchas, tratamentos anteriores ou cuidados especiais indicados pelo fabricante.', 'We can assess sofas, armchairs, mattresses, rugs, and upholstered chairs. Pricing and cleaning methods depend on the fabric, size, and condition. Before the visit, clear access to the item and tell us about stains, previous treatments, or special care instructions from the manufacturer.'),
 ('We�re sorry', 'A página que procura não está disponível. Pode voltar ao início ou consultar os nossos serviços.', 'The page you are looking for is unavailable. You can return home or explore our services.'),
 ("We’re sorry", 'A página que procura não está disponível. Pode voltar ao início ou consultar os nossos serviços.', 'The page you are looking for is unavailable. You can return home or explore our services.'),
]

catalogs = {'pt-PT': {}, 'en-US': {}}
keys = {}
def message(text):
    value = ' '.join(text.split())
    if not value: return text
    if value in ['HTML Codex','404','©']: return text
    if value == '�': return '©'
    pair = translations.get(value)
    if pair is None:
        pair = next(([pt,en] for start,pt,en in paragraphs if value.startswith(start)),None)
    if pair is None and value.startswith('$'):
        pair = ['Peça', 'Item']
    if pair is None and value in ['+012 345 6789','+012 345 67890','info@domain.com']:
        pair = ['Pedir contacto', 'Request contact']
    if pair is None:
        raise ValueError('Missing translation: ' + repr(value))
    key = keys.get(value)
    if key is None:
        slug = re.sub('[^a-z0-9]+','_',value.lower()).strip('_')[:55] or 'text'
        key = slug + '_' + hashlib.sha1(value.encode()).hexdigest()[:5]
        keys[value] = key
        catalogs['pt-PT'][key], catalogs['en-US'][key] = pair
    return '{{t:' + key + '}}'

VOID = {'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}
class Localize(HTMLParser):
    def __init__(self): super().__init__(convert_charrefs=True); self.result=[]; self.skip=0
    def handle_starttag(self,tag,attrs):
        if tag in ['script','style']: self.skip+=1
        values=[]
        for key,value in attrs:
            if value is None: values.append(key); continue
            if key in ['placeholder','title','aria-label'] or key.startswith('data-validation-'):
                value=message(value)
            values.append(key+'="'+escape(value,quote=True)+'"')
        self.result.append('<'+tag+(' '+' '.join(values) if values else '')+'>')
    def handle_startendtag(self,tag,attrs): self.handle_starttag(tag,attrs)
    def handle_endtag(self,tag):
        if tag in ['script','style']: self.skip-=1
        if tag not in VOID: self.result.append('</'+tag+'>')
    def handle_data(self,data):
        self.result.append(data if self.skip else message(data))
    def handle_comment(self,data): self.result.append('<!--'+data+'-->')
    def handle_decl(self,decl): self.result.append('<!'+decl+'>')

routes = {
 'index': ['', ''], 'about':['sobre-nos','about'],
 'service':['servicos','services'], 'service-detail':['servicos/limpeza-de-estofos','services/upholstery-cleaning'],
 'donation':['tratamentos','treatments'], 'donation-detail':['tratamentos/protecao-de-tecidos','treatments/fabric-protection'],
 'event':['intervencoes','cleaning-visits'], 'event-detail':['intervencoes/preparacao','cleaning-visits/preparation'],
 'feature':['porque-nos','why-us'], 'team':['como-trabalhamos','how-we-work'],
 'testimonial':['cuidados','care-tips'], 'contact':['contacto','contact'], '404':['404','404'],
}
manifest={'pages':{},'routes':routes}
for path in (ROOT/'public'/'charitize').glob('*.html'):
    original=path.read_text(encoding='utf-8')
    original=re.sub(r'\n\s*\n','\n',original)
    parser=Localize(); parser.feed(original)
    localized=''.join(parser.result)
    localized=re.sub(r'<!-- Navbar Start -->.*?<!-- Navbar End -->', lambda m: m.group(0).replace(' active"','"'), localized, flags=re.S)
    # Store sections separately; identical shared sections are deduplicated.
    parts=[]; cursor=0
    pattern=r'<!--\s*([\w ]+) Start\s*-->.*?<!--\s*\1 End\s*-->'
    for match in re.finditer(pattern,localized,re.S):
        parts.append(localized[cursor:match.start()])
        name=re.sub('[^a-z0-9]+','-',match.group(1).lower()).strip('-')
        content=match.group(0)
        digest=hashlib.sha1(content.encode()).hexdigest()[:8]
        section=Path('sections')/(name+'-'+digest+'.html')
        (SOURCE/section).parent.mkdir(parents=True,exist_ok=True)
        (SOURCE/section).write_text(content,encoding='utf-8')
        parts.append('{{section:'+section.as_posix()+'}}')
        cursor=match.end()
    parts.append(localized[cursor:])
    page=Path('pages')/path.name
    (SOURCE/page).parent.mkdir(parents=True,exist_ok=True)
    (SOURCE/page).write_text(''.join(parts),encoding='utf-8')
    manifest['pages'][path.stem]=page.as_posix()
(SOURCE/'manifest.json').write_text(json.dumps(manifest,indent=2,ensure_ascii=False),encoding='utf-8')
(SOURCE/'locales').mkdir(exist_ok=True)
for locale,catalog in catalogs.items():
    (SOURCE/'locales'/f'{locale}.json').write_text(json.dumps(catalog,indent=2,ensure_ascii=False),encoding='utf-8')
print('Prepared',len(manifest['pages']),'pages,',len(keys),'messages per language.')
