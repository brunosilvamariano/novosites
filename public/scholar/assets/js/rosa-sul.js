const search = document.querySelector('#search');
const filters = [...document.querySelectorAll('.event_filter a')];

search.addEventListener('submit', (event) => {
  event.preventDefault();
  const term = document.querySelector('#searchText').value.trim().toLocaleLowerCase('pt-BR');
  const filter = term && filters.find((link) => link.textContent.toLocaleLowerCase('pt-BR').includes(term));
  (filter || filters[0]).click();
  document.querySelector('#courses').scrollIntoView({ behavior: 'smooth' });
});
