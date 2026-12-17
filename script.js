const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

toggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
  });
});

// Se o navegador bloquear autoplay, o vídeo continua disponível como fundo/poster.
const heroVideo = document.querySelector(".hero-video");
heroVideo?.play().catch(() => {
  // Autoplay pode ser bloqueado pelas configurações do navegador.
});

const inspirationGrid = document.querySelector("#inspiration-grid");
const inspirationCarousel = document.querySelector(".inspiration-carousel");
const previousReference = inspirationCarousel?.querySelector(".carousel-button-prev");
const nextReference = inspirationCarousel?.querySelector(".carousel-button-next");

function scrollReferences(direction) {
  if (!inspirationGrid) return;

  inspirationGrid.scrollBy({
    left: inspirationGrid.clientWidth * direction,
    behavior: "smooth",
  });
}

previousReference?.addEventListener("click", () => scrollReferences(-1));
nextReference?.addEventListener("click", () => scrollReferences(1));

const certificationsGrid = document.querySelector("#certifications-grid");
const certificationsCarousel = document.querySelector(".certifications-carousel");
const previousCertification = certificationsCarousel?.querySelector(".cert-carousel-prev");
const nextCertification = certificationsCarousel?.querySelector(".cert-carousel-next");

function scrollCertifications(direction) {
  if (!certificationsGrid) return;

  certificationsGrid.scrollBy({
    left: certificationsGrid.clientWidth * direction,
    behavior: "smooth",
  });
}

previousCertification?.addEventListener("click", () => scrollCertifications(-1));
nextCertification?.addEventListener("click", () => scrollCertifications(1));
