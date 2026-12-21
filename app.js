const filters = [...document.querySelectorAll('[data-filter]')];
if (filters.length) {
  const work = document.querySelector('#work');
  const cards = [...document.querySelectorAll('[data-category]')];
  const mobileCards = cards.filter(card => card.dataset.category.split('|').includes('Mobile'));
  const mobileOrder = mobileCards.filter(card => !['projects/influencers-marketing.html', 'projects/hr-ai-mobile.html'].includes(card.querySelector('.card-link').getAttribute('href')));
  for (const [href, position] of [['projects/influencers-marketing.html', 1], ['projects/hr-ai-mobile.html', 3]]) {
    const card = mobileCards.find(card => card.querySelector('.card-link').getAttribute('href') === href);
    if (card) mobileOrder.splice(position, 0, card);
  }
  const industrialCards = cards.filter(card => card.dataset.category.split('|').includes('Industrial & Engineering'));
  const industrialPriority = ["projects/vehicle-inventory.html","projects/data-monitoring.html","projects/startup-analytics.html","projects/marketing-analytics.html"];
  const industrialOrder = [...industrialCards].sort((a, b) => {
    const rank = card => {
      const index = industrialPriority.indexOf(card.querySelector('.card-link').getAttribute('href'));
      return index < 0 ? industrialPriority.length : index;
    };
    return rank(a) - rank(b);
  });
  const hasUpdatedPreview = card => /-preview\.webp$/.test(card.querySelector('.thumb img').getAttribute('src'));
  const allOrder = [...cards.filter(hasUpdatedPreview), ...cards.filter(card => !hasUpdatedPreview(card))];
  let appliedOrder = null;
  function syncFilter(scrollToWork = false) {
    const hash = location.hash.toLowerCase();
    const active = filters.find(link => link.getAttribute('href') === hash) || filters[0];
    const category = active.dataset.filter;
    filters.forEach(link => {
      if (link === active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    const desiredOrder = category === 'All' ? allOrder : category === 'Mobile' ? mobileOrder : category === 'Industrial & Engineering' ? industrialOrder : null;
    if (desiredOrder !== appliedOrder) {
      let orderIndex = 0;
      const orderedCards = desiredOrder ? cards.map(card => desiredOrder.includes(card) ? desiredOrder[orderIndex++] : card) : cards;
      const grid = work.querySelector('.projects');
      orderedCards.forEach(card => grid.appendChild(card));
      appliedOrder = desiredOrder;
    }
    let count = 0;
    cards.forEach(card => {
      card.hidden = category !== 'All' && !card.dataset.category.split('|').includes(category);
      if (!card.hidden) count++;
    });
    document.querySelector('#count').textContent = count + ' ' + (count === 1 ? 'project' : 'projects');
    document.querySelector('#no-results').hidden = !!count;
    if (scrollToWork && category !== 'All') work.scrollIntoView({behavior: 'instant', block: 'start'});
  }
  window.addEventListener('hashchange', () => syncFilter(true));
  syncFilter(true);
}
const dialog=document.querySelector('#lightbox');if(dialog){document.querySelectorAll('.zoom').forEach(button=>button.addEventListener('click',()=>{dialog.querySelector('img').src=button.dataset.image;dialog.showModal()}));dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});}
