const search = document.querySelector('#search');
const filters = [...document.querySelectorAll('.event_filter a')];

document.querySelector('.main-nav .logo').addEventListener('click', (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
});

search.addEventListener('submit', (event) => {
  event.preventDefault();
  const term = document.querySelector('#searchText').value.trim().toLocaleLowerCase('pt-BR');
  const filter = term && filters.find((link) => link.textContent.toLocaleLowerCase('pt-BR').includes(term));
  (filter || filters[0]).click();
  document.querySelector('#courses').scrollIntoView({ behavior: 'smooth' });
});

const contact = document.querySelector('#contact-form');
contact.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(contact);
  const message = [
    'Olá! Gostaria de pedir um orçamento.',
    '',
    `Nome: ${fields.get('name').trim()}`,
    `Endereço: ${fields.get('address').trim()}`,
    `Serviço: ${fields.get('service')}`,
  ].join('\n');
  const preview = document.querySelector('#quote-preview');
  preview.hidden = false;
  preview.textContent = message;
});
