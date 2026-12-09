// Interactions communes : menu mobile et agrandissement des photos de la galerie.
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav");

  // Le menu s’ouvre et se ferme au toucher, au clic ou au clavier.
  if (menuButton && navigation) {
    const closeMenu = () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Ouvrir le menu");
      menuButton.textContent = "☰";
    };

    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
      menuButton.textContent = isOpen ? "×" : "☰";
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  // La visionneuse n’existe que dans galerie.html : on ne l’initialise que si elle est là.
  const lightbox = document.querySelector(".lightbox");
  if (!lightbox) return;

  const enlargedImage = lightbox.querySelector("img");
  const closeButton = lightbox.querySelector("button");
  let lastOpenedButton = null;

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastOpenedButton?.focus();
  };

  document.querySelectorAll("[data-lightbox]").forEach((photoButton) => {
    photoButton.addEventListener("click", () => {
      const photo = photoButton.querySelector("img");
      if (!photo) return;

      lastOpenedButton = photoButton;
      enlargedImage.src = photo.src;
      enlargedImage.alt = photo.alt;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeButton.focus();
    });
  });

  closeButton.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });
});
