const filters = [...document.querySelectorAll('[data-filter]')];
if (filters.length) {
  const work = document.querySelector('#work');
  const cards = [...document.querySelectorAll('[data-category]')];
  const mobileCards = cards.filter(card => card.dataset.category.split('|').includes('Mobile'));
  const mobileOrder = mobileCards.filter(card => !['projects/influencers-marketing.html', 'projects/trading-mobile.html', 'projects/hr-ai-mobile.html', 'projects/neighborhood-investment.html'].includes(card.querySelector('.card-link').getAttribute('href')));
  for (const [href, position] of [['projects/influencers-marketing.html', 1], ['projects/trading-mobile.html', 2], ['projects/hr-ai-mobile.html', 3], ['projects/neighborhood-investment.html', 4]]) {
    const card = mobileCards.find(card => card.querySelector('.card-link').getAttribute('href') === href);
    if (card) mobileOrder.splice(position, 0, card);
  }
  const fintechCards = cards.filter(card => card.dataset.category.split('|').includes('Fintech'));
  const tradingMobile = fintechCards.find(card => card.querySelector('.card-link').getAttribute('href') === 'projects/trading-mobile.html');
  const fintechOrder = fintechCards.filter(card => card !== tradingMobile);
  if (tradingMobile) fintechOrder.splice(2, 0, tradingMobile);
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
  const homepagePriority = ["projects/healthcare-logistics.html","projects/trading-mobile.html","projects/trading.html","projects/marketing-analytics.html","projects/neighborhood-investment.html","projects/grapevine.html","projects/financial-contracts.html","projects/influencers-marketing.html"];
  const priorityCards = homepagePriority.map(href => cards.find(card => card.querySelector('.card-link').getAttribute('href') === href)).filter(Boolean);
  const otherCards = cards.filter(card => !priorityCards.includes(card));
  const allOrder = [...priorityCards, ...otherCards.filter(hasUpdatedPreview), ...otherCards.filter(card => !hasUpdatedPreview(card))];
  const grid = work.querySelector('.projects');
  const pagination = document.querySelector('#projects-pagination');
  const viewMore = document.querySelector('#view-more');
  const pageSize = 8;
  let visibleLimit = pageSize;
  let appliedCategory = null;
  let appliedOrder = null;
  let matchingCards = [];
  function renderProjects() {
    const visibleCards = new Set(matchingCards.slice(0, visibleLimit));
    cards.forEach(card => { card.hidden = !visibleCards.has(card); });
    document.querySelector('#no-results').hidden = matchingCards.length > 0;
    if (pagination) pagination.hidden = visibleLimit >= matchingCards.length;
  }
  if (viewMore) viewMore.addEventListener('click', event => {
    const firstNewCard = matchingCards[visibleLimit];
    visibleLimit += pageSize;
    renderProjects();
    if (firstNewCard && (event.detail === 0 || pagination.hidden)) {
      firstNewCard.querySelector('.card-link').focus({preventScroll: true});
    }
  });
  function syncFilter(scrollToWork = false) {
    const hash = location.hash.toLowerCase();
    // Keep the current project list in place when navigating to About.
    if (hash === "#about" && appliedCategory !== null) return;
    const active = filters.find(link => link.getAttribute('href') === hash) || filters[0];
    const category = active.dataset.filter;
    if (category !== appliedCategory) visibleLimit = pageSize;
    appliedCategory = category;
    filters.forEach(link => {
      if (link === active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    const desiredOrder = category === 'All' ? allOrder : category === 'Mobile' ? mobileOrder : category === 'Fintech' ? fintechOrder : category === 'Industrial & Engineering' ? industrialOrder : null;
    if (desiredOrder !== appliedOrder) {
      let orderIndex = 0;
      const orderedCards = desiredOrder ? cards.map(card => desiredOrder.includes(card) ? desiredOrder[orderIndex++] : card) : cards;
      orderedCards.forEach(card => grid.appendChild(card));
      appliedOrder = desiredOrder;
    }
    matchingCards = [...grid.children].filter(card => category === 'All' || card.dataset.category.split('|').includes(category));
    renderProjects();
    if (scrollToWork && category !== 'All') work.scrollIntoView({behavior: 'instant', block: 'start'});
  }
  window.addEventListener('hashchange', () => syncFilter(true));
  syncFilter(true);
  const filterBar = work.querySelector('.filters');
  if (filterBar) {
    function updateStickyAbout() {
      const bounds = filterBar.getBoundingClientRect();
      filterBar.classList.toggle('is-stuck', window.scrollY > 0 && Math.abs(bounds.top) <= 1);
    }
    window.addEventListener('scroll', updateStickyAbout, { passive: true });
    window.addEventListener('resize', updateStickyAbout);
    window.addEventListener('hashchange', updateStickyAbout);
    window.addEventListener('pageshow', updateStickyAbout);
    updateStickyAbout();
  }
}
const dialog=document.querySelector('#lightbox');if(dialog){document.querySelectorAll('.zoom').forEach(button=>button.addEventListener('click',()=>{dialog.querySelector('img').src=button.dataset.image;dialog.showModal()}));dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});}
