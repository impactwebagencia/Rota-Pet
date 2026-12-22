document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // MENU MOBILE
  // =====================================

  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("active");

      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.setAttribute(
        "aria-label",
        isOpen ? "Fechar menu" : "Abrir menu"
      );
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Abrir menu");
      });
    });

    document.addEventListener("click", (event) => {
      if (
        nav.classList.contains("active") &&
        !nav.contains(event.target) &&
        !menuBtn.contains(event.target)
      ) {
        nav.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Abrir menu");
      }
    });
  }

  // =====================================
  // ANO AUTOMÁTICO NO RODAPÉ
  // =====================================

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // =====================================
  // DATA MÍNIMA: HOJE
  // =====================================

  const dateInput = document.getElementById("data");

  if (dateInput) {
    const today = new Date();

    const localDate = new Date(
      today.getTime() - today.getTimezoneOffset() * 60000
    )
      .toISOString()
      .split("T")[0];

    dateInput.min = localDate;
  }

  // =====================================
  // GALERIA E LIGHTBOX
  // =====================================

  const galleryItems = Array.from(
    document.querySelectorAll(".gallery-item")
  );

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const closeLightbox = document.getElementById("closeLightbox");
  const prevButton = document.getElementById("lightboxPrev");
  const nextButton = document.getElementById("lightboxNext");

  let currentImageIndex = 0;

  function showImage(index) {
    if (!galleryItems.length || !lightboxImage) return;

    currentImageIndex =
      (index + galleryItems.length) % galleryItems.length;

    const selectedItem = galleryItems[currentImageIndex];
    const image = selectedItem.querySelector("img");

    const imagePath = selectedItem.dataset.full;

    if (!imagePath) return;

    lightboxImage.src = imagePath;
    lightboxImage.alt = image
      ? image.alt
      : "Foto da galeria Rota Pet";
  }

  function openGallery(index) {
    if (!lightbox) return;

    showImage(index);

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    closeLightbox?.focus();
  }

  function closeGallery() {
    if (!lightbox) return;

    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (lightboxImage) {
      lightboxImage.removeAttribute("src");
    }
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => {
      openGallery(index);
    });
  });

  closeLightbox?.addEventListener("click", closeGallery);

  prevButton?.addEventListener("click", () => {
    showImage(currentImageIndex - 1);
  });

  nextButton?.addEventListener("click", () => {
    showImage(currentImageIndex + 1);
  });

  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeGallery();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox?.classList.contains("active")) return;

    if (event.key === "Escape") {
      closeGallery();
    }

    if (event.key === "ArrowRight") {
      showImage(currentImageIndex + 1);
    }

    if (event.key === "ArrowLeft") {
      showImage(currentImageIndex - 1);
    }
  });

  // =====================================
  // FORMULÁRIO DE ORÇAMENTO
  // ENVIO PELO WHATSAPP
  // =====================================

  const quoteForm = document.getElementById("quoteForm");
  const formFeedback = document.getElementById("formFeedback");

  const whatsappNumber = "5541985061317";

  quoteForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!quoteForm.checkValidity()) {
      quoteForm.reportValidity();
      return;
    }

    const formData = new FormData(quoteForm);

    const nome = formData.get("nome").trim();
    const origem = formData.get("origem").trim();
    const destino = formData.get("destino").trim();
    const pet = formData.get("pet");
    const quantidade = formData.get("quantidade");
    const porte = formData.get("porte");
    const transporte = formData.get("transporte");
    const data = formData.get("data");
    const detalhes = formData.get("detalhes").trim();

    const dataFormatada = data
      ? data.split("-").reverse().join("/")
      : "Ainda não definida";

    const mensagem = [
      "Olá! Gostaria de solicitar um orçamento com a Rota Pet. 🐾",
      "",
      `*Nome:* ${nome}`,
      `*Origem:* ${origem}`,
      `*Destino:* ${destino}`,
      `*Pet:* ${pet}`,
      `*Quantidade:* ${quantidade}`,
      `*Porte:* ${porte}`,
      `*Forma habitual de transporte:* ${transporte}`,
      `*Data desejada:* ${dataFormatada}`,
      `*Informações adicionais:* ${detalhes || "Não informado"}`,
      "",
      "Aguardo o retorno. Obrigado(a)!"
    ].join("\n");

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(mensagem)}`;

    if (formFeedback) {
      formFeedback.textContent =
        "Abrindo o WhatsApp para você enviar sua solicitação...";
    }

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });

});