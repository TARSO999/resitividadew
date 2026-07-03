const menuToggle = document.getElementById('menuToggle');
const menuNav = document.getElementById('menuNav');

if (menuToggle && menuNav) {
  menuToggle.addEventListener('click', () => {
    const estaAberto = menuNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(estaAberto));
  });
}