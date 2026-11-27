const fs = require('node:fs');
const base = 'src/site/';
const copy = {
  'pt-PT': ['Um espaço para se olhar com mais gentileza.', 'Nem sempre é fácil lidar com a autocobrança e com tudo o que sente. Na psicoterapia, podemos compreender os seus padrões e construir uma relação mais acolhedora consigo.', 'Cuidar de si também pode ser um recomeço.', 'Sou Giovanna Bini, psicóloga. Acompanho adolescentes e adultos, com uma escuta cuidadosa e um trabalho personalizado, orientado pela Terapia Cognitivo-Comportamental e pela Terapia do Esquema.', 'Falar com a Giovanna', 'Conhecer o atendimento', 'Início', 'Sobre mim', 'Psicoterapia', 'Atendimento presencial', 'Atendimento online', 'Contacto', 'Vamos conversar?', 'Pedir informações', 'Para quem', 'Adolescentes e adultos', 'Presencial e online', 'Joinville · SC e por videochamada'],
  'en-US': ['A space to treat yourself with more kindness.', 'Self-criticism and difficult feelings can be hard to navigate. In therapy, we can explore your patterns and work toward a kinder relationship with yourself.', 'Caring for yourself can be a new beginning.', 'I’m Giovanna Bini, a psychologist. I work with teens and adults through a thoughtful, personalized approach informed by Cognitive Behavioral Therapy and Schema Therapy.', 'Talk to Giovanna', 'Explore therapy options', 'Home', 'About me', 'Psychotherapy', 'In-person therapy', 'Online therapy', 'Contact', 'Let’s talk', 'Request information', 'Who I work with', 'Teens and adults', 'In person and online', 'Joinville, Brazil · and by video call'],
  'es-ES': ['Un espacio para mirarte con más amabilidad.', 'No siempre es fácil gestionar la autoexigencia y lo que sientes. En psicoterapia, podemos comprender tus patrones y construir una relación más amable contigo.', 'Cuidarte también puede ser un nuevo comienzo.', 'Soy Giovanna Bini, psicóloga. Acompaño a adolescentes y adultos con una escucha atenta y un trabajo personalizado, basado en la Terapia Cognitivo-Conductual y la Terapia de Esquemas.', 'Hablar con Giovanna', 'Conocer la atención', 'Inicio', 'Sobre mí', 'Psicoterapia', 'Atención presencial', 'Atención online', 'Contacto', '¿Hablamos?', 'Solicitar información', 'A quién acompaño', 'Adolescentes y adultos', 'Presencial y online', 'Joinville · Brasil y por videollamada']
};
const keys = ['hero_title','hero_intro','hero_second_title','hero_second_intro','hero_primary','hero_secondary','nav_home','nav_about','nav_therapy','nav_in_person','nav_online','nav_contact','header_contact_label','header_contact_value','header_audience_label','header_audience_value','header_location_label','header_location_value'];
for (const [locale, values] of Object.entries(copy)) {
  const file = `${base}locales/${locale}.json`;
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  keys.forEach((key, i) => data[`psychology_${key}`] = values[i]);
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
}
const read = p => fs.readFileSync(base+p,'utf8');
const write = (p,s) => fs.writeFileSync(base+p,s);
const token = key => `{{t:psychology_${key}}}`;
let hero = read('sections/index/carousel.html');
const replacements = {together_for_a_better_tomorrow_d0b1a:'hero_title',we_believe_in_creating_opportunities_and_empowering_com_d9b61:'hero_intro',together_we_can_end_hunger_bd2e5:'hero_second_title',no_one_should_go_to_bed_hungry_your_support_helps_us_br_06cfc:'hero_second_intro',donate_now_5a8f8:'hero_primary',join_us_now_efd2b:'hero_secondary'};
for (const [old,key] of Object.entries(replacements)) hero=hero.replaceAll(`{{t:${old}}}`,token(key));
hero=hero.replaceAll('href="#servicos"','href="/contact.html"').replaceAll('text-uppercase ','');
write('sections/index/carousel.html',hero);
let nav=read('sections/shared/navbar.html');
const start=nav.indexOf('<div class="navbar-nav me-auto">');
const end=nav.indexOf('<div class="d-none d-lg-flex ms-auto">',start);
nav=nav.slice(0,start)+`<div class="navbar-nav me-auto">
  <a href="/" class="nav-item nav-link">${token('nav_home')}</a>
  <a href="/about.html" class="nav-item nav-link">${token('nav_about')}</a>
  <div class="nav-item dropdown">
    <a href="#" class="nav-link dropdown-toggle" data-bs-toggle="dropdown">${token('nav_therapy')}</a>
    <div class="dropdown-menu bg-light m-0">
      <a href="/contact.html" class="dropdown-item">${token('nav_in_person')}</a>
      <a href="/contact.html" class="dropdown-item">${token('nav_online')}</a>
    </div>
  </div>
  <a href="/contact.html" class="nav-item nav-link">${token('nav_contact')}</a>
</div>\n`+nav.slice(end);
write('sections/shared/navbar.html',nav);
let top=read('sections/shared/topbar.html');
for(const [old,key] of Object.entries({call_us_84207:'header_contact_label','012_345_6789_ccb6c':'header_contact_value',mail_us_bb572:'header_audience_label',info_domain_com_079b4:'header_audience_value',address_d70f9:'header_location_label','123_street_ny_usa_81a66':'header_location_value'})) top=top.replaceAll(`{{t:${old}}}`,token(key));
top=top.replace('<span class="text-white">'+token('header_contact_value')+'</span>','<a class="text-white" href="/contact.html">'+token('header_contact_value')+'</a>');
write('sections/shared/topbar.html',top);
