const menu = document.querySelector('aside');
const toggle = document.querySelector('.menu-toggle');
const mobile = matchMedia('(max-width: 1050px)');
function setMenu(open) {
  menu.classList.toggle('open', open);
  menu.inert = mobile.matches && !open;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  toggle.firstElementChild.className = open ? 'bi bi-x-lg' : 'bi bi-list';
}
setMenu(false);
mobile.addEventListener('change', () => setMenu(false));
toggle.addEventListener('click', () => {
  setMenu(!menu.classList.contains('open'));
  if (menu.classList.contains('open')) menu.querySelector('a').focus();
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target) && (!menu.contains(event.target) || event.target.closest('a'))) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

const links = [...menu.querySelectorAll('nav a[href^="#"]')];
if (links.length) {
  function highlightSection() {
    const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const current = bottom ? links.at(-1) : links.findLast(link =>
      document.getElementById(link.hash.slice(1)).getBoundingClientRect().top <= 100
    ) || links[0];
    for (const link of links) {
      if (link === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  for (const event of ['scroll', 'resize', 'load', 'pageshow']) window.addEventListener(event, highlightSection);
  highlightSection();

  const filters = document.querySelectorAll('.filters button');
  const cards = document.querySelectorAll('.project');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let count = 0;
    cards.forEach(card => {
      card.hidden = button.dataset.kind !== 'all' && card.dataset.kind !== button.dataset.kind;
      if (!card.hidden) count++;
    });
    document.querySelector('#count').textContent = count + ' projects';
    highlightSection();
  }));
}
