/*
 * Copyright © 2026 - Rafael Araújo Bento dos Santos
 * Todos os direitos reservados.
 *
 * Código-fonte protegido por direitos autorais.
 * Reprodução ou distribuição não autorizada é proibida.
 * 
 * Desenvolvedor: Matityahu Oz Al Hakim.
 */
const menuBtn = document.getElementById('menuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');

menuBtn.addEventListener('click', () => {
  const isOpen = mobileDrawer.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', isOpen);
  menuBtn.textContent = isOpen ? '✕' : '☰';
});

mobileDrawer.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileDrawer.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.textContent = '☰';
  });
});
