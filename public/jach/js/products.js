const search = document.querySelector('[data-product-search]');
if (search) {
  const cards = [...document.querySelectorAll('[data-product-card]')];
  const empty = document.querySelector('[data-product-empty]');
  search.addEventListener('input', () => {
    const query = search.value.trim().normalize('NFKC').toLocaleLowerCase();
    let count = 0;
    for (const card of cards) {
      card.hidden = !card.dataset.searchText.normalize('NFKC').toLocaleLowerCase().includes(query);
      if (!card.hidden) count++;
    }
    if (empty) empty.hidden = count !== 0;
  });
}
