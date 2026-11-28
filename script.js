const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}
const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.product-card');
function setFilter(category) {
  filters.forEach(button => button.classList.toggle('active', button.dataset.filter === category));
  cards.forEach(card => card.hidden = category !== 'All' && card.dataset.category !== category);
}
filters.forEach(button => button.addEventListener('click', () => setFilter(button.dataset.filter)));
document.querySelectorAll('.category-tile').forEach(tile => tile.addEventListener('click', () => {
  const category = tile.dataset.filter;
  setFilter(category);
}));
document.getElementById('year').textContent = new Date().getFullYear();

// Simple English/Bangla language switch for the marked homepage content.
const langButton = document.querySelector('.lang-toggle');
let currentLanguage = 'en';
function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll('[data-en][data-bn]').forEach(el => {
    const value = el.dataset[language];
    if (el.tagName === 'H1' || el.tagName === 'H2') {
      const parts = value.split('|');
      el.innerHTML = parts.length === 2 ? `${parts[0]}<br><em>${parts[1]}</em>` : value;
    } else {
      el.textContent = value;
    }
  });
  if (langButton) langButton.textContent = language === 'en' ? 'বাংলা' : 'English';
}
if (langButton) langButton.addEventListener('click', () => applyLanguage(currentLanguage === 'en' ? 'bn' : 'en'));
