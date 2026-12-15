/*
 * Copyright © 2026 - Rafael Araújo Bento dos Santos
 * Todos os direitos reservados.
 *
 * Código-fonte protegido por direitos autorais.
 * Reprodução ou distribuição não autorizada é proibida.
 * 
 * Desenvolvedor: Matityahu Oz Al Hakim.
 */
//Menu Hamburguer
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

//Abrir e fechar Google maps
const toggleMapBtn = document.getElementById('toggleMapBtn');
const mapContainer = document.getElementById('mapContainer');

if (toggleMapBtn && mapContainer) {
  const mapIframe = mapContainer.querySelector('iframe');

  toggleMapBtn.addEventListener('click', () => {
    const willOpen = mapContainer.hasAttribute('hidden');

    if (willOpen) {
      if (mapIframe && !mapIframe.getAttribute('src')) {
        mapIframe.setAttribute('src', mapIframe.dataset.mapSrc);
      }
      mapContainer.removeAttribute('hidden');
      toggleMapBtn.setAttribute('aria-expanded', 'true');
      toggleMapBtn.textContent = 'Fechar localização no mapa';
    } else {
      mapContainer.setAttribute('hidden', '');
      toggleMapBtn.setAttribute('aria-expanded', 'false');
      toggleMapBtn.textContent = 'Abrir localização no mapa';
    }
  });
}

//Ver mais perguntas frequentes
const faqToggle = document.getElementById("faq-toggle");
const faqExtra = document.getElementById("faq-extra");

faqToggle.addEventListener("click", function () {

  faqExtra.classList.toggle("faq-hidden");

  if (faqExtra.classList.contains("faq-hidden")) {
    faqToggle.textContent = "Ver mais perguntas frequentes";
  } else {
    faqToggle.textContent = "Ver menos perguntas frequentes";
  }

});