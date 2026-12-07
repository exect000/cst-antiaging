'use strict';
const nav = document.querySelector('#navigation');
const toggle = document.querySelector('.menu-toggle');
const mobile = window.matchMedia('(max-width: 760px)');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.hidden = mobile.matches && !open;
}
function syncMenu() { toggle.hidden = !mobile.matches; setMenu(false); }
syncMenu();
mobile.addEventListener('change', syncMenu);
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', event => { if (event.target.closest('a') && mobile.matches) setMenu(false); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && mobile.matches && !nav.hidden) { setMenu(false); toggle.focus(); } });

const filters = document.querySelector('.filters');
const buttons = [...filters.querySelectorAll('button[data-filter]')];
const rows = [...document.querySelectorAll('tbody tr[data-category]')];
const count = document.querySelector('#procedure-count');
filters.hidden = false;
buttons.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  rows.forEach(row => { row.hidden = filter !== 'all' && row.dataset.category !== filter; });
  count.textContent = `Parādīto metožu skaits: ${rows.filter(row => !row.hidden).length} no ${rows.length}.`;
}));

if ('IntersectionObserver' in window) {
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => a.boundingClientRect.top-b.boundingClientRect.top);
    if (!visible.length) return;
    links.forEach(link => {
      if (link.hash === '#' + visible[0].target.id) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }, {rootMargin:'-20% 0px -55% 0px'});
  links.forEach(link => { const section = document.getElementById(link.hash.slice(1)); if (section) observer.observe(section); });
}
