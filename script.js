
document.addEventListener("DOMContentLoaded", () => {

  // ========================================
  // ANO AUTOMÁTICO NO RODAPÉ
  // ========================================

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }


  // ========================================
  // MENU PARA CELULAR
  // ========================================

  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");

  if (menuBtn && nav) {

    menuBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("active");

      menuBtn.textContent = isOpen ? "×" : "☰";
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.setAttribute(
        "aria-label",
        isOpen ? "Fechar menu" : "Abrir menu"
      );
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Abrir menu");
      });
    });

  }


  // ========================================
  // AMPLIAR FOTOS DA GALERIA
  // ========================================

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = lightbox?.querySelector("img");
  const lightboxClose = lightbox?.querySelector(".lightbox-close");

  const galleryItems = document.querySelectorAll(".gallery-item");

  function closeLightbox() {
    if (!lightbox) return;

    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");

    if (lightboxImage) {
      lightboxImage.src = "";
    }

    document.body.style.overflow = "";
  }

  galleryItems.forEach(item => {

    item.addEventListener("click", () => {

      const imagePath = item.getAttribute("data-full");

      if (!imagePath || !lightbox || !lightboxImage) return;

      lightboxImage.src = imagePath;
      lightboxImage.alt = item.querySelector("img")?.alt || "Foto ampliada";

      lightbox.classList.add("active");
      lightbox.setAttribute("aria-hidden", "false");

      document.body.style.overflow = "hidden";

    });

  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", event => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });


  // ========================================
  // FORMULÁRIO DE ORÇAMENTO PARA WHATSAPP
  // ========================================

  const quoteForm = document.getElementById("quoteForm");
  const formFeedback = document.getElementById("formFeedback");

  if (quoteForm) {

    quoteForm.addEventListener("submit", event => {

      event.preventDefault();

      if (!quoteForm.checkValidity()) {
        quoteForm.reportValidity();
        return;
      }

      const formData = new FormData(quoteForm);

      const name = formData.get("name")?.trim();
      const origin = formData.get("origin")?.trim();
      const destination = formData.get("destination")?.trim();
      const pet = formData.get("pet");
      const quantity = formData.get("quantity");
      const size = formData.get("size");
      const transport = formData.get("transport") || "A combinar";
      const date = formData.get("date") || "Ainda não definida";
      const details = formData.get("details")?.trim() || "Nenhuma";

      const message = `
Olá! Gostaria de solicitar um orçamento para transporte pet.

*Nome:* ${name}

*Local de saída:* ${origin}

*Destino:* ${destination}

*Pet:* ${pet}

*Quantidade:* ${quantity}

*Porte:* ${size}

*Preferência de transporte:* ${transport}

*Data desejada:* ${date}

*Informações adicionais:* ${details}

Aguardo o retorno. Obrigado(a)!
      `.trim();

      const phone = "5541985061317";

      const whatsappURL =
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

      window.open(whatsappURL, "_blank", "noopener,noreferrer");

      if (formFeedback) {
        formFeedback.textContent =
          "Seu WhatsApp será aberto com as informações do orçamento.";
      }

    });

  }


  // ========================================
  // CONTADORES ANIMADOS
  // ========================================

  const counters = document.querySelectorAll(".counter");

  const animateCounter = (counter) => {
    const target = Number(counter.dataset.target);
    const duration = 1800;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const progress = Math.min((currentTime - startTime) / duration, 1);

      // Suaviza a animação
      const easeOut = 1 - Math.pow(1 - progress, 3);

      const currentValue = Math.floor(easeOut * target);

      counter.textContent = currentValue.toLocaleString("pt-BR");

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target.toLocaleString("pt-BR");
      }
    }

    requestAnimationFrame(updateCounter);
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => {
    observer.observe(counter);
  });


});
