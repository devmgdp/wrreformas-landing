const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const revealItems = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll("[data-counter]");
const lazyVideos = document.querySelectorAll("video[data-src]");
const videoPlayButtons = document.querySelectorAll("[data-video-play]");
const quoteForm = document.querySelector("[data-quote-form]");
const gallery = document.querySelector("[data-gallery]");
const galleryMoreButton = document.querySelector("[data-gallery-more]");
const whatsappPhone = document.body.dataset.whatsappPhone || "";
const galleryStep = 3;
let visibleGalleryItems = galleryStep;

const setHeaderState = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 24);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

const closeMenu = () => {
  document.body.classList.remove("nav-open");
  nav?.classList.remove("is-open");
  header?.classList.remove("is-open");
  navToggle?.setAttribute("aria-expanded", "false");
};

navToggle?.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  document.body.classList.toggle("nav-open", !isOpen);
  nav?.classList.toggle("is-open", !isOpen);
  header?.classList.toggle("is-open", !isOpen);
  navToggle.setAttribute("aria-expanded", String(!isOpen));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const animateCounter = (counter) => {
  const target = Number(counter.dataset.target || "0");
  const duration = 1350;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    counter.textContent = Math.round(target * eased).toLocaleString("pt-BR");

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  };

  requestAnimationFrame(tick);
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");

      if (entry.target.matches("[data-counter]") && !entry.target.dataset.counted) {
        entry.target.dataset.counted = "true";
        animateCounter(entry.target);
      }

      revealObserver.unobserve(entry.target);
    });
  },
  {
    threshold: 0.16,
    rootMargin: "0px 0px -8% 0px",
  }
);

revealItems.forEach((item) => revealObserver.observe(item));
counters.forEach((counter) => revealObserver.observe(counter));

const loadVideo = (video) => {
  if (!video?.dataset.src) return;
  video.src = video.dataset.src;
  video.removeAttribute("data-src");
  video.load();
};

const videoObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      loadVideo(entry.target);
      videoObserver.unobserve(entry.target);
    });
  },
  {
    rootMargin: "260px 0px",
  }
);

lazyVideos.forEach((video) => videoObserver.observe(video));

const updateGallery = () => {
  if (!gallery) return;

  const items = [...gallery.querySelectorAll(".gallery-item")];

  items.forEach((item, index) => {
    item.hidden = index >= visibleGalleryItems;
  });

  if (galleryMoreButton) {
    const hasMore = visibleGalleryItems < items.length;
    galleryMoreButton.hidden = !hasMore;
    galleryMoreButton.textContent = hasMore ? "Ver mais obras" : "Todas as obras carregadas";
  }
};

galleryMoreButton?.addEventListener("click", () => {
  visibleGalleryItems += galleryStep;
  updateGallery();
});

updateGallery();

videoPlayButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const shell = button.closest(".video-shell");
    const video = shell?.querySelector("video");

    if (!video) return;

    loadVideo(video);
    shell.classList.add("is-playing");

    try {
      video.muted = false;
      await video.play();
    } catch {
      video.muted = true;
      await video.play();
    }
  });
});

document.querySelectorAll(".video-shell video").forEach((video) => {
  video.addEventListener("play", () => {
    video.closest(".video-shell")?.classList.add("is-playing");
  });

  video.addEventListener("pause", () => {
    video.closest(".video-shell")?.classList.remove("is-playing");
  });
});

const buildWhatsAppUrl = (message) => {
  const encodedMessage = encodeURIComponent(message);
  return whatsappPhone
    ? `https://wa.me/${whatsappPhone}?text=${encodedMessage}`
    : `https://wa.me/?text=${encodedMessage}`;
};

document.querySelectorAll(".js-whatsapp").forEach((link) => {
  link.addEventListener("click", () => {
    const message = "Olá, WR. Gostaria de solicitar um orçamento para uma obra.";
    link.setAttribute("href", buildWhatsAppUrl(message));
  });
});

quoteForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!quoteForm.reportValidity()) return;

  const formData = new FormData(quoteForm);
  const status = quoteForm.querySelector("[data-form-status]");
  const button = quoteForm.querySelector("[data-submit-button]");
  const originalText = button?.textContent;

  if (button) {
    button.disabled = true;
    button.textContent = "Enviando...";
  }

  if (status) {
    status.textContent = "Enviando seu pedido com segurança...";
  }

  fetch(quoteForm.action, {
    method: "POST",
    body: formData,
    headers: {
      Accept: "application/json",
    },
  })
    .then((response) => {
      if (!response.ok) throw new Error("formspree-error");

      const name = formData.get("name");
      const phone = formData.get("phone");
      const service = formData.get("service");
      const location = formData.get("location");
      const message = formData.get("message");
      const whatsappMessage = [
        "Olá, WR. Acabei de enviar um orçamento pelo site.",
        "",
        `Nome: ${name}`,
        `Telefone: ${phone}`,
        `Serviço: ${service}`,
        `Local: ${location}`,
        `Resumo: ${message}`,
      ].join("\n");

      quoteForm.reset();

      if (status) {
        const url = buildWhatsAppUrl(whatsappMessage);
        status.innerHTML = `Pedido enviado. <a href="${url}" target="_blank" rel="noopener noreferrer">Clique aqui para continuar pelo WhatsApp.</a>`;
      }
    })
    .catch(() => {
      if (status) {
        status.textContent = "Não foi possível enviar agora. Tente novamente ou chame a WR no WhatsApp: +55 21 99335-4492.";
      }
    })
    .finally(() => {
      if (button) {
        button.disabled = false;
        button.textContent = originalText;
      }
    });
});
