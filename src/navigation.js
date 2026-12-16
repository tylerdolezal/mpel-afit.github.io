document.documentElement.classList.add('js');
const menu = document.querySelector('.menu-button');
const nav = document.querySelector('#site-nav');
if(menu && nav) menu.addEventListener('click', () => {
  const open = nav.classList.toggle('expanded');
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
});
