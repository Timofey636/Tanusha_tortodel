// LOADER
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => loader.classList.add("hidden"), 450);
  }
});

// HEADER
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  if (header) header.classList.toggle("scrolled", window.scrollY > 40);
});

// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
    document.body.classList.toggle("no-scroll", nav.classList.contains("active"));
    menuToggle.textContent = nav.classList.contains("active") ? "✕" : "☰";
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
      document.body.classList.remove("no-scroll");
      menuToggle.textContent = "☰";
    });
  });
}

// GALLERY — 60 PHOTOS
const worksGrid = document.getElementById("worksGrid");

if (worksGrid) {
  worksGrid.innerHTML = "";

  for (let i = 1; i <= 60; i++) {
    const item = document.createElement("div");
    item.className = "work-item reveal";

    const img = document.createElement("img");
    img.src = "./images/" + i + ".jpg";
    img.alt = "Авторский десерт " + i;
    img.loading = "lazy";

    img.onerror = () => {
      item.remove();
    };

    item.appendChild(img);
    worksGrid.appendChild(item);
  }
}

// LIGHTBOX
const lightboxHTML = `
<div class="lightbox" id="lightbox">
  <button class="lightbox-close" id="lightboxClose">&times;</button>
 <img src="" alt="" id="lightboxImage">
</div>
`;

if (!document.getElementById("lightbox")) {
  document.body.insertAdjacentHTML("beforeend", lightboxHTML);
}

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll(".work-item img").forEach(img => {
  img.addEventListener("click", () => {
    lightboxImage.src = img.src;
    lightbox.classList.add("active");
    document.body.classList.add("lightbox-open");
  });
});

function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.classList.remove("lightbox-open");
}

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener("click", e => {
    if (e.target === lightbox) closeLightbox();
  });
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeLightbox();
});

// REVEAL
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => element.classList.add("visible"));
}

// WHATSAPP
const whatsappButton = document.getElementById("whatsappButton");

if (whatsappButton) {
  whatsappButton.addEventListener("click", () => {
    const phone = "79262468193";

    const message = encodeURIComponent(
      "Здравствуйте! Хочу заказать торт или десерты у Tanusha_tortodel. Подскажите, пожалуйста, по заказу."
    );

    const url = "https://wa.me/" + phone + "?text=" + message;

    window.open(url, "_blank", "noopener,noreferrer");
  });
}
// GALLERY ARROWS

const gallery = document.getElementById("worksGrid");
const galleryPrev = document.getElementById("galleryPrev");
const galleryNext = document.getElementById("galleryNext");

if (gallery && galleryPrev && galleryNext) {
  galleryPrev.addEventListener("click", () => {
    gallery.scrollBy({
      left: -350,
      behavior: "smooth"
    });
  });

  galleryNext.addEventListener("click", () => {
    gallery.scrollBy({
      left: 350,
      behavior: "smooth"
    });
  });
}